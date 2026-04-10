import { useTranslation } from "react-i18next";
import { Shield, Globe, Smartphone, Eye, Database, Bell, MapPin, Mail, ClipboardList, MessageSquare, Heart } from "lucide-react";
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

interface PolicyCardProps {
  icon: React.ReactNode;
  title: string;
  body: React.ReactNode;
  index?: number;
}

function PolicyCard({ icon, title, body, index = 0 }: PolicyCardProps) {
  return (
    <AnimatedSection delay={index * 50}>
      <div className="showcase-card sc-tilt mb-4">
        <div className="flex items-start gap-3">
          <div style={{ color: "#c8956c", flexShrink: 0, marginTop: 2 }}>{icon}</div>
          <div>
            <h3 style={{ fontFamily: "'Sora', sans-serif", fontWeight: 600, fontSize: "0.95rem", color: "var(--text-primary)", marginBottom: "0.5rem" }}>{title}</h3>
            <div className="sc-body" style={{ fontSize: "0.9rem" }}>{body}</div>
          </div>
        </div>
      </div>
    </AnimatedSection>
  );
}

export default function PrivacyPolicy() {
  const { t } = useTranslation();

  const websitePolicies = [
    {
      icon: <ClipboardList size={18} />,
      title: t("Coverage Quiz"),
      body: <>{t("The Coverage Quiz asks about household size, income, and state of residence to estimate insurance eligibility.")} <strong style={{ color: "var(--text-primary)" }}>{t("None of your quiz responses are stored, saved, or transmitted to any server.")}</strong> {t("All calculations happen entirely in your browser and are discarded when you leave the page.")}</>,
    },
    {
      icon: <MapPin size={18} />,
      title: t("Find Clinics"),
      body: t("The clinic finder allows you to search and filter healthcare facilities. Search queries and filter selections are not stored. If you choose to submit a new clinic through the \"Add Clinic\" form, the clinic information you provide (name, address, services) is saved to our database to help other users — no personal information about the submitter is collected."),
    },
    {
      icon: <MessageSquare size={18} />,
      title: t("Contact Form"),
      body: t("When you submit the contact form, your name, email, and message are stored so our team can respond to your inquiry. This information is only used for communication purposes and is not shared with third parties."),
    },
    {
      icon: <Mail size={18} />,
      title: t("Newsletter"),
      body: t("If you subscribe to our newsletter, your email address is stored to send you updates about {{HealthBridge}} news and healthcare resources. You can unsubscribe at any time. We do not share your email with any third parties."),
    },
    {
      icon: <Heart size={18} />,
      title: t("Donations"),
      body: t("Donations are processed entirely through PayPal or Venmo. {{HealthBridge}} does not collect, store, or have access to any payment information. All transactions are handled by the respective payment provider's privacy policies."),
    },
    {
      icon: <Database size={18} />,
      title: t("Visitor Analytics"),
      body: t("We track unique visitor counts using a privacy-preserving hashed IP address. Your actual IP address is never stored — only an irreversible hash is used to count unique visits. No browsing behavior, pages visited, or session data is tracked."),
    },
    {
      icon: <Globe size={18} />,
      title: t("Language & Settings"),
      body: t("Your language preference and display settings are stored locally in your browser (localStorage) and are never sent to our servers."),
    },
  ];

  const iosPolicies = [
    {
      icon: <ClipboardList size={18} />,
      title: t("Coverage Quiz"),
      body: <>{t("Just like the website, the Coverage Quiz in the iOS app processes all responses locally on your device.")} <strong style={{ color: "var(--text-primary)" }}>{t("No quiz data is stored, transmitted, or sent to any server.")}</strong> {t("Results are calculated on-device and discarded when you leave the screen.")}</>,
    },
    {
      icon: <MapPin size={18} />,
      title: t("Clinics & Map"),
      body: t("When online, the app fetches clinic data from our API. When offline, it uses locally bundled data. The app does not access your device's location unless you explicitly grant permission for map features. Your location data stays on your device and is not sent to our servers."),
    },
    {
      icon: <Bell size={18} />,
      title: t("Push Notifications"),
      body: t("If you enable push notifications, your device token is stored on our server to deliver notifications about healthcare resources and updates. No personal information is associated with your device token. You can disable notifications at any time through your device settings."),
    },
    {
      icon: <Database size={18} />,
      title: t("Local Storage"),
      body: t("The iOS app stores your preferences (such as language selection, dismissed disclaimers, and display settings) locally on your device using Apple's standard storage. This data never leaves your device."),
    },
    {
      icon: <MessageSquare size={18} />,
      title: t("Contact & Newsletter"),
      body: t("Contact form submissions and newsletter subscriptions in the iOS app work identically to the website. Only the information you voluntarily provide (name, email, message) is stored for the purpose of responding to inquiries or sending newsletters."),
    },
  ];

  return (
    <div className="max-w-4xl mx-auto pb-12">

      {/* Hero */}
      <AnimatedSection className="text-center py-10 px-4">
        <div className="sc-eyebrow mb-3">{t('Legal')}</div>
        <h1 className="sc-hero-title mb-3">{t("Privacy Policy")}</h1>
        <p className="sc-body mx-auto mb-2" style={{ maxWidth: 560, fontSize: "1.05rem" }}>
          {t("Your privacy matters to us. {{HealthBridge}} is committed to transparency about how we handle your information.")}
        </p>
        <p className="sc-body" style={{ fontSize: "0.85rem" }}>{t("Last updated: February 6, 2026")}</p>
      </AnimatedSection>

      {/* Commitment */}
      <AnimatedSection delay={60}>
        <div className="showcase-card sc-tilt mb-6">
          <div className="flex items-start gap-3">
            <Eye size={18} style={{ color: "#c8956c", flexShrink: 0, marginTop: 2 }} />
            <div>
              <h2 className="sc-title mb-3">{t("Our Commitment")}</h2>
              <p className="sc-body">
                {t("{{HealthBridge}} is designed to help people find healthcare resources. We believe in minimal data collection — we only gather what is strictly necessary to provide our services. We do not sell, share, or monetize your personal data in any way.")}
              </p>
            </div>
          </div>
        </div>
      </AnimatedSection>

      {/* Website section */}
      <div className="sc-divider">
        <div className="sc-divider-line" />
        <div className="sc-divider-label">
          <Globe size={12} style={{ display: "inline", marginRight: 6 }} />
          {t("Website (healthbridgeus.com)")}
        </div>
        <div className="sc-divider-line" />
      </div>

      <p className="sc-body mb-6" style={{ fontSize: "0.9rem" }}>
        {t("The following outlines what information is and is not collected when you use the {{HealthBridge}} website.")}
      </p>

      {websitePolicies.map((p, i) => (
        <PolicyCard key={p.title} icon={p.icon} title={p.title} body={p.body} index={i} />
      ))}

      {/* iOS section */}
      <div className="sc-divider" style={{ marginTop: "2.5rem" }}>
        <div className="sc-divider-line" />
        <div className="sc-divider-label">
          <Smartphone size={12} style={{ display: "inline", marginRight: 6 }} />
          {t("iOS App")}
        </div>
        <div className="sc-divider-line" />
      </div>

      <p className="sc-body mb-6" style={{ fontSize: "0.9rem" }}>
        {t("The following outlines what information is and is not collected when you use the {{HealthBridge}} iOS app.")}
      </p>

      {iosPolicies.map((p, i) => (
        <PolicyCard key={p.title} icon={p.icon} title={p.title} body={p.body} index={i} />
      ))}

      {/* Summary */}
      <div className="sc-divider" style={{ marginTop: "2.5rem" }}>
        <div className="sc-divider-line" />
        <div className="sc-divider-label">
          <Shield size={12} style={{ display: "inline", marginRight: 6 }} />
          {t("Summary")}
        </div>
        <div className="sc-divider-line" />
      </div>

      <AnimatedSection delay={0}>
        <div className="showcase-card sc-tilt mb-5">
          <div className="grid sm:grid-cols-2 gap-6">
            <div>
              <p className="sc-eyebrow mb-3" style={{ color: "#5c3d2e" }}>{t("What we DO NOT collect")}</p>
              <ul className="space-y-2">
                {[
                  t("Quiz responses or health information"),
                  t("Payment or financial information"),
                  t("Browsing history or page tracking"),
                  t("Your actual IP address"),
                  t("Device location (without permission)"),
                  t("Third-party tracking or advertising data"),
                ].map((item, i) => (
                  <li key={i} className="flex items-start gap-2 sc-body" style={{ fontSize: "0.88rem" }}>
                    <span style={{ color: "#5a9e5a", fontWeight: 700, flexShrink: 0 }}>✓</span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <p className="sc-eyebrow mb-3" style={{ color: "#1a75ff" }}>{t("What we DO collect (only when you provide it)")}</p>
              <ul className="space-y-2">
                {[
                  t("Contact form submissions (name, email, message)"),
                  t("Newsletter email subscriptions"),
                  t("User-submitted clinic information"),
                  t("Hashed visitor count (privacy-preserving)"),
                  t("Push notification device tokens (iOS)"),
                ].map((item, i) => (
                  <li key={i} className="flex items-start gap-2 sc-body" style={{ fontSize: "0.88rem" }}>
                    <span style={{ color: "#1a75ff", fontWeight: 700, flexShrink: 0 }}>•</span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </AnimatedSection>

      {/* Questions */}
      <AnimatedSection delay={60}>
        <div className="showcase-card sc-tilt">
          <h2 className="sc-title mb-3">{t("Questions?")}</h2>
          <p className="sc-body" style={{ fontSize: "0.9rem" }}>
            {t("If you have any questions about this privacy policy or how your data is handled, please reach out through our")} <a href="/contact" style={{ color: "#1a75ff", textDecoration: "underline" }}>{t("Contact page")}</a>{t(". We are happy to address any concerns.")}
          </p>
        </div>
      </AnimatedSection>
    </div>
  );
}
