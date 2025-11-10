// src/components/ChatInput.tsx
"use client";
import * as React from "react";
import { Send } from "lucide-react";

type ChatInputProps = {
  darkMode: boolean;
  input: string;
  setInput: (v: string) => void;
  loading: boolean;
  handleSendMessage: () => void;
};

const ChatInput = ({
  darkMode,
  input,
  setInput,
  loading,
  handleSendMessage,
}: ChatInputProps) => {
  const onChange = (e: React.ChangeEvent<HTMLInputElement>) =>
    setInput(e.target.value);

  const onKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter" && input.trim() && !loading) handleSendMessage();
  };

  return (
    <div
      className={`border-t ${
        darkMode ? "bg-gray-900 border-gray-800" : "bg-white border-gray-200"
      }`}
    >
      <div className="max-w-5xl mx-auto p-4 flex gap-2">
        <input
          className={`flex-1 rounded-xl px-4 py-3 outline-none ${
            darkMode
              ? "bg-gray-800 text-white placeholder-gray-400"
              : "bg-gray-100 text-black"
          }`}
          placeholder="Type your message..."
          value={input}
          onChange={onChange}
          onKeyDown={onKeyDown}
        />
        <button
          onClick={handleSendMessage}
          disabled={!input.trim() || loading}
          className={`rounded-xl px-4 py-3 font-medium ${
            loading || !input.trim()
              ? "opacity-60 cursor-not-allowed"
              : "hover:opacity-90"
          } ${darkMode ? "bg-indigo-600 text-white" : "bg-indigo-600 text-white"}`}
          aria-label="Send message"
        >
          <span className="hidden sm:inline mr-2">Send</span>
          <Send className="inline-block h-4 w-4 align-middle" />
        </button>
      </div>
    </div>
  );
};

export default ChatInput;
