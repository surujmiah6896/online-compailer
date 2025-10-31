import React from 'react'
import { useState } from 'react';
import { FaArrowUp, FaCode, FaFileAlt, FaFly, FaPlane, FaTerminal, FaUpload } from 'react-icons/fa';
import CodeEditor from '../components/CodeEditor';
import { DEFAULT_CODE } from '../utils/default_language';
import { Button } from '../widgets/Button';
import axios from 'axios';
import apiClient from '../services/api';


const Home = () => {
  const [activeTab, setActiveTab] = useState("Code");
  const [code, setCode] = useState(DEFAULT_CODE.javascript);
  const [language, setLanguage] = useState("javascript");
  const [input, setInput] = useState("");
  const [output, setOutput] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleTabChange = (tab) => {
    console.log(tab);
    
    setActiveTab(tab);
    if (tab === "Code") {
      setCode(code);
    } else if (tab === "Input") {
      setCode(input);
    } else if (tab === "Output") {
      setCode(output);
    }

  }

  const runCode = async () => {
    console.log(code);
    console.log(language);
    console.log(input);
    console.log(output);
    // return

    setLoading(true);
    setError("");
    setOutput("");

    try {
      const response = await apiClient.post("/compile", {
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

  return (
    <>
      <div className=" mb-6">
        <nav className="-md-px flex space-x-8">
          {[
            { tab: "Code", icon: <FaCode size={20} /> },
            { tab: "Input", icon: <FaTerminal size={20} /> },
            { tab: "Output", icon: <FaFileAlt size={20} /> },
          ].map(({ tab, icon }) => (
            <button
              key={tab}
              onClick={() => handleTabChange(tab)}
              className={`whitespace-nowrap py-4 px-1 border-b-2 font-medium text-sm capitalize ${
                activeTab === tab
                  ? "border-white text-white"
                  : "border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300"
              }`}
            >
              <div className="flex items-center gap-2">
                {icon}
                <span className="font-semibold">{tab}</span>
              </div>
            </button>
          ))}
        </nav>
      </div>

      <div className="p-4 rounded-md">
        {activeTab === "Code" && (
          <>
            {/* Code Editor */}
            <CodeEditor
              code={code}
              type="code"
              language={language}
              onChange={setCode}
            />
          </>
        )}

        {activeTab === "Input" && (
          <>
            {/* Code Editor */}
            <CodeEditor
              code={code}
              type="input"
              language={language}
              onChange={setInput}
            />
          </>
        )}

        {activeTab === "Output" && (
          <>
            {/* Code Editor */}
            <CodeEditor
              code={code}
              type="output"
              language={language}
              onChange={setOutput}
            />
          </>
        )}

        <div className="flex absolute sm:relative bottom-0 right-10 w-[80px] sm:w-full mt-4">
          <Button
            color="bg-white text-zinc-800 mt-4"
            onClick={() => runCode()}
          >
            <span className='font-semibold items-center justify-center flex gap-2'> <FaArrowUp/> Run</span>
          </Button>
        </div>
      </div>
    </>
  );
}

export default Home