import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";
import { ArrowRight, FileText, Heart, PiggyBank, Pill, Calendar, Shield, Phone, Info } from "lucide-react";
import { Link } from "wouter";

export default function Resources() {
  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <div>
        <h1 className="text-4xl font-bold mb-4">Healthcare Resources</h1>
        <p className="text-lg text-muted-foreground">
          Access comprehensive information about healthcare programs, insurance options, and financial assistance.
        </p>
      </div>

      <Tabs defaultValue="insurance" className="space-y-16">
        <TabsList className="grid w-full grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-12">
          <TabsTrigger value="insurance" className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground ring-2 ring-primary/20 ring-offset-2 p-3">
            <div className="flex items-center gap-2 justify-center w-full">
              <Shield className="h-4 w-4" />
              <span className="font-semibold whitespace-nowrap">Insurance</span>
            </div>
          </TabsTrigger>
          <TabsTrigger value="providers" className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground ring-2 ring-primary/20 ring-offset-2 p-3">
            <div className="flex items-center gap-2 justify-center w-full">
              <Heart className="h-4 w-4" />
              <span className="font-semibold whitespace-nowrap">Providers</span>
            </div>
          </TabsTrigger>
          <TabsTrigger value="financial" className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground ring-2 ring-primary/20 ring-offset-2 p-3">
            <div className="flex items-center gap-2 justify-center w-full">
              <PiggyBank className="h-4 w-4" />
              <span className="font-semibold whitespace-nowrap">Financial Help</span>
            </div>
          </TabsTrigger>
          <TabsTrigger value="prescriptions" className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground ring-2 ring-primary/20 ring-offset-2 p-3">
            <div className="flex items-center gap-2 justify-center w-full">
              <Pill className="h-4 w-4" />
              <span className="font-semibold whitespace-nowrap">Prescriptions</span>
            </div>
          </TabsTrigger>
        </TabsList>

        <TabsContent value="insurance" className="pt-8">
          <div className="grid gap-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Info className="h-5 w-5 text-primary" />
                  Understanding Health Insurance Plans
                </CardTitle>
                <CardDescription>
                  Compare different types of health insurance plans and their features
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-6">
                  <div>
                    <h3 className="font-semibold mb-2">HMO (Health Maintenance Organization)</h3>
                    <div className="grid sm:grid-cols-2 gap-4">
                      <div>
                        <p className="font-medium text-sm mb-1">Pros:</p>
                        <ul className="space-y-1 text-sm">
                          <li className="flex items-start gap-2">
                            <ArrowRight className="h-4 w-4 text-primary shrink-0 mt-0.5" />
                            <span>Lower monthly premiums</span>
                          </li>
                          <li className="flex items-start gap-2">
                            <ArrowRight className="h-4 w-4 text-primary shrink-0 mt-0.5" />
                            <span>Lower out-of-pocket costs</span>
                          </li>
                          <li className="flex items-start gap-2">
                            <ArrowRight className="h-4 w-4 text-primary shrink-0 mt-0.5" />
                            <span>Primary care physician coordinates care</span>
                          </li>
                        </ul>
                      </div>
                      <div>
                        <p className="font-medium text-sm mb-1">Cons:</p>
                        <ul className="space-y-1 text-sm">
                          <li className="flex items-start gap-2">
                            <ArrowRight className="h-4 w-4 text-primary shrink-0 mt-0.5" />
                            <span>Limited network of providers</span>
                          </li>
                          <li className="flex items-start gap-2">
                            <ArrowRight className="h-4 w-4 text-primary shrink-0 mt-0.5" />
                            <span>Referral needed for specialists</span>
                          </li>
                          <li className="flex items-start gap-2">
                            <ArrowRight className="h-4 w-4 text-primary shrink-0 mt-0.5" />
                            <span>No out-of-network coverage</span>
                          </li>
                        </ul>
                      </div>
                    </div>
                  </div>

                  <div>
                    <h3 className="font-semibold mb-2">PPO (Preferred Provider Organization)</h3>
                    <div className="grid sm:grid-cols-2 gap-4">
                      <div>
                        <p className="font-medium text-sm mb-1">Pros:</p>
                        <ul className="space-y-1 text-sm">
                          <li className="flex items-start gap-2">
                            <ArrowRight className="h-4 w-4 text-primary shrink-0 mt-0.5" />
                            <span>Large network of providers</span>
                          </li>
                          <li className="flex items-start gap-2">
                            <ArrowRight className="h-4 w-4 text-primary shrink-0 mt-0.5" />
                            <span>No referrals needed</span>
                          </li>
                          <li className="flex items-start gap-2">
                            <ArrowRight className="h-4 w-4 text-primary shrink-0 mt-0.5" />
                            <span>Out-of-network coverage available</span>
                          </li>
                        </ul>
                      </div>
                      <div>
                        <p className="font-medium text-sm mb-1">Cons:</p>
                        <ul className="space-y-1 text-sm">
                          <li className="flex items-start gap-2">
                            <ArrowRight className="h-4 w-4 text-primary shrink-0 mt-0.5" />
                            <span>Higher monthly premiums</span>
                          </li>
                          <li className="flex items-start gap-2">
                            <ArrowRight className="h-4 w-4 text-primary shrink-0 mt-0.5" />
                            <span>Higher out-of-pocket costs</span>
                          </li>
                          <li className="flex items-start gap-2">
                            <ArrowRight className="h-4 w-4 text-primary shrink-0 mt-0.5" />
                            <span>More expensive for families</span>
                          </li>
                        </ul>
                      </div>
                    </div>
                  </div>

                  <div>
                    <h3 className="font-semibold mb-2">EPO (Exclusive Provider Organization)</h3>
                    <div className="grid sm:grid-cols-2 gap-4">
                      <div>
                        <p className="font-medium text-sm mb-1">Pros:</p>
                        <ul className="space-y-1 text-sm">
                          <li className="flex items-start gap-2">
                            <ArrowRight className="h-4 w-4 text-primary shrink-0 mt-0.5" />
                            <span>Lower premiums than PPO</span>
                          </li>
                          <li className="flex items-start gap-2">
                            <ArrowRight className="h-4 w-4 text-primary shrink-0 mt-0.5" />
                            <span>No referrals needed</span>
                          </li>
                          <li className="flex items-start gap-2">
                            <ArrowRight className="h-4 w-4 text-primary shrink-0 mt-0.5" />
                            <span>Good network of providers</span>
                          </li>
                        </ul>
                      </div>
                      <div>
                        <p className="font-medium text-sm mb-1">Cons:</p>
                        <ul className="space-y-1 text-sm">
                          <li className="flex items-start gap-2">
                            <ArrowRight className="h-4 w-4 text-primary shrink-0 mt-0.5" />
                            <span>No out-of-network coverage</span>
                          </li>
                          <li className="flex items-start gap-2">
                            <ArrowRight className="h-4 w-4 text-primary shrink-0 mt-0.5" />
                            <span>Network may be limited in some areas</span>
                          </li>
                          <li className="flex items-start gap-2">
                            <ArrowRight className="h-4 w-4 text-primary shrink-0 mt-0.5" />
                            <span>Emergency care might be limited</span>
                          </li>
                        </ul>
                      </div>
                    </div>
                  </div>

                  <div className="pt-4">
                    <h3 className="font-semibold mb-2">Key Terms to Know</h3>
                    <ul className="space-y-2 text-sm">
                      <li className="flex items-start gap-2">
                        <ArrowRight className="h-4 w-4 text-primary shrink-0 mt-0.5" />
                        <div>
                          <span className="font-medium">Premium:</span> Monthly payment for insurance coverage
                        </div>
                      </li>
                      <li className="flex items-start gap-2">
                        <ArrowRight className="h-4 w-4 text-primary shrink-0 mt-0.5" />
                        <div>
                          <span className="font-medium">Deductible:</span> Amount you pay before insurance begins coverage
                        </div>
                      </li>
                      <li className="flex items-start gap-2">
                        <ArrowRight className="h-4 w-4 text-primary shrink-0 mt-0.5" />
                        <div>
                          <span className="font-medium">Copay:</span> Fixed amount you pay for covered services
                        </div>
                      </li>
                      <li className="flex items-start gap-2">
                        <ArrowRight className="h-4 w-4 text-primary shrink-0 mt-0.5" />
                        <div>
                          <span className="font-medium">Coinsurance:</span> Percentage of costs you pay after deductible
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
                  Medicaid & CHIP
                </CardTitle>
                <CardDescription>
                  Free or low-cost health coverage for eligible individuals and families
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-6">
                  <div>
                    <h3 className="font-semibold mb-2">What is Medicaid?</h3>
                    <ul className="space-y-2">
                      <li className="flex items-start gap-2">
                        <ArrowRight className="h-5 w-5 text-primary shrink-0 mt-0.5" />
                        <span>Joint federal and state program that provides free or low-cost health coverage</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <ArrowRight className="h-5 w-5 text-primary shrink-0 mt-0.5" />
                        <span>Covers essential health benefits including doctor visits, hospital stays, preventive care, and prescriptions</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <ArrowRight className="h-5 w-5 text-primary shrink-0 mt-0.5" />
                        <span>May include dental, vision, and long-term care services</span>
                      </li>
                    </ul>
                  </div>

                  <div>
                    <h3 className="font-semibold mb-2">Children's Health Insurance Program (CHIP)</h3>
                    <ul className="space-y-2">
                      <li className="flex items-start gap-2">
                        <ArrowRight className="h-5 w-5 text-primary shrink-0 mt-0.5" />
                        <span>Provides coverage for children in families that earn too much for Medicaid but can't afford private insurance</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <ArrowRight className="h-5 w-5 text-primary shrink-0 mt-0.5" />
                        <span>Comprehensive benefits including routine check-ups, immunizations, dental, and vision care</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <ArrowRight className="h-5 w-5 text-primary shrink-0 mt-0.5" />
                        <span>Low-cost or free depending on your income and state</span>
                      </li>
                    </ul>
                  </div>

                  <div>
                    <h3 className="font-semibold mb-2">Who Can Qualify?</h3>
                    <ul className="space-y-2">
                      <li className="flex items-start gap-2">
                        <ArrowRight className="h-5 w-5 text-primary shrink-0 mt-0.5" />
                        <span>Low-income adults</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <ArrowRight className="h-5 w-5 text-primary shrink-0 mt-0.5" />
                        <span>Children and teenagers up to age 19</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <ArrowRight className="h-5 w-5 text-primary shrink-0 mt-0.5" />
                        <span>Pregnant women</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <ArrowRight className="h-5 w-5 text-primary shrink-0 mt-0.5" />
                        <span>Elderly individuals</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <ArrowRight className="h-5 w-5 text-primary shrink-0 mt-0.5" />
                        <span>People with disabilities</span>
                      </li>
                    </ul>
                  </div>
                </div>
                <Link href="/eligibility">
                  <Button className="mt-4">Check Eligibility</Button>
                </Link>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <FileText className="h-5 w-5 text-primary" />
                  Health Insurance Marketplace
                </CardTitle>
                <CardDescription>
                  Find and compare affordable health insurance plans
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-6">
                  <div>
                    <h3 className="font-semibold mb-2">What is the Marketplace?</h3>
                    <ul className="space-y-2">
                      <li className="flex items-start gap-2">
                        <ArrowRight className="h-5 w-5 text-primary shrink-0 mt-0.5" />
                        <span>Online platform to shop for and enroll in health insurance plans</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <ArrowRight className="h-5 w-5 text-primary shrink-0 mt-0.5" />
                        <span>Compare plans side-by-side based on price, benefits, and features</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <ArrowRight className="h-5 w-5 text-primary shrink-0 mt-0.5" />
                        <span>All plans cover essential health benefits, pre-existing conditions, and preventive services</span>
                      </li>
                    </ul>
                  </div>

                  <div>
                    <h3 className="font-semibold mb-2">Financial Help Available</h3>
                    <ul className="space-y-2">
                      <li className="flex items-start gap-2">
                        <ArrowRight className="h-5 w-5 text-primary shrink-0 mt-0.5" />
                        <span>Premium tax credits to lower monthly insurance costs</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <ArrowRight className="h-5 w-5 text-primary shrink-0 mt-0.5" />
                        <span>Cost-sharing reductions to lower out-of-pocket costs</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <ArrowRight className="h-5 w-5 text-primary shrink-0 mt-0.5" />
                        <span>Savings based on income and household size</span>
                      </li>
                    </ul>
                  </div>

                  <div>
                    <h3 className="font-semibold mb-2">When to Enroll</h3>
                    <ul className="space-y-2">
                      <li className="flex items-start gap-2">
                        <ArrowRight className="h-5 w-5 text-primary shrink-0 mt-0.5" />
                        <span>Annual Open Enrollment Period (usually November to January)</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <ArrowRight className="h-5 w-5 text-primary shrink-0 mt-0.5" />
                        <span>Special Enrollment Periods for qualifying life events (marriage, job loss, etc.)</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <ArrowRight className="h-5 w-5 text-primary shrink-0 mt-0.5" />
                        <span>Medicaid and CHIP enrollment is available year-round</span>
                      </li>
                    </ul>
                  </div>
                </div>
                <Button className="mt-4" variant="outline" asChild>
                  <a href="https://www.healthcare.gov" target="_blank" rel="noopener noreferrer">
                    Visit Healthcare.gov
                  </a>
                </Button>
              </CardContent>
            </Card>
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <FileText className="h-5 w-5 text-primary" />
                  How to Apply for Insurance
                </CardTitle>
                <CardDescription>
                  Step-by-step guide to applying for health insurance coverage
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-6">
                  <div>
                    <h3 className="font-semibold mb-2">Before You Apply</h3>
                    <ul className="space-y-2">
                      <li className="flex items-start gap-2">
                        <ArrowRight className="h-5 w-5 text-primary shrink-0 mt-0.5" />
                        <span>Gather important documents (ID, proof of income, tax returns)</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <ArrowRight className="h-5 w-5 text-primary shrink-0 mt-0.5" />
                        <span>List all household members who need coverage</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <ArrowRight className="h-5 w-5 text-primary shrink-0 mt-0.5" />
                        <span>Estimate your yearly household income</span>
                      </li>
                    </ul>
                  </div>

                  <div>
                    <h3 className="font-semibold mb-2">Application Steps</h3>
                    <ul className="space-y-2">
                      <li className="flex items-start gap-2">
                        <ArrowRight className="h-5 w-5 text-primary shrink-0 mt-0.5" />
                        <span>Check your eligibility for Medicaid or CHIP first</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <ArrowRight className="h-5 w-5 text-primary shrink-0 mt-0.5" />
                        <span>Compare available plans in your area</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <ArrowRight className="h-5 w-5 text-primary shrink-0 mt-0.5" />
                        <span>Submit your application during open enrollment</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <ArrowRight className="h-5 w-5 text-primary shrink-0 mt-0.5" />
                        <span>Pay your first premium to activate coverage</span>
                      </li>
                    </ul>
                  </div>

                  <div>
                    <h3 className="font-semibold mb-2">Get Help</h3>
                    <ul className="space-y-2">
                      <li className="flex items-start gap-2">
                        <ArrowRight className="h-5 w-5 text-primary shrink-0 mt-0.5" />
                        <span>Contact a local insurance navigator for free assistance</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <ArrowRight className="h-5 w-5 text-primary shrink-0 mt-0.5" />
                        <span>Call the Marketplace Call Center: 1-800-318-2596</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <ArrowRight className="h-5 w-5 text-primary shrink-0 mt-0.5" />
                        <span>Visit a local enrollment center for in-person help</span>
                      </li>
                    </ul>
                  </div>
                </div>

                <div className="mt-6 flex gap-4">
                  <Link href="/eligibility">
                    <Button>Check Eligibility</Button>
                  </Link>
                  <Button variant="outline" asChild>
                    <a href="https://www.healthcare.gov/apply-and-enroll/" target="_blank" rel="noopener noreferrer">
                      Start Application
                    </a>
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="providers">
          <div className="grid gap-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Heart className="h-5 w-5 text-primary" />
                  Community Health Centers
                </CardTitle>
                <CardDescription>
                  Quality healthcare regardless of ability to pay
                </CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2">
                  <li className="flex items-start gap-2">
                    <ArrowRight className="h-5 w-5 text-primary shrink-0 mt-0.5" />
                    <span>Primary and preventive care services</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <ArrowRight className="h-5 w-5 text-primary shrink-0 mt-0.5" />
                    <span>Mental health and substance use services</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <ArrowRight className="h-5 w-5 text-primary shrink-0 mt-0.5" />
                    <span>Sliding fee scale based on income</span>
                  </li>
                </ul>
                <Link href="/clinics">
                  <Button className="mt-4">Find Health Centers</Button>
                </Link>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Calendar className="h-5 w-5 text-primary" />
                  Preventive Care Services
                </CardTitle>
                <CardDescription>
                  Stay healthy with regular check-ups and screenings
                </CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2">
                  <li className="flex items-start gap-2">
                    <ArrowRight className="h-5 w-5 text-primary shrink-0 mt-0.5" />
                    <span>Annual wellness visits</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <ArrowRight className="h-5 w-5 text-primary shrink-0 mt-0.5" />
                    <span>Immunizations and vaccinations</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <ArrowRight className="h-5 w-5 text-primary shrink-0 mt-0.5" />
                    <span>Health screenings and lab tests</span>
                  </li>
                </ul>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="financial">
          <div className="grid gap-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <PiggyBank className="h-5 w-5 text-primary" />
                  Financial Assistance Programs
                </CardTitle>
                <CardDescription>
                  Get help with medical costs
                </CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2">
                  <li className="flex items-start gap-2">
                    <ArrowRight className="h-5 w-5 text-primary shrink-0 mt-0.5" />
                    <span>Hospital charity care programs</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <ArrowRight className="h-5 w-5 text-primary shrink-0 mt-0.5" />
                    <span>Income-based sliding fee scales</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <ArrowRight className="h-5 w-5 text-primary shrink-0 mt-0.5" />
                    <span>Payment plans and financial counseling</span>
                  </li>
                </ul>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Phone className="h-5 w-5 text-primary" />
                  Financial Counseling
                </CardTitle>
                <CardDescription>
                  Get expert help understanding your options
                </CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2">
                  <li className="flex items-start gap-2">
                    <ArrowRight className="h-5 w-5 text-primary shrink-0 mt-0.5" />
                    <span>Free financial counseling services</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <ArrowRight className="h-5 w-5 text-primary shrink-0 mt-0.5" />
                    <span>Help understanding medical bills</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <ArrowRight className="h-5 w-5 text-primary shrink-0 mt-0.5" />
                    <span>Assistance with insurance appeals</span>
                  </li>
                </ul>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="prescriptions">
          <div className="grid gap-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Pill className="h-5 w-5 text-primary" />
                  Prescription Assistance
                </CardTitle>
                <CardDescription>
                  Programs to help you afford your medications
                </CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2">
                  <li className="flex items-start gap-2">
                    <ArrowRight className="h-5 w-5 text-primary shrink-0 mt-0.5" />
                    <span>Manufacturer patient assistance programs</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <ArrowRight className="h-5 w-5 text-primary shrink-0 mt-0.5" />
                    <span>Discount pharmacy programs</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <ArrowRight className="h-5 w-5 text-primary shrink-0 mt-0.5" />
                    <span>State prescription assistance programs</span>
                  </li>
                </ul>
                <Button className="mt-4" variant="outline" asChild>
                  <a href="https://www.needymeds.org" target="_blank" rel="noopener noreferrer">
                    Find Medication Assistance
                  </a>
                </Button>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Heart className="h-5 w-5 text-primary" />
                  Pharmacy Resources
                </CardTitle>
                <CardDescription>
                  Tools to help manage your medications
                </CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2">
                  <li className="flex items-start gap-2">
                    <ArrowRight className="h-5 w-5 text-primary shrink-0 mt-0.5" />
                    <span>Compare medication prices</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <ArrowRight className="h-5 w-5 text-primary shrink-0 mt-0.5" />
                    <span>Find generic alternatives</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <ArrowRight className="h-5 w-5 text-primary shrink-0 mt-0.5" />
                    <span>Medication safety information</span>
                  </li>
                </ul>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}