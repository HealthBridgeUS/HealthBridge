import { useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { useToast } from "@/hooks/use-toast";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { Heart, Instagram, ExternalLink, DollarSign, QrCode } from "lucide-react";
import { apiRequest } from "@/lib/queryClient";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

// Define list of charities
const CHARITIES = [
  { id: "health-bridge", name: "HealthBridge Foundation" },
  { id: "childrens-health", name: "Children's Health Initiative" },
  { id: "community-care", name: "Community Care Coalition" },
  { id: "medical-access", name: "Medical Access for All" },
  { id: "mental-health", name: "Mental Health Alliance" }
];

// Form schema for donation info
const donationFormSchema = z.object({
  fullName: z.string().min(1, "Full name is required"),
  email: z.string().email("Invalid email address"),
  amount: z.string().min(1, "Amount is required"),
  message: z.string().optional(),
  charity: z.string().min(1, "Please select a charity"),
  paymentMethod: z.enum(["paypal", "venmo"]).default("paypal"),
});

type DonationFormValues = z.infer<typeof donationFormSchema>;

export default function DonatePage() {
  const { toast } = useToast();
  const [isProcessing, setIsProcessing] = useState(false);
  const [showQrCode, setShowQrCode] = useState(false);
  
  // Initialize form with default values
  const form = useForm<DonationFormValues>({
    resolver: zodResolver(donationFormSchema),
    defaultValues: {
      fullName: "",
      email: "",
      amount: "25",
      message: "",
      charity: "",
      paymentMethod: "paypal",
    },
  });
  
  // Process donation submission - record intent and handle payment
  const onSubmit = async (data: DonationFormValues) => {
    setIsProcessing(true);
    
    try {
      // Log the donation attempt to our database
      await apiRequest("POST", "/api/donations/track", {
        fullName: data.fullName,
        email: data.email,
        amount: data.amount,
        message: data.message || "",
        charity: data.charity,
        paymentMethod: data.paymentMethod,
        status: "attempted"
      });
      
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
      console.error("Error logging donation:", error);
      toast({
        title: "Error",
        description: "There was a problem processing your donation intent. Please try again.",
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
                              <Select 
                                onValueChange={field.onChange} 
                                defaultValue={field.value}
                              >
                                <FormControl>
                                  <SelectTrigger>
                                    <SelectValue placeholder="Select a charity to support" />
                                  </SelectTrigger>
                                </FormControl>
                                <SelectContent>
                                  {CHARITIES.map(charity => (
                                    <SelectItem key={charity.id} value={charity.id}>
                                      {charity.name}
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
                    <div className="bg-white p-4 rounded-lg shadow-md">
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
                      className="w-full" 
                      onClick={() => window.open("https://venmo.com/u/Health-Bridge-1690", "_blank")}
                    >
                      <ExternalLink className="h-4 w-4 mr-2" /> Open Venmo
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