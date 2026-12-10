'use client';

import { useState, useRef, useEffect } from 'react';
import { Button } from '@/themes/brutalism/ui/button';
import { Bot, X, Send, User, Loader2, MessageSquare } from 'lucide-react';
import { sendMessageStream, ChatMessage } from '@/lib/ai-chat';
import { getProfileData } from '@/lib/data';
import { cn } from '@/lib/utils';
import ReactMarkdown from 'react-markdown';

export default function AIChatWidget() {
  const profile = getProfileData('brutalism');
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      role: 'model',
      content: `Ask anything about ${profile.name}'s experience, projects, or skills.`,
    },
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isLoading]);

  const sendText = async (text: string) => {
    const trimmed = text.trim();
    if (!trimmed || isLoading) return;

    const userMessage: ChatMessage = { role: 'user', content: trimmed };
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
          const newMessages = [...prev];
          newMessages[newMessages.length - 1] = {
            role: 'model',
            content: partialResponse,
          };
          return newMessages;
        });
      }
    } catch {
      setMessages((prev) => {
        const newMessages = [...prev];
        newMessages[newMessages.length - 1] = {
          role: 'model',
          content: 'Something went wrong. Please try again.',
        };
        return newMessages;
      });
    } finally {
      setIsLoading(false);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      sendText(input);
    }
  };

  const suggestedQuestions = [
    'What is your tech stack?',
    'Tell me about your experience',
    'What projects have you worked on?',
  ];

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end pointer-events-none">
      {isOpen && (
        <div className="mb-4 flex h-[480px] w-[350px] sm:w-[400px] flex-col overflow-hidden brutal-border-4 bg-card shadow-[8px_8px_0px_0px_hsl(var(--foreground))] transition-none pointer-events-auto">
          <div className="flex items-center justify-between border-b-4 border-foreground bg-accent-yellow p-4">
            <div className="flex items-center gap-2">
              <div className="flex h-8 w-8 items-center justify-center brutal-border bg-white text-black">
                <Bot className="h-4 w-4" />
              </div>
              <div>
                <h3 className="font-mono font-bold uppercase text-black text-sm">Assistant</h3>
                <p className="text-xs font-mono text-black">Ask about {profile.name}</p>
              </div>
            </div>
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setIsOpen(false)}
              aria-label="Close assistant"
              className="h-8 w-8 rounded-none brutal-border bg-white hover:bg-foreground hover:text-background text-black transition-none"
            >
              <X className="h-4 w-4" />
            </Button>
          </div>

          <div className="flex-1 overflow-y-auto p-4 space-y-4">
            {messages.map((msg, idx) => (
              <div
                key={idx}
                className={cn(
                  'flex gap-3 max-w-[85%]',
                  msg.role === 'user' ? 'ml-auto flex-row-reverse' : ''
                )}
              >
                <div
                  className={cn(
                    'flex h-8 w-8 shrink-0 items-center justify-center brutal-border',
                    msg.role === 'user' ? 'bg-foreground text-background' : 'bg-accent-blue text-black'
                  )}
                >
                  {msg.role === 'user' ? <User className="h-4 w-4" /> : <Bot className="h-4 w-4" />}
                </div>
                <div
                  className={cn(
                    'brutal-border px-4 py-2 text-sm font-medium',
                    msg.role === 'user'
                      ? 'bg-foreground text-background brutal-shadow-sm'
                      : 'bg-white text-black brutal-shadow-sm prose prose-sm max-w-none'
                  )}
                >
                  {msg.role === 'user' ? (
                    msg.content
                  ) : msg.content === '' && isLoading ? (
                    <div className="flex items-center h-5">
                      <Loader2 className="h-4 w-4 animate-spin text-black" />
                    </div>
                  ) : (
                    <ReactMarkdown
                      components={{
                        a: ({ node, ...props }) => (
                          <a {...props} target="_blank" rel="noopener noreferrer" className="font-bold underline hover:bg-black hover:text-white" />
                        ),
                        p: ({ node, ...props }) => <p {...props} className="mb-2 last:mb-0" />,
                      }}
                    >
                      {msg.content}
                    </ReactMarkdown>
                  )}
                </div>
              </div>
            ))}
            <div ref={messagesEndRef} />
          </div>

          {messages.length === 1 && (
            <div className="flex flex-wrap gap-2 p-4 pt-0">
              {suggestedQuestions.map((q) => (
                <button
                  key={q}
                  onClick={() => sendText(q)}
                  className="brutal-border bg-white px-3 py-1 text-xs font-mono font-bold text-black hover:bg-black hover:text-white transition-none text-left"
                >
                  {q}
                </button>
              ))}
            </div>
          )}

          <div className="border-t-4 border-foreground p-4 bg-muted">
            <div className="flex items-center gap-2">
              <input
                type="text"
                placeholder="Ask a question"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={handleKeyDown}
                className="flex-1 brutal-border bg-white px-4 py-2 font-mono text-sm text-black focus:outline-none focus:ring-2 focus:ring-black transition-none"
                disabled={isLoading}
              />
              <Button
                size="icon"
                className="h-10 w-10 shrink-0 bg-accent-pink text-white brutal-shadow-sm brutal-press transition-none"
                onClick={() => sendText(input)}
                disabled={!input.trim() || isLoading}
                aria-label="Send message"
              >
                <Send className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </div>
      )}

      {!isOpen && (
        <button
          onClick={() => setIsOpen(true)}
          aria-label="Open portfolio assistant"
          className="pointer-events-auto flex h-12 w-12 items-center justify-center brutal-border bg-accent-yellow text-black brutal-shadow brutal-hover focus:outline-none transition-none"
        >
          <MessageSquare className="h-5 w-5" />
        </button>
      )}
    </div>
  );
}
