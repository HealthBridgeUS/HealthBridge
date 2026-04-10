import { useState, useMemo } from "react";
import { useTranslation } from "react-i18next";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { useToast } from "@/hooks/use-toast";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Heart, Instagram, ExternalLink, DollarSign, QrCode, Search, ArrowRight } from "lucide-react";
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

const CHARITIES = [
  { id: "health-bridge", name: "HealthBridge Foundation", category: "Featured" },
  { id: "american-red-cross", name: "American Red Cross", category: "Healthcare" },
  { id: "doctors-without-borders", name: "Doctors Without Borders (MSF)", category: "Healthcare" },
  { id: "direct-relief", name: "Direct Relief", category: "Healthcare" },
  { id: "partners-in-health", name: "Partners in Health", category: "Healthcare" },
  { id: "americares", name: "Americares", category: "Healthcare" },
  { id: "remote-area-medical", name: "Remote Area Medical", category: "Healthcare" },
  { id: "map-international", name: "MAP International", category: "Healthcare" },
  { id: "st-jude", name: "St. Jude Children's Research Hospital", category: "Children" },
  { id: "childrens-miracle", name: "Children's Miracle Network Hospitals", category: "Children" },
  { id: "march-of-dimes", name: "March of Dimes", category: "Children" },
  { id: "make-a-wish", name: "Make-A-Wish Foundation", category: "Children" },
  { id: "ronald-mcdonald", name: "Ronald McDonald House Charities", category: "Children" },
  { id: "shriners", name: "Shriners Hospitals for Children", category: "Children" },
  { id: "nami", name: "National Alliance on Mental Illness (NAMI)", category: "Mental Health" },
  { id: "mental-health-america", name: "Mental Health America", category: "Mental Health" },
  { id: "brain-behavior", name: "Brain & Behavior Research Foundation", category: "Mental Health" },
  { id: "afsp", name: "American Foundation for Suicide Prevention", category: "Mental Health" },
  { id: "trevor-project", name: "The Trevor Project", category: "Mental Health" },
  { id: "american-cancer", name: "American Cancer Society", category: "Cancer" },
  { id: "susan-komen", name: "Susan G. Komen for the Cure", category: "Cancer" },
  { id: "leukemia-lymphoma", name: "Leukemia & Lymphoma Society", category: "Cancer" },
  { id: "cancer-research", name: "Cancer Research Institute", category: "Cancer" },
  { id: "pcf", name: "Prostate Cancer Foundation", category: "Cancer" },
  { id: "american-heart", name: "American Heart Association", category: "Heart" },
  { id: "heart-foundation", name: "Heart Foundation", category: "Heart" },
  { id: "american-diabetes", name: "American Diabetes Association", category: "Diabetes" },
  { id: "jdrf", name: "JDRF (Type 1 Diabetes)", category: "Diabetes" },
  { id: "alzheimers", name: "Alzheimer's Association", category: "Research" },
  { id: "als", name: "ALS Association", category: "Research" },
  { id: "parkinsons", name: "Parkinson's Foundation", category: "Research" },
  { id: "ms-society", name: "National Multiple Sclerosis Society", category: "Research" },
  { id: "cystic-fibrosis", name: "Cystic Fibrosis Foundation", category: "Research" },
  { id: "feeding-america", name: "Feeding America", category: "Community" },
  { id: "planned-parenthood", name: "Planned Parenthood", category: "Community" },
  { id: "free-clinics", name: "National Association of Free & Charitable Clinics", category: "Community" },
  { id: "good360", name: "Good360", category: "Community" },
  { id: "prevent-blindness", name: "Prevent Blindness", category: "Vision" },
  { id: "lions-club", name: "Lions Clubs International Foundation", category: "Vision" },
  { id: "hearing-health", name: "Hearing Health Foundation", category: "Hearing" },
  { id: "other", name: "Other (Specify below)", category: "Other" }
];

const CATEGORIES = ["All", ...Array.from(new Set(CHARITIES.map(c => c.category)))];

const donationFormSchema = z.object({
  fullName: z.string().min(1, "Full name is required"),
  email: z.string().email("Invalid email address"),
  amount: z.string().min(1, "Amount is required"),
  message: z.string().optional(),
  charity: z.string().min(1, "Please select a charity"),
  otherCharityName: z.string().optional(),
  paymentMethod: z.enum(["paypal", "venmo"]).default("paypal"),
}).refine((data) => {
  if (data.charity === "other") {
    return data.otherCharityName && data.otherCharityName.trim().length > 0;
  }
  return true;
}, { message: "Please enter the charity name", path: ["otherCharityName"] });

type DonationFormValues = z.infer<typeof donationFormSchema>;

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

export default function DonatePage() {
  const { t } = useTranslation();
  const { toast } = useToast();
  const [isProcessing, setIsProcessing] = useState(false);
  const [charitySearch, setCharitySearch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");

  const filteredCharities = useMemo(() => {
    return CHARITIES.filter(charity => {
      const matchesSearch = charity.name.toLowerCase().includes(charitySearch.toLowerCase());
      const matchesCategory = selectedCategory === "All" || charity.category === selectedCategory;
      return matchesSearch && matchesCategory;
    });
  }, [charitySearch, selectedCategory]);

  const form = useForm<DonationFormValues>({
    resolver: zodResolver(donationFormSchema),
    defaultValues: { fullName: "", email: "", amount: "25", message: "", charity: "", otherCharityName: "", paymentMethod: "paypal" },
  });

  const selectedCharity = form.watch("charity");

  const onSubmit = async (data: DonationFormValues) => {
    setIsProcessing(true);
    try {
      const charityName = data.charity === "other"
        ? data.otherCharityName
        : CHARITIES.find(c => c.id === data.charity)?.name || "HealthBridge";

      if (data.paymentMethod === "venmo") {
        toast({ title: t("Thank you for your donation intent!"), description: t("You'll be redirected to Venmo to complete your donation.") });
        setTimeout(() => {
          const venmoNote = encodeURIComponent(`Donation to ${charityName} via HealthBridge`);
          window.open(`https://venmo.com/?txn=pay&recipients=Health-Bridge-1690&amount=${data.amount}&note=${venmoNote}`, "_blank");
          setIsProcessing(false);
        }, 1500);
      } else {
        toast({ title: t("Thank you for your donation intent!"), description: t("You'll be redirected to PayPal to complete your donation.") });
        setTimeout(() => {
          window.open(`https://www.paypal.com/paypalme/HealthBridgeUS/${data.amount}`, "_blank");
          setIsProcessing(false);
        }, 1500);
      }
    } catch (error) {
      toast({ title: t("Error"), description: t("There was a problem processing your donation. Please try again."), variant: "destructive" });
      setIsProcessing(false);
    }
  };

  return (
    <div className="max-w-5xl mx-auto">

      {/* Hero */}
      <AnimatedSection className="text-center py-10 px-4">
        <div className="sc-eyebrow mb-3">{t('Give Back')}</div>
        <h1 className="sc-hero-title mb-5">{t("Support Our Mission")}</h1>
        <p className="sc-body mx-auto" style={{ maxWidth: 520, fontSize: "1.05rem" }}>
          {t("Your donation helps us provide essential healthcare resources and information to underserved communities.")}
        </p>
      </AnimatedSection>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-6">

        {/* Why Donate */}
        <div className="md:col-span-5">
          <AnimatedSection delay={60}>
            <div className="showcase-card sc-tilt mb-5">
              <div className="sc-eyebrow mb-2">{t('Impact')}</div>
              <h2 className="sc-title mb-4">{t("Why Donate?")}</h2>
              <p className="sc-body mb-5">{t("Your support enables us to:")}</p>
              <ul className="space-y-3">
                {[
                  t("Increase access to healthcare information for low-income families"),
                  t("Develop multilingual resources in 18+ languages"),
                  t("Expand our database of affordable clinics and health services"),
                  t("Create educational content about health insurance options"),
                  t("Maintain and enhance our digital platforms"),
                ].map((item, i) => (
                  <li key={i} className="flex items-start gap-2">
                    <ArrowRight size={14} style={{ color: "#c8956c", flexShrink: 0, marginTop: 2 }} />
                    <span className="sc-body" style={{ fontSize: "0.9rem" }}>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </AnimatedSection>

          <AnimatedSection delay={120}>
            <div className="showcase-card sc-tilt">
              <div className="sc-eyebrow mb-2">{t('Community')}</div>
              <h2 className="sc-title flex items-center gap-2 mb-4">
                <Instagram size={18} style={{ color: "#c8956c" }} />
                {t("Follow Us on Social Media")}
              </h2>
              <p className="sc-body mb-5">
                {t("Join our community and stay updated with the latest resources and information.")}
              </p>
              <a
                href="https://www.instagram.com/health_bridge_us/"
                target="_blank"
                rel="noopener noreferrer"
                className="hb-cta-primary inline-flex"
                style={{ textDecoration: "none" }}
              >
                <Instagram size={14} />
                @health_bridge_us
                <ExternalLink size={13} />
              </a>
            </div>
          </AnimatedSection>
        </div>

        {/* Donation Form */}
        <div className="md:col-span-7">
          <AnimatedSection delay={80}>
            <div className="showcase-card sc-tilt">
              <div className="sc-eyebrow mb-2">{t('Contribute')}</div>
              <h2 className="sc-title mb-2">{t("Make a Donation")}</h2>
              <p className="sc-body mb-6">{t("Please enter your information below to complete your donation via PayPal or Venmo.")}</p>

              <Form {...form}>
                <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-5">
                  <FormField
                    control={form.control}
                    name="fullName"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel style={labelStyle}>{t("Full Name")}</FormLabel>
                        <FormControl><Input style={inputStyle} {...field} /></FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name="email"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel style={labelStyle}>{t("Email")}</FormLabel>
                        <FormControl><Input type="email" style={inputStyle} {...field} /></FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name="amount"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel style={labelStyle}>{t("Donation Amount ($)")}</FormLabel>
                        <FormControl>
                          <Input placeholder={t("Amount")} type="number" min="1" step="1" style={inputStyle} {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name="charity"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel style={labelStyle}>{t("Select Charity")}</FormLabel>
                        <div className="space-y-2">
                          <div className="relative">
                            <Search size={15} style={{ position: "absolute", left: 12, top: "50%", transform: "translateY(-50%)", color: "var(--text-muted)" }} />
                            <Input
                              placeholder={t("Search charities...")}
                              value={charitySearch}
                              onChange={(e) => setCharitySearch(e.target.value)}
                              style={{ ...inputStyle, paddingLeft: "2.2rem" }}
                            />
                          </div>
                          <div className="flex flex-wrap gap-1 max-h-20 overflow-y-auto pb-1">
                            {CATEGORIES.map(category => (
                              <button
                                key={category}
                                type="button"
                                onClick={() => { setSelectedCategory(category); setCharitySearch(""); }}
                                style={{
                                  padding: "0.25rem 0.75rem",
                                  borderRadius: "20px",
                                  fontSize: "0.75rem",
                                  fontFamily: "'Sora', sans-serif",
                                  fontWeight: 500,
                                  border: selectedCategory === category ? "none" : "1px solid rgba(92,61,46,0.2)",
                                  background: selectedCategory === category ? "linear-gradient(135deg, #5c3d2e, #c8956c)" : "transparent",
                                  color: selectedCategory === category ? "#fff" : "var(--text-secondary)",
                                }}
                              >
                                {category}
                              </button>
                            ))}
                          </div>
                          <Select onValueChange={field.onChange} value={field.value}>
                            <FormControl>
                              <SelectTrigger style={inputStyle}>
                                <SelectValue placeholder={t("Select a charity to support")} />
                              </SelectTrigger>
                            </FormControl>
                            <SelectContent className="max-h-[200px]">
                              {filteredCharities.map(charity => (
                                <SelectItem key={charity.id} value={charity.id}>
                                  <span className="flex items-center gap-2">
                                    {charity.name}
                                    <span style={{ fontSize: "0.75rem", color: "var(--text-muted)" }}>({charity.category})</span>
                                  </span>
                                </SelectItem>
                              ))}
                              {filteredCharities.length === 0 && (
                                <div className="p-2 text-sm text-center" style={{ color: "var(--text-muted)" }}>{t("No charities found")}</div>
                              )}
                            </SelectContent>
                          </Select>
                        </div>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  {selectedCharity === "other" && (
                    <FormField
                      control={form.control}
                      name="otherCharityName"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel style={labelStyle}>{t("Charity Name")}</FormLabel>
                          <FormControl><Input placeholder={t("Enter the charity name")} style={inputStyle} {...field} /></FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  )}

                  <FormField
                    control={form.control}
                    name="message"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel style={labelStyle}>{t("Message (Optional)")}</FormLabel>
                        <FormControl><Input placeholder={t("Your message")} style={inputStyle} {...field} /></FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name="paymentMethod"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel style={labelStyle}>{t("Payment Method")}</FormLabel>
                        <div className="flex flex-col gap-2">
                          {[
                            { value: "paypal", label: "PayPal", icon: <DollarSign size={16} style={{ color: "#1a75ff" }} /> },
                            { value: "venmo", label: "Venmo", icon: <QrCode size={16} style={{ color: "#5c3d2e" }} /> },
                          ].map(opt => (
                            <div
                              key={opt.value}
                              onClick={() => field.onChange(opt.value)}
                              style={{
                                display: "flex", alignItems: "center", gap: "0.75rem",
                                padding: "0.85rem 1rem", borderRadius: "12px", cursor: "pointer",
                                border: field.value === opt.value ? "1.5px solid rgba(200,149,108,0.5)" : "1px solid rgba(92,61,46,0.15)",
                                background: field.value === opt.value ? "rgba(200,149,108,0.08)" : "rgba(250,246,241,0.4)",
                                transition: "all 0.2s",
                              }}
                            >
                              <input
                                type="radio"
                                value={opt.value}
                                checked={field.value === opt.value}
                                onChange={() => field.onChange(opt.value)}
                                style={{ accentColor: "#c8956c" }}
                              />
                              <span style={{ flex: 1, fontFamily: "'Sora', sans-serif", fontWeight: 500, color: "var(--text-primary)" }}>{opt.label}</span>
                              {opt.icon}
                            </div>
                          ))}
                        </div>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <button type="submit" className="hb-cta-primary w-full justify-center" disabled={isProcessing}>
                    {isProcessing ? t("Processing...") : t("Donate Now")}
                  </button>

                  <p style={{ fontSize: "0.8rem", textAlign: "center", color: "var(--text-muted)" }}>
                    {t("All payments are secure. 100% of your donation goes directly to your selected charity.")}
                  </p>
                </form>
              </Form>
            </div>
          </AnimatedSection>
        </div>
      </div>
    </div>
  );
}
