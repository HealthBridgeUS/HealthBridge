import { useState, useEffect } from "react";
import { X, Bot, MessageCircle, Sparkles } from "lucide-react";

const STORAGE_KEY = "healthbridge-ai-announcement-dismissed";

export default function AnnouncementPopup() {
  const [visible, setVisible] = useState(false);
  const [dontShowAgain, setDontShowAgain] = useState(false);
  const [closing, setClosing] = useState(false);

  useEffect(() => {
    const dismissed = localStorage.getItem(STORAGE_KEY);
    if (!dismissed) {
      const timer = setTimeout(() => setVisible(true), 1500);
      return () => clearTimeout(timer);
    }
  }, []);

  const handleDismiss = () => {
    setClosing(true);
    if (dontShowAgain) {
      localStorage.setItem(STORAGE_KEY, "true");
    }
    setTimeout(() => setVisible(false), 300);
  };

  if (!visible) return null;

  return (
    <div className="fixed inset-0 z-[10000] flex items-center justify-center px-4">
      <div
        className="absolute inset-0 bg-black/30 backdrop-blur-sm"
        onClick={handleDismiss}
      />

      <div
        className={`relative w-full max-w-sm rounded-3xl shadow-2xl border border-white/30 overflow-hidden transition-all duration-300 ${
          closing ? "opacity-0 scale-95" : "opacity-100 scale-100"
        }`}
        style={{
          background: 'rgba(255, 255, 255, 0.92)',
          backdropFilter: 'blur(24px) saturate(180%)',
          WebkitBackdropFilter: 'blur(24px) saturate(180%)',
          animation: closing ? 'none' : 'popupSlideUp 0.4s cubic-bezier(0.34, 1.56, 0.64, 1)',
        }}
      >
        <button
          onClick={handleDismiss}
          className="absolute top-3 right-3 w-7 h-7 rounded-full flex items-center justify-center hover:bg-black/5 transition-colors z-10"
        >
          <X className="w-4 h-4 text-gray-400" />
        </button>

        <div className="px-6 pt-8 pb-6 text-center">
          <div className="relative inline-flex mb-4">
            <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-blue-500 to-blue-600 flex items-center justify-center shadow-lg">
              <Bot className="w-8 h-8 text-white" />
            </div>
            <div className="absolute -top-1 -right-1 w-6 h-6 rounded-full bg-amber-400 flex items-center justify-center shadow">
              <Sparkles className="w-3 h-3 text-white" />
            </div>
          </div>

          <h2 className="text-lg font-bold text-gray-800 mb-1">
            New: AI Health Assistant
          </h2>
          <p className="text-sm text-gray-500 mb-4 max-w-[280px] mx-auto leading-relaxed">
            Meet HealthBridge AI — your personal healthcare guide. Find clinics, compare insurance plans, and get answers to health coverage questions instantly.
          </p>

          <div className="space-y-2 mb-5">
            {[
              { icon: MessageCircle, text: "Ask questions in plain language" },
              { icon: Bot, text: "Powered by real clinic & insurance data" },
              { icon: Sparkles, text: "Free to use, no sign-up needed" },
            ].map((item, i) => (
              <div key={i} className="flex items-center gap-2.5 text-left px-3 py-2 rounded-xl bg-blue-50/50">
                <item.icon className="w-4 h-4 text-blue-500 flex-shrink-0" />
                <span className="text-xs text-gray-700">{item.text}</span>
              </div>
            ))}
          </div>

          <button
            onClick={handleDismiss}
            className="w-full py-2.5 rounded-xl bg-blue-500 text-white text-sm font-semibold hover:bg-blue-600 transition-colors shadow-md"
          >
            Got it, let me try!
          </button>

          <label className="flex items-center justify-center gap-2 mt-3 cursor-pointer">
            <input
              type="checkbox"
              checked={dontShowAgain}
              onChange={e => setDontShowAgain(e.target.checked)}
              className="w-3.5 h-3.5 rounded border-gray-300 text-blue-500 focus:ring-blue-400"
            />
            <span className="text-[11px] text-gray-400">Don't show this again</span>
          </label>
        </div>
      </div>

      <style>{`
        @keyframes popupSlideUp {
          from {
            opacity: 0;
            transform: translateY(20px) scale(0.95);
          }
          to {
            opacity: 1;
            transform: translateY(0) scale(1);
          }
        }
      `}</style>
    </div>
  );
}
