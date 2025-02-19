import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import type { EligibilityProgram } from "@shared/schema";
import { Separator } from "@/components/ui/separator";
import { ExternalLink, Loader2, ArrowRight, ClipboardList, Link2, Phone, Info } from "lucide-react";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Link } from "wouter";

const eligibilityFormSchema = z.object({
  income: z.string().min(1, "Income is required"),
  householdSize: z.string().min(1, "Household size is required"),
  state: z.string().min(1, "State is required"),
  age: z.string().min(1, "Age is required"),
});

export default function Eligibility() {
  const [showResults, setShowResults] = useState(false);

  const { data: programs, isLoading, error } = useQuery<EligibilityProgram[]>({
    queryKey: ['/api/eligibility-programs'],
  });

  const form = useForm<z.infer<typeof eligibilityFormSchema>>({
    resolver: zodResolver(eligibilityFormSchema),
    defaultValues: {
      income: "",
      householdSize: "",
      state: "",
      age: "",
    },
  });

  const onSubmit = (values: z.infer<typeof eligibilityFormSchema>) => {
    console.log("Form values:", values);
    setShowResults(true);
  };

  if (error) {
    return (
      <Alert variant="destructive" className="max-w-4xl mx-auto mt-8">
        <AlertDescription>
          Failed to load eligibility programs. Please try again later.
        </AlertDescription>
      </Alert>
    );
  }

  return (
    <div className="max-w-4xl mx-auto space-y-8 pb-16 px-4">
      <div>
        <h1 className="text-4xl font-bold mb-4">Check Your Eligibility</h1>
        <p className="text-lg text-muted-foreground">
          Find out which healthcare programs you may qualify for by completing the form below.
        </p>
      </div>

      <Card>
        <CardContent className="pt-6">
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
              <FormField
                control={form.control}
                name="income"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Annual Household Income</FormLabel>
                    <FormControl>
                      <Input type="number" placeholder="Enter amount" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="householdSize"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Household Size</FormLabel>
                    <FormControl>
                      <Input type="number" placeholder="Number of people" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="state"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>State of Residence</FormLabel>
                    <Select onValueChange={field.onChange} defaultValue={field.value}>
                      <FormControl>
                        <SelectTrigger>
                          <SelectValue placeholder="Select your state" />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        <SelectItem value="NY">New York</SelectItem>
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
                    <FormLabel>Age</FormLabel>
                    <FormControl>
                      <Input type="number" placeholder="Your age" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <Button type="submit" className="w-full">Check Eligibility</Button>
            </form>
          </Form>
        </CardContent>
      </Card>

      {isLoading && showResults && (
        <div className="flex justify-center items-center py-12">
          <Loader2 className="h-8 w-8 animate-spin" />
        </div>
      )}

      {showResults && programs && programs.length > 0 && (
        <div className="space-y-6">
          <h2 className="text-2xl font-semibold">Programs You May Qualify For</h2>
          <Accordion type="single" collapsible className="space-y-4">
            {programs.map((program) => (
              <AccordionItem key={program.id} value={program.id.toString()} className="border rounded-lg bg-card">
                <AccordionTrigger className="px-6 py-4 hover:no-underline">
                  <div className="flex flex-col items-start text-left w-full">
                    <h3 className="text-xl font-semibold">{program.name}</h3>
                    <p className="text-sm text-muted-foreground mt-1">{program.description}</p>
                  </div>
                </AccordionTrigger>
                <AccordionContent className="px-6 pb-4 pt-2">
                  <div className="space-y-6">
                    <div>
                      <h4 className="font-semibold mb-2">Income Requirements</h4>
                      <p className="text-sm text-muted-foreground">
                        Maximum Annual Income: ${program.requirements.maxIncome.toLocaleString()}
                      </p>
                    </div>

                    <div>
                      <h4 className="font-semibold mb-2">Required Documents</h4>
                      <ul className="list-disc list-inside text-sm text-muted-foreground space-y-1 marker:text-primary">
                        {program.requirements.requiredDocuments.map((doc, index) => (
                          <li key={index}>{doc}</li>
                        ))}
                      </ul>
                    </div>

                    <div className="pt-4">
                      <Button className="w-full sm:w-auto" asChild>
                        <a href={program.officialLinks?.[0]?.url ?? "https://www.healthcare.gov/apply-and-enroll/"}
                           target="_blank" rel="noopener noreferrer">
                          Apply for {program.name} →
                        </a>
                      </Button>
                    </div>
                  </div>
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>

          {/* Application Process Section */}
          <div className={showResults ? "space-y-6 mt-12" : "hidden"}>
            <Card>
              <CardContent className="pt-6">
                <div className="space-y-4">
                  <div className="flex items-center gap-2">
                    <ClipboardList className="h-5 w-5 text-primary" />
                    <h3 className="text-xl font-semibold">How to Apply for Health Insurance</h3>
                  </div>
                  <div className="grid gap-6">
                    <div>
                      <h4 className="font-semibold mb-2">Required Documents</h4>
                      <ul className="space-y-2">
                        <li className="flex items-start gap-2">
                          <ArrowRight className="h-5 w-5 text-primary shrink-0 mt-0.5" />
                          <span>Government-issued photo ID for all adults in household</span>
                        </li>
                        <li className="flex items-start gap-2">
                          <ArrowRight className="h-5 w-5 text-primary shrink-0 mt-0.5" />
                          <span>Recent pay stubs, W-2s, or tax returns for proof of income</span>
                        </li>
                        <li className="flex items-start gap-2">
                          <ArrowRight className="h-5 w-5 text-primary shrink-0 mt-0.5" />
                          <span>Utility bills or lease agreement for proof of residence</span>
                        </li>
                        <li className="flex items-start gap-2">
                          <ArrowRight className="h-5 w-5 text-primary shrink-0 mt-0.5" />
                          <span>Social Security cards or numbers for all household members</span>
                        </li>
                        <li className="flex items-start gap-2">
                          <ArrowRight className="h-5 w-5 text-primary shrink-0 mt-0.5" />
                          <span>Immigration documentation (if applicable)</span>
                        </li>
                      </ul>
                    </div>

                    <div>
                      <h4 className="font-semibold mb-2">Application Steps</h4>
                      <ol className="space-y-2">
                        <li className="flex items-start gap-2">
                          <div className="bg-primary text-primary-foreground w-6 h-6 rounded-full flex items-center justify-center shrink-0 mt-0.5">1</div>
                          <div>
                            <span className="font-medium">Gather Documents</span>
                            <p className="text-sm text-muted-foreground">Collect all required documentation before starting your application</p>
                          </div>
                        </li>
                        <li className="flex items-start gap-2">
                          <div className="bg-primary text-primary-foreground w-6 h-6 rounded-full flex items-center justify-center shrink-0 mt-0.5">2</div>
                          <div>
                            <span className="font-medium">Complete Application</span>
                            <p className="text-sm text-muted-foreground">Fill out the online application or visit a local office for assistance</p>
                          </div>
                        </li>
                        <li className="flex items-start gap-2">
                          <div className="bg-primary text-primary-foreground w-6 h-6 rounded-full flex items-center justify-center shrink-0 mt-0.5">3</div>
                          <div>
                            <span className="font-medium">Submit Verification</span>
                            <p className="text-sm text-muted-foreground">Upload or submit copies of your documentation</p>
                          </div>
                        </li>
                        <li className="flex items-start gap-2">
                          <div className="bg-primary text-primary-foreground w-6 h-6 rounded-full flex items-center justify-center shrink-0 mt-0.5">4</div>
                          <div>
                            <span className="font-medium">Interview (if required)</span>
                            <p className="text-sm text-muted-foreground">Some programs may require a phone or in-person interview</p>
                          </div>
                        </li>
                        <li className="flex items-start gap-2">
                          <div className="bg-primary text-primary-foreground w-6 h-6 rounded-full flex items-center justify-center shrink-0 mt-0.5">5</div>
                          <div>
                            <span className="font-medium">Await Decision</span>
                            <p className="text-sm text-muted-foreground">Receive determination within 30-45 days</p>
                          </div>
                        </li>
                      </ol>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Official Resources Section */}
            <Card>
              <CardContent className="pt-6">
                <div className="space-y-4">
                  <div className="flex items-center gap-2">
                    <Link2 className="h-5 w-5 text-primary" />
                    <h3 className="text-xl font-semibold">Official Resources</h3>
                  </div>
                  <div className="grid gap-6">
                    <div>
                      <h4 className="font-semibold mb-2">Government Websites</h4>
                      <ul className="space-y-3">
                        <li>
                          <a
                            href="https://www.healthcare.gov"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex items-center gap-2 text-primary hover:underline"
                          >
                            <ExternalLink className="h-4 w-4" />
                            HealthCare.gov - Official Health Insurance Marketplace
                          </a>
                        </li>
                        <li>
                          <a
                            href="https://www.medicaid.gov"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex items-center gap-2 text-primary hover:underline"
                          >
                            <ExternalLink className="h-4 w-4" />
                            Medicaid.gov - Official Medicaid Website
                          </a>
                        </li>
                        <li>
                          <a
                            href="https://www.benefits.gov"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex items-center gap-2 text-primary hover:underline"
                          >
                            <ExternalLink className="h-4 w-4" />
                            Benefits.gov - Government Benefits Finder
                          </a>
                        </li>
                      </ul>
                    </div>

                    <div>
                      <h4 className="font-semibold mb-2">Need Help?</h4>
                      <div className="grid gap-4 sm:grid-cols-2">
                        <div className="flex items-start gap-2 p-4 border rounded-lg">
                          <Phone className="h-5 w-5 text-primary shrink-0 mt-0.5" />
                          <div>
                            <p className="font-medium">Marketplace Helpline</p>
                            <a href="tel:1-800-318-2596" className="text-sm text-primary hover:underline">1-800-318-2596</a>
                            <p className="text-xs text-muted-foreground mt-1">Available 24/7</p>
                          </div>
                        </div>
                        <div className="flex items-start gap-2 p-4 border rounded-lg">
                          <Info className="h-5 w-5 text-primary shrink-0 mt-0.5" />
                          <div>
                            <p className="font-medium">Local Assistance</p>
                            <Link href="/contact" className="text-sm text-primary hover:underline">
                              Find Local Help
                            </Link>
                            <p className="text-xs text-muted-foreground mt-1">Get in-person assistance</p>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      )}

      {showResults && (!programs || programs.length === 0) && (
        <Alert>
          <AlertDescription>
            No programs found matching your criteria. Please adjust your information and try again.
          </AlertDescription>
        </Alert>
      )}
    </div>
  );
}