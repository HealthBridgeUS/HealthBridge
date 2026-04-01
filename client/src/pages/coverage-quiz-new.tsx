import { useState } from "react";
import { useTranslation } from "react-i18next";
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
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import GlassButton from "@/components/GlassButton";
import { 
  User, 
  DollarSign, 
  MapPin, 
  Users,
  ArrowRight,
  CheckCircle,
  AlertCircle,
  RefreshCw,
  Download,
  ExternalLink,
  Shield,
  Heart,
  FileText,
  Phone,
  Info
} from "lucide-react";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { calculateEligibility, parseIncome, validateInput, STATE_CONFIGS, type EligibilityInput, type EligibilityResult } from "@/lib/eligibilityCalculator";

// Form validation schema
const formSchema = z.object({
  income: z.string()
    .min(1, "Annual household income is required")
    .refine((val) => {
      const parsed = parseIncome(val);
      return !isNaN(parsed) && parsed >= 0;
    }, {
      message: "Income must be a valid positive number (commas are allowed)",
    }),
  householdSize: z.string()
    .min(1, "Household size is required")
    .refine((val) => {
      const num = parseInt(val);
      return !isNaN(num) && num >= 1 && num <= 20;
    }, {
      message: "Household size must be between 1 and 20",
    }),
  state: z.string().min(1, "Please select your state"),
  age: z.string()
    .min(1, "Age is required")
    .refine((val) => {
      const num = parseInt(val);
      return !isNaN(num) && num >= 0 && num <= 120;
    }, {
      message: "Age must be between 0 and 120",
    }),
  isPregnant: z.boolean().optional(),
  hasDisability: z.boolean().optional(),
  isUndocumented: z.boolean().optional(),
  recentlyLostInsurance: z.boolean().optional(),
});

type FormValues = z.infer<typeof formSchema>;

export default function CoverageQuizPage() {
  const [showResults, setShowResults] = useState(false);
  const [eligibilityResult, setEligibilityResult] = useState<EligibilityResult | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const { t } = useTranslation();
  
  // Set up form with validation
  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      income: "",
      householdSize: "",
      state: "",
      age: "",
      isPregnant: false,
      hasDisability: false,
      isUndocumented: false,
      recentlyLostInsurance: false,
    },
  });
  
  // Process form submission and determine recommendations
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

      // Validate input
      const validationErrors = validateInput(eligibilityInput);
      if (validationErrors.length > 0) {
        console.error("Validation errors:", validationErrors);
        setSubmitting(false);
        return;
      }

      // Calculate eligibility
      const result = calculateEligibility(eligibilityInput);
      
      // Simulate processing time for better UX
      setTimeout(() => {
        setEligibilityResult(result);
        setShowResults(true);
        setSubmitting(false);
      }, 1500);
    } catch (error) {
      console.error("Error calculating eligibility:", error);
      setSubmitting(false);
    }
  };
  
  const resetQuiz = () => {
    form.reset();
    setShowResults(false);
    setEligibilityResult(null);
  };

  // Results display component
  const ResultsDisplay = () => {
    if (!eligibilityResult) return null;

    return (
      <div className="space-y-6">
        {/* Primary Eligibility Message */}
        <Card className="glass-effect border-2 border-green-200">
          <CardHeader className="text-center">
            <div className="flex justify-center mb-4">
              {eligibilityResult.eligible ? (
                <CheckCircle className="h-16 w-16 text-green-600" />
              ) : (
                <Info className="h-16 w-16 text-blue-600" />
              )}
            </div>
            <CardTitle className="text-2xl font-bold text-center">
              {eligibilityResult.primaryMessage}
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-lg text-gray-700 leading-relaxed">
              {eligibilityResult.explanation}
            </p>
          </CardContent>
        </Card>

        {/* Programs and Benefits */}
        {eligibilityResult.programs.length > 0 && (
          <Card className="glass-effect">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Shield className="h-6 w-6 text-blue-600" />
                {t("Available Programs")}
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid gap-4">
                {eligibilityResult.programs.map((program, index) => (
                  <div key={index} className="flex items-center gap-2 p-3 bg-blue-50 rounded-lg">
                    <CheckCircle className="h-5 w-5 text-green-600 flex-shrink-0" />
                    <span className="font-semibold">{program}</span>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        )}

        {/* Benefits */}
        {eligibilityResult.benefits.length > 0 && (
          <Card className="glass-effect">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Heart className="h-6 w-6 text-red-600" />
                {t("Coverage Benefits")}
              </CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="space-y-2">
                {eligibilityResult.benefits.map((benefit, index) => (
                  <li key={index} className="flex items-start gap-2">
                    <CheckCircle className="h-4 w-4 text-green-600 mt-1 flex-shrink-0" />
                    <span>{benefit}</span>
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>
        )}

        {/* Next Steps */}
        <Card className="glass-effect">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <ArrowRight className="h-6 w-6 text-blue-600" />
              {t("What to Do Next")}
            </CardTitle>
          </CardHeader>
          <CardContent>
            <ol className="space-y-3">
              {eligibilityResult.nextSteps.map((step, index) => (
                <li key={index} className="flex items-start gap-3">
                  <span className="bg-blue-600 text-white rounded-full w-6 h-6 flex items-center justify-center text-sm font-bold flex-shrink-0">
                    {index + 1}
                  </span>
                  <span>{step}</span>
                </li>
              ))}
            </ol>
          </CardContent>
          <CardFooter>
            <div className="flex flex-col sm:flex-row gap-4 w-full">
              <Button asChild className="flex-1">
                <a href={eligibilityResult.enrollmentUrl} target="_blank" rel="noopener noreferrer">
                  <ExternalLink className="h-4 w-4 mr-2" />
                  {t("Visit Enrollment Site")}
                </a>
              </Button>
              <Button variant="outline" asChild className="flex-1">
                <a href="/contact">
                  <Phone className="h-4 w-4 mr-2" />
                  {t("Get Help from {{HealthBridge}}")}
                </a>
              </Button>
            </div>
          </CardFooter>
        </Card>

        {/* Special Notes */}
        {eligibilityResult.specialNotes.length > 0 && (
          <Card className="glass-effect border-yellow-200">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-yellow-700">
                <AlertCircle className="h-6 w-6" />
                {t("Important Notes")}
              </CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="space-y-2">
                {eligibilityResult.specialNotes.map((note, index) => (
                  <li key={index} className="flex items-start gap-2">
                    <AlertCircle className="h-4 w-4 text-yellow-600 mt-1 flex-shrink-0" />
                    <span>{note}</span>
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>
        )}

        {/* Summary Download */}
        <Card className="glass-effect">
          <CardContent className="pt-6">
            <div className="text-center space-y-4">
              <h3 className="font-semibold text-lg">{t("Save Your Results")}</h3>
              <p className="text-gray-600">
                {t("You can print this page or bookmark it to save your eligibility summary.")}
              </p>
              <Button onClick={() => window.print()} variant="outline">
                <Download className="h-4 w-4 mr-2" />
                {t("Print Summary")}
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Privacy Notice */}
        <Card className="glass-effect bg-gray-50">
          <CardContent className="pt-6">
            <div className="text-center space-y-2">
              <Shield className="h-8 w-8 text-gray-600 mx-auto" />
              <h3 className="font-semibold">{t("Privacy & Security")}</h3>
              <p className="text-sm text-gray-600">
                {t("Your information is never saved or stored. This tool runs in your browser and does not collect personal data.")}
              </p>
              <Button variant="link" asChild className="text-xs">
                <a href="/privacy">{t("View Privacy Policy")}</a>
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Reset Button */}
        <div className="text-center">
          <Button onClick={resetQuiz} variant="outline" size="lg">
            <RefreshCw className="h-4 w-4 mr-2" />
            {t("Take Quiz Again")}
          </Button>
        </div>
      </div>
    );
  };

  if (showResults) {
    return (
      <div className="container mx-auto px-4 py-8 max-w-4xl">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-gray-800 mb-4">
            {t("Your Health Coverage Results")}
          </h1>
          <p className="text-gray-600">
            {t("Based on your information, here's what we found for you:")}
          </p>
        </div>
        <ResultsDisplay />
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8 max-w-2xl">
      <div className="text-center mb-8">
        <h1 className="text-3xl font-bold text-gray-800 mb-4">
          {t("Health Coverage Eligibility Quiz")}
        </h1>
        <p className="text-gray-600 mb-6">
          {t("Answer a few questions to discover which health insurance options match your situation. This tool supports all 50 states and provides personalized recommendations.")}
        </p>
      </div>

      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
          <Card className="glass-effect">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <DollarSign className="h-6 w-6 text-green-600" />
                {t("Household Information")}
              </CardTitle>
              <CardDescription>
                {t("Tell us about your household size and income")}
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              {/* Annual Income */}
              <FormField
                control={form.control}
                name="income"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>{t("Annual Household Income")}</FormLabel>
                    <FormControl>
                      <Input 
                        {...field} 
                        placeholder={t("e.g., 45,000 or 45000")}
                        className="text-lg"
                      />
                    </FormControl>
                    <FormDescription>
                      {t("Enter your total yearly household income before taxes. Commas are optional.")}
                    </FormDescription>
                    <FormMessage />
                  </FormItem>
                )}
              />

              {/* Household Size */}
              <FormField
                control={form.control}
                name="householdSize"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>{t("Household Size")}</FormLabel>
                    <FormControl>
                      <Select onValueChange={field.onChange} defaultValue={field.value}>
                        <SelectTrigger>
                          <SelectValue placeholder={t("Select household size")} />
                        </SelectTrigger>
                        <SelectContent>
                          {Array.from({ length: 10 }, (_, i) => i + 1).map((size) => (
                            <SelectItem key={size} value={size.toString()}>
                              {size} {size === 1 ? t('person') : t('people')}
                            </SelectItem>
                          ))}
                          <SelectItem value="11">{t("11+ people")}</SelectItem>
                        </SelectContent>
                      </Select>
                    </FormControl>
                    <FormDescription>
                      {t("Include yourself and all family members living in your household")}
                    </FormDescription>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </CardContent>
          </Card>

          <Card className="glass-effect">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <MapPin className="h-6 w-6 text-blue-600" />
                {t("Location & Personal Information")}
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {/* State */}
              <FormField
                control={form.control}
                name="state"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>{t("State of Residence")}</FormLabel>
                    <FormControl>
                      <Select onValueChange={field.onChange} defaultValue={field.value}>
                        <SelectTrigger>
                          <SelectValue placeholder={t("Select your state")} />
                        </SelectTrigger>
                        <SelectContent>
                          {Object.entries(STATE_CONFIGS).map(([code, config]) => (
                            <SelectItem key={code} value={code}>
                              {config.name}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              {/* Age */}
              <FormField
                control={form.control}
                name="age"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>{t("Age of Person Needing Coverage")}</FormLabel>
                    <FormControl>
                      <Input 
                        {...field} 
                        placeholder={t("e.g., 35")}
                        type="number"
                        min="0"
                        max="120"
                      />
                    </FormControl>
                    <FormDescription>
                      {t("If coverage is needed for multiple people, enter the age of the primary person")}
                    </FormDescription>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </CardContent>
          </Card>

          <Card className="glass-effect">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <User className="h-6 w-6 text-purple-600" />
                {t("Additional Information")}
              </CardTitle>
              <CardDescription>
                {t("These questions help us provide more accurate recommendations (optional)")}
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              {/* Special Circumstances */}
              <div className="space-y-3">
                <FormField
                  control={form.control}
                  name="isPregnant"
                  render={({ field }) => (
                    <FormItem className="flex flex-row items-start space-x-3 space-y-0">
                      <FormControl>
                        <Checkbox
                          checked={field.value}
                          onCheckedChange={field.onChange}
                        />
                      </FormControl>
                      <div className="space-y-1 leading-none">
                        <FormLabel>
                          {t("Currently pregnant")}
                        </FormLabel>
                        <FormDescription>
                          {t("Pregnant individuals may qualify for expanded coverage")}
                        </FormDescription>
                      </div>
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="hasDisability"
                  render={({ field }) => (
                    <FormItem className="flex flex-row items-start space-x-3 space-y-0">
                      <FormControl>
                        <Checkbox
                          checked={field.value}
                          onCheckedChange={field.onChange}
                        />
                      </FormControl>
                      <div className="space-y-1 leading-none">
                        <FormLabel>
                          {t("Have a disability")}
                        </FormLabel>
                        <FormDescription>
                          {t("May qualify for additional support and services")}
                        </FormDescription>
                      </div>
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="isUndocumented"
                  render={({ field }) => (
                    <FormItem className="flex flex-row items-start space-x-3 space-y-0">
                      <FormControl>
                        <Checkbox
                          checked={field.value}
                          onCheckedChange={field.onChange}
                        />
                      </FormControl>
                      <div className="space-y-1 leading-none">
                        <FormLabel>
                          {t("Undocumented immigration status")}
                        </FormLabel>
                        <FormDescription>
                          {t("Emergency Medicaid and other options may be available")}
                        </FormDescription>
                      </div>
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="recentlyLostInsurance"
                  render={({ field }) => (
                    <FormItem className="flex flex-row items-start space-x-3 space-y-0">
                      <FormControl>
                        <Checkbox
                          checked={field.value}
                          onCheckedChange={field.onChange}
                        />
                      </FormControl>
                      <div className="space-y-1 leading-none">
                        <FormLabel>
                          {t("Recently lost health insurance")}
                        </FormLabel>
                        <FormDescription>
                          {t("May qualify for special enrollment periods")}
                        </FormDescription>
                      </div>
                    </FormItem>
                  )}
                />
              </div>
            </CardContent>
          </Card>

          <div className="flex flex-col sm:flex-row gap-4">
            <GlassButton
              type="submit"
              disabled={submitting}
              className="flex-1 py-3 text-lg"
            >
              {submitting ? (
                <>
                  <RefreshCw className="h-5 w-5 mr-2 animate-spin" />
                  {t("Calculating...")}
                </>
              ) : (
                <>
                  <ArrowRight className="h-5 w-5 mr-2" />
                  {t("Get My Results")}
                </>
              )}
            </GlassButton>
          </div>
        </form>
      </Form>

      {/* Information Notice */}
      <Card className="glass-effect mt-8 bg-blue-50">
        <CardContent className="pt-6">
          <div className="flex items-start gap-3">
            <Info className="h-6 w-6 text-blue-600 flex-shrink-0 mt-1" />
            <div>
              <h3 className="font-semibold text-blue-800 mb-2">{t("How This Tool Works")}</h3>
              <p className="text-blue-700 text-sm leading-relaxed">
                {t("This eligibility calculator uses 2025 Federal Poverty Level guidelines and state-specific Medicaid/CHIP rules to provide personalized recommendations. Results are estimates and final eligibility is determined by your state's enrollment system. {{HealthBridge}} can help you through the application process at no cost.")}
              </p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
