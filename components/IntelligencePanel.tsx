import React, { useState, useEffect, useRef } from 'react';
import { useLocation } from 'react-router-dom';
import { generateInsight } from '../services/geminiService';
import { Button } from './Button';
import { ChatMessage } from '../types';

interface IntelligencePanelProps {
  contextData: any;
}

export const IntelligencePanel: React.FC<IntelligencePanelProps> = ({ contextData }) => {
  const location = useLocation();
  const [messages, setMessages] = useState<ChatMessage[]>([
    { role: 'model', text: 'I am tracking your progress. Ready to assist with strategy and execution.' }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Auto-scroll to bottom
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  // Context-aware proactive messaging (simulated)
  useEffect(() => {
    const path = location.pathname;
    let contextMessage = "";

    if (path.includes('wizard')) {
      contextMessage = "You are currently building your foundational strategy. Be specific in your inputs.";
    } else if (path.includes('dashboard')) {
      contextMessage = "Reviewing your daily priorities. Your momentum is key today.";
    } else if (path.includes('crm')) {
      contextMessage = "Managing relationships is crucial. Who is your most valuable prospect right now?";
    }

    if (contextMessage) {
       // Only add if it's different from the last model message to avoid spam
       setMessages(prev => {
         const lastMsg = prev[prev.length - 1];
         if (lastMsg.role === 'model' && lastMsg.text === contextMessage) return prev;
         return [...prev, { role: 'model', text: contextMessage }];
       });
    }
  }, [location.pathname]);

  const handleSend = async () => {
    if (!input.trim()) return;

    const userMsg = input;
    setInput('');
    setMessages(prev => [...prev, { role: 'user', text: userMsg }]);
    setIsLoading(true);

    const contextString = `
      Current Page: ${location.pathname}
      App Data: ${JSON.stringify(contextData)}
    `;

    const response = await generateInsight(contextString, userMsg);
    
    setMessages(prev => [...prev, { role: 'model', text: response }]);
    setIsLoading(false);
  };

  return (
    <div className="flex flex-col h-full bg-white border-l border-stone-200 w-80 shrink-0 shadow-sm z-20">
      <div className="p-4 border-b border-stone-200 bg-stone-50">
        <h2 className="text-sm font-semibold text-stone-900 tracking-tight uppercase flex items-center gap-2">
          <span className="w-2 h-2 bg-stone-900 rounded-full animate-pulse"></span>
          Intelligence
        </h2>
        <p className="text-xs text-stone-500 mt-1">
          Reasoning engine active
        </p>
      </div>

      <div className="flex-1 overflow-y-auto p-4 space-y-4" ref={scrollRef}>
        {messages.map((msg, idx) => (
          <div key={idx} className={`flex flex-col ${msg.role === 'user' ? 'items-end' : 'items-start'}`}>
            <div className={`max-w-[90%] p-3 text-sm border ${
              msg.role === 'user' 
                ? 'bg-stone-100 border-stone-200 text-stone-800 rounded-tl-lg rounded-tr-lg rounded-bl-lg' 
                : 'bg-white border-stone-200 text-stone-700 rounded-tr-lg rounded-br-lg rounded-bl-lg shadow-sm'
            }`}>
              {msg.text}
            </div>
            <span className="text-[10px] text-stone-400 mt-1 uppercase tracking-wider">
              {msg.role === 'user' ? 'Founder' : 'AI Agent'}
            </span>
          </div>
        ))}
        {isLoading && (
           <div className="flex items-start">
             <div className="max-w-[90%] p-3 text-sm bg-white border border-stone-200 text-stone-500 rounded-tr-lg rounded-br-lg rounded-bl-lg shadow-sm italic">
               Thinking...
             </div>
           </div>
        )}
      </div>

      <div className="p-4 border-t border-stone-200 bg-white">
        <div className="relative">
          <textarea 
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter' && !e.shiftKey) {
                e.preventDefault();
                handleSend();
              }
            }}
            placeholder="Ask for strategy or next steps..."
            className="w-full p-3 pr-10 text-sm border border-stone-300 focus:border-stone-500 focus:ring-1 focus:ring-stone-500 outline-none resize-none h-20 bg-stone-50"
          />
          <button 
            onClick={handleSend}
            disabled={isLoading || !input.trim()}
            className="absolute bottom-2 right-2 p-1.5 text-stone-400 hover:text-stone-900 disabled:opacity-50 transition-colors"
          >
            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="22" y1="2" x2="11" y2="13"></line><polygon points="22 2 15 22 11 13 2 9 22 2"></polygon></svg>
          </button>
        </div>
      </div>
    </div>
  );
};