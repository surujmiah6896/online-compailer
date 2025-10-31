import React, { useState } from "react";
import axios from "axios";
// import "./App.css";
import LanguageSelector from "./components/LanguageSelector";
import CodeEditor from "./components/CodeEditor";
import OutputPanel from "./components/OutputPanel";
import { BrowserRouter, Route, Router, Routes } from "react-router-dom";
import Navbar from "./components/layout/Navbar";
import Home from "./pages/Home";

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
  // const [code, setCode] = useState(DEFAULT_CODE.javascript);
  // const [language, setLanguage] = useState("javascript");
  // const [output, setOutput] = useState("");
  // const [loading, setLoading] = useState(false);
  // const [error, setError] = useState("");

  // const handleLanguageChange = (newLanguage) => {
  //   setLanguage(newLanguage);
  //   setCode(DEFAULT_CODE[newLanguage]);
  //   setOutput("");
  //   setError("");
  // };

  // const runCode = async () => {
  //   setLoading(true);
  //   setError("");
  //   setOutput("");

  //   try {
  //     const response = await axios.post("/api/compile", {
  //       code,
  //       language,
  //     });

  //     if (response.data.error) {
  //       setError(response.data.error);
  //     } else {
  //       setOutput(response.data.output);
  //     }
  //   } catch (err) {
  //     setError(err.response?.data?.error || "Failed to execute code");
  //   } finally {
  //     setLoading(false);
  //   }
  // };

  // const clearOutput = () => {
  //   setOutput("");
  //   setError("");
  // };

  return (
    <>
      <BrowserRouter>
        <div className="App min-h-screen bg-gray-800 text-white">
          <Navbar />
          <main>
            <Routes>
              <Route path="/" element={<Home />} />
              {/* <Route path="/about" element={<About />} /> */}
            </Routes>
          </main>
        </div>
      </BrowserRouter>
    </>
  );
}

export default App;
