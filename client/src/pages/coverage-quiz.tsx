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
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Checkbox } from "@/components/ui/checkbox";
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
  ExternalLink,
  Shield,
  Heart,
  Baby,
  AlertTriangle,
  Building2,
  Info
} from "lucide-react";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Badge } from "@/components/ui/badge";
import { 
  calculateEligibility, 
  parseIncome, 
  validateInput, 
  getStateOptions,
  type EligibilityInput, 
  type EligibilityResult,
  type ProgramRecommendation
} from "@/lib/eligibilityCalculator";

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
});

type FormValues = z.infer<typeof formSchema>;

function ProgramCard({ program }: { program: ProgramRecommendation }) {
  const getTypeColor = (type: string) => {
    switch (type) {
      case 'medicaid': return 'bg-green-100 text-green-800 border-green-200';
      case 'chip': return 'bg-blue-100 text-blue-800 border-blue-200';
      case 'marketplace': return 'bg-purple-100 text-purple-800 border-purple-200';
      case 'essential_plan': return 'bg-cyan-100 text-cyan-800 border-cyan-200';
      case 'basic_health': return 'bg-teal-100 text-teal-800 border-teal-200';
      case 'state_program': return 'bg-orange-100 text-orange-800 border-orange-200';
      case 'emergency': return 'bg-red-100 text-red-800 border-red-200';
      default: return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  const getTypeLabel = (type: string) => {
    switch (type) {
      case 'medicaid': return 'Medicaid';
      case 'chip': return 'CHIP';
      case 'marketplace': return 'Marketplace';
      case 'essential_plan': return 'Essential Plan';
      case 'basic_health': return 'Basic Health';
      case 'state_program': return 'State Program';
      case 'emergency': return 'Emergency';
      default: return type;
    }
  };

  const getIcon = (type: string) => {
    switch (type) {
      case 'medicaid': return <Shield className="h-5 w-5" />;
      case 'chip': return <Heart className="h-5 w-5" />;
      case 'marketplace': return <Building2 className="h-5 w-5" />;
      case 'emergency': return <AlertTriangle className="h-5 w-5" />;
      default: return <Shield className="h-5 w-5" />;
    }
  };

  return (
    <Card className={`border-l-4 ${program.eligible ? 'border-l-green-500 bg-green-50/50' : 'border-l-gray-300 bg-gray-50/50'}`}>
      <CardHeader className="pb-2">
        <div className="flex items-start justify-between gap-2">
          <div className="flex items-center gap-2">
            <div className={`p-2 rounded-lg ${getTypeColor(program.type)}`}>
              {getIcon(program.type)}
            </div>
            <div>
              <CardTitle className="text-lg">{program.name}</CardTitle>
              <Badge variant="outline" className={`text-xs mt-1 ${getTypeColor(program.type)}`}>
                {getTypeLabel(program.type)}
              </Badge>
            </div>
          </div>
          {program.eligible && (
            <CheckCircle className="h-5 w-5 text-green-600 flex-shrink-0" />
          )}
        </div>
      </CardHeader>
      <CardContent className="pt-2">
        <p className="text-sm text-muted-foreground mb-3">{program.description}</p>
        
        <div className="flex items-center gap-2 mb-3">
          <DollarSign className="h-4 w-4 text-green-600" />
          <span className="text-sm font-medium text-green-700">{program.estimatedCost}</span>
        </div>
        
        {program.benefits.length > 0 && (
          <div className="space-y-1">
            <p className="text-xs font-medium text-muted-foreground uppercase tracking-wide">Benefits Include:</p>
            <ul className="text-sm space-y-1">
              {program.benefits.slice(0, 4).map((benefit, idx) => (
                <li key={idx} className="flex items-start gap-2">
                  <CheckCircle className="h-3 w-3 text-green-500 mt-1 flex-shrink-0" />
                  <span>{benefit}</span>
                </li>
              ))}
              {program.benefits.length > 4 && (
                <li className="text-muted-foreground text-xs">+ {program.benefits.length - 4} more benefits</li>
              )}
            </ul>
          </div>
        )}
      </CardContent>
    </Card>
  );
}

export default function CoverageQuizPage() {
  const [showResults, setShowResults] = useState(false);
  const [eligibilityResult, setEligibilityResult] = useState<EligibilityResult | null>(null);
  const [submitting, setSubmitting] = useState(false);
  
  const stateOptions = getStateOptions();
  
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
    },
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
      };

      const validationErrors = validateInput(eligibilityInput);
      if (validationErrors.length > 0) {
        console.error("Validation errors:", validationErrors);
        setSubmitting(false);
        return;
      }

      const result = calculateEligibility(eligibilityInput);
      
      setTimeout(() => {
        setEligibilityResult(result);
        setShowResults(true);
        setSubmitting(false);
      }, 1200);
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

  const eligiblePrograms = eligibilityResult?.programs.filter(p => p.eligible) || [];

  return (
    <div className="container mx-auto py-8 px-4">
      <div className="max-w-3xl mx-auto">
        <div className="text-center mb-8">
          <div className="inline-block bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm font-medium mb-3">
            2025 Eligibility Data for All 50 States
          </div>
          <h1 className="text-3xl sm:text-4xl font-bold mb-3 bg-gradient-to-r from-blue-700 to-green-500 bg-clip-text text-transparent">
            Find the Right Health Coverage for You
          </h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Answer a few questions to discover which health insurance programs you may qualify for based on your state's specific eligibility rules.
          </p>
        </div>
        
        {!showResults ? (
          <Card className="mb-8 shadow-lg border-t-4 border-t-blue-500">
            <CardHeader className="pb-2">
              <CardTitle className="text-2xl text-blue-700">Coverage Quiz</CardTitle>
              <CardDescription>
                Your information is private and not stored. We use official 2025 eligibility data.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Form {...form}>
                <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                  <FormField
                    control={form.control}
                    name="state"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="flex items-center gap-2">
                          <MapPin className="h-5 w-5 text-primary" />
                          What state do you live in?
                        </FormLabel>
                        <Select onValueChange={field.onChange} value={field.value}>
                          <FormControl>
                            <SelectTrigger>
                              <SelectValue placeholder="Select your state" />
                            </SelectTrigger>
                          </FormControl>
                          <SelectContent className="max-h-[300px]">
                            {stateOptions.map((state) => (
                              <SelectItem key={state.value} value={state.value}>
                                {state.label}
                              </SelectItem>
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
                        <FormLabel className="flex items-center gap-2">
                          <User className="h-5 w-5 text-primary" />
                          What is your age?
                        </FormLabel>
                        <FormControl>
                          <Input type="number" min="0" max="120" placeholder="Enter your age" {...field} />
                        </FormControl>
                        <FormDescription>
                          Enter the age of the person who needs coverage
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
                        <FormLabel className="flex items-center gap-2">
                          <Users className="h-5 w-5 text-primary" />
                          How many people are in your household?
                        </FormLabel>
                        <FormControl>
                          <Input type="number" min="1" max="20" placeholder="Enter household size" {...field} />
                        </FormControl>
                        <FormDescription>
                          Include yourself, spouse/partner, and all dependents
                        </FormDescription>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  
                  <FormField
                    control={form.control}
                    name="income"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="flex items-center gap-2">
                          <DollarSign className="h-5 w-5 text-primary" />
                          What is your household's annual income?
                        </FormLabel>
                        <FormControl>
                          <div className="relative">
                            <span className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground">$</span>
                            <Input
                              type="text"
                              placeholder="35,000"
                              className="pl-7"
                              {...field}
                            />
                          </div>
                        </FormControl>
                        <FormDescription>
                          Enter your total household income before taxes (commas allowed)
                        </FormDescription>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <div className="space-y-4 border rounded-lg p-4 bg-muted/30">
                    <p className="text-sm font-medium">Special circumstances (check all that apply):</p>
                    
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
                            <FormLabel className="flex items-center gap-2 cursor-pointer">
                              <Baby className="h-4 w-4 text-pink-500" />
                              Currently pregnant
                            </FormLabel>
                            <FormDescription>
                              Pregnant individuals often qualify for expanded coverage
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
                            <FormLabel className="cursor-pointer">
                              Have a disability
                            </FormLabel>
                            <FormDescription>
                              May qualify for additional programs like SSI-based Medicaid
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
                            <FormLabel className="cursor-pointer">
                              Undocumented immigration status
                            </FormLabel>
                            <FormDescription>
                              Some states offer coverage options regardless of status
                            </FormDescription>
                          </div>
                        </FormItem>
                      )}
                    />
                  </div>
                  
                  <GlassButton 
                    type="submit" 
                    className="w-full mt-6" 
                    size="lg"
                    disabled={submitting}
                  >
                    {submitting ? (
                      <>
                        <RefreshCw className="mr-2 h-4 w-4 animate-spin" />
                        Analyzing your eligibility...
                      </>
                    ) : (
                      <>
                        Find My Coverage Options
                        <ArrowRight className="ml-2 h-4 w-4" />
                      </>
                    )}
                  </GlassButton>
                </form>
              </Form>
            </CardContent>
          </Card>
        ) : eligibilityResult && (
          <div className="space-y-6">
            <Card className={`border-t-4 shadow-lg ${eligibilityResult.coverageGap ? 'border-t-orange-500 bg-gradient-to-br from-white to-orange-50' : 'border-t-green-500 bg-gradient-to-br from-white to-green-50'}`}>
              <CardHeader>
                <div className="flex items-start justify-between">
                  <div>
                    <CardTitle className={`flex items-center gap-2 text-2xl ${eligibilityResult.coverageGap ? 'text-orange-700' : 'text-green-700'}`}>
                      {eligibilityResult.coverageGap ? (
                        <AlertTriangle className="h-6 w-6 text-orange-600" />
                      ) : (
                        <CheckCircle className="h-6 w-6 text-green-600" />
                      )}
                      {eligibilityResult.primaryMessage}
                    </CardTitle>
                    <CardDescription className="text-base mt-2">
                      {eligibilityResult.explanation}
                    </CardDescription>
                  </div>
                </div>
                
                <div className="flex flex-wrap gap-2 mt-4">
                  <Badge variant="outline" className="bg-blue-50 text-blue-700 border-blue-200">
                    {eligibilityResult.fplPercentage}% Federal Poverty Level
                  </Badge>
                  <Badge variant="outline" className="bg-gray-50">
                    {eligibilityResult.stateConfig.name}
                  </Badge>
                  {eligibilityResult.stateConfig.medicaidExpansion && (
                    <Badge variant="outline" className="bg-green-50 text-green-700 border-green-200">
                      Medicaid Expansion State
                    </Badge>
                  )}
                </div>
              </CardHeader>
              <CardContent>
                {eligiblePrograms.length > 0 ? (
                  <div className="space-y-4">
                    <h3 className="font-semibold text-lg">Programs You May Qualify For:</h3>
                    <div className="grid gap-4">
                      {eligiblePrograms.map((program, index) => (
                        <ProgramCard key={index} program={program} />
                      ))}
                    </div>
                  </div>
                ) : (
                  <Alert variant="destructive" className="bg-orange-50 border-orange-200 text-orange-800">
                    <AlertTriangle className="h-4 w-4" />
                    <AlertTitle>Limited Coverage Options</AlertTitle>
                    <AlertDescription>
                      Based on your information, you may have limited options in {eligibilityResult.stateConfig.name}. 
                      Please see the next steps below for alternative resources.
                    </AlertDescription>
                  </Alert>
                )}
              </CardContent>
            </Card>

            {eligibilityResult.nextSteps.length > 0 && (
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg flex items-center gap-2">
                    <ArrowRight className="h-5 w-5 text-blue-600" />
                    Next Steps
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-3">
                    {eligibilityResult.nextSteps.map((step, index) => (
                      <li key={index} className="flex items-start gap-3">
                        <div className="bg-blue-100 text-blue-700 rounded-full w-6 h-6 flex items-center justify-center text-sm font-medium flex-shrink-0">
                          {index + 1}
                        </div>
                        <span>{step}</span>
                      </li>
                    ))}
                  </ul>
                  
                  <div className="mt-6 flex flex-col sm:flex-row gap-3">
                    <GlassButton
                      onClick={() => window.open(eligibilityResult.enrollmentUrl, '_blank')}
                      className="flex-1"
                    >
                      <ExternalLink className="mr-2 h-4 w-4" />
                      Apply for Coverage
                    </GlassButton>
                    <GlassButton
                      variant="outline"
                      onClick={() => window.location.href = "/contact"}
                      className="flex-1"
                    >
                      Get Help from HealthBridge
                    </GlassButton>
                  </div>
                </CardContent>
              </Card>
            )}

            {eligibilityResult.specialNotes.length > 0 && (
              <Card className="border-blue-200 bg-blue-50/50">
                <CardHeader>
                  <CardTitle className="text-lg flex items-center gap-2 text-blue-700">
                    <Info className="h-5 w-5" />
                    Important Information for {eligibilityResult.stateConfig.name}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-2">
                    {eligibilityResult.specialNotes.map((note, index) => (
                      <li key={index} className="flex items-start gap-2 text-sm">
                        <div className="w-1.5 h-1.5 bg-blue-500 rounded-full mt-2 flex-shrink-0" />
                        <span>{note}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            )}

            <div className="flex flex-col sm:flex-row gap-4">
              <GlassButton 
                variant="outline" 
                onClick={resetQuiz} 
                className="flex-1"
                size="lg"
              >
                <RefreshCw className="mr-2 h-4 w-4" />
                Start Over
              </GlassButton>
            </div>
            
            <Alert className="bg-amber-50 border-amber-200">
              <AlertCircle className="h-4 w-4 text-amber-600" />
              <AlertTitle className="text-amber-800">Important Disclaimer</AlertTitle>
              <AlertDescription className="text-amber-700">
                This quiz provides general guidance based on 2025 eligibility data and is not a guarantee of eligibility. 
                Actual eligibility depends on specific program requirements, documentation, and verification by your state's Medicaid agency. 
                Contact HealthBridge or your state's enrollment office for personalized assistance.
              </AlertDescription>
            </Alert>
          </div>
        )}
      </div>
    </div>
  );
}
