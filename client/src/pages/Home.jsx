import React from 'react'
import { useState } from 'react';
import { FaCode, FaFileAlt, FaTerminal } from 'react-icons/fa';

const Home = () => {
    const [activeTab, setActiveTab] = useState("Code");
    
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
              onClick={() => setActiveTab(tab)}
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
    </>
  );
}

export default Home