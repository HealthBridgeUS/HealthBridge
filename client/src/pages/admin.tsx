import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { ContactSubmission } from "@shared/schema";
import { getQueryFn } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";
import { formatDistance } from "date-fns";

export default function AdminPage() {
  const { toast } = useToast();
  const [tab, setTab] = useState<string>("contact");

  // Fetch contact submissions
  const { data: contactSubmissions = [], isLoading: loadingContacts } = useQuery<ContactSubmission[]>({
    queryKey: ["/api/admin/contact"],
    queryFn: getQueryFn<ContactSubmission[]>({ on401: "throw" }),
  });

  if (loadingContacts) {
    return (
      <div className="max-w-6xl mx-auto p-6">
        <h1 className="text-3xl font-bold mb-6">Admin Dashboard</h1>
        <p>Loading submissions...</p>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto p-6">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold">Admin Dashboard</h1>
      </div>

      <Tabs value={tab} onValueChange={setTab} className="w-full">
        <TabsList className="grid w-full grid-cols-1 mb-4">
          <TabsTrigger value="contact">Contact Submissions</TabsTrigger>
        </TabsList>

        <TabsContent value="contact">
          <Card>
            <CardHeader>
              <CardTitle>Contact Form Submissions</CardTitle>
            </CardHeader>
            <CardContent>
              {contactSubmissions.length === 0 ? (
                <p className="text-center py-8 text-muted-foreground">
                  No contact submissions yet.
                </p>
              ) : (
                <div className="space-y-4">
                  {contactSubmissions.map((submission: ContactSubmission) => (
                    <Card key={submission.id} className="overflow-hidden">
                      <CardContent className="p-4">
                        <div className="flex justify-between items-start mb-2">
                          <div>
                            <h3 className="font-bold">{submission.subject}</h3>
                            <p className="text-sm text-muted-foreground">
                              From: {submission.name} ({submission.email})
                            </p>
                          </div>
                          <p className="text-xs text-muted-foreground">
                            {submission.submittedAt ? 
                              formatDistance(new Date(submission.submittedAt), new Date(), { addSuffix: true }) : 
                              "Time not recorded"}
                          </p>
                        </div>
                        <Separator className="my-2" />
                        <p className="whitespace-pre-wrap">{submission.message}</p>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}