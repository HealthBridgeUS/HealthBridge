import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useTranslation } from "react-i18next";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { Mail, Calendar, Loader2, CheckCircle } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { apiRequest } from "@/lib/queryClient";
import { NewsletterPost } from "@shared/schema";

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
      toast({
        title: t("Subscribed!"),
        description: t("You have successfully subscribed to our newsletter."),
      });
      setEmail("");
      setName("");
      queryClient.invalidateQueries({ queryKey: ["/api/newsletter"] });
    },
    onError: (error: Error) => {
      toast({
        title: t("Error"),
        description: error.message || t("Failed to subscribe. Please try again."),
        variant: "destructive",
      });
    },
  });

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) {
      toast({
        title: t("Error"),
        description: t("Please enter your email address."),
        variant: "destructive",
      });
      return;
    }
    subscribeMutation.mutate({ email: email.trim(), fullName: name.trim() || t("Subscriber") });
  };

  const formatDate = (date: string | Date) => {
    const d = typeof date === 'string' ? new Date(date) : date;
    return d.toLocaleDateString(i18n.language || "en", {
      year: "numeric",
      month: "long",
      day: "numeric",
    });
  };

  return (
    <div className="min-h-screen py-8 px-4">
      <div className="container mx-auto max-w-4xl">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            {t("Newsletter")}
          </h1>
          <p className="text-lg text-gray-600">
            {t("Stay updated with the latest healthcare resources and community news.")}
          </p>
        </div>

        <Card className="glass-effect mb-12">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Mail className="h-5 w-5 text-blue-600" />
              {t("Subscribe to Our Newsletter")}
            </CardTitle>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubscribe} className="space-y-4">
              <div className="grid gap-4 sm:grid-cols-2">
                <Input
                  type="text"
                  placeholder={t("Your Name (Optional)")}
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="glass-effect"
                />
                <Input
                  type="email"
                  placeholder={t("Your Email Address")}
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  className="glass-effect"
                />
              </div>
              <Button
                type="submit"
                disabled={subscribeMutation.isPending}
                className="w-full sm:w-auto"
              >
                {subscribeMutation.isPending ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    {t("Subscribing...")}
                  </>
                ) : (
                  <>
                    <CheckCircle className="mr-2 h-4 w-4" />
                    {t("Subscribe")}
                  </>
                )}
              </Button>
            </form>
          </CardContent>
        </Card>

        <div className="mb-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">
            {t("Latest Updates")}
          </h2>
        </div>

        {isLoading ? (
          <div className="flex justify-center py-12">
            <Loader2 className="h-8 w-8 animate-spin text-blue-600" />
          </div>
        ) : posts.length === 0 ? (
          <Card className="glass-effect">
            <CardContent className="py-12 text-center">
              <Mail className="h-12 w-12 text-gray-400 mx-auto mb-4" />
              <p className="text-gray-600">
                {t("No newsletter posts available yet.")}
              </p>
              <p className="text-sm text-gray-500 mt-2">
                {t("Subscribe above to be notified when we publish new content.")}
              </p>
            </CardContent>
          </Card>
        ) : (
          <div className="space-y-6">
            {posts.map((post) => (
              <Card key={post.id} className="glass-effect hover:shadow-lg transition-shadow">
                {post.imageUrl && (
                  <div className="w-full">
                    <img 
                      src={post.imageUrl} 
                      alt={post.title} 
                      className="w-full h-64 object-cover rounded-t-lg"
                    />
                  </div>
                )}
                <CardHeader>
                  <div className="flex items-center gap-2 text-sm text-gray-500 mb-2">
                    <Calendar className="h-4 w-4" />
                    {formatDate(post.publishedAt || post.createdAt)}
                  </div>
                  <CardTitle className="text-xl">{post.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <div 
                    className="prose prose-gray max-w-none"
                    dangerouslySetInnerHTML={{ __html: post.content.replace(/\n/g, '<br/>') }}
                  />
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
