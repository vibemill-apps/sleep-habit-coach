"use client";

import { useState, useRef, useEffect, useCallback } from "react";
import Header from "@/lib/components/Header";
import ChatBubble from "@/lib/components/ChatBubble";
import TypingIndicator from "@/lib/components/TypingIndicator";
import { SYSTEM_PROMPT, STARTER_MESSAGES, SUGGESTED_PROMPTS, Message } from "@/lib/data";

declare global {
  interface Window {
    puter: any;
  }
}

export default function Home() {
  const [messages, setMessages] = useState<Message[]>([...STARTER_MESSAGES]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [puterReady, setPuterReady] = useState(false);
  const chatEndRef = useRef<HTMLDivElement>(null);

  // Load Puter.js script
  useEffect(() => {
    const script = document.createElement("script");
    script.src = "https://js.puter.com/v2/";
    script.onload = () => setPuterReady(true);
    script.onerror = () => setPuterReady(false);
    document.body.appendChild(script);
    return () => { document.body.removeChild(script); };
  }, []);

  // Auto-scroll to bottom
  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isLoading]);

  const sendMessage = useCallback(async (text: string) => {
    if (!text.trim() || isLoading) return;
    const userMessage: Message = { role: "user", content: text.trim() };
    setMessages((prev) => [...prev, userMessage]);
    setInput("");
    setIsLoading(true);

    try {
      if (!puterReady) throw new Error("Puter not loaded");
      // Build conversation history with system prompt
      const conversation = [
        { role: "system", content: SYSTEM_PROMPT },
        ...messages.map(m => ({ role: m.role, content: m.content })),
        { role: "user", content: text.trim() }
      ];
      const reply = await window.puter.ai.chat(conversation);
      const assistantMessage: Message = { role: "assistant", content: reply };
      setMessages((prev) => [...prev, assistantMessage]);
    } catch (err) {
      console.error("AI call failed:", err);
      const errorMessage: Message = { role: "assistant", content: "Sorry, something went wrong. Try again." };
      setMessages((prev) => [...prev, errorMessage]);
    } finally {
      setIsLoading(false);
    }
  }, [messages, isLoading, puterReady]);

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      sendMessage(input);
    }
  };

  const clearChat = () => {
    setMessages([...STARTER_MESSAGES]);
  };

  return (
    <div className="flex flex-col h-screen bg-gradient-to-b from-slate-900 to-slate-800 text-white">
      <Header onClear={clearChat} />

      <div className="flex-1 overflow-y-auto px-3 py-6 space-y-4">
        {messages.map((msg, idx) => (
          <ChatBubble key={idx} message={msg} />
        ))}
        {isLoading && <TypingIndicator />}
        <div ref={chatEndRef} />
      </div>

      <div className="border-t border-slate-600 bg-slate-800/80 backdrop-blur">
        {/* Suggested prompts */}
        <div className="flex gap-2 px-4 py-2 overflow-x-auto">
          {SUGGESTED_PROMPTS.map((prompt, idx) => (
            <button
              key={idx}
              onClick={() => sendMessage(prompt)}
              className="shrink-0 px-3 py-1.5 text-sm bg-slate-700 hover:bg-slate-600 rounded-full transition"
            >
              {prompt}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-2 px-4 py-3">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Tell me about your sleep..."
            className="flex-1 bg-slate-700 text-white placeholder-slate-400 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500"
            disabled={isLoading}
          />
          <button
            onClick={() => sendMessage(input)}
            disabled={!input.trim() || isLoading}
            className="px-5 py-3 bg-blue-600 hover:bg-blue-500 disabled:bg-slate-600 disabled:cursor-not-allowed rounded-xl font-semibold transition"
          >
            Send
          </button>
        </div>
      </div>
    </div>
  );
}
