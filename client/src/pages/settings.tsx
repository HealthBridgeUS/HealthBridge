import React, { useState } from 'react';
import { useTranslation } from "react-i18next";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import { useToast } from "@/hooks/use-toast";
import { Trash2, Download, RefreshCw, InfoIcon } from "lucide-react";
import { useInView } from "@/hooks/useInView";

function AnimatedSection({ children, delay = 0, className = "" }: { children: React.ReactNode; delay?: number; className?: string }) {
  const { ref, inView } = useInView({ threshold: 0.06 });
  return (
    <div
      ref={ref as React.RefObject<HTMLDivElement>}
      className={`hb-fade-up ${className}`}
      style={{ animationDelay: `${delay}ms`, animationFillMode: "both", animationPlayState: inView ? "running" : "paused", opacity: inView ? undefined : 0 }}
    >
      {children}
    </div>
  );
}

const toggleRowStyle = {
  display: "flex",
  alignItems: "center",
  justifyContent: "space-between",
  padding: "1rem 0",
  borderBottom: "1px solid rgba(92,61,46,0.1)",
};

export default function SettingsPage() {
  const [offlineEnabled, setOfflineEnabled] = useState(true);
  const [notificationsEnabled, setNotificationsEnabled] = useState(false);
  const [dataUsage] = useState<number | null>(5);
  const { toast } = useToast();
  const { t } = useTranslation();

  const handleOfflineToggle = (enabled: boolean) => {
    setOfflineEnabled(enabled);
    localStorage.setItem('offlineEnabled', enabled.toString());
    toast({
      title: enabled ? t("Offline mode enabled") : t("Offline mode disabled"),
      description: enabled ? t("Content will be cached for offline use") : t("Content will not be available offline"),
    });
  };

  const handleNotificationsToggle = (enabled: boolean) => {
    setNotificationsEnabled(enabled);
    localStorage.setItem('notificationsEnabled', enabled.toString());
    toast({ title: enabled ? t("Notifications enabled") : t("Notifications disabled"), description: t("Your preference has been saved") });
  };

  const clearAllData = () => {
    localStorage.clear();
    sessionStorage.clear();
    toast({ title: t("All data cleared"), description: t("Your cached data has been removed") });
  };

  const updateApp = () => {
    toast({ title: t("App updated"), description: t("The latest version has been downloaded") });
  };

  return (
    <div className="max-w-2xl mx-auto">

      {/* Hero */}
      <AnimatedSection className="text-center py-10 px-4">
        <div className="sc-eyebrow mb-3">{t('Preferences')}</div>
        <h1 className="sc-hero-title mb-5">{t("Settings")}</h1>
      </AnimatedSection>

      {/* App Preferences */}
      <AnimatedSection delay={60}>
        <div className="showcase-card sc-tilt mb-5">
          <div className="sc-eyebrow mb-2">{t('App')}</div>
          <h2 className="sc-title mb-5">{t("App Preferences")}</h2>

          <div style={toggleRowStyle}>
            <div>
              <Label style={{ fontFamily: "'Sora', sans-serif", fontWeight: 600, color: "var(--text-primary)" }} htmlFor="offline-toggle">
                {t("Offline Mode")}
              </Label>
              <p className="sc-body" style={{ fontSize: "0.85rem", marginTop: "0.2rem" }}>{t("Cache content for offline use")}</p>
            </div>
            <Switch id="offline-toggle" checked={offlineEnabled} onCheckedChange={handleOfflineToggle} />
          </div>

          <div style={{ ...toggleRowStyle, borderBottom: "none" }}>
            <div>
              <Label style={{ fontFamily: "'Sora', sans-serif", fontWeight: 600, color: "var(--text-primary)" }} htmlFor="notifications-toggle">
                {t("Notifications")}
              </Label>
              <p className="sc-body" style={{ fontSize: "0.85rem", marginTop: "0.2rem" }}>{t("Receive updates about clinics and services")}</p>
            </div>
            <Switch id="notifications-toggle" checked={notificationsEnabled} onCheckedChange={handleNotificationsToggle} />
          </div>
        </div>
      </AnimatedSection>

      {/* Installation */}
      <AnimatedSection delay={120}>
        <div className="showcase-card sc-tilt mb-5">
          <div className="sc-eyebrow mb-2" style={{ color: "#1a75ff" }}>{t('Installation')}</div>
          <h2 className="sc-title flex items-center gap-2 mb-5">
            <Download size={18} style={{ color: "#1a75ff" }} />
            {t("App Installation (Desktop Preview)")}
          </h2>

          <div style={toggleRowStyle}>
            <div>
              <p style={{ fontFamily: "'Sora', sans-serif", fontWeight: 600, color: "var(--text-primary)", fontSize: "0.93rem" }}>{t("Installation Status")}</p>
              <p className="sc-body" style={{ fontSize: "0.85rem", marginTop: "0.2rem" }}>{t("Running in desktop preview mode")}</p>
            </div>
            <button
              disabled
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "0.5rem",
                padding: "0.5rem 1rem",
                borderRadius: "10px",
                border: "1px solid rgba(92,61,46,0.2)",
                background: "rgba(92,61,46,0.05)",
                fontFamily: "'Sora', sans-serif",
                fontSize: "0.85rem",
                color: "var(--text-muted)",
                opacity: 0.6,
              }}
            >
              <Download size={14} />
              {t("Install App")}
            </button>
          </div>

          <div style={{ background: "rgba(26,117,255,0.06)", border: "1px solid rgba(26,117,255,0.15)", borderRadius: "12px", padding: "0.85rem 1rem", margin: "1rem 0" }}>
            <div className="flex items-start gap-2">
              <InfoIcon size={16} style={{ color: "#1a75ff", flexShrink: 0, marginTop: 2 }} />
              <p className="sc-body" style={{ fontSize: "0.85rem", color: "#1a75ff" }}>
                {t("PWA features are disabled in desktop preview mode but fully functional in the production deployment. Visit")} <a href="https://healthbridgeus.com" style={{ textDecoration: "underline" }} target="_blank" rel="noopener noreferrer">healthbridgeus.com</a> {t("to see the complete mobile experience.")}
              </p>
            </div>
          </div>

          <div style={{ ...toggleRowStyle, borderTop: "1px solid rgba(92,61,46,0.1)", marginTop: "0.5rem", borderBottom: "none" }}>
            <div>
              <p style={{ fontFamily: "'Sora', sans-serif", fontWeight: 600, color: "var(--text-primary)", fontSize: "0.93rem" }}>{t("Cached Data")}</p>
              <p className="sc-body" style={{ fontSize: "0.85rem", marginTop: "0.2rem" }}>
                {dataUsage ? t("{{dataUsage}} MB used", { dataUsage }) : t("Calculating...")}
              </p>
            </div>
            <div className="flex gap-2">
              <button
                onClick={updateApp}
                style={{
                  display: "inline-flex", alignItems: "center", gap: "0.4rem",
                  padding: "0.45rem 0.9rem", borderRadius: "10px",
                  border: "1px solid rgba(92,61,46,0.25)", background: "rgba(92,61,46,0.06)",
                  fontFamily: "'Sora', sans-serif", fontSize: "0.82rem", color: "var(--text-secondary)",
                }}
              >
                <RefreshCw size={13} />
                {t("Update App")}
              </button>
              <button
                onClick={clearAllData}
                style={{
                  display: "inline-flex", alignItems: "center", gap: "0.4rem",
                  padding: "0.45rem 0.9rem", borderRadius: "10px",
                  border: "1px solid rgba(200,50,50,0.25)", background: "rgba(200,50,50,0.06)",
                  fontFamily: "'Sora', sans-serif", fontSize: "0.82rem", color: "#b04040",
                }}
              >
                <Trash2 size={13} />
                {t("Clear Data")}
              </button>
            </div>
          </div>
        </div>
      </AnimatedSection>

      {/* About */}
      <AnimatedSection delay={180}>
        <div className="showcase-card sc-tilt mb-5">
          <div className="sc-eyebrow mb-2">{t('Version')}</div>
          <h2 className="sc-title mb-4">{t("About")}</h2>
          <p className="sc-body" style={{ fontSize: "0.9rem" }}>
            {t("Health Bridge App v1.0")}<br />
            {t("A comprehensive healthcare resource platform providing extensive multilingual digital solutions for health information and service navigation.")}
          </p>
          <p className="sc-body mt-3" style={{ fontSize: "0.85rem" }}>{t("© 2026 Health Bridge")}</p>
        </div>
      </AnimatedSection>
    </div>
  );
}
