import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { Button } from "@/components/ui/button";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";
import { InsertClinic, insertClinicSchema } from "@shared/schema";
import { apiRequest } from "@/lib/queryClient";

export default function AddClinicForm({ onSuccess }: { onSuccess?: () => void }) {
  const { toast } = useToast();
  const queryClient = useQueryClient();

  const form = useForm<InsertClinic>({
    resolver: zodResolver(insertClinicSchema.extend({
      name: insertClinicSchema.shape.name.min(1, "Clinic name is required"),
      type: insertClinicSchema.shape.type.min(1, "Clinic type is required"),
      location: insertClinicSchema.shape.location.extend({
        address: insertClinicSchema.shape.location.shape.address.min(1, "Address is required"),
        lat: insertClinicSchema.shape.location.shape.lat.min(-90).max(90, "Invalid latitude"),
        lng: insertClinicSchema.shape.location.shape.lng.min(-180).max(180, "Invalid longitude")
      }),
      contact: insertClinicSchema.shape.contact.min(1, "Contact information is required"),
      specialties: insertClinicSchema.shape.specialties.min(1, "At least one specialty is required"),
      acceptedInsurance: insertClinicSchema.shape.acceptedInsurance.min(1, "At least one insurance provider is required"),
      services: insertClinicSchema.shape.services.min(1, "At least one service is required")
    })),
    defaultValues: {
      name: "",
      type: "",
      services: [],
      location: { lat: 0, lng: 0, address: "" },
      contact: "",
      specialties: [],
      acceptedInsurance: []
    }
  });

  const mutation = useMutation({
    mutationFn: async (data: InsertClinic) => {
      const response = await apiRequest("POST", "/api/clinics", data);
      if (!response.ok) {
        const error = await response.json();
        throw new Error(error.message || "Failed to add clinic");
      }
      return response.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['/api/clinics'] });
      toast({
        title: "Success",
        description: "Clinic has been added successfully",
      });
      form.reset();
      onSuccess?.();
    },
    onError: (error: Error) => {
      toast({
        title: "Error",
        description: error.message || "Failed to add clinic. Please try again.",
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

        <div className="grid grid-cols-2 gap-4">
          <FormField
            control={form.control}
            name="location.lat"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Latitude <span className="text-red-500">*</span></FormLabel>
                <FormControl>
                  <Input 
                    type="number" 
                    step="any" 
                    {...field} 
                    onChange={e => field.onChange(parseFloat(e.target.value))} 
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="location.lng"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Longitude <span className="text-red-500">*</span></FormLabel>
                <FormControl>
                  <Input 
                    type="number" 
                    step="any" 
                    {...field} 
                    onChange={e => field.onChange(parseFloat(e.target.value))} 
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
        </div>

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
          render={({ field }) => (
            <FormItem>
              <FormLabel>Specialties (comma-separated) <span className="text-red-500">*</span></FormLabel>
              <FormControl>
                <Input 
                  {...field} 
                  value={field.value.join(", ")} 
                  onChange={e => field.onChange(e.target.value.split(",").map(s => s.trim()).filter(Boolean))}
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
          render={({ field }) => (
            <FormItem>
              <FormLabel>Accepted Insurance (comma-separated) <span className="text-red-500">*</span></FormLabel>
              <FormControl>
                <Input 
                  {...field} 
                  value={field.value.join(", ")} 
                  onChange={e => field.onChange(e.target.value.split(",").map(s => s.trim()).filter(Boolean))}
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
          render={({ field }) => (
            <FormItem>
              <FormLabel>Services (one per line, format: service:fee) <span className="text-red-500">*</span></FormLabel>
              <FormControl>
                <Textarea 
                  {...field} 
                  value={field.value.map(s => `${s.service}:${s.fee}`).join("\n")} 
                  onChange={e => {
                    const services = e.target.value.split("\n")
                      .filter(line => line.trim())
                      .map(line => {
                        const [service, fee] = line.split(":");
                        return {
                          service: service.trim(),
                          fee: parseInt(fee?.trim() || "0", 10)
                        };
                      })
                      .filter(service => service.service); // Only include services with non-empty names
                    field.onChange(services);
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
          {mutation.isPending ? "Adding..." : "Add Clinic"}
        </Button>
      </form>
    </Form>
  );
}