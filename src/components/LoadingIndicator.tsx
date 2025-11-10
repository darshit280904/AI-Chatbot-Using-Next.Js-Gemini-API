"use client";
import { Bot } from "lucide-react";

type LoadingIndicatorProps = {
  darkMode: boolean;
};

const LoadingIndicator = ({ darkMode }: LoadingIndicatorProps) => {
  return (
    <div className="flex justify-start">
      <div
        className={`flex items-center gap-3 max-w-[80%] md:max-w-[70%] rounded-2xl px-5 py-3 shadow-md ${
          darkMode
            ? "bg-gray-800 text-gray-100 border border-gray-700"
            : "bg-white text-gray-800"
        }`}
      >
        <Bot className={`h-5 w-5 ${darkMode ? "text-indigo-300" : "text-indigo-600"}`} />
        <div className="flex items-center gap-1">
          <span
            className={` rounded-full animate-bounce ${
              darkMode ? "bg-gray-300 w-3 h-5" : "bg-indigo-500 w-3 h-3"
            }`}
            style={{ animationDelay: "0ms" }}
          />
          <span
            className={` rounded-full animate-bounce ${
              darkMode ? "bg-gray-300 w-3 h-5" : "bg-indigo-500 w-3 h-3"
            }`}
            style={{ animationDelay: "150ms" }}
          />
          <span
            className={` rounded-full animate-bounce ${
              darkMode ? "bg-gray-300 w-3 h-5" : "bg-indigo-500 w-3 h-3"
            }`}
            style={{ animationDelay: "300ms" }}
          />
        </div>
      </div>
    </div>
  );
};
export default LoadingIndicator;
