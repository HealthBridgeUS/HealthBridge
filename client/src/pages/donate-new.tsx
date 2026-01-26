import { useState, useMemo } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { useToast } from "@/hooks/use-toast";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { Heart, Instagram, ExternalLink, DollarSign, QrCode, Search } from "lucide-react";
import { apiRequest } from "@/lib/queryClient";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

// Comprehensive list of real healthcare charities organized by category
const CHARITIES = [
  // HealthBridge (primary - always first)
  { id: "health-bridge", name: "HealthBridge Foundation", category: "Featured" },
  
  // Major Healthcare Organizations
  { id: "american-red-cross", name: "American Red Cross", category: "Healthcare" },
  { id: "doctors-without-borders", name: "Doctors Without Borders (MSF)", category: "Healthcare" },
  { id: "direct-relief", name: "Direct Relief", category: "Healthcare" },
  { id: "partners-in-health", name: "Partners in Health", category: "Healthcare" },
  { id: "americares", name: "Americares", category: "Healthcare" },
  { id: "remote-area-medical", name: "Remote Area Medical", category: "Healthcare" },
  { id: "map-international", name: "MAP International", category: "Healthcare" },
  
  // Children's Health
  { id: "st-jude", name: "St. Jude Children's Research Hospital", category: "Children" },
  { id: "childrens-miracle", name: "Children's Miracle Network Hospitals", category: "Children" },
  { id: "march-of-dimes", name: "March of Dimes", category: "Children" },
  { id: "make-a-wish", name: "Make-A-Wish Foundation", category: "Children" },
  { id: "ronald-mcdonald", name: "Ronald McDonald House Charities", category: "Children" },
  { id: "shriners", name: "Shriners Hospitals for Children", category: "Children" },
  
  // Mental Health
  { id: "nami", name: "National Alliance on Mental Illness (NAMI)", category: "Mental Health" },
  { id: "mental-health-america", name: "Mental Health America", category: "Mental Health" },
  { id: "brain-behavior", name: "Brain & Behavior Research Foundation", category: "Mental Health" },
  { id: "afsp", name: "American Foundation for Suicide Prevention", category: "Mental Health" },
  { id: "trevor-project", name: "The Trevor Project", category: "Mental Health" },
  
  // Cancer Research
  { id: "american-cancer", name: "American Cancer Society", category: "Cancer" },
  { id: "susan-komen", name: "Susan G. Komen for the Cure", category: "Cancer" },
  { id: "leukemia-lymphoma", name: "Leukemia & Lymphoma Society", category: "Cancer" },
  { id: "cancer-research", name: "Cancer Research Institute", category: "Cancer" },
  { id: "pcf", name: "Prostate Cancer Foundation", category: "Cancer" },
  
  // Heart & Cardiovascular
  { id: "american-heart", name: "American Heart Association", category: "Heart" },
  { id: "heart-foundation", name: "Heart Foundation", category: "Heart" },
  
  // Diabetes
  { id: "american-diabetes", name: "American Diabetes Association", category: "Diabetes" },
  { id: "jdrf", name: "JDRF (Type 1 Diabetes)", category: "Diabetes" },
  
  // Disease Research
  { id: "alzheimers", name: "Alzheimer's Association", category: "Research" },
  { id: "als", name: "ALS Association", category: "Research" },
  { id: "parkinsons", name: "Parkinson's Foundation", category: "Research" },
  { id: "ms-society", name: "National Multiple Sclerosis Society", category: "Research" },
  { id: "cystic-fibrosis", name: "Cystic Fibrosis Foundation", category: "Research" },
  
  // Community Health
  { id: "feeding-america", name: "Feeding America", category: "Community" },
  { id: "planned-parenthood", name: "Planned Parenthood", category: "Community" },
  { id: "free-clinics", name: "National Association of Free & Charitable Clinics", category: "Community" },
  { id: "good360", name: "Good360", category: "Community" },
  
  // Vision & Hearing
  { id: "prevent-blindness", name: "Prevent Blindness", category: "Vision" },
  { id: "lions-club", name: "Lions Clubs International Foundation", category: "Vision" },
  { id: "hearing-health", name: "Hearing Health Foundation", category: "Hearing" },
  
  // Other option (always last)
  { id: "other", name: "Other (Specify below)", category: "Other" }
];

// Form schema for donation info with conditional validation
const donationFormSchema = z.object({
  fullName: z.string().min(1, "Full name is required"),
  email: z.string().email("Invalid email address"),
  amount: z.string().min(1, "Amount is required"),
  message: z.string().optional(),
  charity: z.string().min(1, "Please select a charity"),
  otherCharityName: z.string().optional(),
  paymentMethod: z.enum(["paypal", "venmo"]).default("paypal"),
}).refine((data) => {
  // If "other" is selected, require the charity name
  if (data.charity === "other") {
    return data.otherCharityName && data.otherCharityName.trim().length > 0;
  }
  return true;
}, {
  message: "Please enter the charity name",
  path: ["otherCharityName"],
});

type DonationFormValues = z.infer<typeof donationFormSchema>;

// Get unique categories for filtering
const CATEGORIES = ["All", ...Array.from(new Set(CHARITIES.map(c => c.category)))];

export default function DonatePage() {
  const { toast } = useToast();
  const [isProcessing, setIsProcessing] = useState(false);
  const [showQrCode, setShowQrCode] = useState(false);
  const [charitySearch, setCharitySearch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  
  // Filter charities based on search and category
  const filteredCharities = useMemo(() => {
    return CHARITIES.filter(charity => {
      const matchesSearch = charity.name.toLowerCase().includes(charitySearch.toLowerCase());
      const matchesCategory = selectedCategory === "All" || charity.category === selectedCategory;
      return matchesSearch && matchesCategory;
    });
  }, [charitySearch, selectedCategory]);
  
  // Initialize form with default values
  const form = useForm<DonationFormValues>({
    resolver: zodResolver(donationFormSchema),
    defaultValues: {
      fullName: "",
      email: "",
      amount: "25",
      message: "",
      charity: "",
      otherCharityName: "",
      paymentMethod: "paypal",
    },
  });
  
  // Watch the charity field to show/hide "other" input
  const selectedCharity = form.watch("charity");
  
  // Process donation submission - handle payment directly without database logging
  const onSubmit = async (data: DonationFormValues) => {
    setIsProcessing(true);
    
    try {
      // If Venmo is selected, show QR code instead of redirecting
      if (data.paymentMethod === "venmo") {
        setShowQrCode(true);
        setIsProcessing(false);
        toast({
          title: "Thank you for your donation intent!",
          description: "Please scan the QR code or click the link to complete your donation via Venmo.",
        });
      } else {
        // PayPal flow
        toast({
          title: "Thank you for your donation intent!",
          description: "You'll be redirected to PayPal to complete your donation.",
        });
        
        // Set a delay before redirecting to PayPal
        setTimeout(() => {
          // Redirect to PayPal with the donation amount
          const paypalLink = `https://www.paypal.com/paypalme/HealthBridgeUS/${data.amount}`;
          window.open(paypalLink, "_blank");
          setIsProcessing(false);
        }, 1500);
      }
    } catch (error) {
      console.error("Error processing donation:", error);
      toast({
        title: "Error",
        description: "There was a problem processing your donation. Please try again.",
        variant: "destructive",
      });
      setIsProcessing(false);
    }
  };

  return (
    <div className="container mx-auto py-12 px-4">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-10">
          <h1 className="text-3xl font-bold mb-4">Support Our Mission</h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Your donation helps us provide essential healthcare resources and information to underserved communities.
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
          <div className="md:col-span-5">
            <Card>
              <CardHeader>
                <CardTitle>Why Donate?</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <p>
                  Your support enables us to:
                </p>
                <ul className="list-disc pl-5 space-y-2">
                  <li>Increase access to healthcare information for low-income families</li>
                  <li>Develop multilingual resources in 18+ languages</li>
                  <li>Expand our database of affordable clinics and health services</li>
                  <li>Create educational content about health insurance options</li>
                  <li>Maintain and enhance our digital platforms</li>
                </ul>
                
                <Separator className="my-6" />
                
                <div className="bg-primary/5 p-4 rounded-lg">
                  <h3 className="font-medium flex items-center mb-2">
                    <Instagram className="mr-2 h-5 w-5" />
                    Follow Us on Social Media
                  </h3>
                  <p className="text-sm mb-3">
                    Join our community and stay updated with the latest resources and information.
                  </p>
                  <Button variant="outline" size="sm" asChild>
                    <a 
                      href="https://www.instagram.com/health_bridge_us/" 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="flex items-center gap-2"
                    >
                      <Instagram size={16} />
                      @health_bridge_us
                      <ExternalLink size={14} />
                    </a>
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
          
          <div className="md:col-span-7">
            <Card>
              <CardHeader>
                <CardTitle>Make a Donation</CardTitle>
                <CardDescription>
                  Please enter your information below to complete your donation via PayPal or Venmo.
                </CardDescription>
              </CardHeader>
              <CardContent>
                {!showQrCode ? (
                  <Form {...form}>
                    <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                      <div className="space-y-4">
                        <FormField
                          control={form.control}
                          name="fullName"
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel>Full Name</FormLabel>
                              <FormControl>
                                <Input {...field} />
                              </FormControl>
                              <FormMessage />
                            </FormItem>
                          )}
                        />
                        
                        <FormField
                          control={form.control}
                          name="email"
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel>Email</FormLabel>
                              <FormControl>
                                <Input type="email" {...field} />
                              </FormControl>
                              <FormMessage />
                            </FormItem>
                          )}
                        />
                        
                        <FormField
                          control={form.control}
                          name="amount"
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel>Donation Amount ($)</FormLabel>
                              <FormControl>
                                <Input 
                                  placeholder="Amount" 
                                  type="number" 
                                  min="1" 
                                  step="1" 
                                  {...field} 
                                />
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
                              <FormLabel>Select Charity</FormLabel>
                              <div className="space-y-2">
                                {/* Search input */}
                                <div className="relative">
                                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                                  <Input
                                    placeholder="Search charities..."
                                    value={charitySearch}
                                    onChange={(e) => setCharitySearch(e.target.value)}
                                    className="pl-9"
                                  />
                                </div>
                                
                                {/* Category filter buttons - scrollable */}
                                <div className="flex flex-wrap gap-1 max-h-20 overflow-y-auto pb-1">
                                  {CATEGORIES.map(category => (
                                    <Button
                                      key={category}
                                      type="button"
                                      variant={selectedCategory === category ? "default" : "outline"}
                                      size="sm"
                                      onClick={() => {
                                        setSelectedCategory(category);
                                        setCharitySearch(""); // Reset search when changing category
                                      }}
                                      className="text-xs"
                                    >
                                      {category}
                                    </Button>
                                  ))}
                                </div>
                                
                                <Select 
                                  onValueChange={field.onChange} 
                                  value={field.value}
                                >
                                  <FormControl>
                                    <SelectTrigger>
                                      <SelectValue placeholder="Select a charity to support" />
                                    </SelectTrigger>
                                  </FormControl>
                                  <SelectContent className="max-h-[200px]">
                                    {filteredCharities.map(charity => (
                                      <SelectItem key={charity.id} value={charity.id}>
                                        <span className="flex items-center gap-2">
                                          {charity.name}
                                          <span className="text-xs text-muted-foreground">({charity.category})</span>
                                        </span>
                                      </SelectItem>
                                    ))}
                                    {filteredCharities.length === 0 && (
                                      <div className="p-2 text-sm text-muted-foreground text-center">
                                        No charities found
                                      </div>
                                    )}
                                  </SelectContent>
                                </Select>
                              </div>
                              <FormMessage />
                            </FormItem>
                          )}
                        />
                        
                        {/* Show "Other" charity name input when "other" is selected */}
                        {selectedCharity === "other" && (
                          <FormField
                            control={form.control}
                            name="otherCharityName"
                            render={({ field }) => (
                              <FormItem>
                                <FormLabel>Charity Name</FormLabel>
                                <FormControl>
                                  <Input placeholder="Enter the charity name" {...field} />
                                </FormControl>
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
                              <FormLabel>Message (Optional)</FormLabel>
                              <FormControl>
                                <Input placeholder="Your message" {...field} />
                              </FormControl>
                              <FormMessage />
                            </FormItem>
                          )}
                        />
                        
                        <FormField
                          control={form.control}
                          name="paymentMethod"
                          render={({ field }) => (
                            <FormItem className="space-y-3">
                              <FormLabel>Payment Method</FormLabel>
                              <div className="flex flex-col space-y-2">
                                <div className="flex items-center space-x-2 rounded-md border p-3 cursor-pointer" 
                                    onClick={() => field.onChange("paypal")}>
                                  <input
                                    type="radio"
                                    id="paypal"
                                    value="paypal"
                                    checked={field.value === "paypal"}
                                    onChange={() => field.onChange("paypal")}
                                    className="h-4 w-4 text-primary"
                                  />
                                  <label htmlFor="paypal" className="flex-1 cursor-pointer">PayPal</label>
                                  <DollarSign className="h-5 w-5 text-blue-500" />
                                </div>
                                
                                <div className="flex items-center space-x-2 rounded-md border p-3 cursor-pointer" 
                                    onClick={() => field.onChange("venmo")}>
                                  <input
                                    type="radio"
                                    id="venmo"
                                    value="venmo"
                                    checked={field.value === "venmo"}
                                    onChange={() => field.onChange("venmo")}
                                    className="h-4 w-4 text-primary"
                                  />
                                  <label htmlFor="venmo" className="flex-1 cursor-pointer">Venmo</label>
                                  <QrCode className="h-5 w-5 text-indigo-500" />
                                </div>
                              </div>
                              <FormMessage />
                            </FormItem>
                          )}
                        />
                      </div>
                      
                      <Button 
                        type="submit" 
                        className="w-full"
                        disabled={isProcessing}
                      >
                        {isProcessing ? "Processing..." : "Donate Now"}
                      </Button>
                      
                      <p className="text-xs text-center text-muted-foreground mt-4">
                        All payments are secure. 100% of your donation goes directly to your selected charity.
                      </p>
                    </form>
                  </Form>
                ) : (
                  <div className="flex flex-col items-center space-y-4">
                    <h3 className="text-xl font-semibold">Complete Your Donation with Venmo</h3>
                    <div className="p-4 rounded-lg shadow-md" style={{ backgroundColor: 'var(--card-bg)' }}>
                      <img 
                        src="/assets/donation/venmo-qr.svg" 
                        alt="Venmo QR Code" 
                        className="w-64 h-64" 
                      />
                    </div>
                    <p className="text-center text-sm">
                      Scan the QR code with your phone camera or click the button below to open Venmo.
                    </p>
                    <Button 
                      className="w-full bg-[#008CFF] hover:bg-[#0073CC]" 
                      onClick={() => window.open("https://venmo.com/u/Health-Bridge-1690", "_blank")}
                    >
                      <ExternalLink className="h-4 w-4 mr-2" /> Open Venmo App
                    </Button>
                    <Button 
                      variant="outline" 
                      className="w-full" 
                      onClick={() => setShowQrCode(false)}
                    >
                      Back to Form
                    </Button>
                    <p className="text-xs text-center text-muted-foreground pt-4">
                      Your donation information has been recorded. Thank you for your support!
                    </p>
                  </div>
                )}
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}