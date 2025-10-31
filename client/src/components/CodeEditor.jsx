import React from "react";

const CodeEditor = ({ code, language, onChange }) => {
  const getPlaceholder = () => {
    switch (language) {
      case "javascript":
        return "// Write your JavaScript code here...";
      case "php":
        return "<?php\n// Write your PHP code here...";
      default:
        return "Write your code here...";
    }
  };

  return (
    <div className="code-editor-section">
      <div className="section-header">
        <h3>
          <i className="icon">📝</i>
          Code Editor ({language.toUpperCase()})
        </h3>
      </div>
      <textarea
        className="code-editor"
        value={code}
        onChange={(e) => onChange(e.target.value)}
        placeholder={getPlaceholder()}
        spellCheck="false"
      />
    </div>
  );
};

export default CodeEditor;
