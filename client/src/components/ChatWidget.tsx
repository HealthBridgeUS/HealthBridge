import { useState, useRef, useEffect, useCallback } from "react";
import { MessageCircle, X, Send, Bot, User, AlertCircle, Globe, ArrowLeft, SquarePen } from "lucide-react";
import { useTranslation } from "react-i18next";

interface ChatMessage {
  role: "user" | "assistant";
  content: string;
}

const chatLanguages = [
  { code: "en", name: "English" },
  { code: "es", name: "Español" },
  { code: "zh", name: "中文" },
  { code: "fr", name: "Français" },
  { code: "ar", name: "العربية" },
  { code: "hi", name: "हिन्दी" },
  { code: "bn", name: "বাংলা" },
  { code: "ru", name: "Русский" },
  { code: "pt", name: "Português" },
  { code: "ja", name: "日本語" },
  { code: "de", name: "Deutsch" },
  { code: "ko", name: "한국어" },
  { code: "it", name: "Italiano" },
  { code: "vi", name: "Tiếng Việt" },
  { code: "tl", name: "Tagalog" },
  { code: "ur", name: "اردو" },
  { code: "pl", name: "Polski" },
  { code: "ha", name: "Hausa" },
];

const MIN_WIDTH = 320;
const MIN_HEIGHT = 350;
const MAX_WIDTH = 600;
const MAX_HEIGHT = 800;

export default function ChatWidget() {
  const { t } = useTranslation();
  const [isOpen, setIsOpen] = useState(false);
  const [selectedLanguage, setSelectedLanguage] = useState<string | null>(null);
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [rateLimited, setRateLimited] = useState(false);
  const [rateLimitReset, setRateLimitReset] = useState(0);
  const [panelSize, setPanelSize] = useState({ w: 400, h: 500 });
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const resizingRef = useRef(false);
  const startPosRef = useRef({ x: 0, y: 0, w: 0, h: 0 });

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isLoading]);

  useEffect(() => {
    if (isOpen && inputRef.current && selectedLanguage) {
      inputRef.current.focus();
    }
  }, [isOpen, selectedLanguage]);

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

  const onResizeMove = useCallback((e: MouseEvent | TouchEvent) => {
    if (!resizingRef.current) return;
    const clientX = "touches" in e ? e.touches[0].clientX : e.clientX;
    const clientY = "touches" in e ? e.touches[0].clientY : e.clientY;
    const dx = startPosRef.current.x - clientX;
    const dy = startPosRef.current.y - clientY;
    setPanelSize({
      w: Math.min(MAX_WIDTH, Math.max(MIN_WIDTH, startPosRef.current.w + dx)),
      h: Math.min(MAX_HEIGHT, Math.max(MIN_HEIGHT, startPosRef.current.h + dy)),
    });
  }, []);

  const onResizeEnd = useCallback(() => {
    resizingRef.current = false;
    document.removeEventListener("mousemove", onResizeMove);
    document.removeEventListener("mouseup", onResizeEnd);
    document.removeEventListener("touchmove", onResizeMove);
    document.removeEventListener("touchend", onResizeEnd);
    document.body.style.userSelect = "";
    document.body.style.cursor = "";
  }, [onResizeMove]);

  const onResizeStart = useCallback((e: React.MouseEvent | React.TouchEvent) => {
    e.preventDefault();
    resizingRef.current = true;
    const clientX = "touches" in e ? e.touches[0].clientX : e.clientX;
    const clientY = "touches" in e ? e.touches[0].clientY : e.clientY;
    startPosRef.current = { x: clientX, y: clientY, w: panelSize.w, h: panelSize.h };
    document.addEventListener("mousemove", onResizeMove);
    document.addEventListener("mouseup", onResizeEnd);
    document.addEventListener("touchmove", onResizeMove);
    document.addEventListener("touchend", onResizeEnd);
    document.body.style.userSelect = "none";
    document.body.style.cursor = "nwse-resize";
  }, [panelSize, onResizeMove, onResizeEnd]);

  const handleNewChat = () => {
    setMessages([]);
    setInput("");
    setIsLoading(false);
  };

  const handleBack = () => {
    setMessages([]);
    setSelectedLanguage(null);
    setInput("");
    setIsLoading(false);
  };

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
        body: JSON.stringify({ messages: newMessages.slice(-40), language: selectedLanguage }),
      });

      if (res.status === 429) {
        const data = await res.json();
        setRateLimited(true);
        setRateLimitReset(data.resetIn || 3600);
        setMessages(prev => [
          ...prev,
          {
            role: "assistant",
            content: t("You've reached the hourly message limit. Please try again later."),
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
          content: t("I'm sorry, I'm having trouble connecting right now. Please try again in a moment."),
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

  const hasConversation = messages.length > 0;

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
          <div
            className="absolute bottom-16 right-0 rounded-2xl overflow-hidden flex flex-col"
            style={{
              width: `min(${panelSize.w}px, calc(100vw - 2rem))`,
              height: `min(${panelSize.h}px, 70vh)`,
              background: '#faf6f1',
              border: '1px solid rgba(67, 20, 7, 0.08)',
              boxShadow: '0 8px 32px rgba(67, 20, 7, 0.12), 0 2px 12px rgba(67, 20, 7, 0.06)',
            }}
          >
            <div
              className="absolute top-0 left-0 w-6 h-6 z-10 hidden md:block"
              style={{ cursor: 'nwse-resize' }}
              onMouseDown={onResizeStart}
              onTouchStart={onResizeStart}
            >
              <svg width="12" height="12" viewBox="0 0 12 12" className="absolute top-1 left-1" style={{ opacity: 0.3 }}>
                <path d="M0 12L12 0M0 8L8 0M0 4L4 0" stroke="#8b7355" strokeWidth="1.5" fill="none" />
              </svg>
            </div>

            <div className="flex items-center justify-between px-4 py-3"
                 style={{
                   background: '#f8f3ed',
                   borderBottom: '1px solid rgba(67, 20, 7, 0.08)',
                 }}>
              <div className="flex items-center gap-2">
                {selectedLanguage && (
                  <button
                    onClick={handleBack}
                    className="w-7 h-7 rounded-full flex items-center justify-center transition-colors"
                    style={{ color: '#8b7355' }}
                    onMouseEnter={e => (e.currentTarget.style.background = 'rgba(67, 20, 7, 0.05)')}
                    onMouseLeave={e => (e.currentTarget.style.background = 'transparent')}
                    title={t("Back to language selection")}
                  >
                    <ArrowLeft className="w-4 h-4" />
                  </button>
                )}
                <div className="w-8 h-8 rounded-full flex items-center justify-center" style={{ background: '#8b5a2b' }}>
                  <Bot className="w-4 h-4 text-white" />
                </div>
                <div>
                  <h3 className="text-sm font-semibold" style={{ color: '#2d1810' }}>HealthBridge AI</h3>
                  <p className="text-[10px]" style={{ color: '#8b7355' }}>{t('Healthcare Assistant')}</p>
                </div>
              </div>
              <div className="flex items-center gap-1">
                {hasConversation && (
                  <button
                    onClick={handleNewChat}
                    className="w-7 h-7 rounded-full flex items-center justify-center transition-colors"
                    style={{ color: '#8b7355' }}
                    onMouseEnter={e => (e.currentTarget.style.background = 'rgba(67, 20, 7, 0.05)')}
                    onMouseLeave={e => (e.currentTarget.style.background = 'transparent')}
                    title={t("New chat")}
                  >
                    <SquarePen className="w-3.5 h-3.5" />
                  </button>
                )}
                <button
                  onClick={() => setIsOpen(false)}
                  className="w-7 h-7 rounded-full flex items-center justify-center transition-colors"
                  style={{ color: '#8b7355' }}
                  onMouseEnter={e => (e.currentTarget.style.background = 'rgba(67, 20, 7, 0.05)')}
                  onMouseLeave={e => (e.currentTarget.style.background = 'transparent')}
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            <div className="flex-1 overflow-y-auto px-4 py-3 space-y-3" style={{ background: '#f5ebe0' }}>
              {!selectedLanguage && (
                <div className="text-center py-4 space-y-3">
                  <div className="w-12 h-12 rounded-full flex items-center justify-center mx-auto" style={{ background: 'rgba(139, 90, 43, 0.12)' }}>
                    <Globe className="w-6 h-6" style={{ color: '#8b5a2b' }} />
                  </div>
                  <div>
                    <p className="text-sm font-medium" style={{ color: '#2d1810' }}>{t('Select your language')}</p>
                    <p className="text-xs mt-1" style={{ color: '#8b7355' }}>{t('Choose a language to get started')}</p>
                  </div>
                  <div className="grid grid-cols-2 gap-1.5 max-h-[280px] overflow-y-auto px-1">
                    {chatLanguages.map(lang => (
                      <button
                        key={lang.code}
                        onClick={() => setSelectedLanguage(lang.code)}
                        className="text-xs px-3 py-2 rounded-lg transition-colors text-center"
                        style={{
                          background: 'rgba(139, 90, 43, 0.07)',
                          color: '#5c4033',
                        }}
                        onMouseEnter={e => (e.currentTarget.style.background = 'rgba(139, 90, 43, 0.15)')}
                        onMouseLeave={e => (e.currentTarget.style.background = 'rgba(139, 90, 43, 0.07)')}
                      >
                        {lang.name}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {selectedLanguage && messages.length === 0 && (
                <div className="text-center py-8 space-y-3">
                  <div className="w-12 h-12 rounded-full flex items-center justify-center mx-auto" style={{ background: 'rgba(139, 90, 43, 0.12)' }}>
                    <Bot className="w-6 h-6" style={{ color: '#8b5a2b' }} />
                  </div>
                  <div>
                    <p className="text-sm font-medium" style={{ color: '#2d1810' }}>{t('Welcome to HealthBridge AI!')}</p>
                    <p className="text-xs mt-1 max-w-[280px] mx-auto" style={{ color: '#8b7355' }}>
                      {t('I can help you find clinics, insurance options, and healthcare resources. Try asking:')}
                    </p>
                  </div>
                  <div className="space-y-1.5">
                    {[
                      t("Find clinics in Brooklyn that accept Medicaid"),
                      t("What insurance plans have $0 premiums?"),
                      t("Spanish-speaking clinics in California"),
                    ].map((suggestion, i) => (
                      <button
                        key={i}
                        onClick={() => {
                          setInput(suggestion);
                          inputRef.current?.focus();
                        }}
                        className="block w-full text-left text-xs px-3 py-2 rounded-lg transition-colors"
                        style={{
                          background: 'rgba(139, 90, 43, 0.07)',
                          color: '#5c4033',
                        }}
                        onMouseEnter={e => (e.currentTarget.style.background = 'rgba(139, 90, 43, 0.13)')}
                        onMouseLeave={e => (e.currentTarget.style.background = 'rgba(139, 90, 43, 0.07)')}
                      >
                        "{suggestion}"
                      </button>
                    ))}
                  </div>
                  <button
                    onClick={() => setSelectedLanguage(null)}
                    className="text-[10px] transition-colors"
                    style={{ color: '#8b7355' }}
                  >
                    {t('Change language')} ({chatLanguages.find(l => l.code === selectedLanguage)?.name})
                  </button>
                </div>
              )}

              {messages.map((msg, i) => (
                <div
                  key={i}
                  className={`flex gap-2 ${msg.role === "user" ? "justify-end" : "justify-start"}`}
                >
                  {msg.role === "assistant" && (
                    <div className="w-6 h-6 rounded-full flex items-center justify-center flex-shrink-0 mt-1" style={{ background: '#8b5a2b' }}>
                      <Bot className="w-3 h-3 text-white" />
                    </div>
                  )}
                  <div
                    className="max-w-[85%] px-3 py-2 rounded-2xl text-sm leading-relaxed"
                    style={
                      msg.role === "user"
                        ? { background: '#8b5a2b', color: '#fff', borderBottomRightRadius: '6px' }
                        : { background: '#faf6f1', color: '#2d1810', borderBottomLeftRadius: '6px', border: '1px solid rgba(67, 20, 7, 0.06)' }
                    }
                  >
                    {msg.role === "assistant" ? formatMessage(msg.content) : msg.content}
                  </div>
                  {msg.role === "user" && (
                    <div className="w-6 h-6 rounded-full flex items-center justify-center flex-shrink-0 mt-1" style={{ background: 'rgba(139, 90, 43, 0.15)' }}>
                      <User className="w-3 h-3" style={{ color: '#5c4033' }} />
                    </div>
                  )}
                </div>
              ))}

              {isLoading && (
                <div className="flex gap-2 justify-start">
                  <div className="w-6 h-6 rounded-full flex items-center justify-center flex-shrink-0 mt-1" style={{ background: '#8b5a2b' }}>
                    <Bot className="w-3 h-3 text-white" />
                  </div>
                  <div className="px-4 py-3 rounded-2xl" style={{ background: '#faf6f1', borderBottomLeftRadius: '6px', border: '1px solid rgba(67, 20, 7, 0.06)' }}>
                    <div className="flex gap-1">
                      <span className="w-2 h-2 rounded-full animate-bounce" style={{ background: '#c4a882', animationDelay: '0ms' }} />
                      <span className="w-2 h-2 rounded-full animate-bounce" style={{ background: '#c4a882', animationDelay: '150ms' }} />
                      <span className="w-2 h-2 rounded-full animate-bounce" style={{ background: '#c4a882', animationDelay: '300ms' }} />
                    </div>
                  </div>
                </div>
              )}

              <div ref={messagesEndRef} />
            </div>

            {rateLimited && (
              <div className="px-4 py-2 flex items-center gap-2" style={{ background: 'rgba(139, 90, 43, 0.08)', borderTop: '1px solid rgba(67, 20, 7, 0.08)' }}>
                <AlertCircle className="w-3.5 h-3.5 flex-shrink-0" style={{ color: '#8b5a2b' }} />
                <p className="text-[11px]" style={{ color: '#5c4033' }}>
                  {t('Rate limit reached. Try again in')} {Math.ceil(rateLimitReset / 60)} {t('min')}.
                </p>
              </div>
            )}

            <div className="px-3 py-2" style={{ borderTop: '1px solid rgba(67, 20, 7, 0.08)', background: '#faf6f1' }}>
              <div className="flex items-center gap-2 rounded-xl px-3 py-1.5" style={{ background: 'rgba(67, 20, 7, 0.04)' }}>
                <input
                  ref={inputRef}
                  type="text"
                  value={input}
                  onChange={e => setInput(e.target.value)}
                  onKeyDown={handleKeyDown}
                  placeholder={!selectedLanguage ? t("Select a language first...") : rateLimited ? t("Rate limit reached...") : t("Ask about clinics, insurance...")}
                  disabled={rateLimited || !selectedLanguage}
                  className="flex-1 bg-transparent text-sm outline-none disabled:opacity-50"
                  style={{ color: '#2d1810' }}
                />
                <button
                  onClick={sendMessage}
                  disabled={!input.trim() || isLoading || rateLimited || !selectedLanguage}
                  className="w-8 h-8 rounded-full flex items-center justify-center disabled:opacity-30 transition-colors flex-shrink-0"
                  style={{ background: '#8b5a2b' }}
                  onMouseEnter={e => { if (!e.currentTarget.disabled) e.currentTarget.style.background = '#6b4423'; }}
                  onMouseLeave={e => { if (!e.currentTarget.disabled) e.currentTarget.style.background = '#8b5a2b'; }}
                >
                  <Send className="w-3.5 h-3.5 text-white" />
                </button>
              </div>
              <p className="text-[9px] text-center mt-1" style={{ color: '#8b7355' }}>
                {t('AI-powered - Responses may not always be accurate')}
              </p>
            </div>
          </div>
        )}

        <button
          onClick={() => setIsOpen(!isOpen)}
          className="w-14 h-14 rounded-full shadow-lg flex items-center justify-center transition-all duration-300 hover:scale-105"
          style={{
            background: isOpen ? '#5c4033' : '#8b5a2b',
            boxShadow: isOpen
              ? '0 4px 20px rgba(67, 20, 7, 0.25)'
              : '0 4px 20px rgba(139, 90, 43, 0.35)',
          }}
          onMouseEnter={e => (e.currentTarget.style.background = isOpen ? '#4a3228' : '#6b4423')}
          onMouseLeave={e => (e.currentTarget.style.background = isOpen ? '#5c4033' : '#8b5a2b')}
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
