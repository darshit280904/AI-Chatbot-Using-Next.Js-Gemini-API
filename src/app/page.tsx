// app/page.tsx (relevant parts only)
"use client";
import { useState } from "react";
import Header from "../components/Header";
import ChatMessage from "../components/ChatMessage";
import ChatInput from "../components/ChatInput";
import LoadingIndicator from "../components/LoadingIndicator";
import { formatTime, getRandomResponse } from "../utils/chatUtils";
import type { ChatMsg } from "../types/chat";
import { generateContentClient } from "../Services/geminiApi";

export default function Home() {
  const [darkMode, setDarkMode] = useState(true);
  const [isLoading, setIsLoading] = useState(false);
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState<ChatMsg[]>([
    { id: 1, text: "Hello, How can I help you... :)", sender: "bot", timestamp: new Date() },
  ]);

  const toggleDarkMode = () => setDarkMode(v => !v);

  const handleSendMessage = async () => {
    const text = input.trim();
    if (!text || isLoading) return;

    const userMessage: ChatMsg = {
      id: Date.now(),
      text,
      sender: "user",
      timestamp: new Date(),
    };
    setMessages(prev => [...prev, userMessage]);
    setInput("");
    setIsLoading(true);

    try {
      const reply = await generateContentClient(text); // ← REAL AI CALL
      const botMessage: ChatMsg = {
        id: Date.now() + 1,
        text: reply,
        sender: "bot",
        timestamp: new Date(),
      };
      setMessages(prev => [...prev, botMessage]);
    } catch (err) {
      setMessages(prev => [
        ...prev,
        {
          id: Date.now() + 2,
          text: getRandomResponse(),
          sender: "bot",
          timestamp: new Date(),
        },
      ]);
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className={`flex flex-col h-screen ${darkMode ? "bg-gray-900" : "bg-gray-100"}`}>
      <Header toggleDarkMode={toggleDarkMode} darkMode={darkMode} />
      <div className="flex-1 overflow-y-auto p-4 md:p-6">
        <div className="max-w-5xl mx-auto space-y-4">
          {messages.map(m => (
            <ChatMessage key={m.id} darkMode={darkMode} message={m} timeFormatter={formatTime} />
          ))}
          {isLoading && <LoadingIndicator darkMode={darkMode} />}
        </div>
      </div>
      <ChatInput
        darkMode={darkMode}
        input={input}
        setInput={setInput}
        loading={isLoading}
        handleSendMessage={handleSendMessage}
      />
    </div>
  );
}
