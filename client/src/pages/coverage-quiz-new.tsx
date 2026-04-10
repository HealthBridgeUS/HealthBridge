import { useState } from "react";
import { useTranslation } from "react-i18next";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { Form, FormControl, FormDescription, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Checkbox } from "@/components/ui/checkbox";
import { User, DollarSign, MapPin, ArrowRight, CheckCircle, AlertCircle, RefreshCw, Download, ExternalLink, Shield, Heart, Phone, Info } from "lucide-react";
import { calculateEligibility, parseIncome, validateInput, STATE_CONFIGS, type EligibilityInput, type EligibilityResult } from "@/lib/eligibilityCalculator";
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

const formSchema = z.object({
  income: z.string().min(1, "Annual household income is required").refine((val) => { const p = parseIncome(val); return !isNaN(p) && p >= 0; }, { message: "Income must be a valid positive number (commas are allowed)" }),
  householdSize: z.string().min(1, "Household size is required").refine((val) => { const n = parseInt(val); return !isNaN(n) && n >= 1 && n <= 20; }, { message: "Household size must be between 1 and 20" }),
  state: z.string().min(1, "Please select your state"),
  age: z.string().min(1, "Age is required").refine((val) => { const n = parseInt(val); return !isNaN(n) && n >= 0 && n <= 120; }, { message: "Age must be between 0 and 120" }),
  isPregnant: z.boolean().optional(),
  hasDisability: z.boolean().optional(),
  isUndocumented: z.boolean().optional(),
  recentlyLostInsurance: z.boolean().optional(),
});

type FormValues = z.infer<typeof formSchema>;

const inputStyle = {
  background: "rgba(250,246,241,0.6)",
  border: "1px solid rgba(92,61,46,0.2)",
  borderRadius: "12px",
  fontFamily: "'Sora', sans-serif",
  fontSize: "0.93rem",
  color: "var(--text-primary)",
};

const labelStyle = {
  fontFamily: "'Sora', sans-serif",
  fontSize: "0.78rem",
  fontWeight: 600,
  letterSpacing: "0.06em",
  textTransform: "uppercase" as const,
  color: "var(--text-secondary)",
};

export default function CoverageQuizPage() {
  const [showResults, setShowResults] = useState(false);
  const [eligibilityResult, setEligibilityResult] = useState<EligibilityResult | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const { t } = useTranslation();

  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: { income: "", householdSize: "", state: "", age: "", isPregnant: false, hasDisability: false, isUndocumented: false, recentlyLostInsurance: false },
  });

  const onSubmit = (data: FormValues) => {
    setSubmitting(true);
    try {
      const eligibilityInput: EligibilityInput = {
        income: parseIncome(data.income),
        householdSize: parseInt(data.householdSize),
        state: data.state,
        age: parseInt(data.age),
        isPregnant: data.isPregnant,
        hasDisability: data.hasDisability,
        isUndocumented: data.isUndocumented,
        recentlyLostInsurance: data.recentlyLostInsurance,
      };
      const validationErrors = validateInput(eligibilityInput);
      if (validationErrors.length > 0) { setSubmitting(false); return; }
      const result = calculateEligibility(eligibilityInput);
      setTimeout(() => { setEligibilityResult(result); setShowResults(true); setSubmitting(false); }, 1500);
    } catch (error) {
      setSubmitting(false);
    }
  };

  const resetQuiz = () => { form.reset(); setShowResults(false); setEligibilityResult(null); };

  if (showResults && eligibilityResult) {
    return (
      <div className="max-w-3xl mx-auto">
        <AnimatedSection className="text-center py-10 px-4">
          <div className="sc-eyebrow mb-3">{t('Your Results')}</div>
          <h1 className="sc-hero-title mb-5">{t("Your Health Coverage Results")}</h1>
          <p className="sc-body mx-auto" style={{ maxWidth: 500 }}>{t("Based on your information, here's what we found for you:")}</p>
        </AnimatedSection>

        <div className="space-y-5">
          {/* Primary result */}
          <AnimatedSection delay={0}>
            <div className="showcase-card sc-tilt text-center">
              <div className="flex justify-center mb-4">
                {eligibilityResult.eligible
                  ? <CheckCircle size={48} style={{ color: "#5a9e5a" }} />
                  : <Info size={48} style={{ color: "#1a75ff" }} />}
              </div>
              <h2 className="sc-title mb-3" style={{ textAlign: "center" }}>{eligibilityResult.primaryMessage}</h2>
              <p className="sc-body" style={{ fontSize: "1rem" }}>{eligibilityResult.explanation}</p>
            </div>
          </AnimatedSection>

          {/* Programs */}
          {eligibilityResult.programs.length > 0 && (
            <AnimatedSection delay={60}>
              <div className="showcase-card sc-tilt">
                <h2 className="sc-title flex items-center gap-2 mb-4">
                  <Shield size={18} style={{ color: "#c8956c" }} />
                  {t("Available Programs")}
                </h2>
                <div className="grid gap-3">
                  {eligibilityResult.programs.map((program, index) => (
                    <div key={index} className="flex items-center gap-3" style={{ padding: "0.75rem 1rem", borderRadius: "12px", background: "rgba(90,158,90,0.07)", border: "1px solid rgba(90,158,90,0.2)" }}>
                      <CheckCircle size={16} style={{ color: "#5a9e5a", flexShrink: 0 }} />
                      <span style={{ fontFamily: "'Sora', sans-serif", fontWeight: 600, color: "var(--text-primary)", fontSize: "0.93rem" }}>{program}</span>
                    </div>
                  ))}
                </div>
              </div>
            </AnimatedSection>
          )}

          {/* Benefits */}
          {eligibilityResult.benefits.length > 0 && (
            <AnimatedSection delay={120}>
              <div className="showcase-card sc-tilt">
                <h2 className="sc-title flex items-center gap-2 mb-4">
                  <Heart size={18} style={{ color: "#c8956c" }} />
                  {t("Coverage Benefits")}
                </h2>
                <ul className="space-y-2">
                  {eligibilityResult.benefits.map((benefit, index) => (
                    <li key={index} className="flex items-start gap-2">
                      <CheckCircle size={14} style={{ color: "#5a9e5a", flexShrink: 0, marginTop: 2 }} />
                      <span className="sc-body" style={{ fontSize: "0.9rem" }}>{benefit}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </AnimatedSection>
          )}

          {/* Next steps */}
          <AnimatedSection delay={180}>
            <div className="showcase-card sc-tilt">
              <h2 className="sc-title flex items-center gap-2 mb-4">
                <ArrowRight size={18} style={{ color: "#c8956c" }} />
                {t("What to Do Next")}
              </h2>
              <ol className="space-y-3 mb-6">
                {eligibilityResult.nextSteps.map((step, index) => (
                  <li key={index} className="flex items-start gap-3">
                    <span style={{ background: "linear-gradient(135deg, #5c3d2e, #c8956c)", color: "#fff", borderRadius: "50%", width: 24, height: 24, display: "flex", alignItems: "center", justifyContent: "center", fontSize: "0.75rem", fontWeight: 700, flexShrink: 0 }}>
                      {index + 1}
                    </span>
                    <span className="sc-body" style={{ fontSize: "0.9rem" }}>{step}</span>
                  </li>
                ))}
              </ol>
              <div className="flex flex-col sm:flex-row gap-3">
                <a href={eligibilityResult.enrollmentUrl} target="_blank" rel="noopener noreferrer" className="hb-cta-primary inline-flex flex-1 justify-center" style={{ textDecoration: "none" }}>
                  <ExternalLink size={14} />
                  {t("Visit Enrollment Site")}
                </a>
                <a href="/contact" className="hb-cta-primary inline-flex flex-1 justify-center" style={{ textDecoration: "none", background: "transparent", color: "#5c3d2e", border: "1.5px solid rgba(92,61,46,0.35)" }}>
                  <Phone size={14} />
                  {t("Get Help from {{HealthBridge}}")}
                </a>
              </div>
            </div>
          </AnimatedSection>

          {/* Special Notes */}
          {eligibilityResult.specialNotes.length > 0 && (
            <AnimatedSection delay={240}>
              <div className="showcase-card sc-tilt" style={{ border: "1px solid rgba(200,149,108,0.3)", background: "rgba(200,149,108,0.04)" }}>
                <h2 className="sc-title flex items-center gap-2 mb-4" style={{ color: "#8a5a3e" }}>
                  <AlertCircle size={18} />
                  {t("Important Notes")}
                </h2>
                <ul className="space-y-2">
                  {eligibilityResult.specialNotes.map((note, index) => (
                    <li key={index} className="flex items-start gap-2">
                      <AlertCircle size={14} style={{ color: "#c8956c", flexShrink: 0, marginTop: 2 }} />
                      <span className="sc-body" style={{ fontSize: "0.9rem" }}>{note}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </AnimatedSection>
          )}

          {/* Save / Privacy */}
          <AnimatedSection delay={300}>
            <div className="grid sm:grid-cols-2 gap-5">
              <div className="showcase-card sc-tilt text-center">
                <h3 style={{ fontFamily: "'Cormorant Garamond', serif", fontWeight: 700, fontSize: "1.2rem", color: "var(--text-primary)", marginBottom: "0.5rem" }}>{t("Save Your Results")}</h3>
                <p className="sc-body mb-4" style={{ fontSize: "0.88rem" }}>{t("You can print this page or bookmark it to save your eligibility summary.")}</p>
                <button onClick={() => window.print()} className="hb-cta-primary inline-flex">
                  <Download size={14} />
                  {t("Print Summary")}
                </button>
              </div>
              <div className="showcase-card sc-tilt text-center">
                <Shield size={24} style={{ color: "var(--text-muted)", margin: "0 auto 0.75rem" }} />
                <h3 style={{ fontFamily: "'Cormorant Garamond', serif", fontWeight: 700, fontSize: "1.2rem", color: "var(--text-primary)", marginBottom: "0.5rem" }}>{t("Privacy & Security")}</h3>
                <p className="sc-body" style={{ fontSize: "0.85rem" }}>{t("Your information is never saved or stored. This tool runs in your browser and does not collect personal data.")}</p>
              </div>
            </div>
          </AnimatedSection>

          <div className="text-center py-4">
            <button onClick={resetQuiz} className="hb-cta-primary inline-flex" style={{ background: "transparent", color: "#5c3d2e", border: "1.5px solid rgba(92,61,46,0.35)" }}>
              <RefreshCw size={14} />
              {t("Take Quiz Again")}
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto">

      {/* Hero */}
      <AnimatedSection className="text-center py-10 px-4">
        <div className="sc-eyebrow mb-3">{t('Eligibility')}</div>
        <h1 className="sc-hero-title mb-5">{t("Health Coverage Eligibility Quiz")}</h1>
        <p className="sc-body mx-auto" style={{ maxWidth: 500, fontSize: "1.05rem" }}>
          {t("Answer a few questions to discover which health insurance options match your situation. This tool supports all 50 states and provides personalized recommendations.")}
        </p>
      </AnimatedSection>

      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-5">

          {/* Household */}
          <AnimatedSection delay={60}>
            <div className="showcase-card sc-tilt">
              <div className="sc-eyebrow mb-2">{t('Finances')}</div>
              <h2 className="sc-title flex items-center gap-2 mb-5">
                <DollarSign size={18} style={{ color: "#c8956c" }} />
                {t("Household Information")}
              </h2>
              <div className="space-y-4">
                <FormField
                  control={form.control}
                  name="income"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel style={labelStyle}>{t("Annual Household Income")}</FormLabel>
                      <FormControl><Input {...field} placeholder={t("e.g., 45,000 or 45000")} style={inputStyle} /></FormControl>
                      <FormDescription style={{ fontFamily: "'Sora', sans-serif", fontSize: "0.8rem", color: "var(--text-muted)" }}>
                        {t("Enter your total yearly household income before taxes. Commas are optional.")}
                      </FormDescription>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="householdSize"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel style={labelStyle}>{t("Household Size")}</FormLabel>
                      <Select onValueChange={field.onChange} defaultValue={field.value}>
                        <FormControl>
                          <SelectTrigger style={inputStyle}><SelectValue placeholder={t("Select household size")} /></SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          {Array.from({ length: 10 }, (_, i) => i + 1).map((size) => (
                            <SelectItem key={size} value={size.toString()}>{size} {size === 1 ? t('person') : t('people')}</SelectItem>
                          ))}
                          <SelectItem value="11">{t("11+ people")}</SelectItem>
                        </SelectContent>
                      </Select>
                      <FormDescription style={{ fontFamily: "'Sora', sans-serif", fontSize: "0.8rem", color: "var(--text-muted)" }}>
                        {t("Include yourself and all family members living in your household")}
                      </FormDescription>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>
            </div>
          </AnimatedSection>

          {/* Location */}
          <AnimatedSection delay={120}>
            <div className="showcase-card sc-tilt">
              <div className="sc-eyebrow mb-2">{t('Location')}</div>
              <h2 className="sc-title flex items-center gap-2 mb-5">
                <MapPin size={18} style={{ color: "#c8956c" }} />
                {t("Location & Personal Information")}
              </h2>
              <div className="space-y-4">
                <FormField
                  control={form.control}
                  name="state"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel style={labelStyle}>{t("State of Residence")}</FormLabel>
                      <Select onValueChange={field.onChange} defaultValue={field.value}>
                        <FormControl>
                          <SelectTrigger style={inputStyle}><SelectValue placeholder={t("Select your state")} /></SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          {Object.entries(STATE_CONFIGS).map(([code, config]) => (
                            <SelectItem key={code} value={code}>{config.name}</SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="age"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel style={labelStyle}>{t("Age of Person Needing Coverage")}</FormLabel>
                      <FormControl><Input {...field} placeholder={t("e.g., 35")} type="number" min="0" max="120" style={inputStyle} /></FormControl>
                      <FormDescription style={{ fontFamily: "'Sora', sans-serif", fontSize: "0.8rem", color: "var(--text-muted)" }}>
                        {t("If coverage is needed for multiple people, enter the age of the primary person")}
                      </FormDescription>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>
            </div>
          </AnimatedSection>

          {/* Additional */}
          <AnimatedSection delay={180}>
            <div className="showcase-card sc-tilt">
              <div className="sc-eyebrow mb-2">{t('Additional')}</div>
              <h2 className="sc-title flex items-center gap-2 mb-2">
                <User size={18} style={{ color: "#c8956c" }} />
                {t("Additional Information")}
              </h2>
              <p className="sc-body mb-5" style={{ fontSize: "0.88rem" }}>{t("These questions help us provide more accurate recommendations (optional)")}</p>
              <div className="space-y-4">
                {[
                  { name: "isPregnant" as const, label: t("Currently pregnant"), desc: t("Pregnant individuals may qualify for expanded coverage") },
                  { name: "hasDisability" as const, label: t("Have a disability"), desc: t("May qualify for additional support and services") },
                  { name: "isUndocumented" as const, label: t("Undocumented immigration status"), desc: t("Emergency Medicaid and other options may be available") },
                  { name: "recentlyLostInsurance" as const, label: t("Recently lost health insurance"), desc: t("May qualify for special enrollment periods") },
                ].map((item) => (
                  <FormField
                    key={item.name}
                    control={form.control}
                    name={item.name}
                    render={({ field }) => (
                      <FormItem className="flex flex-row items-start space-x-3 space-y-0">
                        <FormControl>
                          <Checkbox checked={field.value} onCheckedChange={field.onChange} style={{ accentColor: "#c8956c" } as any} />
                        </FormControl>
                        <div>
                          <FormLabel style={{ fontFamily: "'Sora', sans-serif", fontWeight: 600, color: "var(--text-primary)", fontSize: "0.9rem" }}>{item.label}</FormLabel>
                          <FormDescription style={{ fontFamily: "'Sora', sans-serif", fontSize: "0.8rem", color: "var(--text-muted)" }}>{item.desc}</FormDescription>
                        </div>
                      </FormItem>
                    )}
                  />
                ))}
              </div>
            </div>
          </AnimatedSection>

          <AnimatedSection delay={240}>
            <button type="submit" disabled={submitting} className="hb-cta-primary w-full justify-center">
              {submitting ? (
                <>
                  <RefreshCw size={14} className="animate-spin" />
                  {t("Calculating...")}
                </>
              ) : (
                <>
                  <ArrowRight size={14} />
                  {t("Get My Results")}
                </>
              )}
            </button>
          </AnimatedSection>
        </form>
      </Form>

      {/* Info notice */}
      <AnimatedSection delay={300}>
        <div className="showcase-card sc-tilt mt-6" style={{ background: "rgba(26,117,255,0.04)", border: "1px solid rgba(26,117,255,0.15)" }}>
          <div className="flex items-start gap-3">
            <Info size={18} style={{ color: "#1a75ff", flexShrink: 0, marginTop: 2 }} />
            <div>
              <h3 style={{ fontFamily: "'Sora', sans-serif", fontWeight: 600, color: "#1a75ff", marginBottom: "0.4rem", fontSize: "0.93rem" }}>{t("How This Tool Works")}</h3>
              <p className="sc-body" style={{ fontSize: "0.87rem", color: "#1a75ff" }}>
                {t("This eligibility calculator uses 2025 Federal Poverty Level guidelines and state-specific Medicaid/CHIP rules to provide personalized recommendations. Results are estimates and final eligibility is determined by your state's enrollment system. {{HealthBridge}} can help you through the application process at no cost.")}
              </p>
            </div>
          </div>
        </div>
      </AnimatedSection>
    </div>
  );
}
