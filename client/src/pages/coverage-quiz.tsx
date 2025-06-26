import { useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { 
  Card, 
  CardContent, 
  CardDescription, 
  CardFooter, 
  CardHeader, 
  CardTitle 
} from "@/components/ui/card";
import { 
  Form, 
  FormControl, 
  FormDescription, 
  FormField, 
  FormItem, 
  FormLabel, 
  FormMessage 
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Label } from "@/components/ui/label";
import GlassButton from "@/components/GlassButton";
import { 
  User, 
  Globe, 
  DollarSign, 
  Briefcase, 
  MapPin, 
  Users,
  ArrowRight,
  CheckCircle,
  AlertCircle,
  RefreshCw
} from "lucide-react";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";

// Form validation schema
const formSchema = z.object({
  age: z.string()
    .min(1, "Age is required")
    .refine((val) => !isNaN(parseInt(val)), {
      message: "Age must be a number",
    }),
  immigrationStatus: z.enum(["citizen", "refugee", "undocumented"], {
    required_error: "Please select your immigration status",
  }),
  monthlyIncome: z.string()
    .min(1, "Income is required")
    .refine((val) => !isNaN(parseInt(val)), {
      message: "Income must be a number",
    }),
  hasInsurance: z.enum(["yes", "no"], {
    required_error: "Please indicate if you have insurance",
  }),
  livesInNY: z.enum(["yes", "no"], {
    required_error: "Please indicate if you live in New York",
  }),
  coverageNeeded: z.enum(["individual", "family"], {
    required_error: "Please select who needs coverage",
  }),
});

type FormValues = z.infer<typeof formSchema>;

export default function CoverageQuizPage() {
  const [showResults, setShowResults] = useState(false);
  const [recommendation, setRecommendation] = useState<string[]>([]);
  const [submitting, setSubmitting] = useState(false);
  
  // Set up form with validation
  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      age: "",
      immigrationStatus: undefined,
      monthlyIncome: "",
      hasInsurance: undefined,
      livesInNY: undefined,
      coverageNeeded: undefined,
    },
  });
  
  // Process form submission and determine recommendations
  const onSubmit = (data: FormValues) => {
    setSubmitting(true);
    
    // Convert string values to numbers
    const age = parseInt(data.age);
    const income = parseInt(data.monthlyIncome);
    
    // Create an array to hold recommendation messages
    const messages: string[] = [];
    
    // Age-based recommendations
    if (age < 18) {
      messages.push("You may qualify for Child Health Plus, a New York program for children under 19.");
    } else if (age >= 65) {
      messages.push("You may be eligible for Medicare or a dual Medicaid-Medicare plan.");
    }
    
    // Immigration status recommendations
    if (data.immigrationStatus === "undocumented") {
      messages.push("You may qualify for Emergency Medicaid. Our team can help guide you through the process.");
    }
    
    // Income-based recommendations (for adults under 65)
    if (age >= 19 && age < 65) {
      if (income < 1600) {
        messages.push("You may qualify for Medicaid based on your income.");
      } else if (income >= 1600 && income <= 3500) {
        messages.push("You may qualify for a subsidized health insurance plan through the Marketplace.");
      } else {
        messages.push("You may still qualify for Marketplace insurance, but without full subsidies.");
      }
    }
    
    // Job-based insurance notes
    if (data.hasInsurance === "yes") {
      messages.push("You may not qualify for financial help if your job insurance meets minimum coverage.");
    }
    
    // New York residency notes
    if (data.livesInNY === "yes") {
      messages.push("HealthBridge can help you enroll through New York State of Health.");
    }
    
    // Family coverage notes
    if (data.coverageNeeded === "family") {
      messages.push("Family plans are available. We'll help you find affordable coverage for everyone.");
    }
    
    // Simulate processing time
    setTimeout(() => {
      setRecommendation(messages);
      setShowResults(true);
      setSubmitting(false);
    }, 1000);
  };
  
  const resetQuiz = () => {
    form.reset();
    setShowResults(false);
    setRecommendation([]);
  };

  return (
    <div className="container mx-auto py-8 px-4">
      <div className="max-w-3xl mx-auto">
        <div className="text-center mb-8">
          <div className="inline-block bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm font-medium mb-3">
            Fast & Easy Coverage Guide
          </div>
          <h1 className="text-3xl sm:text-4xl font-bold mb-3 bg-gradient-to-r from-blue-700 to-green-500 bg-clip-text text-transparent">
            Find the Right Health Coverage for You
          </h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Answer a few quick questions to learn which insurance options you might qualify for.
          </p>
        </div>
        
        {!showResults ? (
          <Card className="mb-8 shadow-lg border-t-4 border-t-blue-500">
            <CardHeader className="pb-2">
              <CardTitle className="text-2xl text-blue-700">Coverage Quiz</CardTitle>
              <CardDescription>
                All questions are required. Your information is private and not stored.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Form {...form}>
                <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                  {/* Age Question */}
                  <FormField
                    control={form.control}
                    name="age"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="flex items-center gap-2">
                          <User className="h-5 w-5 text-primary" />
                          What is your age?
                        </FormLabel>
                        <FormControl>
                          <Input type="number" min="0" max="120" placeholder="Enter your age" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  
                  {/* Immigration Status */}
                  <FormField
                    control={form.control}
                    name="immigrationStatus"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="flex items-center gap-2">
                          <Globe className="h-5 w-5 text-primary" />
                          What is your immigration status?
                        </FormLabel>
                        <FormControl>
                          <RadioGroup
                            onValueChange={field.onChange}
                            defaultValue={field.value}
                            className="flex flex-col gap-3"
                          >
                            <div className="flex items-center space-x-2">
                              <RadioGroupItem value="citizen" id="citizen" />
                              <Label htmlFor="citizen">U.S. Citizen or Green Card</Label>
                            </div>
                            <div className="flex items-center space-x-2">
                              <RadioGroupItem value="refugee" id="refugee" />
                              <Label htmlFor="refugee">Refugee / Asylum / TPS / DACA</Label>
                            </div>
                            <div className="flex items-center space-x-2">
                              <RadioGroupItem value="undocumented" id="undocumented" />
                              <Label htmlFor="undocumented">Undocumented</Label>
                            </div>
                          </RadioGroup>
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  
                  {/* Monthly Income */}
                  <FormField
                    control={form.control}
                    name="monthlyIncome"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="flex items-center gap-2">
                          <DollarSign className="h-5 w-5 text-primary" />
                          What is your monthly income (approximate)?
                        </FormLabel>
                        <FormControl>
                          <div className="relative">
                            <span className="absolute left-3 top-1/2 -translate-y-1/2">$</span>
                            <Input
                              type="number"
                              min="0"
                              placeholder="Enter monthly income"
                              className="pl-8"
                              {...field}
                            />
                          </div>
                        </FormControl>
                        <FormDescription>
                          Enter approximate monthly income before taxes
                        </FormDescription>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  
                  {/* Has Insurance? */}
                  <FormField
                    control={form.control}
                    name="hasInsurance"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="flex items-center gap-2">
                          <Briefcase className="h-5 w-5 text-primary" />
                          Do you have health insurance through work or a family member?
                        </FormLabel>
                        <FormControl>
                          <RadioGroup
                            onValueChange={field.onChange}
                            defaultValue={field.value}
                            className="flex gap-4"
                          >
                            <div className="flex items-center space-x-2">
                              <RadioGroupItem value="yes" id="insurance-yes" />
                              <Label htmlFor="insurance-yes">Yes</Label>
                            </div>
                            <div className="flex items-center space-x-2">
                              <RadioGroupItem value="no" id="insurance-no" />
                              <Label htmlFor="insurance-no">No</Label>
                            </div>
                          </RadioGroup>
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  
                  {/* Lives in NY? */}
                  <FormField
                    control={form.control}
                    name="livesInNY"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="flex items-center gap-2">
                          <MapPin className="h-5 w-5 text-primary" />
                          Do you live in New York State?
                        </FormLabel>
                        <FormControl>
                          <RadioGroup
                            onValueChange={field.onChange}
                            defaultValue={field.value}
                            className="flex gap-4"
                          >
                            <div className="flex items-center space-x-2">
                              <RadioGroupItem value="yes" id="ny-yes" />
                              <Label htmlFor="ny-yes">Yes</Label>
                            </div>
                            <div className="flex items-center space-x-2">
                              <RadioGroupItem value="no" id="ny-no" />
                              <Label htmlFor="ny-no">No</Label>
                            </div>
                          </RadioGroup>
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  
                  {/* Coverage Needed */}
                  <FormField
                    control={form.control}
                    name="coverageNeeded"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="flex items-center gap-2">
                          <Users className="h-5 w-5 text-primary" />
                          Who needs coverage?
                        </FormLabel>
                        <FormControl>
                          <RadioGroup
                            onValueChange={field.onChange}
                            defaultValue={field.value}
                            className="flex gap-4"
                          >
                            <div className="flex items-center space-x-2">
                              <RadioGroupItem value="individual" id="coverage-individual" />
                              <Label htmlFor="coverage-individual">Just Me</Label>
                            </div>
                            <div className="flex items-center space-x-2">
                              <RadioGroupItem value="family" id="coverage-family" />
                              <Label htmlFor="coverage-family">Me and My Family</Label>
                            </div>
                          </RadioGroup>
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  
                  <Button 
                    type="submit" 
                    className="w-full mt-6" 
                    size="lg"
                    disabled={submitting}
                  >
                    {submitting ? (
                      <>
                        <RefreshCw className="mr-2 h-4 w-4 animate-spin" />
                        Calculating your options...
                      </>
                    ) : (
                      <>
                        Find My Options
                        <ArrowRight className="ml-2 h-4 w-4" />
                      </>
                    )}
                  </Button>
                </form>
              </Form>
            </CardContent>
          </Card>
        ) : (
          <div className="space-y-6">
            <Card className="border-t-4 border-t-green-500 shadow-lg bg-gradient-to-br from-white to-green-50">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-2xl text-green-700">
                  <CheckCircle className="h-6 w-6 text-green-600" />
                  Your Health Coverage Recommendations
                </CardTitle>
                <CardDescription className="text-base">
                  Based on your answers, here are some potential options for you:
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {recommendation.map((message, index) => (
                    <Alert key={index} className="bg-white border-l-4 border-l-blue-500 shadow-sm">
                      <CheckCircle className="h-4 w-4 text-blue-600" />
                      <AlertTitle className="text-base font-medium text-blue-700">Option {index + 1}</AlertTitle>
                      <AlertDescription className="text-gray-700">
                        {message}
                      </AlertDescription>
                    </Alert>
                  ))}
                </div>
              </CardContent>
              <CardFooter className="flex flex-col gap-4 sm:flex-row border-t py-4">
                <Button 
                  variant="outline" 
                  onClick={resetQuiz} 
                  className="w-full sm:w-auto"
                  size="lg"
                >
                  <RefreshCw className="mr-2 h-4 w-4" />
                  Retake Quiz
                </Button>
                <Button 
                  className="w-full sm:w-auto bg-gradient-to-r from-blue-600 to-green-500 hover:from-blue-700 hover:to-green-600"
                  size="lg"
                  onClick={() => window.location.href = "/contact"}
                >
                  <span className="flex items-center">
                    Contact Us for Help
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </span>
                </Button>
              </CardFooter>
            </Card>
            
            <Alert>
              <AlertCircle className="h-4 w-4" />
              <AlertTitle>Important Note</AlertTitle>
              <AlertDescription>
                This quiz provides general guidance only and is not a guarantee of eligibility. 
                Actual eligibility depends on specific program requirements and may require 
                detailed verification. Contact us for personalized assistance.
              </AlertDescription>
            </Alert>
          </div>
        )}
      </div>
    </div>
  );
}