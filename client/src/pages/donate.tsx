import { useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { useToast } from "@/hooks/use-toast";
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from "@/components/ui/card";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import { Checkbox } from "@/components/ui/checkbox";
import { Heart, Instagram, ExternalLink, DollarSign, Check } from "lucide-react";

// Form schema for donation
const donationFormSchema = z.object({
  amount: z.string().min(1, "Amount is required"),
  customAmount: z.string().optional(),
  fullName: z.string().min(1, "Full name is required"),
  email: z.string().email("Invalid email address"),
  paymentMethod: z.enum(["credit", "paypal"], {
    required_error: "Please select a payment method",
  }),
  message: z.string().optional(),
  isAnonymous: z.boolean().default(false),
  isRecurring: z.boolean().default(false),
  subscribe: z.boolean().default(false),
});

type DonationFormValues = z.infer<typeof donationFormSchema>;

export default function DonatePage() {
  const { toast } = useToast();
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);
  
  // Initialize form with default values
  const form = useForm<DonationFormValues>({
    resolver: zodResolver(donationFormSchema),
    defaultValues: {
      amount: "25",
      customAmount: "",
      fullName: "",
      email: "",
      paymentMethod: "credit",
      message: "",
      isAnonymous: false,
      isRecurring: false,
      subscribe: false,
    },
  });

  // Watch amount to conditionally show custom amount field
  const selectedAmount = form.watch("amount");
  
  // Process donation submission
  const onSubmit = (data: DonationFormValues) => {
    // In a real implementation, this would connect to a payment processor
    setIsProcessing(true);
    
    // Simulate processing delay
    setTimeout(() => {
      console.log("Donation data:", data);
      setIsProcessing(false);
      setIsSubmitted(true);
      
      toast({
        title: "Thank you for your donation!",
        description: "Your contribution will help us provide better healthcare resources to those in need.",
      });
    }, 1500);
  };

  // Donation success screen
  if (isSubmitted) {
    return (
      <div className="container mx-auto py-12 px-4">
        <Card className="max-w-2xl mx-auto">
          <CardHeader className="text-center">
            <div className="w-16 h-16 bg-green-100 rounded-full mx-auto mb-4 flex items-center justify-center">
              <Check className="h-8 w-8 text-green-600" />
            </div>
            <CardTitle className="text-2xl font-bold">Donation Successful!</CardTitle>
            <CardDescription>
              Thank you for supporting HealthBridge
            </CardDescription>
          </CardHeader>
          <CardContent className="text-center">
            <p className="mb-6">
              Your contribution will help provide essential healthcare resources and information to those who need it most.
            </p>
            <div className="flex flex-col sm:flex-row justify-center gap-4 mt-8">
              <Button variant="outline" asChild>
                <a href="/">
                  Return to Home
                </a>
              </Button>
              <Button asChild>
                <a href="https://www.instagram.com/health_bridge_us/" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2">
                  <Instagram size={18} />
                  Follow us on Instagram
                </a>
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    );
  }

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
                  Your contribution makes a difference
                </CardDescription>
              </CardHeader>
              <CardContent>
                <Form {...form}>
                  <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                    <div className="space-y-4">
                      <FormLabel>Select Donation Amount</FormLabel>
                      <RadioGroup 
                        defaultValue="25" 
                        className="grid grid-cols-2 sm:grid-cols-4 gap-2"
                        onValueChange={(value) => form.setValue("amount", value)}
                        value={form.getValues("amount")}
                      >
                        {["10", "25", "50", "100", "250", "custom"].map((amount) => (
                          <div key={amount} className="flex items-center">
                            <RadioGroupItem 
                              value={amount} 
                              id={`amount-${amount}`} 
                              className="peer sr-only" 
                            />
                            <Label 
                              htmlFor={`amount-${amount}`} 
                              className="flex flex-col items-center justify-center rounded-md border-2 border-muted bg-popover p-3 hover:bg-accent hover:text-accent-foreground peer-data-[state=checked]:border-primary [&:has([data-state=checked])]:border-primary cursor-pointer w-full"
                            >
                              {amount === "custom" ? (
                                <span>Custom</span>
                              ) : (
                                <>
                                  <span className="text-sm font-semibold">${amount}</span>
                                </>
                              )}
                            </Label>
                          </div>
                        ))}
                      </RadioGroup>
                      
                      {selectedAmount === "custom" && (
                        <FormField
                          control={form.control}
                          name="customAmount"
                          render={({ field }) => (
                            <FormItem>
                              <FormControl>
                                <div className="relative">
                                  <span className="absolute left-3 top-1/2 -translate-y-1/2">
                                    <DollarSign className="h-4 w-4 text-muted-foreground" />
                                  </span>
                                  <Input
                                    type="number"
                                    min="1"
                                    placeholder="Enter amount"
                                    {...field}
                                    className="pl-10"
                                  />
                                </div>
                              </FormControl>
                              <FormMessage />
                            </FormItem>
                          )}
                        />
                      )}
                      
                      <div className="flex items-center space-x-2 pt-2">
                        <Checkbox 
                          id="recurring" 
                          onCheckedChange={(checked) => {
                            form.setValue("isRecurring", checked === true);
                          }}
                        />
                        <label 
                          htmlFor="recurring" 
                          className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
                        >
                          Make this a monthly recurring donation
                        </label>
                      </div>
                    </div>
                    
                    <Separator />
                    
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
                      
                      <div className="flex items-center space-x-2">
                        <Checkbox 
                          id="anonymous" 
                          onCheckedChange={(checked) => {
                            form.setValue("isAnonymous", checked === true);
                          }}
                        />
                        <label 
                          htmlFor="anonymous" 
                          className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
                        >
                          Make this donation anonymous
                        </label>
                      </div>
                    </div>
                    
                    <Separator />
                    
                    <FormField
                      control={form.control}
                      name="paymentMethod"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Payment Method</FormLabel>
                          <Select 
                            onValueChange={field.onChange} 
                            defaultValue={field.value}
                          >
                            <FormControl>
                              <SelectTrigger>
                                <SelectValue placeholder="Select payment method" />
                              </SelectTrigger>
                            </FormControl>
                            <SelectContent>
                              <SelectItem value="credit">Credit/Debit Card</SelectItem>
                              <SelectItem value="paypal">PayPal</SelectItem>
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
                            <Textarea 
                              placeholder="Share why you're donating or leave a message of support"
                              {...field}
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    
                    <div className="flex items-center space-x-2">
                      <Checkbox 
                        id="subscribe" 
                        onCheckedChange={(checked) => {
                          form.setValue("subscribe", checked === true);
                        }}
                      />
                      <label 
                        htmlFor="subscribe" 
                        className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
                      >
                        Subscribe to our newsletter for updates
                      </label>
                    </div>
                    
                    <Button 
                      type="submit" 
                      className="w-full flex items-center justify-center gap-2"
                      disabled={isProcessing}
                    >
                      {isProcessing ? (
                        <>Processing...</>
                      ) : (
                        <>
                          <Heart className="h-4 w-4" />
                          Complete Donation
                        </>
                      )}
                    </Button>
                  </form>
                </Form>
              </CardContent>
              <CardFooter className="flex justify-center text-sm text-muted-foreground">
                <p>Your donation information is secure and encrypted</p>
              </CardFooter>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}