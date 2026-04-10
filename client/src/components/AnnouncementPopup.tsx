import { useState, useEffect } from "react";
import { X, Bot, MessageCircle, Sparkles } from "lucide-react";
import { useTranslation } from "react-i18next";

const STORAGE_KEY = "healthbridge-ai-announcement-dismissed";

export default function AnnouncementPopup() {
  const { t } = useTranslation();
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
        className="absolute inset-0 backdrop-blur-sm"
        style={{ background: 'rgba(45, 24, 16, 0.2)' }}
        onClick={handleDismiss}
      />

      <div
        className={`relative w-full max-w-sm rounded-3xl overflow-hidden transition-all duration-300 ${
          closing ? "opacity-0 scale-95" : "opacity-100 scale-100"
        }`}
        style={{
          background: '#faf6f1',
          border: '1px solid rgba(67, 20, 7, 0.1)',
          boxShadow: '0 12px 40px rgba(67, 20, 7, 0.15), 0 4px 16px rgba(67, 20, 7, 0.08)',
          animation: closing ? 'none' : 'popupSlideUp 0.4s cubic-bezier(0.34, 1.56, 0.64, 1)',
        }}
      >
        <button
          onClick={handleDismiss}
          className="absolute top-3 right-3 w-7 h-7 rounded-full flex items-center justify-center transition-colors z-10"
          style={{ color: '#8b7355' }}
          onMouseEnter={e => (e.currentTarget.style.background = 'rgba(67, 20, 7, 0.05)')}
          onMouseLeave={e => (e.currentTarget.style.background = 'transparent')}
        >
          <X className="w-4 h-4" />
        </button>

        <div className="px-6 pt-8 pb-6 text-center">
          <div className="relative inline-flex mb-4">
            <div className="w-16 h-16 rounded-2xl flex items-center justify-center shadow-lg" style={{ background: '#8b5a2b' }}>
              <Bot className="w-8 h-8 text-white" />
            </div>
            <div className="absolute -top-1 -right-1 w-6 h-6 rounded-full flex items-center justify-center shadow" style={{ background: '#c4a882' }}>
              <Sparkles className="w-3 h-3 text-white" />
            </div>
          </div>

          <h2 className="text-lg font-bold mb-1" style={{ color: '#2d1810' }}>
            {t('New: AI Health Assistant')}
          </h2>
          <p className="text-sm mb-4 max-w-[280px] mx-auto leading-relaxed" style={{ color: '#8b7355' }}>
            {t('Meet HealthBridge AI — your personal healthcare guide. Find clinics, compare insurance plans, and get answers to health coverage questions instantly.')}
          </p>

          <div className="space-y-2 mb-5">
            {[
              { icon: MessageCircle, text: t("Ask questions in plain language") },
              { icon: Bot, text: t("Powered by real clinic & insurance data") },
              { icon: Sparkles, text: t("Free to use, no sign-up needed") },
            ].map((item, i) => (
              <div key={i} className="flex items-center gap-2.5 text-left px-3 py-2 rounded-xl" style={{ background: 'rgba(139, 90, 43, 0.07)' }}>
                <item.icon className="w-4 h-4 flex-shrink-0" style={{ color: '#8b5a2b' }} />
                <span className="text-xs" style={{ color: '#5c4033' }}>{item.text}</span>
              </div>
            ))}
          </div>

          <button
            onClick={handleDismiss}
            className="w-full py-2.5 rounded-xl text-white text-sm font-semibold transition-colors shadow-md"
            style={{ background: '#8b5a2b' }}
            onMouseEnter={e => (e.currentTarget.style.background = '#6b4423')}
            onMouseLeave={e => (e.currentTarget.style.background = '#8b5a2b')}
          >
            {t('Got it, let me try!')}
          </button>

          <label className="flex items-center justify-center gap-2 mt-3 cursor-pointer">
            <input
              type="checkbox"
              checked={dontShowAgain}
              onChange={e => setDontShowAgain(e.target.checked)}
              className="w-3.5 h-3.5 rounded"
              style={{ borderColor: '#c4a882', accentColor: '#8b5a2b' }}
            />
            <span className="text-[11px]" style={{ color: '#8b7355' }}>{t("Don't show this again")}</span>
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
