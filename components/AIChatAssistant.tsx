'use client';

import React, { useState, useRef, useEffect } from 'react';
import { Sparkles, X, Send, Bot, User, ArrowUpRight } from 'lucide-react';

export interface Message {
  role: 'user' | 'assistant';
  content: string;
}

export default function AIChatAssistant() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      role: 'assistant',
      content: `Hello! I'm your AI Career Coach. 🧠 I have audited your experiences.\n\nWould you like me to optimize a bullet point using the Google XYZ formula, find missing keywords, or practice an interview question?`
    }
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isOpen]);

  const handleSend = async (textToSend?: string) => {
    const text = textToSend || input;
    if (!text.trim()) return;

    if (!textToSend) setInput('');
    setMessages(prev => [...prev, { role: 'user', content: text }]);
    setLoading(true);

    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: text,
          messages: messages.slice(-5) // Send short history
        })
      });

      const data = await response.json();
      if (data.content) {
        setMessages(prev => [...prev, { role: 'assistant', content: data.content }]);
      } else {
        setMessages(prev => [...prev, { role: 'assistant', content: "I'm sorry, I'm having trouble analyzing your request. Please try again!" }]);
      }
    } catch (e) {
      setMessages(prev => [...prev, { role: 'assistant', content: "Network error. Please make sure you have internet connectivity or try again later!" }]);
    } finally {
      setLoading(false);
    }
  };

  const handleShortcutClick = (shortcutText: string) => {
    handleSend(shortcutText);
  };

  const shortcuts = [
    'Optimize bullet point (Google XYZ)',
    'Generate Cover Letter',
    'Airbnb Skill Gap Keywords',
    '3 Interview Prep Questions'
  ];

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end">
      {/* Expanded chat window */}
      {isOpen && (
        <div className="
          w-80 sm:w-96 h-[480px] mb-4 glass-card rounded-2xl shadow-2xl flex flex-col 
          border border-[#c7c4d8]/40 bg-white/95 dark:bg-slate-900/95 overflow-hidden
          animate-in fade-in slide-in-from-bottom-6 duration-300
        ">
          {/* Header */}
          <div className="px-4 py-3 bg-[#4f46e5] text-white flex justify-between items-center">
            <div className="flex items-center space-x-2.5">
              <div className="w-8 h-8 rounded-full bg-white/20 flex items-center justify-center">
                <Sparkles className="w-4.5 h-4.5 text-white" />
              </div>
              <div>
                <h4 className="text-xs font-bold uppercase tracking-wider">AI Career Coach</h4>
                <p className="text-[10px] text-white/80 flex items-center gap-1">
                  <span className="w-1.5 h-1.5 bg-emerald-400 rounded-full animate-pulse" />
                  Active Coach Engine v4.2
                </p>
              </div>
            </div>
            <button 
              onClick={() => setIsOpen(false)}
              className="text-white/80 hover:text-white transition-colors"
            >
              <X className="w-4.5 h-4.5" />
            </button>
          </div>

          {/* Messages */}
          <div 
            ref={scrollRef}
            className="flex-1 p-4 overflow-y-auto space-y-3.5 bg-[#f8f9ff]/50 dark:bg-slate-950/20"
          >
            {messages.map((m, idx) => {
              const isAssistant = m.role === 'assistant';
              return (
                <div key={idx} className={`flex ${isAssistant ? 'justify-start' : 'justify-end'} items-start gap-2.5`}>
                  {isAssistant && (
                    <div className="w-7 h-7 rounded-full bg-indigo-100 dark:bg-indigo-900/40 text-indigo-700 flex items-center justify-center shrink-0">
                      <Bot className="w-4 h-4" />
                    </div>
                  )}
                  <div className={`
                    max-w-[75%] p-3 rounded-2xl text-xs leading-relaxed whitespace-pre-wrap
                    ${isAssistant 
                      ? 'bg-white dark:bg-slate-800 text-[#0b1c30] dark:text-[#f8f9ff] rounded-tl-none shadow-sm border border-[#c7c4d8]/20 dark:border-white/5' 
                      : 'bg-[#3525cd] text-white rounded-tr-none shadow-md'
                    }
                  `}>
                    {m.content}
                  </div>
                  {!isAssistant && (
                    <div className="w-7 h-7 rounded-full bg-indigo-600 text-white flex items-center justify-center shrink-0">
                      <User className="w-4 h-4" />
                    </div>
                  )}
                </div>
              );
            })}
            
            {loading && (
              <div className="flex justify-start items-center gap-2.5">
                <div className="w-7 h-7 rounded-full bg-indigo-100 dark:bg-indigo-900/40 text-indigo-700 flex items-center justify-center shrink-0">
                  <Bot className="w-4 h-4" />
                </div>
                <div className="bg-white dark:bg-slate-800 text-[#777587] p-3 rounded-2xl rounded-tl-none border border-[#c7c4d8]/20 text-xs shadow-sm flex gap-1 items-center">
                  <span className="w-1.5 h-1.5 bg-[#464555] dark:bg-white rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
                  <span className="w-1.5 h-1.5 bg-[#464555] dark:bg-white rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
                  <span className="w-1.5 h-1.5 bg-[#464555] dark:bg-white rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
                </div>
              </div>
            )}
          </div>

          {/* Shortcut Chips */}
          {messages.length === 1 && !loading && (
            <div className="px-4 py-2 border-t border-[#c7c4d8]/10 dark:border-white/5 bg-white/40 dark:bg-slate-900/40 flex flex-wrap gap-1.5 max-h-24 overflow-y-auto">
              {shortcuts.map(sh => (
                <button
                  key={sh}
                  onClick={() => handleShortcutClick(sh)}
                  className="
                    px-2.5 py-1 text-[10px] bg-[#eff4ff] dark:bg-slate-800 text-[#3525cd] dark:text-cyan-400 
                    border border-[#c7c4d8]/25 rounded-full hover:bg-indigo-50 dark:hover:bg-slate-700/60 
                    transition-all flex items-center gap-1 font-semibold
                  "
                >
                  {sh}
                  <ArrowUpRight className="w-2.5 h-2.5" />
                </button>
              ))}
            </div>
          )}

          {/* Input field */}
          <form 
            onSubmit={(e) => { e.preventDefault(); handleSend(); }}
            className="p-3 border-t border-[#c7c4d8]/20 dark:border-white/5 bg-white dark:bg-slate-900 flex gap-2 items-center"
          >
            <input 
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask career coach..."
              className="
                flex-1 px-3 py-2 bg-[#eff4ff] dark:bg-slate-800 border-none rounded-xl 
                text-xs text-[#0b1c30] dark:text-[#f8f9ff] focus:ring-2 focus:ring-[#3525cd]/20 transition-all
              "
              disabled={loading}
            />
            <button 
              type="submit"
              className="
                p-2 bg-[#3525cd] text-white rounded-xl hover:scale-105 active:scale-95 
                disabled:opacity-50 transition-all shadow-md shadow-indigo-500/20
              "
              disabled={loading || !input.trim()}
            >
              <Send className="w-4 h-4" />
            </button>
          </form>
        </div>
      )}

      {/* Floating button */}
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className="
          h-16 w-16 bg-[#3525cd] rounded-full shadow-2xl flex items-center justify-center text-white 
          hover:scale-105 transition-transform active:scale-95 group overflow-hidden relative
        "
      >
        <div className="absolute inset-0 bg-gradient-to-tr from-[#3525cd] to-[#06b6d4] opacity-0 group-hover:opacity-100 transition-opacity" />
        <Sparkles className="w-7 h-7 relative z-10 animate-pulse text-white" />
        <div className="absolute -top-1.5 -right-1.5 h-5 w-5 bg-gradient-to-tr from-[#7e3000] to-orange-500 rounded-full border-4 border-[#f8f9ff] dark:border-slate-900" />
      </button>
    </div>
  );
}
