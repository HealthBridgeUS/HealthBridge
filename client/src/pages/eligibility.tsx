import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import type { EligibilityProgram } from "@shared/schema";

const eligibilityFormSchema = z.object({
  income: z.string().min(1, "Income is required"),
  householdSize: z.string().min(1, "Household size is required"),
  state: z.string().min(1, "State is required"),
  age: z.string().min(1, "Age is required"),
});

export default function Eligibility() {
  const [showResults, setShowResults] = useState(false);

  const { data: programs } = useQuery<EligibilityProgram[]>({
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
    setShowResults(true);
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8">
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

      {showResults && programs && (
        <div className="space-y-4">
          <h2 className="text-2xl font-semibold">Programs You May Qualify For</h2>
          {programs.map((program) => (
            <Card key={program.id}>
              <CardHeader>
                <CardTitle>{program.name}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground mb-4">{program.description}</p>
                <div className="space-y-2">
                  <h4 className="font-semibold">Required Documents:</h4>
                  <ul className="list-disc list-inside">
                    {program.requirements.requiredDocuments.map((doc) => (
                      <li key={doc}>{doc}</li>
                    ))}
                  </ul>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
