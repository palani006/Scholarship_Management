import React, { useState, useRef, useEffect } from 'react';
import api from '../services/api';
import { useNotification } from '../context/NotificationContext';
import { FiSend, FiMessageSquare, FiTrendingUp } from 'react-icons/fi';
import { motion } from 'framer-motion';

const Chatbot = () => {
  const { showToast } = useNotification();
  const [messages, setMessages] = useState([
    {
      id: 1,
      sender: 'bot',
      text: "🤖 **Scholarship Assistant:**\n\nHello! I am your AI Scholarship Assistant. I can help you find suitable scholarships, explain eligibility requirements, and guide you through application steps.\n\nTry asking me things like:\n- *What scholarships am I eligible for?*\n- *What documents do I need to upload?*\n- *How do I check my application status?*\n- *Are there scholarships for SC/ST or OBC candidates?*"
    }
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  
  const bottomRef = useRef(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, loading]);

  const handleSend = async (textToSend) => {
    const text = textToSend || input;
    if (!text.trim()) return;

    if (!textToSend) setInput('');

    // Append user message
    const userMsg = { id: Math.random().toString(), sender: 'user', text };
    setMessages((prev) => [...prev, userMsg]);
    setLoading(true);

    try {
      const res = await api.post('/ai/chat', { message: text });
      const botMsg = { id: Math.random().toString(), sender: 'bot', text: res.data.response };
      setMessages((prev) => [...prev, botMsg]);
    } catch (err) {
      showToast("Chat engine is offline, try again later", "error");
    } finally {
      setLoading(false);
    }
  };

  const samplePrompts = [
    "What scholarships am I eligible for?",
    "What documents do I need to upload?",
    "How to track application status?",
    "Show me OBC category scholarships"
  ];

  return (
    <div className="max-w-4xl mx-auto p-4 md:p-6 font-sans flex flex-col h-[calc(100vh-140px)] gap-4">
      <div>
        <h1 className="text-2xl font-extrabold text-brand-900 dark:text-white flex items-center gap-2"><FiMessageSquare className="text-blue-500" /> AI Scholarship Assistant</h1>
        <p className="text-xs text-brand-450 dark:text-brand-400 mt-1">Get immediate answers on eligibility rules and document submissions.</p>
      </div>

      {/* Chat Box */}
      <div className="flex-1 glass rounded-3xl border border-brand-200/50 dark:border-brand-800/30 p-4 md:p-6 flex flex-col justify-between overflow-hidden">
        
        {/* Messages Scroll Area */}
        <div className="flex-1 overflow-y-auto space-y-4 pr-2">
          {messages.map((m) => (
            <div 
              key={m.id}
              className={`flex ${m.sender === 'user' ? 'justify-end' : 'justify-start'}`}
            >
              <div 
                className={`max-w-[85%] p-4 rounded-2xl text-sm leading-relaxed whitespace-pre-wrap ${m.sender === 'user' ? 'bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-tr-none shadow-md shadow-indigo-500/10' : 'bg-brand-100/50 dark:bg-brand-900/40 text-brand-800 dark:text-brand-200 border border-brand-200/20 dark:border-brand-800/35 rounded-tl-none'}`}
              >
                {m.text}
              </div>
            </div>
          ))}
          {loading && (
            <div className="flex justify-start">
              <div className="p-4 bg-brand-100/50 dark:bg-brand-900/40 border border-brand-200/20 dark:border-brand-800/35 rounded-2xl rounded-tl-none flex gap-1 items-center">
                <span className="w-2 h-2 bg-brand-400 rounded-full animate-bounce"></span>
                <span className="w-2 h-2 bg-brand-400 rounded-full animate-bounce [animation-delay:0.2s]"></span>
                <span className="w-2 h-2 bg-brand-400 rounded-full animate-bounce [animation-delay:0.4s]"></span>
              </div>
            </div>
          )}
          <div ref={bottomRef}></div>
        </div>

        {/* Dynamic prompts pills */}
        <div className="py-4 border-t border-brand-200/50 dark:border-brand-800/30 flex flex-wrap gap-2">
          {samplePrompts.map((p) => (
            <button
              key={p}
              onClick={() => handleSend(p)}
              className="text-[10px] sm:text-xs px-3 py-1.5 rounded-full bg-brand-100/60 hover:bg-brand-200/60 dark:bg-brand-800/40 dark:hover:bg-brand-700/55 text-brand-600 dark:text-brand-300 font-semibold border border-brand-200/30 dark:border-brand-800/20 flex items-center gap-1 transition-all"
            >
              <FiTrendingUp className="w-3.5 h-3.5" /> {p}
            </button>
          ))}
        </div>

        {/* Input Bar */}
        <div className="flex gap-2">
          <input
            type="text"
            placeholder="Type your eligibility question or ask about deadlines..."
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleSend()}
            className="flex-1 px-4 py-3.5 rounded-xl border border-brand-200 dark:border-brand-800 bg-transparent text-sm outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 dark:text-white"
          />
          <button
            onClick={() => handleSend()}
            className="px-5 py-3.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-semibold flex items-center justify-center shadow-lg shadow-indigo-500/10 hover:shadow-indigo-500/20 transition-all"
          >
            <FiSend className="w-5 h-5" />
          </button>
        </div>

      </div>
    </div>
  );
};

export default Chatbot;
