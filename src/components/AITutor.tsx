import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Sparkles, 
  X, 
  Send, 
  MessageSquare, 
  RotateCcw, 
  HelpCircle, 
  GraduationCap, 
  ChevronDown,
  ArrowRight
} from 'lucide-react';

interface TutorMessage {
  sender: 'student' | 'tutor';
  text: string;
  timestamp: string;
}

export default function AITutor() {
  const [isOpen, setIsOpen] = useState(false);
  const [inputText, setInputText] = useState('');
  const [messages, setMessages] = useState<TutorMessage[]>([]);
  const [loading, setLoading] = useState(false);
  const [showTooltip, setShowTooltip] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Load chat history from localStorage
  useEffect(() => {
    try {
      const stored = window.localStorage.getItem('phms_tutor_chat_history');
      if (stored) {
        setMessages(JSON.parse(stored));
      } else {
        const welcome: TutorMessage = {
          sender: 'tutor',
          text: "Hello! I am your Academy AI Scholar. I'm here to answer study questions, explain Swiss hospitality standards, and provide feedback on luxury hotel, fine dining, or events operations. What would you like to explore today?",
          timestamp: new Date().toISOString()
        };
        setMessages([welcome]);
      }
    } catch (e) {
      console.error(e);
    }
  }, []);

  // Persist chat history
  const saveMessages = (newMsgs: TutorMessage[]) => {
    setMessages(newMsgs);
    try {
      window.localStorage.setItem('phms_tutor_chat_history', JSON.stringify(newMsgs));
    } catch (e) {
      console.error(e);
    }
  };

  // Scroll to bottom
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isOpen]);

  // Show welcome tooltip occasionally
  useEffect(() => {
    const timer = setTimeout(() => {
      if (!isOpen) {
        setShowTooltip(true);
      }
    }, 4000);
    return () => clearTimeout(timer);
  }, [isOpen]);

  const handleSendMessage = async (textToSend: string) => {
    if (!textToSend.trim() || loading) return;

    const studentMsg: TutorMessage = {
      sender: 'student',
      text: textToSend,
      timestamp: new Date().toISOString()
    };

    const updatedMessages = [...messages, studentMsg];
    saveMessages(updatedMessages);
    setInputText('');
    setLoading(true);

    try {
      const response = await fetch('/api/ai-tutor/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ messages: updatedMessages })
      });

      if (!response.ok) {
        throw new Error('API request failed');
      }

      const data = await response.json();
      const tutorMsg: TutorMessage = {
        sender: 'tutor',
        text: data.reply,
        timestamp: data.timestamp || new Date().toISOString()
      };

      saveMessages([...updatedMessages, tutorMsg]);
    } catch (error) {
      console.error(error);
      const errorMsg: TutorMessage = {
        sender: 'tutor',
        text: "My apologies, Alex. I encountered a connectivity issue with the Swiss Academic database. Please try again in a moment!",
        timestamp: new Date().toISOString()
      };
      saveMessages([...updatedMessages, errorMsg]);
    } finally {
      setLoading(false);
    }
  };

  const handleSendMessageRef = useRef(handleSendMessage);
  useEffect(() => {
    handleSendMessageRef.current = handleSendMessage;
  }, [handleSendMessage]);

  useEffect(() => {
    const handleTrigger = (e: Event) => {
      const customEvent = e as CustomEvent<{ prompt: string }>;
      if (customEvent.detail && customEvent.detail.prompt) {
        setIsOpen(true);
        // Wait a small delay to make sure UI is open
        setTimeout(() => {
          handleSendMessageRef.current(customEvent.detail.prompt);
        }, 150);
      }
    };
    window.addEventListener('phms-trigger-ai-tutor', handleTrigger);
    return () => {
      window.removeEventListener('phms-trigger-ai-tutor', handleTrigger);
    };
  }, []);

  const handleResetChat = () => {
    const welcome: TutorMessage = {
      sender: 'tutor',
      text: "Chat history has been reset. How can I assist you with your hospitality studies now?",
      timestamp: new Date().toISOString()
    };
    saveMessages([welcome]);
  };

  const suggestions = [
    "Explain Swiss service standards",
    "Give me luxury study tips",
    "Analyze hotel guest recovery",
    "How are wine pairings chosen?"
  ];

  return (
    <div className="fixed bottom-6 right-6 md:bottom-8 md:right-8 z-50 flex flex-col items-end">
      
      {/* Welcome Tooltip */}
      <AnimatePresence>
        {showTooltip && !isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 10, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.9 }}
            className="bg-[#5A5A40] text-white text-[11px] font-medium px-3.5 py-2 rounded-xl shadow-lg mb-3 mr-1 relative max-w-xs text-right border border-[#7A7A5A] flex items-center gap-2"
          >
            <Sparkles className="w-3.5 h-3.5 text-[#D4A373] shrink-0" />
            <span>Need study help or feedback? Ask me!</span>
            <button 
              onClick={() => setShowTooltip(false)}
              className="text-white/70 hover:text-white cursor-pointer ml-1"
            >
              <X className="w-3 h-3" />
            </button>
            {/* Tooltip triangle */}
            <div className="absolute right-5 -bottom-1 w-2.5 h-2.5 bg-[#5A5A40] rotate-45 border-r border-b border-[#7A7A5A]/50"></div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Floating Chat Window */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 25, scale: 0.93 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            transition={{ duration: 0.22, ease: "easeOut" }}
            className="bg-white border border-[#E6E1D6] rounded-2xl shadow-2xl w-[350px] sm:w-[380px] h-[520px] max-h-[80vh] flex flex-col mb-4 overflow-hidden"
          >
            {/* Header */}
            <div className="bg-[#5A5A40] text-white p-4 flex items-center justify-between border-b border-[#4A4A33]">
              <div className="flex items-center gap-2.5">
                <div className="relative w-8 h-8 rounded-full bg-[#FDFBF7] flex items-center justify-center border border-[#7A7A5A]">
                  <GraduationCap className="w-4.5 h-4.5 text-[#5A5A40]" />
                  <span className="absolute bottom-0 right-0 w-2 h-2 bg-emerald-500 rounded-full border border-[#5A5A40]"></span>
                </div>
                <div>
                  <h3 className="text-xs font-bold tracking-wide uppercase flex items-center gap-1">
                    Academy AI Scholar
                  </h3>
                  <p className="text-[10px] text-white/70 font-medium">Global Hospitality Tutor</p>
                </div>
              </div>
              
              <div className="flex items-center gap-1.5">
                <button
                  onClick={handleResetChat}
                  title="Reset Discussion"
                  className="p-1.5 rounded-lg hover:bg-white/15 text-white/80 hover:text-white cursor-pointer transition-all"
                >
                  <RotateCcw className="w-4 h-4" />
                </button>
                <button
                  onClick={() => setIsOpen(false)}
                  className="p-1.5 rounded-lg hover:bg-white/15 text-white/80 hover:text-white cursor-pointer transition-all"
                >
                  <X className="w-4.5 h-4.5" />
                </button>
              </div>
            </div>

            {/* Messages Body */}
            <div className="flex-1 overflow-y-auto p-4 bg-[#FDFBF7] space-y-3.5 scrollbar-thin">
              {messages.map((msg, idx) => (
                <div 
                  key={idx}
                  className={`flex ${msg.sender === 'student' ? 'justify-end' : 'justify-start'}`}
                >
                  <div className={`max-w-[85%] rounded-2xl p-3 text-xs leading-relaxed border shadow-xs ${
                    msg.sender === 'student'
                      ? 'bg-[#5A5A40] text-white border-[#4A4A33] rounded-br-none'
                      : 'bg-white text-[#2D2D2A] border-[#E6E1D6] rounded-bl-none'
                  }`}>
                    {/* Prefix label if tutor */}
                    {msg.sender === 'tutor' && (
                      <span className="text-[9px] font-bold text-[#D4A373] tracking-widest uppercase block mb-1">
                        Professor AI Scholar
                      </span>
                    )}
                    <p className="whitespace-pre-wrap">{msg.text}</p>
                    <span className={`text-[8px] mt-1 block text-right font-mono ${
                      msg.sender === 'student' ? 'text-white/60' : 'text-[#7C7A72]'
                    }`}>
                      {new Date(msg.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                    </span>
                  </div>
                </div>
              ))}

              {/* Typing Loader */}
              {loading && (
                <div className="flex justify-start">
                  <div className="bg-white text-[#2D2D2A] border border-[#E6E1D6] rounded-2xl rounded-bl-none p-3 max-w-[85%] shadow-xs flex items-center gap-2">
                    <span className="text-[9px] font-bold text-[#D4A373] tracking-widest uppercase">Scholar is thinking</span>
                    <span className="flex gap-1 items-center py-1">
                      <span className="w-1.5 h-1.5 bg-[#D4A373] rounded-full animate-bounce" style={{ animationDelay: '0ms' }}></span>
                      <span className="w-1.5 h-1.5 bg-[#D4A373] rounded-full animate-bounce" style={{ animationDelay: '150ms' }}></span>
                      <span className="w-1.5 h-1.5 bg-[#D4A373] rounded-full animate-bounce" style={{ animationDelay: '300ms' }}></span>
                    </span>
                  </div>
                </div>
              )}
              <div ref={messagesEndRef} />
            </div>

            {/* Suggestions list when empty or as guides */}
            <div className="px-4 py-2 bg-white border-t border-[#E6E1D6]/40 flex gap-2 overflow-x-auto scrollbar-none shrink-0">
              {suggestions.map((s, idx) => (
                <button
                  key={idx}
                  onClick={() => handleSendMessage(s)}
                  className="text-[10px] bg-[#F5F5F0] text-[#5A5A40] hover:bg-[#E6E1D6] border border-[#E6E1D6] px-2.5 py-1 rounded-full whitespace-nowrap cursor-pointer transition-all font-medium"
                >
                  {s}
                </button>
              ))}
            </div>

            {/* Footer Input */}
            <form 
              onSubmit={(e) => {
                e.preventDefault();
                handleSendMessage(inputText);
              }}
              className="p-3 border-t border-[#E6E1D6] bg-white flex gap-2"
            >
              <input
                type="text"
                value={inputText}
                onChange={(e) => setInputText(e.target.value)}
                placeholder="Ask for feedback or study discussion..."
                className="flex-1 text-xs border border-[#E6E1D6] rounded-xl px-3 py-2 bg-[#FDFBF7] text-[#2D2D2A] focus:outline-none focus:ring-1 focus:ring-[#5A5A40]"
              />
              <button
                type="submit"
                disabled={!inputText.trim() || loading}
                className="bg-[#D4A373] hover:bg-[#C39262] disabled:opacity-50 text-white rounded-xl p-2 cursor-pointer transition-all shadow-xs"
              >
                <Send className="w-4 h-4" />
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main floating action button */}
      <motion.button
        id="btn-floating-ai-tutor"
        whileHover={{ scale: 1.08 }}
        whileTap={{ scale: 0.95 }}
        onClick={() => {
          setIsOpen(!isOpen);
          setShowTooltip(false);
        }}
        className={`w-14 h-14 rounded-full flex items-center justify-center shadow-xl cursor-pointer transition-all border ${
          isOpen 
            ? 'bg-white text-[#5A5A40] border-[#E6E1D6]' 
            : 'bg-[#5A5A40] text-white border-[#4A4A33] hover:bg-[#4A4A33]'
        }`}
      >
        {isOpen ? (
          <ChevronDown className="w-6 h-6" />
        ) : (
          <div className="relative">
            <GraduationCap className="w-6 h-6" />
            <span className="absolute -top-1.5 -right-1.5 flex h-3 w-3">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#D4A373] opacity-75"></span>
              <span className="relative inline-flex rounded-full h-3 w-3 bg-[#D4A373]"></span>
            </span>
          </div>
        )}
      </motion.button>

    </div>
  );
}
