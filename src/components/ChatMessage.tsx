"use client";
import { User, Bot } from "lucide-react";
import type { ChatMsg } from "../types/chat";
import { formatTime } from "../utils/chatUtils";

type ChatMessageProps = {
  darkMode: boolean;
  message: ChatMsg;
  timeFormatter?: (date: Date | string) => string;
};

const ChatMessage = ({ darkMode, message, timeFormatter = formatTime }: ChatMessageProps) => {
  const isUser = message.sender === "user";

  return (
    <div className={`flex ${isUser ? "justify-end" : "justify-start"} mb-3`}>
      <div
        className={`flex gap-3 max-w-[80%] md:max-w-[70%] rounded-3xl px-5 py-3 shadow-md ${
          isUser
            ? "bg-linear-to-r from-indigo-600 to-purple-600 text-white"
            : darkMode
            ? "bg-gray-800 text-gray-100 border border-gray-700"
            : "bg-white text-gray-800"
        }`}
      >
        <div
          className={`shrink-0 mt-1 ${
            isUser ? "opacity-90" : darkMode ? "text-indigo-300" : "text-indigo-600"
          }`}
        >
          {isUser ? <User className="h-5 w-5" /> : <Bot className="h-5 w-5" />}
        </div>

        <div className="flex-1">
          <div className="mb-1 flex justify-between items-center">
            <span className="font-medium">{isUser ? "You" : "AI..."}</span>
            <span className={`text-xs pl-10 ${isUser ? "opacity-80" : darkMode ? "text-gray-400" : "text-gray-500"}`}>
              {timeFormatter(message.timestamp)}
            </span>
          </div>
          <p className="text-sm md:text-base whitespace-pre-wrap wrap-break-words leading-relaxed">
            {message.text}
          </p>
        </div>
      </div>
    </div>
  );
};

export default ChatMessage;
