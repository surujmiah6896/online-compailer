import React, { useState } from "react";
import CodeEditor from "./components/CodeEditor";
import OutputPanel from "./components/OutputPanel";
import LanguageSelector from "./components/LanguageSelector";
import axios from "axios";
import "./styles/App.css";

const DEFAULT_CODE = {
  javascript: `// JavaScript Example
function factorial(n) {
  if (n === 0 || n === 1) return 1;
  return n * factorial(n - 1);
}

console.log("Factorial of 5 is: " + factorial(5));

// Array operations
const numbers = [1, 2, 3, 4, 5];
const doubled = numbers.map(n => n * 2);
console.log("Doubled numbers:", doubled);`,

  php: `<?php
// PHP Example
function factorial($n) {
  if ($n === 0 || $n === 1) return 1;
  return $n * factorial($n - 1);
}

echo "Factorial of 5 is: " . factorial(5) . "\\n";

// Array operations
$numbers = [1, 2, 3, 4, 5];
$doubled = array_map(function($n) {
  return $n * 2;
}, $numbers);

echo "Doubled numbers: " . implode(', ', $doubled) . "\\n";

// Current time
echo "Current time: " . date('Y-m-d H:i:s') . "\\n";
?>`,
};

function App() {
  const [code, setCode] = useState(DEFAULT_CODE.javascript);
  const [language, setLanguage] = useState("javascript");
  const [output, setOutput] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleLanguageChange = (newLanguage) => {
    setLanguage(newLanguage);
    setCode(DEFAULT_CODE[newLanguage]);
    setOutput("");
    setError("");
  };

  const runCode = async () => {
    setLoading(true);
    setError("");
    setOutput("");

    try {
      const response = await axios.post("/api/compile", {
        code,
        language,
      });

      if (response.data.error) {
        setError(response.data.error);
      } else {
        setOutput(response.data.output);
      }
    } catch (err) {
      setError(err.response?.data?.error || "Failed to execute code");
    } finally {
      setLoading(false);
    }
  };

  const clearOutput = () => {
    setOutput("");
    setError("");
  };

  return (
    <div className="app">
      <header className="app-header">
        <h1>
          <i className="icon">💻</i>
          Online Compiler
        </h1>
        <p>Run JavaScript and PHP code securely on our servers</p>
      </header>

      <div className="compiler-container">
        <div className="controls-section">
          <LanguageSelector
            language={language}
            onLanguageChange={handleLanguageChange}
          />

          <div className="button-group">
            <button className="run-button" onClick={runCode} disabled={loading}>
              {loading ? "Running..." : "Run Code"}
            </button>
            <button className="clear-button" onClick={clearOutput}>
              Clear Output
            </button>
          </div>
        </div>

        <div className="editor-output-container">
          <CodeEditor code={code} language={language} onChange={setCode} />

          <OutputPanel output={output} error={error} loading={loading} />
        </div>
      </div>
    </div>
  );
}

export default App;
