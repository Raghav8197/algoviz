export type CodeExecutionResult = {
  success: boolean;
  output: string;
  error?: string;
  timeMs: number;
  results?: Array<{
    passed: boolean;
    input: string;
    expected: string;
    actual: string;
    error?: string;
  }>;
};

// In a real production app, we would use a more robust sandboxing solution
// like isolated-vm (Node) or a separate iframe/worker with restricted bindings.
// For the client-side MVP, we'll use a Web Worker to prevent UI blocking.

export async function executeCode(code: string, testCases: any[], functionName: string, language: string = "javascript"): Promise<CodeExecutionResult> {
  return new Promise((resolve) => {
    // Basic JS code extraction: Assuming the user wrote a function or class.
    // To test it, we need to append code that calls the function with test cases.

    const jsWorkerCode = `
      self.onmessage = function(e) {
        const { code, testCases, functionName } = e.data;
        const results = [];
        let outputLog = "";
        let hasError = false;
        let errorMessage = "";

        // Override console.log
        const originalLog = console.log;
        console.log = (...args) => {
          outputLog += args.map(a => typeof a === 'object' ? JSON.stringify(a) : String(a)).join(" ") + "\\n";
        };

        try {
          // Eval the user's code
          // In a real app we'd use new Function() or an AST transformer
          eval(code);

          // Find the function to call
          let func;
          if (typeof eval(functionName) === 'function') {
            func = eval(functionName);
          } else {
            throw new Error("Could not find function named '" + functionName + "'");
          }

          // Run test cases
          for (const tc of testCases) {
            let actual;
            let passed = false;
            let tcError;
            try {
              // Parse input. In our system, inputs are strings that look like "nums = [2,7,11,15], target = 9"
              // For simplicity in this mock, we'll assume testCases have a parsed 'args' array if we implement it,
              // or we evaluate the input string.
              // For MVP, let's just pass raw args if provided, or handle it differently.
              // Here we assume testCases have 'args' array.
              actual = func(...tc.args);
              
              // Simple deep equality check
              const expectedStr = JSON.stringify(tc.expected);
              const actualStr = JSON.stringify(actual);
              passed = expectedStr === actualStr;
            } catch (err) {
              tcError = err.toString();
              passed = false;
            }
            results.push({
              passed,
              input: JSON.stringify(tc.args),
              expected: JSON.stringify(tc.expected),
              actual: actual !== undefined ? JSON.stringify(actual) : "undefined",
              error: tcError
            });
          }

        } catch (err) {
          hasError = true;
          errorMessage = err.toString();
        }

        console.log = originalLog;

        self.postMessage({
          success: !hasError && results.every(r => r.passed),
          output: outputLog,
          error: errorMessage,
          results
        });
      };
    `;

    const pythonWorkerCode = `
      importScripts("https://cdn.jsdelivr.net/pyodide/v0.25.0/full/pyodide.js");

      self.onmessage = async function(e) {
        const { code, testCases, functionName } = e.data;
        let outputLog = "";

        try {
          // Initialize Pyodide
          let pyodide = await loadPyodide({
            stdout: (text) => { outputLog += text + "\\n"; },
            stderr: (text) => { outputLog += text + "\\n"; }
          });

          // Load user code
          pyodide.runPython(code);

          // Define a test runner function in Python
          const testRunnerCode = \`
import json
def run_tests(test_cases_json, func_name):
    target_func = globals().get(func_name)
    if not target_func:
        raise Exception("Could not find function '" + func_name + "'")

    test_cases = json.loads(test_cases_json)
    results = []
    
    for tc in test_cases:
        args = tc.get("args", [])
        expected = tc.get("expected")
        try:
            actual = target_func(*args)
            
            # Simple deep equality using json dumps
            passed = json.dumps(actual) == json.dumps(expected)
            results.append({
                "passed": passed,
                "input": json.dumps(args),
                "expected": json.dumps(expected),
                "actual": json.dumps(actual) if actual is None or isinstance(actual, (int, float, str, list, dict, bool)) else str(actual),
                "error": None
            })
        except Exception as e:
            results.append({
                "passed": False,
                "input": json.dumps(args),
                "expected": json.dumps(expected),
                "actual": "undefined",
                "error": str(e)
            })
    
    return json.dumps(results)
\`;
          pyodide.runPython(testRunnerCode);
          
          const testCasesJson = JSON.stringify(testCases);
          const testRunner = pyodide.globals.get('run_tests');
          const resultsJson = testRunner(testCasesJson, functionName);
          const parsedResults = JSON.parse(resultsJson);
          
          self.postMessage({
            success: parsedResults.every(r => r.passed),
            output: outputLog,
            error: "",
            results: parsedResults
          });

        } catch (err) {
          self.postMessage({
            success: false,
            output: outputLog,
            error: err.toString(),
            results: []
          });
        }
      };
    `;

    const workerCode = language === "python" ? pythonWorkerCode : jsWorkerCode;
    const blob = new Blob([workerCode], { type: "application/javascript" });
    const worker = new Worker(URL.createObjectURL(blob));

    const startTime = performance.now();

    // Timeout after 10 seconds (Pyodide takes a bit to load)
    const timeout = setTimeout(() => {
      worker.terminate();
      resolve({
        success: false,
        output: "",
        error: "Execution Timed Out (Pyodide loading or Infinite Loop)",
        timeMs: performance.now() - startTime,
        results: []
      });
    }, 10000);

    worker.onmessage = (e) => {
      clearTimeout(timeout);
      worker.terminate();
      resolve({
        ...e.data,
        timeMs: performance.now() - startTime
      });
    };

    worker.onerror = (e) => {
      clearTimeout(timeout);
      worker.terminate();
      resolve({
        success: false,
        output: "",
        error: e.message,
        timeMs: performance.now() - startTime,
        results: []
      });
    };

    worker.postMessage({ code, testCases, functionName });
  });
}
