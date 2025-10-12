import { useQuery, useMutation } from "@tanstack/react-query";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { apiRequest, queryClient } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";
import { CalendarDays, User, Mail } from "lucide-react";
import { insertNewsletterSubscriptionSchema } from "@shared/schema";
import { useTranslation } from "react-i18next";

interface NewsletterPost {
  id: number;
  title: string;
  content: string;
  summary: string;
  author: string;
  publishedAt: string;
  category: string;
  priority: string;
}

export default function Newsletter() {
  const { t } = useTranslation();
  const { toast } = useToast();
  
  const { data: posts = [], isLoading } = useQuery<NewsletterPost[]>({
    queryKey: ['/api/newsletter'],
  });

  const form = useForm({
    resolver: zodResolver(insertNewsletterSubscriptionSchema),
    defaultValues: {
      fullName: "",
      email: "",
      preferences: "all",
    },
  });

  const mutation = useMutation({
    mutationFn: async (data: any) => {
      await apiRequest('POST', '/api/newsletter/subscribe', data);
    },
    onSuccess: () => {
      // Invalidate queries to update notification badges
      queryClient.invalidateQueries({ queryKey: ["/api/admin/newsletter/subscribers"] });
      queryClient.invalidateQueries({ queryKey: ["/api/admin/newsletter/subscribers/count"] });
      
      toast({
        title: t("Successfully Subscribed!"),
        description: t("You'll receive our latest health news and updates."),
      });
      form.reset();
    },
    onError: () => {
      toast({
        title: t("Subscription Failed"),
        description: t("There was a problem with your subscription. Please try again."),
        variant: "destructive",
      });
    },
  });

  const onSubmit = form.handleSubmit((data) => {
    mutation.mutate(data);
  });

  if (isLoading) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="animate-pulse space-y-4">
          {[1, 2, 3].map((i) => (
            <div key={i} className="h-32 bg-gray-200 rounded-lg"></div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8 max-w-5xl">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">{t("Newsletter")}</h1>
        <p className="text-gray-600">
          {t("Stay updated with the latest health news and updates")}
          {posts.length > 0 && (
            <span className="ml-2 text-sm text-blue-600 font-medium">
              ({posts.length} {posts.length === 1 ? t('post') : t('posts')} {t('available')})
            </span>
          )}
        </p>
      </div>

      {/* Newsletter Subscription Form */}
      <Card className="glass-card mb-8 border-blue-200">
        <CardHeader className="bg-gradient-to-r from-blue-50 to-white">
          <CardTitle className="flex items-center gap-2">
            <Mail className="h-5 w-5 text-blue-600" />
            {t("Subscribe to Our Newsletter")}
          </CardTitle>
        </CardHeader>
        <CardContent className="pt-6">
          <Form {...form}>
            <form onSubmit={onSubmit} className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <FormField
                  control={form.control}
                  name="fullName"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>{t("Full Name")}</FormLabel>
                      <FormControl>
                        <Input data-testid="input-newsletter-name" placeholder={t("John Doe")} {...field} />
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
                      <FormLabel>{t("Email Address")}</FormLabel>
                      <FormControl>
                        <Input data-testid="input-newsletter-email" type="email" placeholder={t("john@example.com")} {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>
              <FormField
                control={form.control}
                name="preferences"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>{t("Email Frequency")}</FormLabel>
                    <Select onValueChange={field.onChange} defaultValue={field.value}>
                      <FormControl>
                        <SelectTrigger data-testid="select-newsletter-preferences">
                          <SelectValue placeholder={t("Select frequency")} />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        <SelectItem value="all">{t("All Updates")}</SelectItem>
                        <SelectItem value="important_only">{t("Important Only")}</SelectItem>
                        <SelectItem value="monthly">{t("Monthly Digest")}</SelectItem>
                      </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <Button 
                data-testid="button-newsletter-subscribe-submit"
                type="submit" 
                className="w-full md:w-auto"
                disabled={mutation.isPending}
              >
                {mutation.isPending ? t("Subscribing...") : t("Subscribe")}
              </Button>
            </form>
          </Form>
        </CardContent>
      </Card>

      <div className="space-y-6">
        {posts.length === 0 ? (
          <Card className="glass-card">
            <CardContent className="py-12 text-center">
              <p className="text-gray-500">{t("No newsletter posts available yet.")}</p>
            </CardContent>
          </Card>
        ) : (
          posts.map((post) => (
            <Card key={post.id} className="glass-card hover:shadow-lg transition-shadow">
              <CardHeader>
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <CardTitle className="text-xl mb-2">{post.title}</CardTitle>
                    <div className="flex items-center gap-4 text-sm text-gray-500">
                      <div className="flex items-center gap-1">
                        <User size={16} />
                        {post.author}
                      </div>
                      <div className="flex items-center gap-1">
                        <CalendarDays size={16} />
                        {new Date(post.publishedAt).toLocaleDateString()}
                      </div>
                    </div>
                  </div>
                  <div className="flex gap-2">
                    <Badge variant="secondary">{post.category}</Badge>
                    {post.priority === 'high' && (
                      <Badge variant="destructive">{t("High Priority")}</Badge>
                    )}
                    {post.priority === 'urgent' && (
                      <Badge variant="destructive">{t("Urgent")}</Badge>
                    )}
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-gray-700 mb-4">{post.summary}</p>
                <div className="prose prose-sm max-w-none">
                  <div dangerouslySetInnerHTML={{ __html: post.content.replace(/\n/g, '<br>') }} />
                </div>
              </CardContent>
            </Card>
          ))
        )}
      </div>
    </div>
  );
}