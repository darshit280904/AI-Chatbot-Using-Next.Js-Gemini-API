"use client";
import { Bot, Sun, Sparkles, Moon } from "lucide-react";

type HeaderProps = {
  darkMode: boolean;
  toggleDarkMode: () => void;
};

const Header = ({ darkMode, toggleDarkMode }: HeaderProps) => {
  return (
    <header
      className={`${
        darkMode ? "bg-gray-900 text-white" : "bg-white"
      } shadow-lg py-4 px-6 border-b ${
        darkMode ? "border-gray-700" : "border-gray-200"
      }`}
    >
      <div className="flex items-center justify-between max-w-5xl mx-auto">
        <div className="flex items-center space-x-3">
          <div className="p-2 bg-linear-to-r from-purple-500 to-indigo-600 rounded-full">
            <Bot className="h-6 w-6 text-white" />
          </div>
          <h1 className={`text-2xl font-bold pl-3 ${darkMode ? 'text-white': 'text-gray-800' }`}>Chat With AI</h1>
        </div>

        <div className="flex items-center space-x-4">
          <div className="flex items-center space-x-1 px-3 py-1 rounded text-sm font-medium">
            <Sparkles
              className={`${darkMode ? "text-indigo-400" : "text-indigo-600"} h-4 w-4`}
            />
            
          </div>
          <button
            className={`p-2 rounded-full cursor-pointer ${
              darkMode ? "bg-gray-700 text-white" : "bg-indigo-100 text-indigo-700"
            }`}
            onClick={toggleDarkMode}
            aria-label="Toggle theme"
          >
            {darkMode ? <Moon /> : <Sun />}
          </button>
        </div>
      </div>
    </header>
  );
};

export default Header;
