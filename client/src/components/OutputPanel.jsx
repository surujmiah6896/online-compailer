import React from "react";

const OutputPanel = ({ output, error, loading }) => {
  return (
    <div className="output-section">
      <div className="section-header">
        <h3>
          <i className="icon">📤</i>
          Output
        </h3>
      </div>
      <div className="output-panel">
        {loading && <div className="loading">Executing code on server...</div>}
        {error && (
          <div className="error-output">
            <strong>Error:</strong> {error}
          </div>
        )}
        {output && !loading && <pre className="success-output">{output}</pre>}
        {!output && !error && !loading && (
          <div className="no-output">
            Output will be displayed here after code execution
          </div>
        )}
      </div>
    </div>
  );
};

export default OutputPanel;
