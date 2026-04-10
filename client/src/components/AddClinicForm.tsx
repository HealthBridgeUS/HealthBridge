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
import { z } from "zod";
import { useTranslation } from "react-i18next";

const formSchema = insertClinicSchema.extend({
  name: z.string().min(1),
  type: z.string().min(1),
  location: z.object({
    address: z.string().min(1),
    lat: z.number().optional(),
    lng: z.number().optional(),
  }),
  contact: z.string().min(1),
  specialties: z.array(z.string()),
  acceptedInsurance: z.array(z.string()),
  services: z.array(z.object({
    service: z.string().min(1),
    fee: z.number().min(0)
  }))
});

type FormValues = z.infer<typeof formSchema>;

export default function AddClinicForm({ onSuccess }: { onSuccess?: () => void }) {
  const { t } = useTranslation();
  const { toast } = useToast();
  const queryClient = useQueryClient();

  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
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
    mutationFn: async (data: FormValues) => {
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
        title: t("Success"),
        description: t("Clinic has been added successfully"),
      });
      form.reset();
      onSuccess?.();
    },
    onError: (error: Error) => {
      toast({
        title: t("Error"),
        description: error.message || t("Failed to add clinic. Please try again."),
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
              <FormLabel>{t('Clinic Name')} <span className="text-red-500">*</span></FormLabel>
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
              <FormLabel>{t('Type')} <span className="text-red-500">*</span></FormLabel>
              <FormControl>
                <Input {...field} placeholder={t('e.g., Hospital, Community Health Center')} />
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
              <FormLabel>{t('Address')} <span className="text-red-500">*</span></FormLabel>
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
              <FormLabel>{t('Contact Information')} <span className="text-red-500">*</span></FormLabel>
              <FormControl>
                <Input {...field} placeholder={t('Phone number')} />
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
              <FormLabel>{t('Specialties (comma-separated)')}</FormLabel>
              <FormControl>
                <Input 
                  {...field}
                  value={value.join(", ")} 
                  onChange={e => onChange(e.target.value.split(",").map(s => s.trim()).filter(Boolean))}
                  placeholder={t('e.g., Internal Medicine, Pediatrics')}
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
              <FormLabel>{t('Accepted Insurance (comma-separated)')}</FormLabel>
              <FormControl>
                <Input 
                  {...field}
                  value={value.join(", ")} 
                  onChange={e => onChange(e.target.value.split(",").map(s => s.trim()).filter(Boolean))}
                  placeholder={t('e.g., Medicare, Medicaid')}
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
              <FormLabel>{t('Services (one per line, format: service:fee)')}</FormLabel>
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
                  placeholder={t("Services (one per line, format: service:fee)")}
                  rows={4}
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <Button type="submit" disabled={mutation.isPending}>
          {mutation.isPending ? t("Adding...") : t("Add Clinic")}
        </Button>
      </form>
    </Form>
  );
}
