import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";
import { ArrowRight, FileText, Heart, PiggyBank, Pill, Calendar, Shield, Phone, Info } from "lucide-react";
import GlassButton from "@/components/GlassButton";
import { Link } from "wouter";
import { useTranslation } from "react-i18next";

export default function Resources() {
  const { t } = useTranslation();

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <div className="glass-effect rounded-3xl p-8 mb-8 border border-white/20">
        <h1 className="text-4xl font-bold mb-4 text-gray-900 dark:text-white">{t('Healthcare Resources')}</h1>
        <p className="text-lg text-gray-700 dark:text-gray-300">
          {t('Access comprehensive information about healthcare programs, insurance options, and financial assistance.')}
        </p>
      </div>

      <Tabs defaultValue="insurance" className="space-y-16">
        <TabsList className="grid w-full grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-12">
          <TabsTrigger value="insurance" className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground ring-2 ring-primary/20 ring-offset-2 p-3">
            <div className="flex items-center gap-2 justify-center w-full">
              <Shield className="h-4 w-4" />
              <span className="font-semibold whitespace-nowrap">{t('Insurance')}</span>
            </div>
          </TabsTrigger>
          <TabsTrigger value="providers" className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground ring-2 ring-primary/20 ring-offset-2 p-3">
            <div className="flex items-center gap-2 justify-center w-full">
              <Heart className="h-4 w-4" />
              <span className="font-semibold whitespace-nowrap">{t('Providers')}</span>
            </div>
          </TabsTrigger>
          <TabsTrigger value="financial" className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground ring-2 ring-primary/20 ring-offset-2 p-3">
            <div className="flex items-center gap-2 justify-center w-full">
              <PiggyBank className="h-4 w-4" />
              <span className="font-semibold whitespace-nowrap">{t('Financial Help')}</span>
            </div>
          </TabsTrigger>
          <TabsTrigger value="prescriptions" className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground ring-2 ring-primary/20 ring-offset-2 p-3">
            <div className="flex items-center gap-2 justify-center w-full">
              <Pill className="h-4 w-4" />
              <span className="font-semibold whitespace-nowrap">{t('Prescriptions')}</span>
            </div>
          </TabsTrigger>
        </TabsList>

        <TabsContent value="insurance" className="pt-8">
          <div className="grid gap-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Info className="h-5 w-5 text-primary" />
                  {t('Understanding Health Insurance Plans')}
                </CardTitle>
                <CardDescription>
                  {t('Compare different types of health insurance plans and their features')}
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-6">
                  <div>
                    <h3 className="font-semibold mb-2">{t('HMO (Health Maintenance Organization)')}</h3>
                    <div className="grid sm:grid-cols-2 gap-4">
                      <div>
                        <p className="font-medium text-sm mb-1">{t('Pros')}:</p>
                        <ul className="space-y-1 text-sm">
                          <li className="flex items-start gap-2">
                            <ArrowRight className="h-4 w-4 text-primary shrink-0 mt-0.5" />
                            <span>{t('Lower monthly premiums')}</span>
                          </li>
                          <li className="flex items-start gap-2">
                            <ArrowRight className="h-4 w-4 text-primary shrink-0 mt-0.5" />
                            <span>{t('Lower out-of-pocket costs')}</span>
                          </li>
                          <li className="flex items-start gap-2">
                            <ArrowRight className="h-4 w-4 text-primary shrink-0 mt-0.5" />
                            <span>{t('Primary care physician coordinates care')}</span>
                          </li>
                        </ul>
                      </div>
                      <div>
                        <p className="font-medium text-sm mb-1">{t('Cons')}:</p>
                        <ul className="space-y-1 text-sm">
                          <li className="flex items-start gap-2">
                            <ArrowRight className="h-4 w-4 text-primary shrink-0 mt-0.5" />
                            <span>{t('Limited network of providers')}</span>
                          </li>
                          <li className="flex items-start gap-2">
                            <ArrowRight className="h-4 w-4 text-primary shrink-0 mt-0.5" />
                            <span>{t('Referral needed for specialists')}</span>
                          </li>
                          <li className="flex items-start gap-2">
                            <ArrowRight className="h-4 w-4 text-primary shrink-0 mt-0.5" />
                            <span>{t('No out-of-network coverage')}</span>
                          </li>
                        </ul>
                      </div>
                    </div>
                  </div>

                  <div>
                    <h3 className="font-semibold mb-2">{t('PPO (Preferred Provider Organization)')}</h3>
                    <div className="grid sm:grid-cols-2 gap-4">
                      <div>
                        <p className="font-medium text-sm mb-1">{t('Pros')}:</p>
                        <ul className="space-y-1 text-sm">
                          <li className="flex items-start gap-2">
                            <ArrowRight className="h-4 w-4 text-primary shrink-0 mt-0.5" />
                            <span>{t('Large network of providers')}</span>
                          </li>
                          <li className="flex items-start gap-2">
                            <ArrowRight className="h-4 w-4 text-primary shrink-0 mt-0.5" />
                            <span>{t('No referrals needed')}</span>
                          </li>
                          <li className="flex items-start gap-2">
                            <ArrowRight className="h-4 w-4 text-primary shrink-0 mt-0.5" />
                            <span>{t('Out-of-network coverage available')}</span>
                          </li>
                        </ul>
                      </div>
                      <div>
                        <p className="font-medium text-sm mb-1">{t('Cons')}:</p>
                        <ul className="space-y-1 text-sm">
                          <li className="flex items-start gap-2">
                            <ArrowRight className="h-4 w-4 text-primary shrink-0 mt-0.5" />
                            <span>{t('Higher monthly premiums')}</span>
                          </li>
                          <li className="flex items-start gap-2">
                            <ArrowRight className="h-4 w-4 text-primary shrink-0 mt-0.5" />
                            <span>{t('Higher out-of-pocket costs')}</span>
                          </li>
                          <li className="flex items-start gap-2">
                            <ArrowRight className="h-4 w-4 text-primary shrink-0 mt-0.5" />
                            <span>{t('More expensive for families')}</span>
                          </li>
                        </ul>
                      </div>
                    </div>
                  </div>

                  <div>
                    <h3 className="font-semibold mb-2">{t('EPO (Exclusive Provider Organization)')}</h3>
                    <div className="grid sm:grid-cols-2 gap-4">
                      <div>
                        <p className="font-medium text-sm mb-1">{t('Pros')}:</p>
                        <ul className="space-y-1 text-sm">
                          <li className="flex items-start gap-2">
                            <ArrowRight className="h-4 w-4 text-primary shrink-0 mt-0.5" />
                            <span>{t('Lower premiums than PPO')}</span>
                          </li>
                          <li className="flex items-start gap-2">
                            <ArrowRight className="h-4 w-4 text-primary shrink-0 mt-0.5" />
                            <span>{t('No referrals needed')}</span>
                          </li>
                          <li className="flex items-start gap-2">
                            <ArrowRight className="h-4 w-4 text-primary shrink-0 mt-0.5" />
                            <span>{t('Good network of providers')}</span>
                          </li>
                        </ul>
                      </div>
                      <div>
                        <p className="font-medium text-sm mb-1">{t('Cons')}:</p>
                        <ul className="space-y-1 text-sm">
                          <li className="flex items-start gap-2">
                            <ArrowRight className="h-4 w-4 text-primary shrink-0 mt-0.5" />
                            <span>{t('No out-of-network coverage')}</span>
                          </li>
                          <li className="flex items-start gap-2">
                            <ArrowRight className="h-4 w-4 text-primary shrink-0 mt-0.5" />
                            <span>{t('Network may be limited in some areas')}</span>
                          </li>
                          <li className="flex items-start gap-2">
                            <ArrowRight className="h-4 w-4 text-primary shrink-0 mt-0.5" />
                            <span>{t('Emergency care might be limited')}</span>
                          </li>
                        </ul>
                      </div>
                    </div>
                  </div>

                  <div className="pt-4">
                    <h3 className="font-semibold mb-2">{t('Key Terms to Know')}</h3>
                    <ul className="space-y-2 text-sm">
                      <li className="flex items-start gap-2">
                        <ArrowRight className="h-4 w-4 text-primary shrink-0 mt-0.5" />
                        <div>
                          <span className="font-medium">{t('Premium')}:</span> {t('Monthly payment for insurance coverage')}
                        </div>
                      </li>
                      <li className="flex items-start gap-2">
                        <ArrowRight className="h-4 w-4 text-primary shrink-0 mt-0.5" />
                        <div>
                          <span className="font-medium">{t('Deductible')}:</span> {t('Amount you pay before insurance begins coverage')}
                        </div>
                      </li>
                      <li className="flex items-start gap-2">
                        <ArrowRight className="h-4 w-4 text-primary shrink-0 mt-0.5" />
                        <div>
                          <span className="font-medium">{t('Copay')}:</span> {t('Fixed amount you pay for covered services')}
                        </div>
                      </li>
                      <li className="flex items-start gap-2">
                        <ArrowRight className="h-4 w-4 text-primary shrink-0 mt-0.5" />
                        <div>
                          <span className="font-medium">{t('Coinsurance')}:</span> {t('Percentage of costs you pay after deductible')}
                        </div>
                      </li>
                    </ul>
                  </div>
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Shield className="h-5 w-5 text-primary" />
                  {t('Medicaid & CHIP')}
                </CardTitle>
                <CardDescription>
                  {t('Free or low-cost health coverage for eligible individuals and families')}
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-6">
                  <div>
                    <h3 className="font-semibold mb-2">{t('What is Medicaid?')}</h3>
                    <ul className="space-y-2">
                      <li className="flex items-start gap-2">
                        <ArrowRight className="h-5 w-5 text-primary shrink-0 mt-0.5" />
                        <span>{t('Joint federal and state program that provides free or low-cost health coverage')}</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <ArrowRight className="h-5 w-5 text-primary shrink-0 mt-0.5" />
                        <span>{t('Covers essential health benefits including doctor visits, hospital stays, preventive care, and prescriptions')}</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <ArrowRight className="h-5 w-5 text-primary shrink-0 mt-0.5" />
                        <span>{t('May include dental, vision, and long-term care services')}</span>
                      </li>
                    </ul>
                  </div>

                  <div>
                    <h3 className="font-semibold mb-2">{t("Children's Health Insurance Program (CHIP)")}</h3>
                    <ul className="space-y-2">
                      <li className="flex items-start gap-2">
                        <ArrowRight className="h-5 w-5 text-primary shrink-0 mt-0.5" />
                        <span>{t('Provides coverage for children in families that earn too much for Medicaid but can\'t afford private insurance')}</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <ArrowRight className="h-5 w-5 text-primary shrink-0 mt-0.5" />
                        <span>{t('Comprehensive benefits including routine check-ups, immunizations, dental, and vision care')}</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <ArrowRight className="h-5 w-5 text-primary shrink-0 mt-0.5" />
                        <span>{t('Low-cost or free depending on your income and state')}</span>
                      </li>
                    </ul>
                  </div>

                  <div>
                    <h3 className="font-semibold mb-2">{t('Who Can Qualify?')}</h3>
                    <ul className="space-y-2">
                      <li className="flex items-start gap-2">
                        <ArrowRight className="h-5 w-5 text-primary shrink-0 mt-0.5" />
                        <span>{t('Low-income adults')}</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <ArrowRight className="h-5 w-5 text-primary shrink-0 mt-0.5" />
                        <span>{t('Children and teenagers up to age 19')}</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <ArrowRight className="h-5 w-5 text-primary shrink-0 mt-0.5" />
                        <span>{t('Pregnant women')}</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <ArrowRight className="h-5 w-5 text-primary shrink-0 mt-0.5" />
                        <span>{t('Elderly individuals')}</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <ArrowRight className="h-5 w-5 text-primary shrink-0 mt-0.5" />
                        <span>{t('People with disabilities')}</span>
                      </li>
                    </ul>
                  </div>
                </div>
                <Link href="/coverage-quiz">
                  <GlassButton className="mt-4">{t('Check Eligibility')}</GlassButton>
                </Link>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <FileText className="h-5 w-5 text-primary" />
                  {t('Health Insurance Marketplace')}
                </CardTitle>
                <CardDescription>
                  {t('Find and compare affordable health insurance plans')}
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-6">
                  <div>
                    <h3 className="font-semibold mb-2">{t('What is the Marketplace?')}</h3>
                    <ul className="space-y-2">
                      <li className="flex items-start gap-2">
                        <ArrowRight className="h-5 w-5 text-primary shrink-0 mt-0.5" />
                        <span>{t('Online platform to shop for and enroll in health insurance plans')}</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <ArrowRight className="h-5 w-5 text-primary shrink-0 mt-0.5" />
                        <span>{t('Compare plans side-by-side based on price, benefits, and features')}</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <ArrowRight className="h-5 w-5 text-primary shrink-0 mt-0.5" />
                        <span>{t('All plans cover essential health benefits, pre-existing conditions, and preventive services')}</span>
                      </li>
                    </ul>
                  </div>

                  <div>
                    <h3 className="font-semibold mb-2">{t('Financial Help Available')}</h3>
                    <ul className="space-y-2">
                      <li className="flex items-start gap-2">
                        <ArrowRight className="h-5 w-5 text-primary shrink-0 mt-0.5" />
                        <span>{t('Premium tax credits to lower monthly insurance costs')}</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <ArrowRight className="h-5 w-5 text-primary shrink-0 mt-0.5" />
                        <span>{t('Cost-sharing reductions to lower out-of-pocket costs')}</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <ArrowRight className="h-5 w-5 text-primary shrink-0 mt-0.5" />
                        <span>{t('Savings based on income and household size')}</span>
                      </li>
                    </ul>
                  </div>

                  <div>
                    <h3 className="font-semibold mb-2">{t('When to Enroll')}</h3>
                    <ul className="space-y-2">
                      <li className="flex items-start gap-2">
                        <ArrowRight className="h-5 w-5 text-primary shrink-0 mt-0.5" />
                        <span>{t('Annual Open Enrollment Period (usually November to January)')}</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <ArrowRight className="h-5 w-5 text-primary shrink-0 mt-0.5" />
                        <span>{t('Special Enrollment Periods for qualifying life events (marriage, job loss, etc.)')}</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <ArrowRight className="h-5 w-5 text-primary shrink-0 mt-0.5" />
                        <span>{t('Medicaid and CHIP enrollment is available year-round')}</span>
                      </li>
                    </ul>
                  </div>
                </div>
                <GlassButton className="mt-4" variant="outline" asChild>
                  <a href="https://www.healthcare.gov" target="_blank" rel="noopener noreferrer">
                    {t('Visit Healthcare.gov')}
                  </a>
                </GlassButton>
              </CardContent>
            </Card>
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <FileText className="h-5 w-5 text-primary" />
                  {t('How to Apply for Insurance')}
                </CardTitle>
                <CardDescription>
                  {t('Step-by-step guide to applying for health insurance coverage')}
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-6">
                  <div>
                    <h3 className="font-semibold mb-2">{t('Before You Apply')}</h3>
                    <ul className="space-y-2">
                      <li className="flex items-start gap-2">
                        <ArrowRight className="h-5 w-5 text-primary shrink-0 mt-0.5" />
                        <span>{t('Gather important documents (ID, proof of income, tax returns)')}</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <ArrowRight className="h-5 w-5 text-primary shrink-0 mt-0.5" />
                        <span>{t('List all household members who need coverage')}</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <ArrowRight className="h-5 w-5 text-primary shrink-0 mt-0.5" />
                        <span>{t('Estimate your yearly household income')}</span>
                      </li>
                    </ul>
                  </div>

                  <div>
                    <h3 className="font-semibold mb-2">{t('Application Steps')}</h3>
                    <ul className="space-y-2">
                      <li className="flex items-start gap-2">
                        <ArrowRight className="h-5 w-5 text-primary shrink-0 mt-0.5" />
                        <span>{t('Check your eligibility for Medicaid or CHIP first')}</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <ArrowRight className="h-5 w-5 text-primary shrink-0 mt-0.5" />
                        <span>{t('Compare available plans in your area')}</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <ArrowRight className="h-5 w-5 text-primary shrink-0 mt-0.5" />
                        <span>{t('Submit your application during open enrollment')}</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <ArrowRight className="h-5 w-5 text-primary shrink-0 mt-0.5" />
                        <span>{t('Pay your first premium to activate coverage')}</span>
                      </li>
                    </ul>
                  </div>

                  <div>
                    <h3 className="font-semibold mb-2">{t('Get Help')}</h3>
                    <ul className="space-y-2">
                      <li className="flex items-start gap-2">
                        <ArrowRight className="h-5 w-5 text-primary shrink-0 mt-0.5" />
                        <span>{t('Contact a local insurance navigator for free assistance')}</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <ArrowRight className="h-5 w-5 text-primary shrink-0 mt-0.5" />
                        <span>{t('Call the Marketplace Call Center: 1-800-318-2596')}</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <ArrowRight className="h-5 w-5 text-primary shrink-0 mt-0.5" />
                        <span>{t('Visit a local enrollment center for in-person help')}</span>
                      </li>
                    </ul>
                  </div>
                </div>

                <div className="mt-6 flex gap-4">
                  <Link href="/coverage-quiz">
                    <Button>{t('Check Eligibility')}</Button>
                  </Link>
                  <Button variant="outline" asChild>
                    <a href="https://www.healthcare.gov/apply-and-enroll/" target="_blank" rel="noopener noreferrer">
                      {t('Start Application')}
                    </a>
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="providers" className="pt-8">
          <div className="grid gap-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Heart className="h-5 w-5 text-primary" />
                  {t('Community Health Centers')}
                </CardTitle>
                <CardDescription>
                  {t('Quality healthcare regardless of ability to pay')}
                </CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2">
                  <li className="flex items-start gap-2">
                    <ArrowRight className="h-5 w-5 text-primary shrink-0 mt-0.5" />
                    <span>{t('Primary and preventive care services')}</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <ArrowRight className="h-5 w-5 text-primary shrink-0 mt-0.5" />
                    <span>{t('Mental health and substance use services')}</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <ArrowRight className="h-5 w-5 text-primary shrink-0 mt-0.5" />
                    <span>{t('Sliding fee scale based on income')}</span>
                  </li>
                </ul>
                <Link href="/clinics">
                  <Button className="mt-4">{t('Find Health Centers')}</Button>
                </Link>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Calendar className="h-5 w-5 text-primary" />
                  {t('Preventive Care Services')}
                </CardTitle>
                <CardDescription>
                  {t('Stay healthy with regular check-ups and screenings')}
                </CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2">
                  <li className="flex items-start gap-2">
                    <ArrowRight className="h-5 w-5 text-primary shrink-0 mt-0.5" />
                    <span>{t('Annual wellness visits')}</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <ArrowRight className="h-5 w-5 text-primary shrink-0 mt-0.5" />
                    <span>{t('Immunizations and vaccinations')}</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <ArrowRight className="h-5 w-5 text-primary shrink-0 mt-0.5" />
                    <span>{t('Health screenings and lab tests')}</span>
                  </li>
                </ul>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="financial" className="pt-8">
          <div className="grid gap-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <PiggyBank className="h-5 w-5 text-primary" />
                  {t('Financial Assistance Programs')}
                </CardTitle>
                <CardDescription>
                  {t('Get help with medical costs')}
                </CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2">
                  <li className="flex items-start gap-2">
                    <ArrowRight className="h-5 w-5 text-primary shrink-0 mt-0.5" />
                    <span>{t('Hospital charity care programs')}</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <ArrowRight className="h-5 w-5 text-primary shrink-0 mt-0.5" />
                    <span>{t('Income-based sliding fee scales')}</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <ArrowRight className="h-5 w-5 text-primary shrink-0 mt-0.5" />
                    <span>{t('Payment plans and financial counseling')}</span>
                  </li>
                </ul>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="prescriptions" className="pt-8">
          <div className="grid gap-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Pill className="h-5 w-5 text-primary" />
                  {t('Prescription Assistance')}
                </CardTitle>
                <CardDescription>
                  {t('Programs to help you afford your medications')}
                </CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2">
                  <li className="flex items-start gap-2">
                    <ArrowRight className="h-5 w-5 text-primary shrink-0 mt-0.5" />
                    <span>{t('Manufacturer patient assistance programs')}</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <ArrowRight className="h-5 w-5 text-primary shrink-0 mt-0.5" />
                    <span>{t('Discount pharmacy programs')}</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <ArrowRight className="h-5 w-5 text-primary shrink-0 mt-0.5" />
                    <span>{t('State prescription assistance programs')}</span>
                  </li>
                </ul>
                <Button className="mt-4" variant="outline" asChild>
                  <a href="https://www.needymeds.org" target="_blank" rel="noopener noreferrer">
                    {t('Find Medication Assistance')}
                  </a>
                </Button>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}