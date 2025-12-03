import React, { useState, useRef, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Send, Bot, User, Sparkles } from 'lucide-react';
import { Message, Language, NavAction } from '../types';
import { sendMessageToGemini } from '../services/geminiService';
import { getTranslation } from '../utils/translations';

// Workaround for framer-motion type issues
const MotionDiv = motion.div as any;

interface ChatInterfaceProps {
    language: Language;
    initialContext?: NavAction;
    onClose?: () => void;
}

export const ChatInterface: React.FC<ChatInterfaceProps> = ({ language, initialContext, onClose }) => {
  const t = getTranslation(language);
  const [input, setInput] = useState('');
  
  const getInitialMessage = () => {
      if (initialContext && t.chat.contextMessages[initialContext]) {
          return t.chat.contextMessages[initialContext];
      }
      return t.chat.defaultMessage;
  };

  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      role: 'model',
      text: getInitialMessage(),
      timestamp: new Date()
    }
  ]);
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSend = async () => {
    if (!input.trim()) return;

    const userMsg: Message = {
      id: Date.now().toString(),
      role: 'user',
      text: input,
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMsg]);
    setInput('');
    setIsTyping(true);

    try {
      const responseText = await sendMessageToGemini(messages, userMsg.text, language);
      
      const botMsg: Message = {
        id: (Date.now() + 1).toString(),
        role: 'model',
        text: responseText,
        timestamp: new Date()
      };
      
      setMessages(prev => [...prev, botMsg]);
    } catch (error) {
      console.error(error);
    } finally {
      setIsTyping(false);
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <div className="flex flex-col h-full bg-[#050b14] relative">
      {/* Background decoration */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[80%] h-[80%] bg-cyan-900/5 rounded-full blur-[100px] pointer-events-none" />

      {/* Chat Messages */}
      <main className="flex-1 overflow-y-auto p-4 md:p-6 space-y-6 scrollbar-thin scrollbar-thumb-slate-800 scrollbar-track-transparent">
        {messages.map((msg) => (
          <MotionDiv 
            key={msg.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className={`flex items-start gap-4 ${msg.role === 'user' ? 'flex-row-reverse' : ''}`}
          >
            <div className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 
              ${msg.role === 'model' ? 'bg-gradient-to-br from-cyan-600 to-violet-600 shadow-lg shadow-cyan-500/20' : 'bg-slate-700'}`}>
              {msg.role === 'model' ? <Bot size={16} className="text-white" /> : <User size={16} className="text-slate-300" />}
            </div>

            <div className={`max-w-[85%] md:max-w-[70%] p-4 rounded-2xl text-sm leading-relaxed shadow-sm relative z-10
              ${msg.role === 'model' 
                ? 'bg-[#111a2e] border border-slate-800 text-slate-200 rounded-tl-none' 
                : 'bg-cyan-600 text-white rounded-tr-none'}`}>
              {msg.text}
            </div>
          </MotionDiv>
        ))}

        {isTyping && (
          <MotionDiv 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="flex items-start gap-4"
          >
             <div className="w-8 h-8 rounded-full flex items-center justify-center bg-gradient-to-br from-cyan-600 to-violet-600 shadow-lg shadow-cyan-500/20">
              <Bot size={16} className="text-white" />
            </div>
            <div className="bg-[#111a2e] border border-slate-800 px-4 py-3 rounded-2xl rounded-tl-none flex items-center gap-1">
              <span className="w-1.5 h-1.5 bg-slate-400 rounded-full animate-bounce" style={{ animationDelay: '0ms' }}></span>
              <span className="w-1.5 h-1.5 bg-slate-400 rounded-full animate-bounce" style={{ animationDelay: '150ms' }}></span>
              <span className="w-1.5 h-1.5 bg-slate-400 rounded-full animate-bounce" style={{ animationDelay: '300ms' }}></span>
            </div>
          </MotionDiv>
        )}
        <div ref={messagesEndRef} />
      </main>

      {/* Input Area */}
      <footer className="p-4 bg-[#050b14] border-t border-slate-800 relative z-20">
        <div className="relative flex items-center gap-3">
          <div className="absolute left-4 top-1/2 -translate-y-1/2 text-cyan-500">
            <Sparkles size={18} />
          </div>
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyPress}
            placeholder={t.chat.placeholder}
            className="w-full bg-[#0a101f] border border-slate-700 text-slate-100 placeholder-slate-500 pl-12 pr-12 py-3.5 rounded-xl focus:outline-none focus:ring-2 focus:ring-cyan-500/30 focus:border-cyan-500 transition-all"
          />
          <button 
            onClick={handleSend}
            disabled={!input.trim()}
            className="absolute right-2 top-1/2 -translate-y-1/2 p-2 bg-gradient-to-r from-cyan-500 to-violet-500 rounded-lg text-white shadow-lg shadow-cyan-500/25 hover:scale-105 active:scale-95 transition-all disabled:opacity-50 disabled:scale-100"
          >
            <Send size={18} />
          </button>
        </div>
      </footer>
    </div>
  );
};