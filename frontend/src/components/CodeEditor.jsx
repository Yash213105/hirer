import { useState, useEffect } from "react";
import Editor from "@monaco-editor/react";
import { Play } from "lucide-react";

export default function CodeEditor() {
  const [language, setLanguage] = useState("javascript");
  const [code, setCode] = useState(
    `// Welcome to your technical interview\n// You can write your code here\n\nfunction solution() {\n  console.log("Hello, World!");\n}\n\nsolution();`
  );
  const [output, setOutput] = useState("");
  const [isRunning, setIsRunning] = useState(false);

  const handleRunCode = () => {
    setIsRunning(true);
    setOutput("Running...\n");
    
    setTimeout(() => {
      try {
        if (language === "javascript") {
          let capturedOutput = "";
          const originalConsoleLog = console.log;
          console.log = (...args) => {
            capturedOutput += args.map(a => typeof a === 'object' ? JSON.stringify(a) : a).join(' ') + '\\n';
          };
          
          // eslint-disable-next-line no-eval
          const result = eval(code);
          
          if (result !== undefined) {
            capturedOutput += `\\nReturn value: ${result}`;
          }
          
          setOutput(capturedOutput || "Code executed successfully with no output.");
          console.log = originalConsoleLog;
        } else {
          setOutput("Only JavaScript execution is currently supported in the browser.\\nFor other languages, a backend execution service is required.");
        }
      } catch (error) {
        setOutput(`Error: ${error.message}`);
      } finally {
        setIsRunning(false);
      }
    }, 500);
  };

  return (
    <div className="flex flex-col h-full bg-[#0a0a0a]">
      {/* Editor Header */}
      <div className="flex items-center justify-between p-2 bg-[#0a0a0a] border-b border-white/10">
        <select
          value={language}
          onChange={(e) => setLanguage(e.target.value)}
          className="bg-white/5 border border-white/10 hover:bg-white/10 text-slate-300 text-xs font-mono rounded-md px-3 py-1.5 focus:outline-none focus:ring-1 focus:ring-indigo-500 transition-colors cursor-pointer"
        >
          <option value="javascript">JavaScript</option>
          <option value="python">Python</option>
          <option value="java">Java</option>
          <option value="cpp">C++</option>
        </select>
        <button
          onClick={handleRunCode}
          disabled={isRunning}
          className="bg-indigo-600 hover:bg-indigo-500 disabled:opacity-50 text-white text-xs font-medium py-1.5 px-4 rounded-md transition-colors flex items-center gap-1.5 cursor-pointer shadow-lg shadow-indigo-600/20 hover:shadow-indigo-500/40"
        >
          <Play className="w-3.5 h-3.5" />
          {isRunning ? "Running..." : "Run Code"}
        </button>
      </div>

      {/* Editor */}
      <div className="flex-grow relative">
        <div className="absolute inset-0 bg-[#1e1e1e]">
          <Editor
            height="100%"
            language={language}
            theme="vs-dark"
            value={code}
            onChange={(val) => setCode(val || "")}
            options={{
              minimap: { enabled: false },
              fontSize: 14,
              fontFamily: "'JetBrains Mono', 'Fira Code', monospace",
              wordWrap: "on",
              padding: { top: 16 },
              scrollBeyondLastLine: false,
              lineNumbersMinChars: 3,
            }}
          />
        </div>
      </div>

      {/* Output Console */}
      <div className="h-64 bg-[#0a0a0a] border-t border-white/10 flex flex-col relative z-20">
        <div className="px-4 py-2 bg-[#0a0a0a] border-b border-white/10 flex items-center justify-between">
          <div className="flex items-center gap-2 text-[10px] font-bold text-slate-400 uppercase tracking-widest">
            <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 9l3 3-3 3m5 0h3M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
            </svg>
            Terminal Output
          </div>
          <button onClick={() => setOutput("")} className="text-xs text-slate-500 hover:text-slate-300 font-mono">clear</button>
        </div>
        <div className="flex-grow p-4 font-mono text-xs text-slate-300 overflow-y-auto whitespace-pre-wrap">
          {output ? (
             <span className={output.startsWith("Error:") ? "text-red-400" : "text-emerald-400"}>{output}</span>
          ) : (
             <span className="text-slate-600 italic">No output yet. Run your code to see results here.</span>
          )}
        </div>
      </div>
    </div>
  );
}
