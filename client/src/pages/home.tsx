import { useRef, useState, useEffect } from "react";
import { Link } from "wouter";
import { ClipboardList, Stethoscope, MapPin, Building2, Globe, BookOpen, CalendarDays } from "lucide-react";
import VisitCounter from "@/components/VisitCounter";
import GlassButton from "@/components/GlassButton";
import SlidingText from "@/components/SlidingText";
import LanguageSelector from "@/components/LanguageSelector";
import { useTranslation } from "react-i18next";
import { useInView } from "@/hooks/useInView";

function useCountUp(target: number, active: boolean, duration = 1800) {
  const [count, setCount] = useState(0);
  useEffect(() => {
    if (!active) return;
    let start = 0;
    const step = Math.ceil(target / (duration / 16));
    const timer = setInterval(() => {
      start += step;
      if (start >= target) {
        setCount(target);
        clearInterval(timer);
      } else {
        setCount(start);
      }
    }, 16);
    return () => clearInterval(timer);
  }, [active, target, duration]);
  return count;
}

function StatCard({ value, suffix, label, delay }: { value: number; suffix: string; label: string; delay: number }) {
  const { ref, inView } = useInView({ threshold: 0.3 });
  const count = useCountUp(value, inView);
  return (
    <div
      ref={ref as React.RefObject<HTMLDivElement>}
      className="glass-card rounded-3xl p-8 text-center hb-fade-up"
      style={{ animationDelay: `${delay}ms`, animationFillMode: "both" }}
    >
      <div className="text-5xl font-bold mb-2" style={{ color: "var(--text-primary)", letterSpacing: "-0.03em" }}>
        {inView ? count.toLocaleString() : 0}{suffix}
      </div>
      <div className="text-sm font-medium uppercase tracking-widest" style={{ color: "var(--text-muted)" }}>
        {label}
      </div>
    </div>
  );
}

function AnimatedSection({ children, className, delay = 0 }: { children: React.ReactNode; className?: string; delay?: number }) {
  const { ref, inView } = useInView({ threshold: 0.1 });
  return (
    <div
      ref={ref as React.RefObject<HTMLDivElement>}
      className={`${className ?? ""} hb-fade-up`}
      style={{
        animationDelay: `${delay}ms`,
        animationFillMode: "both",
        animationPlayState: inView ? "running" : "paused",
        opacity: inView ? undefined : 0,
      }}
    >
      {children}
    </div>
  );
}

export default function Home() {
  const { t } = useTranslation();

  const featureCards = [
    {
      icon: ClipboardList,
      title: t("Insurance Information"),
      desc: t("Find out if you qualify for free or low-cost health coverage."),
      href: "/coverage-quiz",
      label: t("Learn More"),
    },
    {
      icon: MapPin,
      title: t("Find Nearby Clinics"),
      desc: t("Locate affordable healthcare providers in your area."),
      href: "/clinics",
      label: t("Find Clinics"),
    },
    {
      icon: BookOpen,
      title: t("Community Programs"),
      desc: t("Explore local health programs and support services."),
      href: "/resources",
      label: t("View More"),
    },
    {
      icon: Building2,
      title: t("Insurance Providers"),
      desc: t("Browse 50+ health insurance providers and compare plans."),
      href: "/insurance-providers",
      label: t("View Providers"),
    },
  ];

  return (
    <div className="w-full max-w-6xl mx-auto overflow-x-hidden">

      {/* Hero */}
      <section className="text-center py-16 px-4 space-y-8">
        <div
          className="hb-fade-up"
          style={{ animationDelay: "0ms", animationFillMode: "both" }}
        >
          <div
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full mb-6 text-xs font-semibold uppercase tracking-widest"
            style={{ background: "rgba(92, 61, 46, 0.08)", color: "var(--text-secondary)" }}
          >
            <span
              style={{
                width: 6, height: 6, borderRadius: "50%",
                background: "#c8956c",
                display: "inline-block",
                animation: "hb-pulse 2s ease-in-out infinite",
              }}
            />
            {t("Healthcare Access Platform")}
          </div>
          <h1
            className="font-bold mb-4"
            style={{
              fontSize: "clamp(2.4rem, 6vw, 4rem)",
              lineHeight: 1.1,
              letterSpacing: "-0.03em",
              color: "var(--text-primary)",
            }}
          >
            {t("Welcome to {{HealthBridge}}")}
          </h1>
          <div className="mx-auto" style={{ maxWidth: 520 }}>
            <SlidingText />
          </div>
        </div>

        <div
          className="flex flex-col sm:flex-row gap-3 justify-center hb-fade-up"
          style={{ animationDelay: "120ms", animationFillMode: "both" }}
        >
          <Link href="/coverage-quiz">
            <button
              className="hb-cta-primary"
              data-testid="button-take-coverage-quiz"
            >
              <ClipboardList size={16} />
              {t("Take Coverage Quiz")}
            </button>
          </Link>
          <Link href="/clinics">
            <button className="hb-cta-secondary" data-testid="button-locate-clinics">
              {t("Locate Nearby Clinics")}
            </button>
          </Link>
        </div>

        <div
          className="flex flex-wrap justify-center gap-3 hb-fade-up"
          style={{ animationDelay: "200ms", animationFillMode: "both" }}
        >
          <div
            className="glass-card px-5 py-2.5 rounded-full flex items-center gap-2 border border-white/30"
          >
            <span style={{ color: "var(--text-muted)", fontSize: 13 }}>{t("Trusted by")}</span>
            <VisitCounter />
            <span style={{ color: "var(--text-muted)", fontSize: 13 }}>{t("people")}</span>
          </div>
          <div
            className="glass-card px-4 py-2.5 rounded-full flex items-center gap-2 border border-white/30"
          >
            <Globe size={14} style={{ color: "var(--text-muted)" }} />
            <span style={{ color: "var(--text-muted)", fontSize: 13 }}>{t("Language")}</span>
            <LanguageSelector />
          </div>
        </div>
      </section>

      {/* Stats Row */}
      <section className="grid grid-cols-3 gap-4 px-4 mb-12">
        <StatCard value={3000} suffix="+" label={t("Clinics Nationwide")} delay={0} />
        <StatCard value={55} suffix="+" label={t("Insurance Providers")} delay={100} />
        <StatCard value={18} suffix="+" label={t("Languages Supported")} delay={200} />
      </section>

      {/* Featured Quiz Section */}
      <AnimatedSection className="px-4 mb-12" delay={0}>
        <div
          className="glass-effect rounded-3xl p-8 md:p-10 depth-3"
          style={{
            background: "linear-gradient(135deg, #faf6f1 0%, #f5ebe0 100%)",
            borderTop: "1px solid rgba(200, 149, 108, 0.25)",
          }}
        >
          <div className="flex flex-col md:flex-row items-center gap-8">
            <div className="flex-1 space-y-4">
              <div
                className="inline-block px-3 py-1 rounded-full text-xs font-bold uppercase tracking-widest"
                style={{ background: "rgba(26, 117, 255, 0.1)", color: "#1a75ff" }}
              >
                {t("New Feature")}
              </div>
              <h2 className="text-2xl md:text-3xl font-bold" style={{ color: "var(--text-primary)", letterSpacing: "-0.02em" }}>
                {t("Find the Right Health Coverage for You")}
              </h2>
              <p style={{ color: "var(--text-secondary)", lineHeight: 1.7, fontSize: 16 }}>
                {t("Answer a few quick questions to discover which health insurance options match your situation.")}
              </p>
              <Link href="/coverage-quiz">
                <button className="hb-cta-primary mt-2">
                  <ClipboardList size={16} />
                  {t("Start Coverage Quiz")}
                </button>
              </Link>
            </div>
            <div className="md:w-64 shrink-0">
              <div
                className="rounded-2xl p-5 space-y-3"
                style={{
                  background: "#fdfcfb",
                  border: "1px solid rgba(67, 20, 7, 0.08)",
                  boxShadow: "0 4px 24px rgba(67,20,7,0.07)",
                }}
              >
                <div style={{ height: 8, width: 80, borderRadius: 99, background: "rgba(26,117,255,0.15)" }} />
                <div style={{ height: 6, width: "100%", borderRadius: 99, background: "rgba(67,20,7,0.07)" }} />
                <div style={{ height: 6, width: "70%", borderRadius: 99, background: "rgba(67,20,7,0.07)" }} />
                <div style={{ height: 36, borderRadius: 10, background: "rgba(26,117,255,0.12)", marginTop: 8 }} />
                <div className="flex gap-2 pt-1">
                  {[1, 2, 3].map((n) => (
                    <div
                      key={n}
                      style={{
                        width: 28, height: 28, borderRadius: "50%",
                        background: n === 1 ? "#1a75ff" : "rgba(26,117,255,0.12)",
                        display: "flex", alignItems: "center", justifyContent: "center",
                        fontSize: 11, fontWeight: 700,
                        color: n === 1 ? "white" : "#1a75ff",
                      }}
                    >
                      {n}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </AnimatedSection>

      {/* Feature Cards */}
      <section className="px-4 mb-12">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-5">
          {featureCards.map((card, i) => {
            const Icon = card.icon;
            return (
              <AnimatedSection key={i} delay={i * 80}>
                <div className="glass-card rounded-3xl p-7 h-full flex flex-col liquid-scale hover:depth-3 transition-all duration-500">
                  <div
                    className="w-12 h-12 rounded-2xl flex items-center justify-center mb-5"
                    style={{ background: "rgba(92, 61, 46, 0.08)" }}
                  >
                    <Icon size={22} style={{ color: "var(--text-secondary)" }} />
                  </div>
                  <h2 className="text-base font-semibold mb-2" style={{ color: "var(--text-primary)" }}>
                    {card.title}
                  </h2>
                  <p className="text-sm flex-1 mb-5" style={{ color: "var(--text-muted)", lineHeight: 1.6 }}>
                    {card.desc}
                  </p>
                  <Link href={card.href}>
                    <span
                      className="text-sm font-semibold cursor-pointer hb-link-arrow"
                      style={{ color: "var(--text-secondary)" }}
                    >
                      {card.label} &rarr;
                    </span>
                  </Link>
                </div>
              </AnimatedSection>
            );
          })}
        </div>
      </section>

      {/* Partnership */}
      <AnimatedSection className="px-4 mb-12" delay={0}>
        <div
          className="rounded-3xl p-8 md:p-10 text-center space-y-4"
          style={{
            background: "linear-gradient(135deg, rgba(134, 187, 134, 0.12) 0%, rgba(92, 168, 196, 0.08) 100%)",
            border: "1px solid rgba(134, 187, 134, 0.2)",
          }}
        >
          <div
            className="inline-block px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-widest"
            style={{ background: "rgba(76, 153, 76, 0.12)", color: "#3d7a3d" }}
          >
            {t("New Partnership")}
          </div>
          <h2 className="text-2xl md:text-3xl font-bold" style={{ color: "#2a4a2a", letterSpacing: "-0.02em" }}>
            {t("Partnering with Glow Community Center")}
          </h2>
          <p style={{ color: "#3d5a3d", lineHeight: 1.7, maxWidth: 640, margin: "0 auto", fontSize: 15 }}>
            {t("We are excited to announce our new partnership with Glow Community Center to expand healthcare access and wellness programs in our community. Together, we are bringing more resources and support directly to families who need it most.")}
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center pt-2">
            <Link href="/about">
              <button
                className="px-6 py-2.5 rounded-2xl text-sm font-semibold transition-all duration-300"
                style={{ background: "#3d7a3d", color: "white" }}
                data-testid="button-partnership-learn-more"
              >
                {t("Learn More About Our Partnership")}
              </button>
            </Link>
            <Link href="/contact">
              <button
                className="px-6 py-2.5 rounded-2xl text-sm font-semibold transition-all duration-300"
                style={{ background: "rgba(76, 153, 76, 0.12)", color: "#3d7a3d", border: "1px solid rgba(76,153,76,0.2)" }}
                data-testid="button-partnership-get-involved"
              >
                {t("Get Involved")}
              </button>
            </Link>
          </div>
        </div>
      </AnimatedSection>

      {/* Congressional App Challenge Award */}
      <AnimatedSection className="px-4 mb-12" delay={0}>
        <div
          className="glass-card rounded-3xl p-8 flex flex-col sm:flex-row items-center gap-8"
          style={{ borderTop: "1px solid rgba(200, 149, 108, 0.2)" }}
        >
          <div className="shrink-0">
            <div
              className="rounded-2xl p-5"
              style={{ background: "rgba(26, 60, 130, 0.06)" }}
            >
              <img
                src="/assets/congressional-app-challenge.png"
                alt="Congressional App Challenge"
                className="h-36 w-auto object-contain"
              />
            </div>
          </div>
          <div className="flex-1 text-center sm:text-left space-y-3">
            <div
              className="inline-block px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-widest"
              style={{ background: "rgba(200, 149, 108, 0.15)", color: "#8b5a2b" }}
            >
              {t("1st Place Winner")}
            </div>
            <h3 className="text-2xl font-bold" style={{ color: "var(--text-primary)", letterSpacing: "-0.02em" }}>
              {t("Congressional App Challenge Winner")}
            </h3>
            <p style={{ color: "var(--text-secondary)", lineHeight: 1.7, fontSize: 15 }}>
              {t("{{HealthBridge}} is proud to announce that we have won 1st place in the Congressional App Challenge for New York's 3rd Congressional District, represented by Congressman Tom Suozzi.")}
            </p>
          </div>
        </div>
      </AnimatedSection>

      {/* Social Media */}
      <AnimatedSection className="px-4 pb-16 text-center space-y-6" delay={0}>
        <h2 className="text-2xl font-semibold" style={{ color: "var(--text-primary)", letterSpacing: "-0.02em" }}>
          {t("Connect With Us")}
        </h2>
        <p style={{ color: "var(--text-muted)", fontSize: 15 }}>
          {t("Follow us on social media for health tips, community updates, and latest resources")}
        </p>
        <div className="flex justify-center gap-4">
          <a
            href="https://www.instagram.com/health_bridge_us/?hl=en"
            target="_blank"
            rel="noopener noreferrer"
            className="glass-card rounded-2xl p-5 liquid-scale hover:depth-2 transition-all duration-300 group"
          >
            <div className="flex flex-col items-center gap-3">
              <div className="w-12 h-12 rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300"
                style={{ background: "linear-gradient(135deg, #833ab4, #fd1d1d, #fcb045)" }}
              >
                <svg className="w-6 h-6 text-white" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
                </svg>
              </div>
              <span className="text-sm font-medium" style={{ color: "var(--text-secondary)" }}>Instagram</span>
            </div>
          </a>

          <a
            href="https://www.reddit.com/user/Health_Bridge/"
            target="_blank"
            rel="noopener noreferrer"
            className="glass-card rounded-2xl p-5 liquid-scale hover:depth-2 transition-all duration-300 group"
          >
            <div className="flex flex-col items-center gap-3">
              <div className="w-12 h-12 rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300"
                style={{ background: "linear-gradient(135deg, #ff4500, #ff6534)" }}
              >
                <svg className="w-6 h-6 text-white" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0zm5.01 4.744c.688 0 1.25.561 1.25 1.249a1.25 1.25 0 0 1-2.498.056l-2.597-.547-.8 3.747c1.824.07 3.48.632 4.674 1.488.308-.309.73-.491 1.207-.491.968 0 1.754.786 1.754 1.754 0 .716-.435 1.333-1.01 1.614a3.111 3.111 0 0 1 .042.52c0 2.694-3.13 4.87-7.004 4.87-3.874 0-7.004-2.176-7.004-4.87 0-.183.015-.366.043-.534A1.748 1.748 0 0 1 4.028 12c0-.968.786-1.754 1.754-1.754.463 0 .898.196 1.207.49 1.207-.883 2.878-1.43 4.744-1.487l.885-4.182a.342.342 0 0 1 .14-.197.35.35 0 0 1 .238-.042l2.906.617a1.214 1.214 0 0 1 1.108-.701zM9.25 12C8.561 12 8 12.562 8 13.25c0 .687.561 1.248 1.25 1.248.687 0 1.248-.561 1.248-1.249 0-.688-.561-1.249-1.249-1.249zm5.5 0c-.687 0-1.248.561-1.248 1.25 0 .687.561 1.248 1.249 1.248.688 0 1.249-.561 1.249-1.249 0-.687-.562-1.249-1.25-1.249zm-5.466 3.99a.327.327 0 0 0-.231.094.33.33 0 0 0 0 .463c.842.842 2.484.913 2.961.913.477 0 2.105-.056 2.961-.913a.361.361 0 0 0 .029-.463.33.33 0 0 0-.464 0c-.547.533-1.684.73-2.512.73-.828 0-1.979-.196-2.512-.73a.326.326 0 0 0-.232-.095z"/>
                </svg>
              </div>
              <span className="text-sm font-medium" style={{ color: "var(--text-secondary)" }}>Reddit</span>
            </div>
          </a>
        </div>
      </AnimatedSection>

    </div>
  );
}
