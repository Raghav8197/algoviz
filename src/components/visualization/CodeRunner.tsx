"use client";

import { useState, useEffect } from "react";
import dynamic from "next/dynamic";
import { Play, CheckCircle2, XCircle, Terminal, AlertTriangle, ChevronDown } from "lucide-react";
import { executeCode, type CodeExecutionResult } from "@/services/codeExecution";
import { useUserStore } from "@/store/userStore";

type SupportedLanguage = "javascript" | "typescript" | "python" | "java" | "cpp";

const LANGUAGE_CONFIG: Record<SupportedLanguage, { label: string, isExecutable: boolean }> = {
  javascript: { label: "JavaScript", isExecutable: true },
  typescript: { label: "TypeScript", isExecutable: true },
  python: { label: "Python", isExecutable: true },
  java: { label: "Java (Syntax Only)", isExecutable: false },
  cpp: { label: "C++ (Syntax Only)", isExecutable: false },
};

const MonacoEditor = dynamic(() => import("@monaco-editor/react").then(m => m.default), {
  ssr: false,
  loading: () => <div className="h-64 flex items-center justify-center text-muted text-sm border border-border rounded-lg bg-surface">Loading editor...</div>,
});

interface Props {
  problemId: string;
  initialCode: string;
  functionName: string;
  testCases: Array<{ args: any[]; expected: any; description?: string }>;
}

export function CodeRunner({ problemId, initialCode, functionName, testCases }: Props) {
  const { savedCode, saveCode } = useUserStore();
  const [code, setCode] = useState(initialCode);
  const [editorLang, setEditorLang] = useState<SupportedLanguage>("javascript");
  const [isRunning, setIsRunning] = useState(false);
  const [result, setResult] = useState<CodeExecutionResult | null>(null);
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  useEffect(() => {
    if (!isMounted) return;
    
    const storeKey = `${problemId}-${editorLang}`;
    const legacyKey = problemId; // For backward compatibility
    const saved = savedCode[storeKey] || (editorLang === "javascript" ? savedCode[legacyKey] : undefined);

    if (saved) {
      setCode(saved);
    } else if (editorLang === "python") {
      setCode(`def ${functionName}(*args):\n    # Write your Python code here\n    pass\n`);
    } else if ((editorLang === "javascript" || editorLang === "typescript")) {
      setCode(initialCode);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isMounted, editorLang, problemId, initialCode, functionName]);

  const handleRun = async () => {
    if (!LANGUAGE_CONFIG[editorLang].isExecutable) {
      setResult({
        success: false,
        output: "",
        error: `Local Execution Error: For this browser-only MVP demo, only JavaScript and TypeScript execution is supported.\n\nTo execute ${LANGUAGE_CONFIG[editorLang].label}, we need a backend execution environment like Docker or Judge0.`,
        timeMs: 0,
        results: [],
      });
      return;
    }

    setIsRunning(true);
    setResult(null);
    try {
      const res = await executeCode(code, testCases, functionName, editorLang);
      setResult(res);
    } catch (e) {
      setResult({
        success: false,
        output: "",
        error: String(e),
        timeMs: 0,
      });
    } finally {
      setIsRunning(false);
    }
  };

  return (
    <div className="space-y-4">
      {/* Editor */}
      <div className="glass-card overflow-hidden border border-border">
        <div className="flex items-center justify-between px-4 py-2 bg-surface-2 border-b border-border">
          <div className="flex items-center gap-2">
            <Terminal className="w-4 h-4 text-muted" />
            <div className="relative">
              <select
                value={editorLang}
                onChange={(e) => setEditorLang(e.target.value as SupportedLanguage)}
                className="appearance-none bg-transparent text-xs font-mono font-semibold text-muted hover:text-foreground cursor-pointer outline-none pr-6 py-1"
              >
                {(Object.keys(LANGUAGE_CONFIG) as SupportedLanguage[]).map((l) => (
                  <option key={l} value={l} className="bg-surface text-foreground">
                    {LANGUAGE_CONFIG[l].label}
                  </option>
                ))}
              </select>
              <ChevronDown className="w-3 h-3 text-muted absolute right-1 top-1/2 -translate-y-1/2 pointer-events-none" />
            </div>
          </div>
          <button
            onClick={handleRun}
            disabled={isRunning}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded bg-emerald-500/10 text-emerald-400 hover:bg-emerald-500/20 transition-colors text-xs font-semibold disabled:opacity-50"
          >
            {isRunning ? (
              <div className="w-3.5 h-3.5 rounded-full border-2 border-emerald-400 border-t-transparent animate-spin" />
            ) : (
              <Play className="w-3.5 h-3.5" />
            )}
            Run Tests
          </button>
        </div>
        <div className="h-[300px]">
          <MonacoEditor
            height="100%"
            language={editorLang}
            value={code}
            onChange={(v) => {
              const val = v || "";
              setCode(val);
              saveCode(`${problemId}-${editorLang}`, val);
            }}
            theme="vs-dark"
            options={{
              minimap: { enabled: false },
              fontSize: 13,
              fontFamily: "'JetBrains Mono', monospace",
              scrollBeyondLastLine: false,
              padding: { top: 12 },
            }}
          />
        </div>
      </div>

      {/* Results Panel */}
      {result && (
        <div className={`rounded-xl border p-4 ${result.success ? "border-emerald-500/30 bg-emerald-500/5" : "border-rose-500/30 bg-rose-500/5"}`}>
          <div className="flex items-center gap-2 mb-4">
            {result.success ? (
              <CheckCircle2 className="w-5 h-5 text-emerald-400" />
            ) : (
              <XCircle className="w-5 h-5 text-rose-400" />
            )}
            <h3 className="font-semibold">
              {result.success ? "All Tests Passed!" : "Tests Failed"}
            </h3>
            <span className="ml-auto text-xs font-mono text-muted">{result.timeMs.toFixed(0)}ms</span>
          </div>

          {result.error && (
            <div className="mb-4 p-3 rounded bg-rose-500/10 text-rose-400 font-mono text-xs whitespace-pre-wrap border border-rose-500/20">
              <div className="flex items-center gap-2 font-bold mb-1"><AlertTriangle className="w-4 h-4"/> Error</div>
              {result.error}
            </div>
          )}

          {result.output && (
            <div className="mb-4">
              <div className="text-xs text-muted mb-1 uppercase tracking-wider">Console Output</div>
              <div className="p-3 rounded bg-surface-2 text-muted font-mono text-xs whitespace-pre-wrap border border-border">
                {result.output}
              </div>
            </div>
          )}

          {result.results && result.results.length > 0 && (
            <div className="space-y-2">
              <div className="text-xs text-muted mb-2 uppercase tracking-wider">Test Cases</div>
              {result.results.map((r, i) => (
                <div key={i} className={`p-3 rounded border text-xs font-mono space-y-1 ${r.passed ? "border-emerald-500/20 bg-emerald-500/5" : "border-rose-500/20 bg-rose-500/5"}`}>
                  <div className="flex items-center justify-between">
                    <span className="font-semibold text-muted">Test Case {i + 1}</span>
                    <span className={r.passed ? "text-emerald-400" : "text-rose-400"}>{r.passed ? "Passed" : "Failed"}</span>
                  </div>
                  <div><span className="text-muted/60">Input: </span> {r.input}</div>
                  {!r.passed && (
                    <>
                      <div><span className="text-muted/60">Expected: </span> <span className="text-emerald-400">{r.expected}</span></div>
                      <div><span className="text-muted/60">Actual: </span> <span className="text-rose-400">{r.actual}</span></div>
                      {r.error && <div className="text-rose-400 mt-1">{r.error}</div>}
                    </>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
