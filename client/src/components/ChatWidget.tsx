import { useState, useRef, useEffect } from "react";
import { MessageCircle, X, Send, Bot, User, AlertCircle } from "lucide-react";

interface ChatMessage {
  role: "user" | "assistant";
  content: string;
}

export default function ChatWidget() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [rateLimited, setRateLimited] = useState(false);
  const [rateLimitReset, setRateLimitReset] = useState(0);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isLoading]);

  useEffect(() => {
    if (isOpen && inputRef.current) {
      inputRef.current.focus();
    }
  }, [isOpen]);

  useEffect(() => {
    if (!rateLimited || rateLimitReset <= 0) return;
    const timer = setInterval(() => {
      setRateLimitReset(prev => {
        if (prev <= 1) {
          setRateLimited(false);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, [rateLimited, rateLimitReset]);

  const sendMessage = async () => {
    const trimmed = input.trim();
    if (!trimmed || isLoading || rateLimited) return;

    const userMessage: ChatMessage = { role: "user", content: trimmed };
    const newMessages = [...messages, userMessage];
    setMessages(newMessages);
    setInput("");
    setIsLoading(true);

    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: newMessages.slice(-40) }),
      });

      if (res.status === 429) {
        const data = await res.json();
        setRateLimited(true);
        setRateLimitReset(data.resetIn || 3600);
        setMessages(prev => [
          ...prev,
          {
            role: "assistant",
            content: "You've reached the hourly message limit (20 messages per hour). Please try again later. I'll be here when you're ready! 😊",
          },
        ]);
        return;
      }

      if (!res.ok) {
        throw new Error("Failed to send message");
      }

      const data = await res.json();
      setMessages(prev => [...prev, { role: "assistant", content: data.response }]);
    } catch {
      setMessages(prev => [
        ...prev,
        {
          role: "assistant",
          content: "I'm sorry, I'm having trouble connecting right now. Please try again in a moment.",
        },
      ]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
  };

  const formatMessage = (text: string) => {
    return text.split('\n').map((line, i) => {
      const parts: (string | JSX.Element)[] = [];
      const boldRegex = /\*\*(.*?)\*\*/g;
      let lastIndex = 0;
      let match;
      const displayLine = line.replace(/^[-•]\s/, '• ');

      while ((match = boldRegex.exec(displayLine)) !== null) {
        if (match.index > lastIndex) {
          parts.push(displayLine.slice(lastIndex, match.index));
        }
        parts.push(<strong key={`b-${i}-${match.index}`}>{match[1]}</strong>);
        lastIndex = match.index + match[0].length;
      }
      if (lastIndex < displayLine.length) {
        parts.push(displayLine.slice(lastIndex));
      }
      if (parts.length === 0) parts.push(displayLine);

      return (
        <span key={i}>
          {parts}
          {i < text.split('\n').length - 1 && <br />}
        </span>
      );
    });
  };

  return (
    <>
      {isOpen && (
        <div
          className="fixed inset-0 z-[9998] md:hidden"
          onClick={() => setIsOpen(false)}
        />
      )}

      <div className="fixed bottom-20 right-4 md:bottom-6 md:right-6 z-[9999]" style={{ pointerEvents: 'auto' }}>
        {isOpen && (
          <div className="absolute bottom-16 right-0 w-[calc(100vw-2rem)] max-w-[400px] h-[min(500px,70vh)] rounded-2xl shadow-2xl border border-white/30 overflow-hidden flex flex-col"
               style={{
                 background: 'rgba(255, 255, 255, 0.85)',
                 backdropFilter: 'blur(24px) saturate(180%)',
                 WebkitBackdropFilter: 'blur(24px) saturate(180%)',
               }}>
            <div className="flex items-center justify-between px-4 py-3 border-b border-white/20"
                 style={{ background: 'rgba(59, 130, 246, 0.1)' }}>
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-full bg-blue-500 flex items-center justify-center">
                  <Bot className="w-4 h-4 text-white" />
                </div>
                <div>
                  <h3 className="text-sm font-semibold text-gray-800">HealthBridge AI</h3>
                  <p className="text-[10px] text-gray-500">Healthcare Assistant</p>
                </div>
              </div>
              <button
                onClick={() => setIsOpen(false)}
                className="w-7 h-7 rounded-full flex items-center justify-center hover:bg-black/5 transition-colors"
              >
                <X className="w-4 h-4 text-gray-500" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto px-4 py-3 space-y-3">
              {messages.length === 0 && (
                <div className="text-center py-8 space-y-3">
                  <div className="w-12 h-12 rounded-full bg-blue-100 flex items-center justify-center mx-auto">
                    <Bot className="w-6 h-6 text-blue-500" />
                  </div>
                  <div>
                    <p className="text-sm font-medium text-gray-700">Welcome to HealthBridge AI!</p>
                    <p className="text-xs text-gray-500 mt-1 max-w-[280px] mx-auto">
                      I can help you find clinics, insurance options, and healthcare resources. Try asking:
                    </p>
                  </div>
                  <div className="space-y-1.5">
                    {[
                      "Find clinics in Brooklyn that accept Medicaid",
                      "What insurance plans have $0 premiums?",
                      "Spanish-speaking clinics in California",
                    ].map((suggestion, i) => (
                      <button
                        key={i}
                        onClick={() => {
                          setInput(suggestion);
                          inputRef.current?.focus();
                        }}
                        className="block w-full text-left text-xs px-3 py-2 rounded-lg bg-blue-50/60 text-blue-700 hover:bg-blue-100/60 transition-colors"
                      >
                        "{suggestion}"
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {messages.map((msg, i) => (
                <div
                  key={i}
                  className={`flex gap-2 ${msg.role === "user" ? "justify-end" : "justify-start"}`}
                >
                  {msg.role === "assistant" && (
                    <div className="w-6 h-6 rounded-full bg-blue-500 flex items-center justify-center flex-shrink-0 mt-1">
                      <Bot className="w-3 h-3 text-white" />
                    </div>
                  )}
                  <div
                    className={`max-w-[85%] px-3 py-2 rounded-2xl text-sm leading-relaxed ${
                      msg.role === "user"
                        ? "bg-blue-500 text-white rounded-br-md"
                        : "bg-gray-100/80 text-gray-800 rounded-bl-md"
                    }`}
                  >
                    {msg.role === "assistant" ? formatMessage(msg.content) : msg.content}
                  </div>
                  {msg.role === "user" && (
                    <div className="w-6 h-6 rounded-full bg-gray-200 flex items-center justify-center flex-shrink-0 mt-1">
                      <User className="w-3 h-3 text-gray-600" />
                    </div>
                  )}
                </div>
              ))}

              {isLoading && (
                <div className="flex gap-2 justify-start">
                  <div className="w-6 h-6 rounded-full bg-blue-500 flex items-center justify-center flex-shrink-0 mt-1">
                    <Bot className="w-3 h-3 text-white" />
                  </div>
                  <div className="bg-gray-100/80 px-4 py-3 rounded-2xl rounded-bl-md">
                    <div className="flex gap-1">
                      <span className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: "0ms" }} />
                      <span className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: "150ms" }} />
                      <span className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: "300ms" }} />
                    </div>
                  </div>
                </div>
              )}

              <div ref={messagesEndRef} />
            </div>

            {rateLimited && (
              <div className="px-4 py-2 bg-amber-50 border-t border-amber-200/50 flex items-center gap-2">
                <AlertCircle className="w-3.5 h-3.5 text-amber-500 flex-shrink-0" />
                <p className="text-[11px] text-amber-700">
                  Rate limit reached. Try again in {Math.ceil(rateLimitReset / 60)} min.
                </p>
              </div>
            )}

            <div className="px-3 py-2 border-t border-white/20">
              <div className="flex items-center gap-2 bg-gray-100/60 rounded-xl px-3 py-1.5">
                <input
                  ref={inputRef}
                  type="text"
                  value={input}
                  onChange={e => setInput(e.target.value)}
                  onKeyDown={handleKeyDown}
                  placeholder={rateLimited ? "Rate limit reached..." : "Ask about clinics, insurance..."}
                  disabled={rateLimited}
                  className="flex-1 bg-transparent text-sm text-gray-800 placeholder-gray-400 outline-none disabled:opacity-50"
                />
                <button
                  onClick={sendMessage}
                  disabled={!input.trim() || isLoading || rateLimited}
                  className="w-8 h-8 rounded-full bg-blue-500 flex items-center justify-center disabled:opacity-30 hover:bg-blue-600 transition-colors flex-shrink-0"
                >
                  <Send className="w-3.5 h-3.5 text-white" />
                </button>
              </div>
              <p className="text-[9px] text-gray-400 text-center mt-1">
                AI-powered • Responses may not always be accurate
              </p>
            </div>
          </div>
        )}

        <button
          onClick={() => setIsOpen(!isOpen)}
          className={`w-14 h-14 rounded-full shadow-lg flex items-center justify-center transition-all duration-300 hover:scale-105 ${
            isOpen
              ? "bg-gray-600 hover:bg-gray-700"
              : "bg-blue-500 hover:bg-blue-600"
          }`}
          style={{
            boxShadow: isOpen
              ? "0 4px 20px rgba(0,0,0,0.2)"
              : "0 4px 20px rgba(59,130,246,0.4)",
          }}
        >
          {isOpen ? (
            <X className="w-6 h-6 text-white" />
          ) : (
            <MessageCircle className="w-6 h-6 text-white" />
          )}
        </button>
      </div>
    </>
  );
}
