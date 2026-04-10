import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { ArrowRight, FileText, Heart, PiggyBank, Pill, Calendar, Shield, Info } from "lucide-react";
import { Link } from "wouter";
import { useTranslation } from "react-i18next";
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

const accentArrow = { color: "#c8956c", flexShrink: 0, marginTop: 2 };

export default function Resources() {
  const { t } = useTranslation();

  return (
    <div className="max-w-4xl mx-auto">

      {/* Hero */}
      <AnimatedSection className="text-center py-10 px-4">
        <div className="sc-eyebrow mb-3">{t('Information')}</div>
        <h1 className="sc-hero-title mb-5">{t('Healthcare Resources')}</h1>
        <p className="sc-body mx-auto" style={{ maxWidth: 540, fontSize: "1.05rem" }}>
          {t('Access comprehensive information about healthcare programs, insurance options, and financial assistance.')}
        </p>
      </AnimatedSection>

      <Tabs defaultValue="insurance" className="space-y-6">
        <AnimatedSection delay={60}>
          <TabsList
            className="grid w-full grid-cols-2 lg:grid-cols-4 gap-1 h-auto p-1.5 rounded-2xl"
            style={{ background: "rgba(92,61,46,0.08)", border: "1px solid rgba(92,61,46,0.12)" }}
          >
            <TabsTrigger value="insurance" className="rounded-xl p-3 text-sm font-semibold data-[state=active]:shadow-sm" style={{ fontFamily: "'Sora', sans-serif" }}>
              <div className="flex items-center gap-2 justify-center w-full">
                <Shield className="h-4 w-4" />
                <span className="whitespace-nowrap">{t('Insurance')}</span>
              </div>
            </TabsTrigger>
            <TabsTrigger value="providers" className="rounded-xl p-3 text-sm font-semibold data-[state=active]:shadow-sm" style={{ fontFamily: "'Sora', sans-serif" }}>
              <div className="flex items-center gap-2 justify-center w-full">
                <Heart className="h-4 w-4" />
                <span className="whitespace-nowrap">{t('Providers')}</span>
              </div>
            </TabsTrigger>
            <TabsTrigger value="financial" className="rounded-xl p-3 text-sm font-semibold data-[state=active]:shadow-sm" style={{ fontFamily: "'Sora', sans-serif" }}>
              <div className="flex items-center gap-2 justify-center w-full">
                <PiggyBank className="h-4 w-4" />
                <span className="whitespace-nowrap">{t('Financial Help')}</span>
              </div>
            </TabsTrigger>
            <TabsTrigger value="prescriptions" className="rounded-xl p-3 text-sm font-semibold data-[state=active]:shadow-sm" style={{ fontFamily: "'Sora', sans-serif" }}>
              <div className="flex items-center gap-2 justify-center w-full">
                <Pill className="h-4 w-4" />
                <span className="whitespace-nowrap">{t('Prescriptions')}</span>
              </div>
            </TabsTrigger>
          </TabsList>
        </AnimatedSection>

        {/* Insurance Tab */}
        <TabsContent value="insurance" className="pt-4">
          <div className="grid gap-5">
            <AnimatedSection delay={0}>
              <div className="showcase-card sc-tilt">
                <div className="sc-eyebrow mb-2">{t('Plan Types')}</div>
                <h2 className="sc-title flex items-center gap-2 mb-4">
                  <Info size={18} style={{ color: "#c8956c" }} />
                  {t('Understanding Health Insurance Plans')}
                </h2>
                <p className="sc-body mb-6">{t('Compare different types of health insurance plans and their features')}</p>
                <div className="space-y-6">
                  {[
                    {
                      label: t('HMO (Health Maintenance Organization)'),
                      pros: [t('Lower monthly premiums'), t('Lower out-of-pocket costs'), t('Primary care physician coordinates care')],
                      cons: [t('Limited network of providers'), t('Referral needed for specialists'), t('No out-of-network coverage')],
                    },
                    {
                      label: t('PPO (Preferred Provider Organization)'),
                      pros: [t('Large network of providers'), t('No referrals needed'), t('Out-of-network coverage available')],
                      cons: [t('Higher monthly premiums'), t('Higher out-of-pocket costs'), t('More expensive for families')],
                    },
                    {
                      label: t('EPO (Exclusive Provider Organization)'),
                      pros: [t('Lower premiums than PPO'), t('No referrals needed'), t('Good network of providers')],
                      cons: [t('No out-of-network coverage'), t('Network may be limited in some areas'), t('Emergency care might be limited')],
                    },
                  ].map((plan) => (
                    <div key={plan.label}>
                      <h3 className="font-semibold mb-3" style={{ fontFamily: "'Sora', sans-serif", color: "var(--text-primary)", fontSize: "0.95rem" }}>{plan.label}</h3>
                      <div className="grid sm:grid-cols-2 gap-4">
                        <div>
                          <p className="text-xs font-semibold uppercase tracking-wider mb-2" style={{ color: "#c8956c" }}>{t('Pros')}</p>
                          <ul className="space-y-1.5">
                            {plan.pros.map((item, i) => (
                              <li key={i} className="flex items-start gap-2">
                                <ArrowRight size={14} style={accentArrow} />
                                <span className="sc-body" style={{ fontSize: "0.9rem" }}>{item}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                        <div>
                          <p className="text-xs font-semibold uppercase tracking-wider mb-2" style={{ color: "#8b7355" }}>{t('Cons')}</p>
                          <ul className="space-y-1.5">
                            {plan.cons.map((item, i) => (
                              <li key={i} className="flex items-start gap-2">
                                <ArrowRight size={14} style={{ ...accentArrow, color: "#8b7355" }} />
                                <span className="sc-body" style={{ fontSize: "0.9rem" }}>{item}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    </div>
                  ))}

                  <div className="pt-2">
                    <h3 className="font-semibold mb-3" style={{ fontFamily: "'Sora', sans-serif", color: "var(--text-primary)", fontSize: "0.95rem" }}>{t('Key Terms to Know')}</h3>
                    <ul className="space-y-2">
                      {[
                        [t('Premium'), t('Monthly payment for insurance coverage')],
                        [t('Deductible'), t('Amount you pay before insurance begins coverage')],
                        [t('Copay'), t('Fixed amount you pay for covered services')],
                        [t('Coinsurance'), t('Percentage of costs you pay after deductible')],
                      ].map(([term, def], i) => (
                        <li key={i} className="flex items-start gap-2">
                          <ArrowRight size={14} style={accentArrow} />
                          <span className="sc-body" style={{ fontSize: "0.9rem" }}>
                            <span style={{ fontWeight: 600, color: "var(--text-primary)" }}>{term}:</span> {def}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </AnimatedSection>

            <AnimatedSection delay={60}>
              <div className="showcase-card sc-tilt">
                <div className="sc-eyebrow mb-2">{t('Government Programs')}</div>
                <h2 className="sc-title flex items-center gap-2 mb-4">
                  <Shield size={18} style={{ color: "#c8956c" }} />
                  {t('Medicaid & CHIP')}
                </h2>
                <p className="sc-body mb-6">{t('Free or low-cost health coverage for eligible individuals and families')}</p>
                <div className="space-y-6">
                  <div>
                    <h3 className="font-semibold mb-3" style={{ fontFamily: "'Sora', sans-serif", color: "var(--text-primary)", fontSize: "0.95rem" }}>{t('What is Medicaid?')}</h3>
                    <ul className="space-y-2">
                      {[
                        t('Joint federal and state program that provides free or low-cost health coverage'),
                        t('Covers essential health benefits including doctor visits, hospital stays, preventive care, and prescriptions'),
                        t('May include dental, vision, and long-term care services'),
                      ].map((item, i) => (
                        <li key={i} className="flex items-start gap-2">
                          <ArrowRight size={14} style={accentArrow} />
                          <span className="sc-body" style={{ fontSize: "0.9rem" }}>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <h3 className="font-semibold mb-3" style={{ fontFamily: "'Sora', sans-serif", color: "var(--text-primary)", fontSize: "0.95rem" }}>{t("Children's Health Insurance Program (CHIP)")}</h3>
                    <ul className="space-y-2">
                      {[
                        t("Provides coverage for children in families that earn too much for Medicaid but can't afford private insurance"),
                        t('Comprehensive benefits including routine check-ups, immunizations, dental, and vision care'),
                        t('Low-cost or free depending on your income and state'),
                      ].map((item, i) => (
                        <li key={i} className="flex items-start gap-2">
                          <ArrowRight size={14} style={accentArrow} />
                          <span className="sc-body" style={{ fontSize: "0.9rem" }}>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <h3 className="font-semibold mb-3" style={{ fontFamily: "'Sora', sans-serif", color: "var(--text-primary)", fontSize: "0.95rem" }}>{t('Who Can Qualify?')}</h3>
                    <ul className="space-y-2">
                      {[t('Low-income adults'), t('Children and teenagers up to age 19'), t('Pregnant women'), t('Elderly individuals'), t('People with disabilities')].map((item, i) => (
                        <li key={i} className="flex items-start gap-2">
                          <ArrowRight size={14} style={accentArrow} />
                          <span className="sc-body" style={{ fontSize: "0.9rem" }}>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
                <div className="mt-6">
                  <Link href="/coverage-quiz">
                    <button className="hb-cta-primary inline-flex">{t('Check Eligibility')}</button>
                  </Link>
                </div>
              </div>
            </AnimatedSection>

            <AnimatedSection delay={120}>
              <div className="showcase-card sc-tilt">
                <div className="sc-eyebrow mb-2">{t('Marketplace')}</div>
                <h2 className="sc-title flex items-center gap-2 mb-4">
                  <FileText size={18} style={{ color: "#c8956c" }} />
                  {t('Health Insurance Marketplace')}
                </h2>
                <p className="sc-body mb-6">{t('Find and compare affordable health insurance plans')}</p>
                <div className="space-y-6">
                  {[
                    {
                      heading: t('What is the Marketplace?'),
                      items: [
                        t('Online platform to shop for and enroll in health insurance plans'),
                        t('Compare plans side-by-side based on price, benefits, and features'),
                        t('All plans cover essential health benefits, pre-existing conditions, and preventive services'),
                      ],
                    },
                    {
                      heading: t('Financial Help Available'),
                      items: [
                        t('Premium tax credits to lower monthly insurance costs'),
                        t('Cost-sharing reductions to lower out-of-pocket costs'),
                        t('Savings based on income and household size'),
                      ],
                    },
                    {
                      heading: t('When to Enroll'),
                      items: [
                        t('Annual Open Enrollment Period (usually November to January)'),
                        t('Special Enrollment Periods for qualifying life events (marriage, job loss, etc.)'),
                        t('Medicaid and CHIP enrollment is available year-round'),
                      ],
                    },
                  ].map((section) => (
                    <div key={section.heading}>
                      <h3 className="font-semibold mb-3" style={{ fontFamily: "'Sora', sans-serif", color: "var(--text-primary)", fontSize: "0.95rem" }}>{section.heading}</h3>
                      <ul className="space-y-2">
                        {section.items.map((item, i) => (
                          <li key={i} className="flex items-start gap-2">
                            <ArrowRight size={14} style={accentArrow} />
                            <span className="sc-body" style={{ fontSize: "0.9rem" }}>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
                <div className="mt-6">
                  <a href="https://www.healthcare.gov" target="_blank" rel="noopener noreferrer" className="hb-cta-primary inline-flex" style={{ textDecoration: "none" }}>
                    {t('Visit Healthcare.gov')}
                    <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/></svg>
                  </a>
                </div>
              </div>
            </AnimatedSection>

            <AnimatedSection delay={180}>
              <div className="showcase-card sc-tilt">
                <div className="sc-eyebrow mb-2">{t('Application Guide')}</div>
                <h2 className="sc-title flex items-center gap-2 mb-4">
                  <FileText size={18} style={{ color: "#c8956c" }} />
                  {t('How to Apply for Insurance')}
                </h2>
                <p className="sc-body mb-6">{t('Step-by-step guide to applying for health insurance coverage')}</p>
                <div className="space-y-6">
                  {[
                    {
                      heading: t('Before You Apply'),
                      items: [
                        t('Gather important documents (ID, proof of income, tax returns)'),
                        t('List all household members who need coverage'),
                        t('Estimate your yearly household income'),
                      ],
                    },
                    {
                      heading: t('Application Steps'),
                      items: [
                        t('Check your eligibility for Medicaid or CHIP first'),
                        t('Compare available plans in your area'),
                        t('Submit your application during open enrollment'),
                        t('Pay your first premium to activate coverage'),
                      ],
                    },
                    {
                      heading: t('Get Help'),
                      items: [
                        t('Contact a local insurance navigator for free assistance'),
                        t('Call the Marketplace Call Center: 1-800-318-2596'),
                        t('Visit a local enrollment center for in-person help'),
                      ],
                    },
                  ].map((section) => (
                    <div key={section.heading}>
                      <h3 className="font-semibold mb-3" style={{ fontFamily: "'Sora', sans-serif", color: "var(--text-primary)", fontSize: "0.95rem" }}>{section.heading}</h3>
                      <ul className="space-y-2">
                        {section.items.map((item, i) => (
                          <li key={i} className="flex items-start gap-2">
                            <ArrowRight size={14} style={accentArrow} />
                            <span className="sc-body" style={{ fontSize: "0.9rem" }}>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
                <div className="mt-6 flex flex-wrap gap-3">
                  <Link href="/coverage-quiz">
                    <button className="hb-cta-primary inline-flex">{t('Check Eligibility')}</button>
                  </Link>
                  <a href="https://www.healthcare.gov/apply-and-enroll/" target="_blank" rel="noopener noreferrer" className="hb-cta-primary inline-flex" style={{ textDecoration: "none", background: "transparent", color: "#5c3d2e", border: "1.5px solid rgba(92,61,46,0.35)" }}>
                    {t('Start Application')}
                    <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/></svg>
                  </a>
                </div>
              </div>
            </AnimatedSection>
          </div>
        </TabsContent>

        {/* Providers Tab */}
        <TabsContent value="providers" className="pt-4">
          <div className="grid gap-5">
            <AnimatedSection delay={0}>
              <div className="showcase-card sc-tilt">
                <div className="sc-eyebrow mb-2">{t('Community Care')}</div>
                <h2 className="sc-title flex items-center gap-2 mb-4">
                  <Heart size={18} style={{ color: "#c8956c" }} />
                  {t('Community Health Centers')}
                </h2>
                <p className="sc-body mb-5">{t('Quality healthcare regardless of ability to pay')}</p>
                <ul className="space-y-2 mb-6">
                  {[
                    t('Primary and preventive care services'),
                    t('Mental health and substance use services'),
                    t('Sliding fee scale based on income'),
                  ].map((item, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <ArrowRight size={14} style={accentArrow} />
                      <span className="sc-body" style={{ fontSize: "0.9rem" }}>{item}</span>
                    </li>
                  ))}
                </ul>
                <Link href="/clinics">
                  <button className="hb-cta-primary inline-flex">{t('Find Health Centers')}</button>
                </Link>
              </div>
            </AnimatedSection>

            <AnimatedSection delay={60}>
              <div className="showcase-card sc-tilt">
                <div className="sc-eyebrow mb-2">{t('Prevention')}</div>
                <h2 className="sc-title flex items-center gap-2 mb-4">
                  <Calendar size={18} style={{ color: "#c8956c" }} />
                  {t('Preventive Care Services')}
                </h2>
                <p className="sc-body mb-5">{t('Stay healthy with regular check-ups and screenings')}</p>
                <ul className="space-y-2">
                  {[
                    t('Annual wellness visits'),
                    t('Immunizations and vaccinations'),
                    t('Health screenings and lab tests'),
                  ].map((item, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <ArrowRight size={14} style={accentArrow} />
                      <span className="sc-body" style={{ fontSize: "0.9rem" }}>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </AnimatedSection>
          </div>
        </TabsContent>

        {/* Financial Tab */}
        <TabsContent value="financial" className="pt-4">
          <div className="grid gap-5">
            <AnimatedSection delay={0}>
              <div className="showcase-card sc-tilt">
                <div className="sc-eyebrow mb-2">{t('Financial Support')}</div>
                <h2 className="sc-title flex items-center gap-2 mb-4">
                  <PiggyBank size={18} style={{ color: "#c8956c" }} />
                  {t('Financial Assistance Programs')}
                </h2>
                <p className="sc-body mb-5">{t('Get help with medical costs')}</p>
                <ul className="space-y-2">
                  {[
                    t('Hospital charity care programs'),
                    t('Income-based sliding fee scales'),
                    t('Payment plans and financial counseling'),
                  ].map((item, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <ArrowRight size={14} style={accentArrow} />
                      <span className="sc-body" style={{ fontSize: "0.9rem" }}>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </AnimatedSection>
          </div>
        </TabsContent>

        {/* Prescriptions Tab */}
        <TabsContent value="prescriptions" className="pt-4">
          <div className="grid gap-5">
            <AnimatedSection delay={0}>
              <div className="showcase-card sc-tilt">
                <div className="sc-eyebrow mb-2">{t('Medication Help')}</div>
                <h2 className="sc-title flex items-center gap-2 mb-4">
                  <Pill size={18} style={{ color: "#c8956c" }} />
                  {t('Prescription Assistance')}
                </h2>
                <p className="sc-body mb-5">{t('Programs to help you afford your medications')}</p>
                <ul className="space-y-2 mb-6">
                  {[
                    t('Manufacturer patient assistance programs'),
                    t('Discount pharmacy programs'),
                    t('State prescription assistance programs'),
                  ].map((item, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <ArrowRight size={14} style={accentArrow} />
                      <span className="sc-body" style={{ fontSize: "0.9rem" }}>{item}</span>
                    </li>
                  ))}
                </ul>
                <a href="https://www.needymeds.org" target="_blank" rel="noopener noreferrer" className="hb-cta-primary inline-flex" style={{ textDecoration: "none" }}>
                  {t('Find Medication Assistance')}
                  <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/></svg>
                </a>
              </div>
            </AnimatedSection>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}
