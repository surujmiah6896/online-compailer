import React from "react";

const CodeEditor = ({ code, language, onChange }) => {
  return (
    <div className="code-editor-section">
      <div className="section-header">
        <h3>Code Editor ({language})</h3>
      </div>
      <textarea
        className="code-editor"
        value={code}
        onChange={(e) => onChange(e.target.value)}
        placeholder={`Write your ${language} code here...`}
        style={{
          width: "100%",
          height: "400px",
          padding: "20px",
          fontFamily: "monospace",
          fontSize: "14px",
        }}
      />
    </div>
  );
};

export default CodeEditor;
