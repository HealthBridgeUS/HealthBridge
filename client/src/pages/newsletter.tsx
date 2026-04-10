import { useState } from "react";
import { Input } from "@/components/ui/input";
import { useTranslation } from "react-i18next";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { Mail, Calendar, Loader2, CheckCircle } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { apiRequest } from "@/lib/queryClient";
import { NewsletterPost } from "@shared/schema";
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

export default function Newsletter() {
  const { t, i18n } = useTranslation();
  const { toast } = useToast();
  const queryClient = useQueryClient();
  const [email, setEmail] = useState("");
  const [name, setName] = useState("");

  const { data: posts = [], isLoading } = useQuery<NewsletterPost[]>({
    queryKey: ["/api/newsletter"],
  });

  const subscribeMutation = useMutation({
    mutationFn: async (data: { email: string; fullName: string }) => {
      return apiRequest("POST", "/api/newsletter/subscribe", data);
    },
    onSuccess: () => {
      toast({ title: t("Subscribed!"), description: t("You have successfully subscribed to our newsletter.") });
      setEmail("");
      setName("");
      queryClient.invalidateQueries({ queryKey: ["/api/newsletter"] });
    },
    onError: (error: Error) => {
      toast({ title: t("Error"), description: error.message || t("Failed to subscribe. Please try again."), variant: "destructive" });
    },
  });

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) {
      toast({ title: t("Error"), description: t("Please enter your email address."), variant: "destructive" });
      return;
    }
    subscribeMutation.mutate({ email: email.trim(), fullName: name.trim() || t("Subscriber") });
  };

  const formatDate = (date: string | Date) => {
    const d = typeof date === 'string' ? new Date(date) : date;
    return d.toLocaleDateString(i18n.language || "en", { year: "numeric", month: "long", day: "numeric" });
  };

  const inputStyle = {
    background: "rgba(250,246,241,0.6)",
    border: "1px solid rgba(92,61,46,0.2)",
    borderRadius: "12px",
    fontFamily: "'Sora', sans-serif",
    fontSize: "0.93rem",
    color: "var(--text-primary)",
  };

  return (
    <div className="max-w-4xl mx-auto">

      {/* Hero */}
      <AnimatedSection className="text-center py-10 px-4">
        <div className="sc-eyebrow mb-3">{t('Community')}</div>
        <h1 className="sc-hero-title mb-5">{t("Newsletter")}</h1>
        <p className="sc-body mx-auto" style={{ maxWidth: 500, fontSize: "1.05rem" }}>
          {t("Stay updated with the latest healthcare resources and community news.")}
        </p>
      </AnimatedSection>

      {/* Subscribe card */}
      <AnimatedSection delay={80}>
        <div className="showcase-card sc-tilt mb-8">
          <div className="sc-eyebrow mb-2">{t('Stay Connected')}</div>
          <h2 className="sc-title flex items-center gap-2 mb-5">
            <Mail size={18} style={{ color: "#c8956c" }} />
            {t("Subscribe to Our Newsletter")}
          </h2>
          <form onSubmit={handleSubscribe}>
            <div className="grid gap-4 sm:grid-cols-2 mb-4">
              <Input
                type="text"
                placeholder={t("Your Name (Optional)")}
                value={name}
                onChange={(e) => setName(e.target.value)}
                style={inputStyle}
              />
              <Input
                type="email"
                placeholder={t("Your Email Address")}
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                style={inputStyle}
              />
            </div>
            <button
              type="submit"
              className="hb-cta-primary inline-flex"
              disabled={subscribeMutation.isPending}
            >
              {subscribeMutation.isPending ? (
                <>
                  <Loader2 size={14} className="animate-spin" />
                  {t("Subscribing...")}
                </>
              ) : (
                <>
                  <CheckCircle size={14} />
                  {t("Subscribe")}
                </>
              )}
            </button>
          </form>
        </div>
      </AnimatedSection>

      {/* Posts section divider */}
      <div className="sc-divider">
        <div className="sc-divider-line" />
        <div className="sc-divider-label">{t('Latest Updates')}</div>
        <div className="sc-divider-line" />
      </div>

      {isLoading ? (
        <div className="flex justify-center py-12">
          <Loader2 size={28} className="animate-spin" style={{ color: "#c8956c" }} />
        </div>
      ) : posts.length === 0 ? (
        <AnimatedSection delay={0}>
          <div className="showcase-card sc-tilt text-center py-10">
            <Mail size={32} style={{ color: "var(--text-muted)", margin: "0 auto 1rem" }} />
            <p className="sc-body">{t("No newsletter posts available yet.")}</p>
            <p className="sc-body mt-2" style={{ fontSize: "0.88rem" }}>{t("Subscribe above to be notified when we publish new content.")}</p>
          </div>
        </AnimatedSection>
      ) : (
        <div className="space-y-5">
          {posts.map((post, i) => (
            <AnimatedSection key={post.id} delay={i * 60}>
              <div className="showcase-card sc-tilt overflow-hidden">
                {post.imageUrl && (
                  <div className="w-full -mx-8 -mt-8 mb-6" style={{ marginLeft: "-2rem", marginRight: "-2rem", marginTop: "-2rem", width: "calc(100% + 4rem)" }}>
                    <img
                      src={post.imageUrl}
                      alt={post.title}
                      className="w-full object-cover"
                      style={{ height: 240, borderRadius: "24px 24px 0 0" }}
                    />
                  </div>
                )}
                <div className="flex items-center gap-2 mb-3">
                  <Calendar size={13} style={{ color: "#c8956c" }} />
                  <span className="sc-body" style={{ fontSize: "0.82rem" }}>{formatDate(post.publishedAt || post.createdAt)}</span>
                </div>
                <h2 className="sc-title mb-4" style={{ fontSize: "1.4rem" }}>{post.title}</h2>
                <div
                  className="sc-body"
                  style={{ fontSize: "0.92rem" }}
                  dangerouslySetInnerHTML={{ __html: post.content.replace(/\n/g, '<br/>') }}
                />
              </div>
            </AnimatedSection>
          ))}
        </div>
      )}
    </div>
  );
}
