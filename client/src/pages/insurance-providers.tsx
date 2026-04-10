import { useState, useMemo } from "react";
import { Input } from "@/components/ui/input";
import { Search, ExternalLink, AlertTriangle, Heart, Building2, Users, MapPin, ChevronDown, ChevronUp } from "lucide-react";
import { insuranceProviders, categories, costSharingReference, type InsuranceProvider } from "@/data/insuranceProviders";
import { useTranslation } from "react-i18next";
import { useInView } from "@/hooks/useInView";

function AnimatedSection({ children, delay = 0, className = "" }: { children: React.ReactNode; delay?: number; className?: string }) {
  const { ref, inView } = useInView({ threshold: 0.04 });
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

const categoryAccent: Record<string, string> = {
  medicaid: "#5a9e5a",
  marketplace: "#1a75ff",
  medicare: "#8b5cf6",
  bcbs: "#0ea5e9",
  national: "#f97316",
  regional: "#14b8a6",
  "dual-eligible": "#6366f1",
};

export default function InsuranceProviders() {
  const { t } = useTranslation();
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [showLowIncomeOnly, setShowLowIncomeOnly] = useState(false);
  const [expandedProviders, setExpandedProviders] = useState<Set<string>>(new Set());

  const filteredProviders = useMemo(() => {
    return insuranceProviders.filter((provider) => {
      const matchesSearch =
        provider.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        provider.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
        provider.states.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesCategory = selectedCategory === "all" || provider.category === selectedCategory;
      const matchesLowIncome = !showLowIncomeOnly || provider.lowIncomeOptions;
      return matchesSearch && matchesCategory && matchesLowIncome;
    });
  }, [searchQuery, selectedCategory, showLowIncomeOnly]);

  const toggleExpanded = (id: string) => {
    setExpandedProviders((prev) => {
      const newSet = new Set(prev);
      if (newSet.has(id)) { newSet.delete(id); } else { newSet.add(id); }
      return newSet;
    });
  };

  const getCategoryLabel = (category: string) => {
    const cat = categories.find(c => c.id === category);
    return cat ? cat.name : category;
  };

  const inputStyle = {
    background: "rgba(250,246,241,0.6)",
    border: "1px solid rgba(92,61,46,0.2)",
    borderRadius: "12px",
    fontFamily: "'Sora', sans-serif",
    fontSize: "0.93rem",
    color: "var(--text-primary)",
    paddingLeft: "2.5rem",
  };

  return (
    <div className="max-w-5xl mx-auto">

      {/* Hero */}
      <AnimatedSection className="text-center py-10 px-4">
        <div className="sc-eyebrow mb-3">{t('Coverage')}</div>
        <h1 className="sc-hero-title mb-5">{t('Insurance Providers Directory')}</h1>
        <p className="sc-body mx-auto" style={{ maxWidth: 540, fontSize: "1.05rem" }}>
          {t('Explore health insurance options from 50+ providers across the United States. Find plans that fit your needs and budget.')}
        </p>
      </AnimatedSection>

      {/* Search & Filter */}
      <AnimatedSection delay={60}>
        <div className="showcase-card sc-tilt mb-6">
          <div className="relative mb-4">
            <Search size={16} style={{ position: "absolute", left: 14, top: "50%", transform: "translateY(-50%)", color: "var(--text-muted)" }} />
            <Input
              placeholder={t('Search by provider name, state, or keyword...')}
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              style={inputStyle}
            />
          </div>
          <div className="flex flex-wrap gap-2 mb-4">
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setSelectedCategory(cat.id)}
                style={{
                  padding: "0.3rem 0.85rem",
                  borderRadius: "20px",
                  fontSize: "0.78rem",
                  fontFamily: "'Sora', sans-serif",
                  fontWeight: 500,
                  border: selectedCategory === cat.id ? "none" : "1px solid rgba(92,61,46,0.2)",
                  background: selectedCategory === cat.id ? "linear-gradient(135deg, #5c3d2e, #c8956c)" : "transparent",
                  color: selectedCategory === cat.id ? "#fff" : "var(--text-secondary)",
                }}
              >
                {cat.name}
              </button>
            ))}
          </div>
          <div className="flex items-center gap-4">
            <button
              onClick={() => setShowLowIncomeOnly(!showLowIncomeOnly)}
              style={{
                display: "inline-flex", alignItems: "center", gap: "0.4rem",
                padding: "0.3rem 0.85rem", borderRadius: "20px", fontSize: "0.78rem",
                fontFamily: "'Sora', sans-serif", fontWeight: 500,
                border: showLowIncomeOnly ? "none" : "1px solid rgba(92,61,46,0.2)",
                background: showLowIncomeOnly ? "linear-gradient(135deg, #5a9e5a, #3d7a3d)" : "transparent",
                color: showLowIncomeOnly ? "#fff" : "var(--text-secondary)",
              }}
            >
              <Heart size={13} />
              {t('Low-Income Options Only')}
            </button>
            <span className="sc-body" style={{ fontSize: "0.82rem" }}>
              {t('Showing')} {filteredProviders.length} {t('of')} {insuranceProviders.length} {t('providers')}
            </span>
          </div>
        </div>
      </AnimatedSection>

      {/* Cost Reference */}
      <AnimatedSection delay={120}>
        <div className="showcase-card sc-tilt mb-6">
          <div className="sc-eyebrow mb-2">{t('Quick Reference')}</div>
          <h2 className="sc-title mb-5">{t('2025 Cost-Sharing Quick Reference')}</h2>
          <div className="grid md:grid-cols-3 gap-6">
            {[
              {
                label: t('Medicaid (Typical)'),
                color: "#5a9e5a",
                rows: [[t('Premium'), "$0"], [t('Primary Care'), "$0"], [t('Specialist'), "$0"], [t('Prescriptions'), "$0-$4"]],
              },
              {
                label: t('ACA Marketplace'),
                color: "#1a75ff",
                rows: [[t('Out-of-Pocket Max'), "$9,450"], [t('Bronze Deductible'), "~$7,069"], [t('Silver Deductible'), "~$4,928"], [t('Gold Deductible'), "~$1,434"]],
              },
              {
                label: t('Medicare Advantage'),
                color: "#8b5cf6",
                rows: [[t('Premium'), "$0-$50/mo"], [t('Drug Cap'), "$2,000/yr"], [t('PCP Visits'), "$0 copay"], [t('Extras'), t('Dental, Vision, Hearing')]],
              },
            ].map((section) => (
              <div key={section.label}>
                <p style={{ fontFamily: "'Sora', sans-serif", fontWeight: 600, fontSize: "0.85rem", color: section.color, marginBottom: "0.6rem" }}>{section.label}</p>
                <ul className="space-y-1.5">
                  {section.rows.map(([key, val], i) => (
                    <li key={i} className="sc-body" style={{ fontSize: "0.85rem", display: "flex", justifyContent: "space-between" }}>
                      <span>{key}</span>
                      <strong style={{ color: "var(--text-primary)" }}>{val}</strong>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </AnimatedSection>

      {/* Provider cards */}
      <div className="space-y-4">
        {filteredProviders.map((provider, i) => {
          const accent = categoryAccent[provider.category] || "#c8956c";
          const isExpanded = expandedProviders.has(provider.id);
          return (
            <AnimatedSection key={provider.id} delay={Math.min(i * 30, 300)}>
              <div className="showcase-card sc-tilt">
                <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4 mb-4">
                  <div className="flex-1">
                    <div className="flex flex-wrap items-center gap-2 mb-2">
                      <h3 className="sc-title" style={{ fontSize: "1.15rem", marginBottom: 0 }}>{provider.name}</h3>
                      <span style={{ padding: "0.2rem 0.7rem", borderRadius: "20px", fontSize: "0.72rem", fontWeight: 600, fontFamily: "'Sora', sans-serif", background: `${accent}18`, color: accent }}>
                        {getCategoryLabel(provider.category)}
                      </span>
                      {provider.lowIncomeOptions && (
                        <span style={{ padding: "0.2rem 0.7rem", borderRadius: "20px", fontSize: "0.72rem", fontWeight: 600, fontFamily: "'Sora', sans-serif", border: "1px solid #5a9e5a40", color: "#5a9e5a", display: "inline-flex", alignItems: "center", gap: 4 }}>
                          <Heart size={11} />
                          {t('Low-Income Friendly')}
                        </span>
                      )}
                    </div>
                    <p className="sc-body" style={{ fontSize: "0.9rem" }}>{provider.description}</p>
                  </div>
                  <div className="flex gap-2 flex-shrink-0">
                    {provider.website && (
                      <a href={provider.website} target="_blank" rel="noopener noreferrer" className="hb-cta-primary inline-flex" style={{ textDecoration: "none", padding: "0.4rem 0.9rem", fontSize: "0.8rem" }}>
                        <ExternalLink size={13} />
                        {t('Website')}
                      </a>
                    )}
                    <button
                      onClick={() => toggleExpanded(provider.id)}
                      style={{
                        display: "inline-flex", alignItems: "center", gap: "0.3rem",
                        padding: "0.4rem 0.9rem", borderRadius: "10px",
                        border: "1px solid rgba(92,61,46,0.2)", background: "transparent",
                        fontFamily: "'Sora', sans-serif", fontSize: "0.8rem", color: "var(--text-secondary)",
                      }}
                    >
                      {isExpanded ? <><ChevronUp size={14} /> {t('Less')}</> : <><ChevronDown size={14} /> {t('More')}</>}
                    </button>
                  </div>
                </div>

                <div className="flex flex-wrap gap-4 mb-4">
                  {provider.members && (
                    <span className="sc-body flex items-center gap-1" style={{ fontSize: "0.83rem" }}>
                      <Users size={13} style={{ color: "#c8956c" }} />
                      {provider.members}
                    </span>
                  )}
                  <span className="sc-body flex items-center gap-1" style={{ fontSize: "0.83rem" }}>
                    <MapPin size={13} style={{ color: "#c8956c" }} />
                    {provider.states}
                  </span>
                </div>

                {provider.alerts && provider.alerts.length > 0 && (
                  <div className="mb-4 space-y-2">
                    {provider.alerts.map((alert, idx) => (
                      <div key={idx} className="flex items-start gap-2" style={{ padding: "0.65rem 0.9rem", borderRadius: "12px", background: "rgba(200,149,108,0.07)", border: "1px solid rgba(200,149,108,0.25)" }}>
                        <AlertTriangle size={14} style={{ color: "#c8956c", flexShrink: 0, marginTop: 1 }} />
                        <span className="sc-body" style={{ fontSize: "0.85rem" }}>{alert}</span>
                      </div>
                    ))}
                  </div>
                )}

                <div>
                  <p style={{ fontFamily: "'Sora', sans-serif", fontSize: "0.78rem", fontWeight: 600, letterSpacing: "0.08em", textTransform: "uppercase", color: "#c8956c", marginBottom: "0.6rem" }}>{t('Key Features')}</p>
                  <ul className="grid md:grid-cols-2 gap-2">
                    {provider.keyFeatures.map((feature, idx) => (
                      <li key={idx} className="flex items-start gap-2">
                        <span style={{ color: "#5a9e5a", fontWeight: 700, fontSize: "0.9rem", flexShrink: 0 }}>✓</span>
                        <span className="sc-body" style={{ fontSize: "0.88rem" }}>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {isExpanded && (
                  <div className="space-y-4 pt-5 mt-4" style={{ borderTop: "1px solid rgba(92,61,46,0.1)" }}>
                    {provider.plans && provider.plans.length > 0 && (
                      <div>
                        <p style={{ fontFamily: "'Sora', sans-serif", fontSize: "0.78rem", fontWeight: 600, letterSpacing: "0.08em", textTransform: "uppercase", color: "#c8956c", marginBottom: "0.75rem" }}>{t('Available Plans')}</p>
                        <div className="grid gap-3">
                          {provider.plans.map((plan, idx) => (
                            <div key={idx} style={{ padding: "0.75rem 1rem", borderRadius: "12px", background: "rgba(92,61,46,0.04)", border: "1px solid rgba(92,61,46,0.1)" }}>
                              <div className="flex flex-wrap items-center gap-2 mb-1">
                                <span style={{ fontFamily: "'Sora', sans-serif", fontWeight: 600, color: "var(--text-primary)", fontSize: "0.9rem" }}>{plan.name}</span>
                                {plan.tier && (
                                  <span style={{ padding: "0.15rem 0.6rem", borderRadius: "10px", fontSize: "0.72rem", fontFamily: "'Sora', sans-serif", background: "rgba(92,61,46,0.08)", color: "var(--text-secondary)" }}>{plan.tier}</span>
                                )}
                              </div>
                              <div className="flex flex-wrap gap-4 sc-body" style={{ fontSize: "0.83rem" }}>
                                {plan.premium && <span>{t('Premium')}: <strong style={{ color: "var(--text-primary)" }}>{plan.premium}</strong></span>}
                                {plan.deductible && <span>{t('Deductible')}: <strong style={{ color: "var(--text-primary)" }}>{plan.deductible}</strong></span>}
                                {plan.copays && <span>{t('Copays')}: <strong style={{ color: "var(--text-primary)" }}>{plan.copays}</strong></span>}
                                {plan.bestFor && <span style={{ fontStyle: "italic" }}>{t('Best for')}: {plan.bestFor}</span>}
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}

                    {provider.specialPrograms && provider.specialPrograms.length > 0 && (
                      <div>
                        <p style={{ fontFamily: "'Sora', sans-serif", fontSize: "0.78rem", fontWeight: 600, letterSpacing: "0.08em", textTransform: "uppercase", color: "#c8956c", marginBottom: "0.6rem" }}>{t('Special Programs')}</p>
                        <div className="flex flex-wrap gap-2">
                          {provider.specialPrograms.map((program, idx) => (
                            <span key={idx} style={{ padding: "0.25rem 0.75rem", borderRadius: "20px", fontSize: "0.78rem", fontFamily: "'Sora', sans-serif", border: "1px solid rgba(92,61,46,0.2)", color: "var(--text-secondary)" }}>
                              {program}
                            </span>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                )}
              </div>
            </AnimatedSection>
          );
        })}
      </div>

      {filteredProviders.length === 0 && (
        <AnimatedSection delay={0}>
          <div className="showcase-card sc-tilt text-center py-10">
            <p className="sc-body">{t('No providers found matching your search criteria. Try adjusting your filters.')}</p>
          </div>
        </AnimatedSection>
      )}

      {/* Footer note */}
      <AnimatedSection delay={60}>
        <div className="showcase-card sc-tilt mt-6" style={{ background: "rgba(26,117,255,0.04)", border: "1px solid rgba(26,117,255,0.15)" }}>
          <div className="flex items-start gap-4">
            <Building2 size={22} style={{ color: "#1a75ff", flexShrink: 0, marginTop: 2 }} />
            <div>
              <h3 style={{ fontFamily: "'Sora', sans-serif", fontWeight: 600, color: "#1a4488", marginBottom: "0.4rem" }}>{t('Gradual Feature Rollout')}</h3>
              <p className="sc-body" style={{ fontSize: "0.88rem", color: "#1a75ff" }}>
                {t("We are gradually rolling out this feature with more insurance providers being added regularly. If you don't see your insurance provider listed, please check back soon or contact us for assistance finding coverage options in your area.")}
              </p>
              <p className="sc-body mt-2" style={{ fontSize: "0.8rem", color: "#4a90d9" }}>
                {t('Last updated')}: January 2025 | {t('Data sources')}: Healthcare.gov, CMS, Individual carrier websites
              </p>
            </div>
          </div>
        </div>
      </AnimatedSection>
    </div>
  );
}
