'use client';

import { useState, useRef, useEffect } from 'react';
import { Gift, X, Send, User, Loader2, ArrowUp } from 'lucide-react';
import { sendMessageStream, ChatMessage } from '@/lib/ai-chat';
import { getProfileData } from '@/lib/data';
import { cn } from '@/lib/utils';
import ReactMarkdown from 'react-markdown';

export default function ChristmasAIChatWidget() {
  const profile = getProfileData('christmas');
  const [isOpen, setIsOpen] = useState(false);
  const [showScrollTop, setShowScrollTop] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      role: 'model',
      content: `Ask anything about ${profile.name}'s technical stack, experience, or projects.`,
    },
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleScroll = () => {
      setShowScrollTop(window.scrollY > 300);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    if (isOpen) {
      scrollToBottom();
    }
  }, [messages, isLoading, isOpen]);

  const handleSubmit = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (!input.trim() || isLoading) return;

    const userMessage: ChatMessage = { role: 'user', content: input.trim() };
    setMessages((prev) => [...prev, userMessage]);
    setInput('');
    setIsLoading(true);

    try {
      setMessages((prev) => [...prev, { role: 'model', content: '' }]);

      const apiHistory =
        messages.length > 0 && messages[0].role === 'model'
          ? messages.slice(1)
          : messages;

      const stream = sendMessageStream(apiHistory, userMessage.content);

      for await (const partialResponse of stream) {
        setMessages((prev) => {
          const updated = [...prev];
          updated[updated.length - 1] = {
            role: 'model',
            content: partialResponse,
          };
          return updated;
        });
      }
    } catch {
      setMessages((prev) => [
        ...prev.slice(0, -1),
        {
          role: 'model',
          content: 'Connection error. Please try again.',
        },
      ]);
    } finally {
      setIsLoading(false);
    }
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <>
      <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end gap-3">
        {showScrollTop && (
          <button
            onClick={scrollToTop}
            aria-label="Back to Top"
            className="flex h-10 w-10 items-center justify-center rounded-full bg-emerald-950/90 border border-emerald-500/50 text-yellow-400 shadow-[0_0_15px_rgba(248,178,41,0.3)] transition-colors hover:border-yellow-400"
          >
            <ArrowUp className="h-4 w-4" />
          </button>
        )}

        {!isOpen && (
          <button
            onClick={() => setIsOpen(true)}
            className="flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-tr from-emerald-900 via-red-600 to-rose-500 text-white border-2 border-yellow-400/80 shadow-[0_0_25px_rgba(212,36,38,0.6)] transition-colors"
            aria-label="Open Assistant"
          >
            <Gift className="h-6 w-6 text-yellow-300" />
          </button>
        )}
      </div>

      {isOpen && (
        <div className="fixed inset-0 sm:inset-auto sm:bottom-6 sm:right-6 sm:w-[400px] sm:h-[520px] z-50 flex flex-col bg-[#071E12]/95 backdrop-blur-md border border-emerald-500/40 shadow-[0_12px_40px_rgba(0,0,0,0.8)] rounded-2xl overflow-hidden">
          <div className="flex items-center justify-between px-4 py-3 bg-gradient-to-r from-emerald-950 via-[#0A2615] to-emerald-950 text-white border-b border-emerald-500/30">
            <div className="flex items-center gap-2.5">
              <Gift className="h-5 w-5 text-yellow-400" />
              <div>
                <h3 className="font-christmas text-2xl tracking-wide text-yellow-400">
                  ASSISTANT
                </h3>
                <p className="text-[10px] text-emerald-300/80 font-mono">
                  Ask about {profile.name}
                </p>
              </div>
            </div>
            <button
              onClick={() => setIsOpen(false)}
              className="p-1 hover:bg-emerald-950/60 rounded-lg transition-colors text-emerald-300 hover:text-white"
              aria-label="Close Chat"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          <div className="flex-1 overflow-y-auto p-4 space-y-4">
            {messages.map((message, index) => (
              <div
                key={index}
                className={cn(
                  'flex gap-2.5 max-w-[85%]',
                  message.role === 'user' ? 'ml-auto flex-row-reverse' : 'mr-auto'
                )}
              >
                <div
                  className={cn(
                    'w-7 h-7 rounded-full flex items-center justify-center shrink-0 border text-xs',
                    message.role === 'user'
                      ? 'bg-red-600 border-yellow-400 text-white'
                      : 'bg-emerald-950 border-emerald-500/40 text-yellow-400'
                  )}
                >
                  {message.role === 'user' ? <User className="h-3.5 w-3.5" /> : <Gift className="h-3.5 w-3.5" />}
                </div>
                <div
                  className={cn(
                    'rounded-2xl p-3 text-xs leading-relaxed border',
                    message.role === 'user'
                      ? 'bg-red-600/20 border-red-500/40 text-rose-100 rounded-tr-none'
                      : 'bg-emerald-950/60 border-emerald-500/30 text-emerald-100 rounded-tl-none shadow-md'
                  )}
                >
                  {message.content ? (
                    <div className="prose prose-xs prose-invert max-w-none">
                      <ReactMarkdown>{message.content}</ReactMarkdown>
                    </div>
                  ) : (
                    <div className="flex items-center gap-1.5 py-1 text-emerald-300/70">
                      <Loader2 className="h-3.5 w-3.5 animate-spin text-yellow-400" />
                      <span className="font-mono text-[10px]">Thinking...</span>
                    </div>
                  )}
                </div>
              </div>
            ))}
            <div ref={messagesEndRef} />
          </div>

          <form
            onSubmit={handleSubmit}
            className="p-3 bg-[#061A0E] border-t border-emerald-500/30 flex items-center gap-2"
          >
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask a question"
              disabled={isLoading}
              className="flex-1 bg-emerald-950/40 border border-emerald-500/40 rounded-xl px-3.5 py-2 text-xs text-emerald-100 placeholder:text-emerald-400/50 focus:outline-none focus:border-yellow-400 focus:ring-1 focus:ring-yellow-400/40"
            />
            <button
              type="submit"
              disabled={isLoading || !input.trim()}
              aria-label="Send message"
              className="flex h-8 w-8 items-center justify-center rounded-xl bg-gradient-to-r from-red-600 to-rose-600 text-white hover:from-red-500 hover:to-rose-500 disabled:opacity-50 transition-colors shadow-md shrink-0"
            >
              <Send className="h-3.5 w-3.5" />
            </button>
          </form>
        </div>
      )}
    </>
  );
}
