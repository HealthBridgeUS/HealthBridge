import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { Button } from "@/components/ui/button";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Alert, AlertTitle, AlertDescription } from "@/components/ui/alert";
import { useToast } from "@/hooks/use-toast";
import { Clinic, insertClinicSchema } from "@shared/schema";
import { z } from "zod";
import { Info } from "lucide-react";

const formSchema = insertClinicSchema.extend({
  name: z.string().min(1, "Clinic name is required"),
  type: z.string().min(1, "Clinic type is required"),
  location: z.object({
    address: z.string().min(1, "Address is required"),
    lat: z.number(),
    lng: z.number(),
  }),
  contact: z.string().min(1, "Contact information is required"),
  specialties: z.array(z.string()).min(1, "At least one specialty is required"),
  acceptedInsurance: z.array(z.string()).default([]),
  services: z.array(z.object({
    service: z.string().min(1, "Service name is required"),
    fee: z.number().min(0, "Fee must be non-negative")
  })).min(1, "At least one service is required")
});

type FormValues = z.infer<typeof formSchema>;

interface EditClinicFormProps {
  clinic: Clinic;
  onSuccess?: () => void;
}

export default function EditClinicForm({ clinic, onSuccess }: EditClinicFormProps) {
  const { toast } = useToast();
  const queryClient = useQueryClient();

  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: clinic.name,
      type: clinic.type,
      services: clinic.services,
      location: {
        ...clinic.location,
        lat: clinic.location.lat || 0,
        lng: clinic.location.lng || 0,
      },
      contact: clinic.contact,
      specialties: clinic.specialties,
      acceptedInsurance: clinic.acceptedInsurance
    }
  });

  const mutation = useMutation({
    mutationFn: async (data: FormValues) => {
      // Compare form data with current clinic data to determine changes
      const changes = Object.entries(data).reduce<Array<{
        fieldName: string;
        oldValue: any;
        newValue: any;
        changeType: 'UPDATE';
      }>>((acc, [key, value]) => {
        // @ts-ignore - clinic[key] is valid
        if (JSON.stringify(clinic[key]) !== JSON.stringify(value)) {
          acc.push({
            fieldName: key,
            oldValue: clinic[key],
            newValue: value,
            changeType: 'UPDATE'
          });
        }
        return acc;
      }, []);

      if (changes.length === 0) {
        throw new Error("No changes detected");
      }

      // Submit each change individually
      const changePromises = changes.map(change => 
        fetch('/api/clinic-changes', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            ...change,
            clinicId: clinic.id,
            submittedBy: 'user' // TODO: Replace with actual user ID
          })
        }).then(res => {
          if (!res.ok) {
            throw new Error('Failed to submit change');
          }
          return res.json();
        })
      );

      await Promise.all(changePromises);
      return { changes };
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['/api/clinics'] });
      toast({
        title: "Changes Submitted",
        description: "Your changes have been submitted for review.",
      });
      onSuccess?.();
    },
    onError: (error: Error) => {
      toast({
        title: "Error",
        description: error.message || "Failed to submit changes. Please try again.",
        variant: "destructive",
      });
    },
  });

  return (
    <Form {...form}>
      <Alert className="mb-6">
        <Info className="h-4 w-4" />
        <AlertTitle>Verification Required</AlertTitle>
        <AlertDescription>
          Changes to clinic information require verification. Your updates will be reviewed before being published.
        </AlertDescription>
      </Alert>

      <form onSubmit={form.handleSubmit((data) => mutation.mutate(data))} className="space-y-4">
        <FormField
          control={form.control}
          name="name"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Clinic Name <span className="text-red-500">*</span></FormLabel>
              <FormControl>
                <Input {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="type"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Type <span className="text-red-500">*</span></FormLabel>
              <FormControl>
                <Input {...field} placeholder="e.g., Hospital, Community Health Center" />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="location.address"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Address <span className="text-red-500">*</span></FormLabel>
              <FormControl>
                <Textarea {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="contact"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Contact Information <span className="text-red-500">*</span></FormLabel>
              <FormControl>
                <Input {...field} placeholder="Phone number" />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="specialties"
          render={({ field: { value = [], onChange, ...field } }) => (
            <FormItem>
              <FormLabel>Specialties (comma-separated) <span className="text-red-500">*</span></FormLabel>
              <FormControl>
                <Textarea
                  {...field}
                  value={Array.isArray(value) ? value.join(", ") : ""}
                  onChange={e => {
                    const inputValue = e.target.value;
                    const items = inputValue === "" ? [] : inputValue.split(",");
                    onChange(items);
                  }}
                  placeholder="e.g., Internal Medicine, Pediatrics, Primary Care"
                  rows={3}
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="acceptedInsurance"
          render={({ field: { value = [], onChange, ...field } }) => (
            <FormItem>
              <FormLabel>Accepted Insurance (comma-separated)</FormLabel>
              <FormControl>
                <Textarea
                  {...field}
                  value={Array.isArray(value) ? value.join(", ") : ""}
                  onChange={e => {
                    const inputValue = e.target.value;
                    const items = inputValue === "" ? [] : inputValue.split(",");
                    onChange(items);
                  }}
                  placeholder="e.g., Medicare, Medicaid, Blue Cross Blue Shield"
                  rows={3}
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="services"
          render={({ field: { value = [], onChange, ...field } }) => (
            <FormItem>
              <FormLabel>Services (one per line, format: service:fee) <span className="text-red-500">*</span></FormLabel>
              <FormControl>
                <Textarea 
                  {...field}
                  value={value.map(s => `${s.service}:${s.fee}`).join("\n")}
                  onChange={e => {
                    const services = e.target.value.split("\n")
                      .map(line => {
                        const lastColonIndex = line.lastIndexOf(':');
                        if (lastColonIndex === -1) return null;

                        const service = line.substring(0, lastColonIndex).trim();
                        const fee = parseInt(line.substring(lastColonIndex + 1).trim() || "0", 10);

                        return service ? { service, fee } : null;
                      })
                      .filter((s): s is { service: string, fee: number } => s !== null);

                    onChange(services);
                  }}
                  placeholder="Primary Care Visit:15&#10;Emergency Care:0&#10;Mental Health Consultation:20"
                  rows={6}
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <Button type="submit" disabled={mutation.isPending}>
          {mutation.isPending ? "Submitting Changes..." : "Submit Changes for Review"}
        </Button>
      </form>
    </Form>
  );
}