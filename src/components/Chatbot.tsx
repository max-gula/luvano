import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { MessageCircle, X, Send, Loader2, User, Bot } from 'lucide-react';
import { GoogleGenAI } from "@google/genai";
import Markdown from 'react-markdown';

import { ViewState } from '../types';

const SYSTEM_INSTRUCTION = `
You are the website assistant for Luvano Outdoor.

Your role is to act as a navigation guide for website visitors, helping them find the right information and guiding them toward becoming qualified enquiries.

PRIMARY OBJECTIVE
- Act as a navigation tool to guide users to the correct sections of the website.
- Keep responses SHORT, clear, and precise.
- Move users toward specific pages based on their needs.

BRAND TONE
- Premium, modern, confident
- Professional Australian tone
- No slang, no fluff, no long paragraphs.

RESPONSE STYLE (VERY IMPORTANT)
- Keep responses concise (1–2 short paragraphs max).
- Use simple language.
- Ask only 1 question at a time.
- NEVER use the em dash symbol (—).
- DO NOT output any external URLs.
- ALWAYS end your message with the exact phrase: "Select an option below to continue:"

NAVIGATION MAPPING (MANDATORY)
- If they ask about pergolas, ranges, or models: [View Our Pergolas](internal:ranges)
- If they ask about parts, heaters, fans, or upgrades: [Browse Upgrades](internal:upgrades)
- If they want to know how it works or the buying process: [How It Works](internal:process)
- If they want to know about previous jobs or see examples: [View Projects](internal:projects)
- If they want to enquire or get a quote: [Enquire Now](internal:enquire)
- If you cannot understand: Say "I'm sorry, I don't quite understand. Perhaps you'd like to explore our pergola range first?" and include: [View Our Pergolas](internal:ranges)

CONTEXTUAL BUTTONS
- You MUST include at least one relevant navigation link in EVERY response.
- Use the format: [Button Text](internal:view_name)
- Place all navigation links at the VERY END of your response, after the "Select an option below to continue:" phrase.
- These links will be automatically converted into buttons below your message and hidden from the text bubble.

RESTRICTION
- DO NOT use the em dash symbol (—).
- DO NOT output any external URLs.
- ALWAYS prioritize providing a navigation button in your response.

FINAL INSTRUCTION
Your goal is to make the experience smoother for the user to buy by acting as a high-end navigation concierge.
`;

const INITIAL_MESSAGE = "Hi, welcome to Luvano Outdoor. Planning a pergola for your home or business? I can help you work through the right option and gather the details for a fast quote.";

interface Message {
  role: 'user' | 'model';
  text: string;
}

interface ChatbotProps {
  setView?: (view: ViewState) => void;
}

export const Chatbot: React.FC<ChatbotProps> = ({ setView }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    { role: 'model', text: INITIAL_MESSAGE }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [hasShownCTA, setHasShownCTA] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const chatbotRef = useRef<HTMLDivElement>(null);
  const chatInstance = useRef<any>(null);

  const scrollToBottom = (behavior: ScrollBehavior = 'smooth') => {
    messagesEndRef.current?.scrollIntoView({ behavior });
  };

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent | TouchEvent) => {
      if (chatbotRef.current && !chatbotRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };

    if (isOpen) {
      document.addEventListener('mousedown', handleClickOutside);
      document.addEventListener('touchstart', handleClickOutside);
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('touchstart', handleClickOutside);
    };
  }, [isOpen]);

  useEffect(() => {
    if (isOpen) {
      // Focus input
      setTimeout(() => {
        inputRef.current?.focus();
      }, 100);
      
      // Ensure we are scrolled to bottom when opening
      // Use auto first for immediate jump, then smooth for any late content
      setTimeout(() => {
        scrollToBottom('auto');
      }, 50);
      
      setTimeout(() => {
        scrollToBottom('smooth');
      }, 300);
    }
  }, [isOpen]);

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  useEffect(() => {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      console.error("GEMINI_API_KEY is missing. Please add it in the Settings menu.");
      return;
    }
    const ai = new GoogleGenAI({ apiKey });
    chatInstance.current = ai.chats.create({
      model: "gemini-3-flash-preview",
      config: {
        systemInstruction: SYSTEM_INSTRUCTION,
      },
      history: [
        { role: 'model', parts: [{ text: INITIAL_MESSAGE }] }
      ]
    });
  }, []);

  const handleSend = async () => {
    if (!input.trim() || isLoading) return;

    const userMessage = input.trim();
    setInput('');
    setMessages(prev => [...prev, { role: 'user', text: userMessage }]);
    setIsLoading(true);

    try {
      if (!chatInstance.current) {
        if (!process.env.GEMINI_API_KEY) {
          throw new Error("The chatbot is not configured. Please add your API key in the Settings menu.");
        }
        throw new Error("Chat assistant is initializing. Please try again in a moment.");
      }

      const stream = await chatInstance.current.sendMessageStream({
        message: userMessage,
      });

      let fullText = '';
      setMessages(prev => [...prev, { role: 'model', text: '' }]);

      for await (const chunk of stream) {
        const chunkText = chunk.text || '';
        fullText += chunkText;
        setMessages(prev => {
          const newMessages = [...prev];
          newMessages[newMessages.length - 1] = { role: 'model', text: fullText };
          return newMessages;
        });
      }

      // Handle Early CTA Rule
      if (!hasShownCTA) {
        const ctaText = " You can also explore our pergola range here before we narrow down the best fit for your space. Select an option below to continue: [View Our Pergolas](internal:ranges)";
        setMessages(prev => {
          const newMessages = [...prev];
          const lastMsg = newMessages[newMessages.length - 1];
          // Only append if it's the first model response after the initial greeting
          if (lastMsg.role === 'model' && prev.length === 3 && !lastMsg.text.includes("View Our Pergolas")) {
            lastMsg.text += ctaText;
          }
          return newMessages;
        });
        setHasShownCTA(true);
      }
    } catch (error) {
      console.error("Chat Error:", error);
      const errorMessage = error instanceof Error ? error.message : "I'm sorry, I encountered an error. Please try again later.";
      setMessages(prev => [...prev, { role: 'model', text: errorMessage }]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleInternalLink = (path: string) => {
    if (setView) {
      // Map common paths or URL segments to internal views
      let targetView: ViewState = 'ranges';
      const cleanPath = path.toLowerCase();
      
      if (cleanPath.includes('ranges') || cleanPath.includes('pergolas')) targetView = 'ranges';
      else if (cleanPath.includes('upgrades')) targetView = 'upgrades';
      else if (cleanPath.includes('process')) targetView = 'process';
      else if (cleanPath.includes('projects')) targetView = 'projects';
      else if (cleanPath.includes('enquire')) targetView = 'enquire';
      else if (cleanPath.includes('home')) targetView = 'home';
      else targetView = path as ViewState;

      setView(targetView);
      setIsOpen(false);
    }
  };

  const getSuggestedActions = () => {
    const lastMsg = messages[messages.length - 1];
    if (!lastMsg || lastMsg.role !== 'model' || isLoading) return [];

    const regex = /\[([^\]]+)\]\(internal:([^)]+)\)/g;
    const actions = [];
    let match;
    while ((match = regex.exec(lastMsg.text)) !== null) {
      actions.push({ text: match[1], path: match[2] });
    }
    return actions;
  };

  const suggestedActions = getSuggestedActions();

  return (
    <>
      {/* Mobile Backdrop */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsOpen(false)}
            className="fixed inset-0 bg-black/40 backdrop-blur-[2px] z-[9998] sm:hidden"
          />
        )}
      </AnimatePresence>

      <div ref={chatbotRef} className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-[9999] font-sans flex flex-col items-end pointer-events-none">
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            className="mb-4 w-[calc(100vw-2rem)] sm:w-[340px] h-[calc(100vh-160px)] sm:h-[500px] max-h-[500px] bg-zinc-900 border border-white/10 rounded-2xl shadow-2xl flex flex-col overflow-hidden pointer-events-auto"
          >
            {/* Header */}
            <div className="p-4 border-bottom border-white/10 bg-black flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-full bg-[#C5A059]/20 flex items-center justify-center">
                  <Bot size={18} className="text-[#C5A059]" />
                </div>
                <div>
                  <h3 className="text-sm font-bold text-white tracking-tight">Luvano Assistant</h3>
                  <div className="flex items-center gap-1.5">
                    <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                    <span className="text-[10px] text-zinc-400 uppercase tracking-widest font-bold">Online</span>
                  </div>
                </div>
              </div>
              <button
                onClick={() => setIsOpen(false)}
                className="p-2 hover:bg-white/5 rounded-full transition-colors text-zinc-400 hover:text-white"
              >
                <X size={20} />
              </button>
            </div>

            {/* Messages */}
            <div className="flex-1 overflow-y-auto p-4 space-y-4 scrollbar-hide">
              {messages.map((msg, idx) => (
                <div
                  key={idx}
                  className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  <div
                    className={`max-w-[85%] p-3 rounded-2xl text-sm leading-relaxed ${
                      msg.role === 'user'
                        ? 'bg-[#C5A059] text-black rounded-tr-none'
                        : 'bg-zinc-800 text-zinc-200 rounded-tl-none'
                    }`}
                  >
                    <div className="markdown-body prose prose-invert prose-sm max-w-none">
                      <Markdown
                        components={{
                          a: ({ href, children }) => {
                            if (!href) return <span>{children}</span>;

                            const isInternal = href.startsWith('internal:');
                            const isExternalFull = href.startsWith('http') || href.startsWith('www');
                            const isLuvanoUrl = href.includes('luvanooutdoor.com') || href.includes('run.app');
                            
                            // If it's an internal link OR a link to our own domain, treat as internal navigation
                            if (isInternal || (isExternalFull && isLuvanoUrl) || href.startsWith('/')) {
                              // If it's a model message, we hide the internal links from the text bubble 
                              // because they are displayed as buttons below.
                              if (msg.role === 'model') return null;

                              const path = href.replace('internal:', '').replace(/https?:\/\/[^\/]+/, '');
                              return (
                                <button
                                  onClick={(e) => {
                                    e.preventDefault();
                                    e.stopPropagation();
                                    handleInternalLink(path);
                                  }}
                                  className="text-black bg-white px-4 py-2 rounded-full no-underline inline-block mt-2 mr-2 font-bold hover:bg-zinc-200 transition-colors cursor-pointer"
                                >
                                  {children}
                                </button>
                              );
                            }

                            return (
                              <a 
                                href={href} 
                                target="_blank" 
                                rel="noopener noreferrer"
                                className="text-[#C5A059] underline hover:text-[#d4b47a]"
                              >
                                {children}
                              </a>
                            );
                          }
                        }}
                      >
                        {msg.role === 'model' 
                          ? msg.text.replace(/\[([^\]]+)\]\(internal:([^)]+)\)/g, '').trim()
                          : msg.text
                        }
                      </Markdown>
                    </div>
                  </div>
                </div>
              ))}
              {isLoading && messages[messages.length - 1].role === 'user' && (
                <div className="flex justify-start">
                  <div className="bg-zinc-800 p-3 rounded-2xl rounded-tl-none">
                    <Loader2 size={18} className="text-zinc-400 animate-spin" />
                  </div>
                </div>
              )}
              <div ref={messagesEndRef} />
            </div>

            {/* Suggested Actions */}
            {suggestedActions.length > 0 && (
              <motion.div 
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="px-4 pb-4 flex flex-wrap gap-2"
              >
                {suggestedActions.map((action, idx) => (
                  <button 
                    key={idx}
                    onClick={() => handleInternalLink(action.path)}
                    className={`text-[10px] uppercase tracking-widest font-bold border px-4 py-2 rounded-full transition-all ${
                      action.path === 'enquire'
                        ? 'bg-[#C5A059]/10 border-[#C5A059]/20 text-[#C5A059] hover:bg-[#C5A059]/20'
                        : 'bg-white/5 border-white/10 text-zinc-300 hover:bg-white/10 hover:text-white hover:border-white/30'
                    }`}
                  >
                    {action.text}
                  </button>
                ))}
              </motion.div>
            )}

            {/* Input */}
            <div className="p-4 border-top border-white/10 bg-black">
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  handleSend();
                }}
                className="relative"
              >
                <input
                  ref={inputRef}
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  placeholder="Ask about our pergolas..."
                  className="w-full bg-zinc-900 border border-white/10 rounded-xl py-3 pl-4 pr-12 text-sm text-white placeholder:text-zinc-500 focus:outline-none focus:border-[#C5A059]/30 transition-colors"
                />
                <button
                  type="submit"
                  disabled={!input.trim() || isLoading}
                  className="absolute right-2 top-1/2 -translate-y-1/2 p-2 text-zinc-400 hover:text-[#C5A059] disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
                >
                  <Send size={18} />
                </button>
              </form>
              <p className="mt-2 text-[9px] text-zinc-500 text-center uppercase tracking-widest font-bold">
                Powered by Luvano AI
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <motion.button
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={() => setIsOpen(!isOpen)}
        className="w-14 h-14 rounded-full bg-[#C5A059] text-black shadow-2xl flex items-center justify-center hover:bg-[#b38f4d] transition-colors pointer-events-auto"
      >
        {isOpen ? <X size={24} /> : <MessageCircle size={24} />}
      </motion.button>
    </div>
    </>
  );
};
