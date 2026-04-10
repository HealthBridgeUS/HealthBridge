import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation } from "@tanstack/react-query";
import { insertContactSubmissionSchema } from "@shared/schema";
import { apiRequest } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";
import { useTranslation } from "react-i18next";
import { useInView } from "@/hooks/useInView";

function AnimatedSection({ children, delay = 0, className = "" }: { children: React.ReactNode; delay?: number; className?: string }) {
  const { ref, inView } = useInView({ threshold: 0.06 });
  return (
    <div
      ref={ref as React.RefObject<HTMLDivElement>}
      className={`hb-fade-up ${className}`}
      style={{ animationDelay: `${delay}ms`, animationFillMode: "both", animationPlayState: inView ? "running" : "paused", opacity: inView ? undefined : 0 }}
    >
      {children}
    </div>
  );
}

export default function Contact() {
  const { t } = useTranslation();
  const { toast } = useToast();

  const form = useForm({
    resolver: zodResolver(insertContactSubmissionSchema),
    defaultValues: { name: "", email: "", subject: "", message: "" },
  });

  const mutation = useMutation({
    mutationFn: async (data: any) => {
      await apiRequest('POST', '/api/contact', data);
    },
    onSuccess: () => {
      toast({ title: t("Message Sent"), description: t("We'll get back to you as soon as possible.") });
      form.reset();
    },
    onError: () => {
      toast({ title: t("Error"), description: t("There was a problem sending your message. Please try again."), variant: "destructive" });
    },
  });

  const onSubmit = form.handleSubmit((data) => mutation.mutate(data));

  const inputStyle = {
    background: "rgba(250,246,241,0.6)",
    border: "1px solid rgba(92,61,46,0.2)",
    borderRadius: "12px",
    fontFamily: "'Sora', sans-serif",
    fontSize: "0.93rem",
    color: "var(--text-primary)",
  };

  const labelStyle = {
    fontFamily: "'Sora', sans-serif",
    fontSize: "0.8rem",
    fontWeight: 600,
    letterSpacing: "0.06em",
    textTransform: "uppercase" as const,
    color: "var(--text-secondary)",
  };

  return (
    <div className="max-w-2xl mx-auto">

      {/* Hero */}
      <AnimatedSection className="text-center py-10 px-4">
        <div className="sc-eyebrow mb-3">{t('Get In Touch')}</div>
        <h1 className="sc-hero-title mb-5">{t("Contact Us")}</h1>
        <p className="sc-body mx-auto" style={{ maxWidth: 460, fontSize: "1.05rem" }}>
          {t("Have questions?")} {t("We're here to help")}. {t("Send us a message and we'll respond as soon as possible")}.
        </p>
      </AnimatedSection>

      <AnimatedSection delay={80}>
        <div className="showcase-card sc-tilt">
          <Form {...form}>
            <form onSubmit={onSubmit} className="space-y-5">
              <FormField
                control={form.control}
                name="name"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel style={labelStyle}>{t("Name")}</FormLabel>
                    <FormControl>
                      <Input placeholder={t("Your name")} style={inputStyle} {...field} />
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
                    <FormLabel style={labelStyle}>{t("Email")}</FormLabel>
                    <FormControl>
                      <Input type="email" placeholder={t("your@email.com")} style={inputStyle} {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="subject"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel style={labelStyle}>{t("Subject")}</FormLabel>
                    <FormControl>
                      <Input placeholder={t("How can we help?")} style={inputStyle} {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="message"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel style={labelStyle}>{t("Message")}</FormLabel>
                    <FormControl>
                      <Textarea
                        placeholder={t("Tell us more about your inquiry...")}
                        className="min-h-[140px]"
                        style={inputStyle}
                        {...field}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <button
                type="submit"
                className="hb-cta-primary w-full justify-center"
                disabled={mutation.isPending}
              >
                {mutation.isPending ? t("Sending...") : t("Send Message")}
              </button>
            </form>
          </Form>
        </div>
      </AnimatedSection>
    </div>
  );
}
