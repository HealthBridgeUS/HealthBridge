import { useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle, AlertDialogTrigger } from "@/components/ui/alert-dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { Textarea } from "@/components/ui/textarea";
import { ContactSubmission } from "@shared/schema";
import { getQueryFn, apiRequest } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";
import { formatDistance } from "date-fns";
import { useAdminAuth } from "@/hooks/useAdminAuth";
import { Trash2, Mail, CheckCircle, AlertCircle, Archive, RefreshCw } from "lucide-react";
import NotificationBadge from "@/components/NotificationBadge";

export default function AdminPage() {
  const { toast } = useToast();
  const [tab, setTab] = useState<string>("contact");
  const [password, setPassword] = useState("");
  const queryClient = useQueryClient();
  
  // Admin authentication
  const { isAuthenticated, isLoading: authLoading, login, logout } = useAdminAuth();

  // Fetch contact submissions
  const { data: contactSubmissions = [], isLoading: loadingContacts } = useQuery<ContactSubmission[]>({
    queryKey: ["/api/admin/contact"],
    queryFn: getQueryFn<ContactSubmission[]>({ on401: "throw" }),
    enabled: isAuthenticated,
  });

  // Delete contact submission mutation
  const deleteSubmission = useMutation({
    mutationFn: async (id: number) => {
      await apiRequest('DELETE', `/api/admin/contact/${id}`);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/admin/contact"] });
      toast({
        title: "Submission Deleted",
        description: "The contact submission has been removed.",
      });
    },
    onError: () => {
      toast({
        title: "Error",
        description: "Failed to delete the submission. Please try again.",
        variant: "destructive",
      });
    },
  });

  const handleLogin = () => {
    if (login(password)) {
      toast({
        title: "Welcome",
        description: "You are now logged in to the admin area.",
      });
    } else {
      toast({
        title: "Authentication Failed",
        description: "The password you entered is incorrect.",
        variant: "destructive",
      });
    }
    setPassword("");
  };

  const handleLogout = () => {
    logout();
    toast({
      title: "Logged Out",
      description: "You have been logged out of the admin area.",
    });
  };

  if (authLoading) {
    return (
      <div className="max-w-6xl mx-auto p-6">
        <h1 className="text-3xl font-bold mb-6">Admin Dashboard</h1>
        <p>Loading...</p>
      </div>
    );
  }

  if (!isAuthenticated) {
    return (
      <div className="max-w-md mx-auto mt-16 p-6">
        <Card>
          <CardHeader>
            <CardTitle className="text-center">Admin Login</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="password">Password</Label>
                <Input 
                  id="password" 
                  type="password" 
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && handleLogin()}
                  placeholder="Enter admin password" 
                />
              </div>
              <Button className="w-full" onClick={handleLogin}>Login</Button>
            </div>
          </CardContent>
        </Card>
      </div>
    );
  }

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
        <Button variant="outline" onClick={handleLogout}>Logout</Button>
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
                            <div className="flex items-center mt-1">
                              <p className="text-sm">
                                From: <span className="font-medium">{submission.name}</span>
                              </p>
                              <Button 
                                variant="link" 
                                className="text-sm p-0 h-auto ml-2 text-primary"
                                onClick={() => window.open(`mailto:${submission.email}?subject=Re: ${submission.subject}`, '_blank')}
                              >
                                <span className="font-medium underline">{submission.email}</span>
                              </Button>
                            </div>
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
                      <CardFooter className="bg-muted/30 py-2 px-4 flex justify-between">
                        <Button 
                          variant="outline" 
                          size="sm" 
                          className="text-primary" 
                          onClick={() => {
                            const emailBody = `
Hello ${submission.name},

Thank you for contacting us regarding "${submission.subject}".

[Your response here]

Best regards,
HealthBridge Team`;
                            window.open(`mailto:${submission.email}?subject=Re: ${submission.subject}&body=${encodeURIComponent(emailBody)}`, '_blank');
                          }}
                        >
                          Reply via Email
                        </Button>
                        <AlertDialog>
                          <AlertDialogTrigger asChild>
                            <Button variant="ghost" size="sm" className="text-destructive hover:text-destructive">
                              <Trash2 className="h-4 w-4 mr-1" />
                              Delete
                            </Button>
                          </AlertDialogTrigger>
                          <AlertDialogContent>
                            <AlertDialogHeader>
                              <AlertDialogTitle>Are you sure?</AlertDialogTitle>
                              <AlertDialogDescription>
                                This will permanently delete this contact submission. This action cannot be undone.
                              </AlertDialogDescription>
                            </AlertDialogHeader>
                            <AlertDialogFooter>
                              <AlertDialogCancel>Cancel</AlertDialogCancel>
                              <AlertDialogAction
                                onClick={() => deleteSubmission.mutate(submission.id)}
                                className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
                              >
                                Delete
                              </AlertDialogAction>
                            </AlertDialogFooter>
                          </AlertDialogContent>
                        </AlertDialog>
                      </CardFooter>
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