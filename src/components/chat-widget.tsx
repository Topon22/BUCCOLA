'use client';

import React, { useState, useRef, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MessageCircle, X, Send, Leaf, Sparkles, RotateCcw, Phone } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';

interface Message {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: Date;
}

const QUICK_REPLIES = [
  'What services do you offer?',
  'How much does landscaping cost?',
  'Do you serve my area?',
  'Book a free estimate',
];

const TYPING_MESSAGES = [
  'Thinking about your landscape...',
  'Consulting our expertise...',
  'Growing an answer...',
];

export default function ChatWidget() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [sessionId] = useState(() => `chat-${Date.now()}-${Math.random().toString(36).slice(2, 9)}`);
  const [typingMsgIndex, setTypingMsgIndex] = useState(0);
  const [hasGreeted, setHasGreeted] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  // Auto-scroll to bottom
  const scrollToBottom = useCallback(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, []);

  useEffect(() => {
    scrollToBottom();
  }, [messages, isLoading, scrollToBottom]);

  // Focus input when chat opens
  useEffect(() => {
    if (isOpen && inputRef.current) {
      setTimeout(() => inputRef.current?.focus(), 300);
    }
  }, [isOpen]);

  // Send greeting on first open
  useEffect(() => {
    if (isOpen && !hasGreeted) {
      setHasGreeted(true);
      setMessages([
        {
          id: 'greeting',
          role: 'assistant',
          content: "Hello! 👋 I'm Buccola's landscape assistant. How can I help you today? Whether you need design ideas, maintenance tips, or want to book a free estimate — I'm here for you!",
          timestamp: new Date(),
        },
      ]);
    }
  }, [isOpen, hasGreeted]);

  // Rotate typing messages
  useEffect(() => {
    if (!isLoading) return;
    const interval = setInterval(() => {
      setTypingMsgIndex((prev) => (prev + 1) % TYPING_MESSAGES.length);
    }, 2000);
    return () => clearInterval(interval);
  }, [isLoading]);

  const sendMessage = useCallback(async (messageText: string) => {
    if (!messageText.trim() || isLoading) return;

    const userMsg: Message = {
      id: `user-${Date.now()}`,
      role: 'user',
      content: messageText.trim(),
      timestamp: new Date(),
    };

    setMessages((prev) => [...prev, userMsg]);
    setInput('');
    setIsLoading(true);

    try {
      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: messageText.trim(), sessionId }),
      });

      const data = await res.json();
      const aiResponse = data.response || data.error || "I'm sorry, something went wrong. Please try again.";

      const aiMsg: Message = {
        id: `ai-${Date.now()}`,
        role: 'assistant',
        content: aiResponse,
        timestamp: new Date(),
      };

      setMessages((prev) => [...prev, aiMsg]);
    } catch {
      const errorMsg: Message = {
        id: `error-${Date.now()}`,
        role: 'assistant',
        content: "I'm having trouble connecting right now. Please call us at (714) 630-4868 for immediate assistance!",
        timestamp: new Date(),
      };
      setMessages((prev) => [...prev, errorMsg]);
    } finally {
      setIsLoading(false);
    }
  }, [isLoading, sessionId]);

  const handleQuickReply = useCallback((reply: string) => {
    if (reply === 'Book a free estimate') {
      // Dispatch custom event that the main page can listen to
      const event = new CustomEvent('openBooking');
      window.dispatchEvent(event);
      setIsOpen(false);
      return;
    }
    sendMessage(reply);
  }, [sendMessage]);

  const handleReset = useCallback(async () => {
    try {
      await fetch(`/api/chat?sessionId=${sessionId}`, { method: 'DELETE' });
    } catch {
      // ignore
    }
    setMessages([
      {
        id: `reset-${Date.now()}`,
        role: 'assistant',
        content: "Chat cleared! How can I help you with your landscaping needs?",
        timestamp: new Date(),
      },
    ]);
  }, [sessionId]);

  const handleKeyDown = useCallback((e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      sendMessage(input);
    }
  }, [input, sendMessage]);

  return (
    <>
      {/* Floating Chat Button */}
      <AnimatePresence>
        {!isOpen && (
          <motion.div
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0, opacity: 0 }}
            transition={{ type: 'spring', stiffness: 260, damping: 20 }}
            className="fixed bottom-6 right-6 z-50"
          >
            {/* Pulse rings */}
            <motion.div
              className="absolute inset-0 bg-forest rounded-full"
              animate={{
                scale: [1, 1.5, 1],
                opacity: [0.3, 0, 0.3],
              }}
              transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
            />
            <motion.div
              className="absolute inset-0 bg-forest rounded-full"
              animate={{
                scale: [1, 1.8, 1],
                opacity: [0.2, 0, 0.2],
              }}
              transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut', delay: 0.5 }}
            />

            <motion.button
              onClick={() => setIsOpen(true)}
              className="relative bg-forest hover:bg-forest-light text-white rounded-full p-4 shadow-2xl transition-colors group"
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
              aria-label="Open chat assistant"
            >
              <motion.div
                animate={{ rotate: [0, 10, -10, 0] }}
                transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut', repeatDelay: 3 }}
              >
                <MessageCircle className="size-7" />
              </motion.div>

              {/* Notification badge */}
              <motion.span
                className="absolute -top-1 -right-1 bg-golden text-forest text-[10px] font-bold rounded-full size-5 flex items-center justify-center"
                animate={{ scale: [1, 1.2, 1] }}
                transition={{ duration: 1.5, repeat: Infinity }}
              >
                AI
              </motion.span>
            </motion.button>

            {/* Tooltip */}
            <motion.div
              className="absolute bottom-full right-0 mb-3 bg-white text-forest text-sm font-medium px-4 py-2 rounded-lg shadow-lg whitespace-nowrap"
              initial={{ opacity: 0, y: 10, scale: 0.8 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ delay: 1, duration: 0.5 }}
            >
              <Sparkles className="size-3 inline mr-1 text-golden" />
              Ask our AI assistant!
              <div className="absolute top-full right-6 w-0 h-0 border-l-4 border-r-4 border-t-4 border-l-transparent border-r-transparent border-t-white" />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Chat Window */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.9 }}
            transition={{ type: 'spring', stiffness: 300, damping: 25 }}
            className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-50 w-[calc(100%-2rem)] sm:w-[400px] h-[500px] sm:h-[560px] flex flex-col rounded-2xl shadow-2xl border border-border/50 overflow-hidden bg-white"
          >
            {/* Header */}
            <div className="bg-forest text-white px-4 py-3 flex items-center justify-between shrink-0">
              <div className="flex items-center gap-3">
                <motion.div
                  className="bg-white/20 rounded-lg p-1.5"
                  animate={{ rotate: [0, 5, -5, 0] }}
                  transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
                >
                  <Leaf className="size-5 text-golden" />
                </motion.div>
                <div>
                  <h3 className="font-bold text-sm flex items-center gap-1.5">
                    Buccola AI Assistant
                    <motion.span
                      className="inline-block size-2 bg-emerald-400 rounded-full"
                      animate={{ scale: [1, 1.3, 1], opacity: [1, 0.7, 1] }}
                      transition={{ duration: 1.5, repeat: Infinity }}
                    />
                  </h3>
                  <p className="text-[11px] text-white/60">Online • Typically replies instantly</p>
                </div>
              </div>
              <div className="flex items-center gap-1">
                <motion.button
                  onClick={handleReset}
                  className="p-1.5 rounded-lg hover:bg-white/10 transition-colors"
                  whileHover={{ rotate: 180 }}
                  transition={{ duration: 0.3 }}
                  aria-label="Reset conversation"
                >
                  <RotateCcw className="size-4" />
                </motion.button>
                <button
                  onClick={() => setIsOpen(false)}
                  className="p-1.5 rounded-lg hover:bg-white/10 transition-colors"
                  aria-label="Close chat"
                >
                  <X className="size-4" />
                </button>
              </div>
            </div>

            {/* Messages Area */}
            <div className="flex-1 overflow-y-auto p-4 space-y-3 bg-gradient-to-b from-cream/50 to-white">
              {messages.map((msg, i) => (
                <motion.div
                  key={msg.id}
                  initial={{ opacity: 0, y: 10, scale: 0.95 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  transition={{ duration: 0.3, ease: 'easeOut' }}
                  className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  <div
                    className={`max-w-[85%] rounded-2xl px-4 py-2.5 text-sm leading-relaxed ${
                      msg.role === 'user'
                        ? 'bg-forest text-white rounded-br-md'
                        : 'bg-white text-foreground shadow-sm border border-border/50 rounded-bl-md'
                    }`}
                  >
                    {msg.role === 'assistant' && i > 0 && (
                      <div className="flex items-center gap-1.5 mb-1.5">
                        <Leaf className="size-3 text-sage" />
                        <span className="text-[10px] font-semibold text-sage">BUCCOLA AI</span>
                      </div>
                    )}
                    <div className="whitespace-pre-wrap break-words">{msg.content}</div>
                  </div>
                </motion.div>
              ))}

              {/* Typing indicator */}
              {isLoading && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="flex justify-start"
                >
                  <div className="bg-white rounded-2xl rounded-bl-md px-4 py-3 shadow-sm border border-border/50">
                    <div className="flex items-center gap-2">
                      <div className="flex gap-1">
                        {[0, 1, 2].map((dot) => (
                          <motion.div
                            key={dot}
                            className="size-2 bg-sage rounded-full"
                            animate={{ y: [0, -6, 0] }}
                            transition={{
                              duration: 0.6,
                              repeat: Infinity,
                              delay: dot * 0.15,
                              ease: 'easeInOut',
                            }}
                          />
                        ))}
                      </div>
                      <motion.span
                        key={typingMsgIndex}
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        className="text-[11px] text-muted-foreground italic"
                      >
                        {TYPING_MESSAGES[typingMsgIndex]}
                      </motion.span>
                    </div>
                  </div>
                </motion.div>
              )}

              <div ref={messagesEndRef} />
            </div>

            {/* Quick Replies */}
            {messages.length <= 1 && !isLoading && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className="px-4 pb-2 flex flex-wrap gap-1.5 shrink-0"
              >
                {QUICK_REPLIES.map((reply) => (
                  <motion.button
                    key={reply}
                    onClick={() => handleQuickReply(reply)}
                    className="text-xs px-3 py-1.5 rounded-full border border-forest/20 text-forest hover:bg-forest hover:text-white transition-colors font-medium"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    {reply}
                  </motion.button>
                ))}
              </motion.div>
            )}

            {/* Input Area */}
            <div className="p-3 border-t border-border/50 bg-white shrink-0">
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  sendMessage(input);
                }}
                className="flex items-center gap-2"
              >
                <Input
                  ref={inputRef}
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyDown={handleKeyDown}
                  placeholder="Ask about our services..."
                  disabled={isLoading}
                  className="flex-1 text-sm h-10 focus:ring-2 focus:ring-forest/30 focus:border-forest/50"
                />
                <motion.div whileTap={{ scale: 0.9 }}>
                  <Button
                    type="submit"
                    disabled={!input.trim() || isLoading}
                    size="icon"
                    className="bg-forest hover:bg-forest-light text-white size-10 shrink-0"
                    aria-label="Send message"
                  >
                    <Send className="size-4" />
                  </Button>
                </motion.div>
              </form>

              {/* Contact fallback */}
              <div className="flex items-center justify-center gap-3 mt-2 text-[11px] text-muted-foreground">
                <a href="tel:7146304868" className="flex items-center gap-1 hover:text-forest transition-colors">
                  <Phone className="size-3" /> (714) 630-4868
                </a>
                <span>•</span>
                <span>Free estimates</span>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
