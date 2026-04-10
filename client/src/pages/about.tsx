import { useTranslation } from "react-i18next";
import { useInView } from "@/hooks/useInView";

function AnimatedSection({ children, delay = 0, className = "" }: { children: React.ReactNode; delay?: number; className?: string }) {
  const { ref, inView } = useInView({ threshold: 0.08 });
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

export default function About() {
  const { t } = useTranslation();

  return (
    <div className="max-w-4xl mx-auto">

      {/* Hero */}
      <AnimatedSection className="text-center py-10 px-4">
        <div className="sc-eyebrow mb-3">{t('Our Story')}</div>
        <h1 className="sc-hero-title mb-6">{t('About {{HealthBridge}}')}</h1>
        <p className="sc-body mx-auto" style={{ maxWidth: 560, fontSize: "1.05rem" }}>
          {t('Our mission is to make healthcare accessible')}
        </p>
      </AnimatedSection>

      {/* What We Do / Our Impact */}
      <div className="sc-divider">
        <div className="sc-divider-line" />
        <div className="sc-divider-label">{t('What We Do')}</div>
        <div className="sc-divider-line" />
      </div>

      <div className="grid md:grid-cols-2 gap-5 mb-4">
        <AnimatedSection delay={0}>
          <div className="showcase-card h-full sc-tilt">
            <div className="sc-eyebrow">{t('Mission')}</div>
            <h2 className="sc-title">{t('What We Do')}</h2>
            <ul className="space-y-3 mt-2">
              {[
                t('Connect people with affordable healthcare options'),
                t('Provide guidance on insurance eligibility'),
                t('Help locate free and low-cost clinics'),
                t('Offer resources in multiple languages'),
              ].map((item, i) => (
                <li key={i} className="flex items-start gap-3">
                  <span style={{ width: 6, height: 6, borderRadius: "50%", background: "#c8956c", flexShrink: 0, marginTop: 8, display: "inline-block" }} />
                  <span className="sc-body" style={{ lineHeight: 1.6 }}>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </AnimatedSection>

        <AnimatedSection delay={80}>
          <div className="showcase-card h-full sc-tilt">
            <div className="sc-eyebrow">{t('Impact')}</div>
            <h2 className="sc-title">{t('Our Impact')}</h2>
            <ul className="space-y-3 mt-2">
              {[
                t('Thousands of families connected to care'),
                t('Network of over 100 partner clinics'),
                t('Resources available in multiple languages'),
                t('Free eligibility checks and guidance'),
              ].map((item, i) => (
                <li key={i} className="flex items-start gap-3">
                  <span style={{ width: 6, height: 6, borderRadius: "50%", background: "#c8956c", flexShrink: 0, marginTop: 8, display: "inline-block" }} />
                  <span className="sc-body" style={{ lineHeight: 1.6 }}>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </AnimatedSection>
      </div>

      {/* Partners */}
      <div className="sc-divider">
        <div className="sc-divider-line" />
        <div className="sc-divider-label">{t('Our Partners')}</div>
        <div className="sc-divider-line" />
      </div>

      <AnimatedSection>
        <div className="showcase-card mb-4 sc-tilt">
          <div className="sc-eyebrow">{t('Organizations We Work With')}</div>
          <p className="sc-body mb-8">{t('partnership_and_hosting_description')}</p>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 items-center justify-items-center">
            {[
              { src: "/glow_logo.png", alt: "Glow Community Center", testid: "partner-logo-glow" },
              { src: "/uca_logo.jpeg", alt: "United Cultural Association", testid: "partner-logo-uca" },
              { src: "/ycs_logo.png", alt: "Youth Civic Service", testid: "partner-logo-ycs" },
            ].map((p) => (
              <div
                key={p.testid}
                data-testid={p.testid}
                className="rounded-2xl p-5 flex items-center justify-center w-full transition-all duration-300"
                style={{
                  background: "rgba(92,61,46,0.05)",
                  border: "1px solid rgba(92,61,46,0.1)",
                  height: 120,
                  transition: "transform 0.3s cubic-bezier(0.34,1.56,0.64,1), border-color 0.25s",
                }}
                onMouseEnter={e => (e.currentTarget.style.transform = "translateY(-3px)")}
                onMouseLeave={e => (e.currentTarget.style.transform = "")}
              >
                <img src={p.src} alt={p.alt} className="max-h-20 max-w-full object-contain" />
              </div>
            ))}
          </div>
        </div>
      </AnimatedSection>

    </div>
  );
}
