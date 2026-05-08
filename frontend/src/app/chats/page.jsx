"use client";

import React, { useState, useRef, useEffect } from "react";
import { useSelector } from "react-redux";
import { useChat } from "./hooks/useChat";
import Sidebar from "./components/Sidebar";
import { Sparkles, Globe, Mic, Send, Paperclip, PanelLeft } from "lucide-react";

export default function ChatPage() {
  const { messages } = useSelector((state) => state.chat);
  const { handleSendMessage } = useChat();
  const [input, setInput] = useState("");
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const onSubmit = (e) => {
    e.preventDefault();
    if (input.trim() === "") return;
    handleSendMessage(input);
    setInput("");
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      onSubmit(e);
    }
  };

  return (
    <div className="flex h-dvh bg-[#12141A] text-gray-200 font-sans selection:bg-blue-500/30 overflow-hidden relative w-full">
      {/* Collapsible Sidebar */}
      <Sidebar
        isOpen={isSidebarOpen}
        toggleSidebar={() => setIsSidebarOpen(!isSidebarOpen)}
      />

      {/* Main Chat Area Container */}
      <div className="flex-1 flex flex-col h-full relative overflow-hidden">
        {/* Background Gradient */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-blue-500/5 rounded-full blur-[120px] pointer-events-none"></div>

        {/* Top Navigation / Header */}
        <header className="flex items-center justify-between px-6 py-4 z-10">
          <div className="flex items-center gap-3">
            {!isSidebarOpen && (
              <button
                onClick={() => setIsSidebarOpen(true)}
                className="p-1.5 rounded-lg hover:bg-white/5 text-gray-400 hover:text-gray-200 transition-all active:scale-95 duration-200 mr-1"
                title="Open sidebar"
              >
                <PanelLeft className="w-5 h-5" />
              </button>
            )}
            <div className="bg-white p-1.5 rounded-lg">
              <Sparkles className="w-5 h-5 text-[#12141A] fill-[#12141A]" />
            </div>
            <span className="font-semibold text-gray-200">Sense AI</span>
          </div>
          <div className="flex items-center gap-4">
            <button className="p-2 bg-white/5 rounded-full hover:bg-white/10 transition-colors">
              <svg
                className="w-5 h-5 text-gray-400"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
              >
                <rect x="3" y="3" width="7" height="7" rx="1" />
                <rect x="14" y="3" width="7" height="7" rx="1" />
                <rect x="14" y="14" width="7" height="7" rx="1" />
                <rect x="3" y="14" width="7" height="7" rx="1" />
              </svg>
            </button>
          </div>
        </header>

        {/* Main Chat Area */}
        <main className="flex-1 overflow-y-auto no-scrollbar w-full flex flex-col items-center px-4 z-10 pb-36">
          {messages.length === 0 ? (
            <div className="flex flex-col items-center justify-center flex-1 w-full max-w-2xl mt-10">
              <div className="bg-white p-4 rounded-3xl mb-8 shadow-lg shadow-black/20">
                <Sparkles className="w-10 h-10 text-[#12141A] fill-[#12141A]" />
              </div>
              <h1 className="text-4xl font-medium mb-4 text-center">
                Can I help you with anything?
              </h1>
              <p className="text-gray-400 text-center max-w-md leading-relaxed text-sm">
                Ready to assist you with anything you need? From answering
                questions, generation to providing recommendations. Let's get
                started!
              </p>
            </div>
          ) : (
            <div className="w-full max-w-3xl flex flex-col gap-6 py-8">
              {messages.map((msg, index) => (
                <div
                  key={index}
                  className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"}`}
                >
                  <div
                    className={`max-w-[85%] rounded-2xl px-5 py-3.5 ${
                      msg.role === "user"
                        ? "bg-[#2B2D31] text-gray-100 rounded-tr-sm shadow-md shadow-black/10"
                        : "bg-transparent text-gray-200"
                    }`}
                  >
                    {msg.role === "assistant" && (
                      <div className="flex items-center gap-2 mb-2">
                        <div className="bg-white p-1 rounded-md inline-block">
                          <Sparkles className="w-3 h-3 text-[#12141A] fill-[#12141A]" />
                        </div>
                        <span className="text-xs font-medium text-gray-400 uppercase tracking-wider">
                          Sense AI
                        </span>
                      </div>
                    )}
                    <div className="whitespace-pre-wrap leading-relaxed text-[15px]">
                      {msg.content ||
                        (msg.role === "assistant" && (
                          <span className="animate-pulse flex gap-1">
                            <span className="w-1.5 h-1.5 bg-gray-500 rounded-full"></span>
                            <span className="w-1.5 h-1.5 bg-gray-500 rounded-full"></span>
                            <span className="w-1.5 h-1.5 bg-gray-500 rounded-full"></span>
                          </span>
                        ))}
                    </div>
                  </div>
                </div>
              ))}
              <div ref={messagesEndRef} />
            </div>
          )}
        </main>

        {/* Input Area */}
        <div className="absolute bottom-0 left-0 right-0 p-6 bg-linear-to-t from-[#12141A] via-[#12141A] to-transparent z-20 flex flex-col items-center pt-10">
          <div className="w-full max-w-3xl">
            <form
              onSubmit={onSubmit}
              className="bg-[#1C1E26]/80 backdrop-blur-xl border border-white/10 rounded-4xl p-2 flex flex-col shadow-2xl transition-all focus-within:bg-[#1C1E26] focus-within:border-white/20"
            >
              <textarea
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={handleKeyDown}
                placeholder="Ask me anything..."
                className="bg-transparent text-gray-200 placeholder-gray-500 resize-none outline-none px-4 py-3 min-h-[56px] max-h-48 overflow-y-auto w-full"
                rows={1}
              />
              <div className="flex items-center justify-between px-2 pb-1 pt-2">
                <div className="flex items-center gap-1">
                  <button
                    type="button"
                    className="p-2 text-gray-400 hover:text-gray-200 hover:bg-white/5 rounded-full transition-colors"
                  >
                    <Paperclip className="w-5 h-5" />
                  </button>
                  <button
                    type="button"
                    className="p-2 text-gray-400 hover:text-gray-200 hover:bg-white/5 rounded-full transition-colors"
                  >
                    <Globe className="w-5 h-5" />
                  </button>
                  <button
                    type="button"
                    className="p-2 text-gray-400 hover:text-gray-200 hover:bg-white/5 rounded-full transition-colors"
                  >
                    <Mic className="w-5 h-5" />
                  </button>
                </div>
                <div className="flex items-center gap-3">
                  <span className="text-xs text-gray-500 hidden sm:inline-block">
                    Incognito
                  </span>
                  <div className="h-6 w-px bg-white/10 hidden sm:block"></div>
                  <button
                    type="submit"
                    disabled={!input.trim()}
                    className="bg-white text-[#12141A] p-2 rounded-full disabled:opacity-50 disabled:bg-gray-600 disabled:text-gray-400 hover:scale-105 transition-all active:scale-95"
                  >
                    <Send className="w-4 h-4 translate-x-px" />
                  </button>
                </div>
              </div>
            </form>
            <div className="text-center mt-3">
              <span className="text-[11px] text-gray-500">
                Sense AI may contain errors. We recommend checking important
                information.
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
