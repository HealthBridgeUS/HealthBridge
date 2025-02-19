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
import { ExternalLink, Loader2, ArrowRight, ClipboardList, Link2 } from "lucide-react";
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
                        <SelectItem value="CA">California</SelectItem>
                        <SelectItem value="TX">Texas</SelectItem>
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

                    <Separator />

                    <div>
                      <h4 className="font-semibold mb-2">Application Process</h4>
                      <ol className="list-decimal list-inside text-sm text-muted-foreground space-y-1 marker:text-primary">
                        {program.applicationInstructions?.map((instruction, index) => (
                          <li key={index}>{instruction}</li>
                        ))}
                      </ol>
                    </div>

                    <div>
                      <h4 className="font-semibold mb-3">Official Resources</h4>
                      <div className="grid gap-3">
                        {program.officialLinks?.map((link, index) => (
                          <a
                            key={index}
                            href={link.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex items-center text-sm text-primary hover:underline group"
                          >
                            <ExternalLink className="h-4 w-4 mr-2 transition-transform group-hover:translate-x-1" />
                            {link.title}
                          </a>
                        ))}
                      </div>
                    </div>

                    <div className="mt-6 flex flex-col gap-2">
                      <h4 className="font-semibold">Ready to Apply?</h4>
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
          <Card className="mt-6">
            <CardContent className="pt-6">
              <div className="space-y-4">
                <div className="flex items-center gap-2">
                  <ClipboardList className="h-5 w-5 text-primary" />
                  <h3 className="text-xl font-semibold">Application Process</h3>
                </div>
                <div className="grid gap-4">
                  <div>
                    <h4 className="font-semibold mb-2">Required Documents</h4>
                    <ul className="space-y-2">
                      <li className="flex items-start gap-2">
                        <ArrowRight className="h-5 w-5 text-primary shrink-0 mt-0.5" />
                        <span>Government-issued photo ID</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <ArrowRight className="h-5 w-5 text-primary shrink-0 mt-0.5" />
                        <span>Proof of income (pay stubs, tax returns)</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <ArrowRight className="h-5 w-5 text-primary shrink-0 mt-0.5" />
                        <span>Proof of residence (utility bills, lease)</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <ArrowRight className="h-5 w-5 text-primary shrink-0 mt-0.5" />
                        <span>Social Security cards for all household members</span>
                      </li>
                    </ul>
                  </div>

                  <div>
                    <h4 className="font-semibold mb-2">Steps to Apply</h4>
                    <ol className="space-y-2 list-decimal list-inside">
                      <li className="flex items-start gap-2">
                        <span className="text-primary font-medium">1.</span>
                        <span>Gather all required documents</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <span className="text-primary font-medium">2.</span>
                        <span>Complete the online application or visit a local office</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <span className="text-primary font-medium">3.</span>
                        <span>Submit verification documents</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <span className="text-primary font-medium">4.</span>
                        <span>Attend an eligibility interview (if required)</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <span className="text-primary font-medium">5.</span>
                        <span>Receive determination within 30-45 days</span>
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
                <div className="grid gap-4">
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
                    <h4 className="font-semibold mb-2">Additional Resources</h4>
                    <ul className="space-y-3">
                      <li>
                        <a
                          href="https://findahealthcenter.hrsa.gov"
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex items-center gap-2 text-primary hover:underline"
                        >
                          <ExternalLink className="h-4 w-4" />
                          Find a Health Center
                        </a>
                      </li>
                      <li>
                        <a
                          href="https://www.insurekidsnow.gov"
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex items-center gap-2 text-primary hover:underline"
                        >
                          <ExternalLink className="h-4 w-4" />
                          InsureKidsNow - Children's Health Insurance
                        </a>
                      </li>
                    </ul>
                  </div>

                  <div className="mt-4">
                    <h4 className="font-semibold mb-2">Need Help?</h4>
                    <div className="flex items-center gap-2">
                      <Button variant="outline" asChild>
                        <Link href="/contact">
                          Contact Support
                        </Link>
                      </Button>
                      <Button variant="outline" asChild>
                        <a href="tel:1-800-318-2596">
                          Call Marketplace: 1-800-318-2596
                        </a>
                      </Button>
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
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