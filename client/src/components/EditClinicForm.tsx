import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { Button } from "@/components/ui/button";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";
import { Clinic, insertClinicSchema } from "@shared/schema";
import { apiRequest } from "@/lib/queryClient";
import { z } from "zod";

const formSchema = insertClinicSchema.extend({
  name: z.string().min(1, "Clinic name is required"),
  type: z.string().min(1, "Clinic type is required"),
  location: z.object({
    address: z.string().min(1, "Address is required"),
    lat: z.number(),
    lng: z.number(),
  }),
  contact: z.string().min(1, "Contact information is required"),
  specialties: z.array(z.string()),
  acceptedInsurance: z.array(z.string()),
  services: z.array(z.object({
    service: z.string().min(1, "Service name is required"),
    fee: z.number().min(0, "Fee must be non-negative")
  }))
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
      try {
        // Ensure proper headers and handle the response appropriately
        const response = await fetch(`/api/clinics/${clinic.id}`, {
          method: 'PATCH',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify(data)
        });

        // First check if the response is ok
        if (!response.ok) {
          // Try to parse error message from JSON response
          try {
            const errorData = await response.json();
            throw new Error(errorData.message || 'Failed to update clinic');
          } catch (e) {
            // If parsing JSON fails, use status text
            throw new Error(`Failed to update clinic: ${response.statusText}`);
          }
        }

        // Parse successful response
        const result = await response.json();
        return result;
      } catch (error) {
        console.error("Update error:", error);
        throw error instanceof Error ? error : new Error('Failed to update clinic');
      }
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['/api/clinics'] });
      toast({
        title: "Success",
        description: "Clinic has been updated successfully",
      });
      onSuccess?.();
    },
    onError: (error: Error) => {
      console.error("Mutation error:", error);
      toast({
        title: "Error",
        description: error.message || "Failed to update clinic. Please try again.",
        variant: "destructive",
      });
    },
  });

  return (
    <Form {...form}>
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
              <FormLabel>Specialties (comma-separated)</FormLabel>
              <FormControl>
                <Input 
                  {...field}
                  value={value.join(", ")} 
                  onChange={e => onChange(e.target.value.split(",").map(s => s.trim()).filter(Boolean))}
                  placeholder="e.g., Internal Medicine, Pediatrics"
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
                <Input 
                  {...field}
                  value={value.join(", ")} 
                  onChange={e => onChange(e.target.value.split(",").map(s => s.trim()).filter(Boolean))}
                  placeholder="e.g., Medicare, Medicaid"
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
              <FormLabel>Services (one per line, format: service:fee)</FormLabel>
              <FormControl>
                <Textarea 
                  {...field}
                  value={value.map(s => `${s.service}:${s.fee}`).join("\n")} 
                  onChange={e => {
                    const services = e.target.value.split("\n")
                      .filter(line => line.trim())
                      .map(line => {
                        const [service, fee] = line.split(":");
                        return {
                          service: service?.trim() || "",
                          fee: parseInt(fee?.trim() || "0", 10)
                        };
                      })
                      .filter(service => service.service);
                    onChange(services);
                  }}
                  placeholder="Primary Care:15&#10;Emergency Care:0&#10;Mental Health:20"
                  rows={4}
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <Button type="submit" disabled={mutation.isPending}>
          {mutation.isPending ? "Updating..." : "Update Clinic"}
        </Button>
      </form>
    </Form>
  );
}