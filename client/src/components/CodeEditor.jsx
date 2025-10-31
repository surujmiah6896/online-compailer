import React from "react";
import { FaEdit } from "react-icons/fa";

const CodeEditor = ({ code, type, language, onChange }) => {
  return (
    <div className="w-full h-screen">
      <div className="flex flex-row items-center gap-2 mb-2">
        <FaEdit size={20} />
        <span>PHP</span>
      </div>
      <textarea
        name="code"
        value={code}
        onChange={(e) => onChange(e.target.value)}
        placeholder={type === 'code' ? `Write your ${language} code here...` : ''}
        id="code"
        className="w-full h-full border focus-visible:border-zinc-600 forced-colors:mask-b-to-zinc-600 rounded-md p-2"
      />
    </div>
  );
};

export default CodeEditor;



