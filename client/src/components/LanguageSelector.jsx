import React from "react";

const LanguageSelector = ({ language, onLanguageChange }) => {
  const languages = [
    { value: "javascript", label: "JavaScript", icon: "🟨" },
    { value: "php", label: "PHP", icon: "🐘" },
  ];

  return (
    <div className="language-selector">
      <label>Select Language:</label>
      <select
        value={language}
        onChange={(e) => onLanguageChange(e.target.value)}
        className="language-dropdown"
      >
        {languages.map((lang) => (
          <option key={lang.value} value={lang.value}>
            {lang.icon} {lang.label}
          </option>
        ))}
      </select>
    </div>
  );
};

export default LanguageSelector;
