import { useState, useEffect, useMemo } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { Card, CardContent, CardHeader, CardTitle, CardFooter, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle, AlertDialogTrigger } from "@/components/ui/alert-dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { Textarea } from "@/components/ui/textarea";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { ContactSubmission, ClinicChange, PageView, Clinic, SiteMetric, Donation, NewsletterPost, InsertNewsletterPost, NewsletterSubscription } from "@shared/schema";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { getQueryFn, apiRequest } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";
import { formatDistance, format } from "date-fns";
import { useAdminAuth } from "@/hooks/useAdminAuth";
import { Trash2, Mail, CheckCircle, AlertCircle, Archive, RefreshCw, Lock, Unlock, BarChart4, Activity, Globe, Settings, Clock, Users, List, MapPin, ThumbsUp, ThumbsDown, Eye, MonitorSmartphone, ChevronDown, ChevronUp, DollarSign, CreditCard, Edit3, Plus, Send, FileText, ImagePlus, X } from "lucide-react";
import NotificationBadge from "@/components/NotificationBadge";
import { BarChart, PieChart, Cell, Bar, Pie, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from "recharts";
import { useTranslation } from "react-i18next";

// Metric display component
function MetricCard({ metricName, icon, title }: { metricName: string, icon: React.ReactNode, title: string }) {
  const { data: metric, isLoading } = useQuery({
    queryKey: [`/api/metrics/${metricName}`],
    queryFn: getQueryFn<SiteMetric>({ on401: "throw" }),
    enabled: true,
  });

  return (
    <div style={{ background: "rgba(250,246,241,0.72)", backdropFilter: "blur(24px)", border: "1px solid rgba(255,255,255,0.55)", borderRadius: 20, padding: "1.25rem 1.5rem", boxShadow: "0 4px 24px rgba(45,24,16,0.07)" }}>
      <p style={{ fontFamily: "'Sora', sans-serif", fontSize: "0.72rem", fontWeight: 600, letterSpacing: "0.1em", textTransform: "uppercase", color: "#8b7355", marginBottom: "0.5rem" }}>{title}</p>
      <div className="flex items-center justify-between">
        <div style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "2rem", fontWeight: 700, color: "#2d1810" }}>
          {isLoading ? "..." : metric?.metricValue ?? 0}
        </div>
        <div style={{ width: 36, height: 36, borderRadius: "50%", background: "rgba(200,149,108,0.15)", display: "flex", alignItems: "center", justifyContent: "center", color: "#c8956c" }}>
          {icon}
        </div>
      </div>
    </div>
  );
}

// Page Views Chart Component
function TopPagesChart() {
  const { data: topPages = [], isLoading } = useQuery({
    queryKey: ["/api/analytics/top-paths"],
    queryFn: getQueryFn<{path: string, count: number}[]>({ on401: "throw" }),
    enabled: true,
  });

  if (isLoading) {
    return <div className="h-[300px] flex items-center justify-center">Loading chart data...</div>;
  }

  const chartData = topPages.map(item => ({
    name: item.path === '/' ? 'Home' : item.path.replace('/', ''),
    value: item.count
  })).slice(0, 5);
  
  return (
    <div className="h-[300px]">
      {chartData.length > 0 ? (
        <ResponsiveContainer width="100%" height="100%">
          <BarChart
            data={chartData}
            margin={{ top: 5, right: 20, left: 0, bottom: 5 }}
          >
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="name" />
            <YAxis />
            <Tooltip />
            <Legend />
            <Bar dataKey="value" name="Views" fill="#c8956c" />
          </BarChart>
        </ResponsiveContainer>
      ) : (
        <div className="h-full flex items-center justify-center text-muted-foreground">
          No page view data available yet
        </div>
      )}
    </div>
  );
}

// Device Usage Chart
function DeviceChart() {
  const { data: deviceStats = [], isLoading } = useQuery({
    queryKey: ["/api/analytics/devices"],
    queryFn: getQueryFn<{deviceType: string, count: number}[]>({ on401: "throw" }),
    enabled: true,
  });
  
  const COLORS = ['#c8956c', '#5c3d2e', '#8b7355', '#e0b08a'];
  
  if (isLoading) {
    return <div className="h-[300px] flex items-center justify-center">Loading chart data...</div>;
  }
  
  const chartData = deviceStats.map(item => ({
    name: item.deviceType || 'Unknown',
    value: item.count
  }));
  
  return (
    <div className="h-[300px]">
      {chartData.length > 0 ? (
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={chartData}
              cx="50%"
              cy="50%"
              labelLine={true}
              label={({ name, percent }) => `${name}: ${(percent * 100).toFixed(0)}%`}
              outerRadius={80}
              fill="#8884d8"
              dataKey="value"
            >
              {chartData.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
              ))}
            </Pie>
            <Tooltip />
            <Legend />
          </PieChart>
        </ResponsiveContainer>
      ) : (
        <div className="h-full flex items-center justify-center text-muted-foreground">
          No device data available yet
        </div>
      )}
    </div>
  );
}

// Recent Page Views Table
function RecentPageViews() {
  const { data: pageViews = [], isLoading } = useQuery({
    queryKey: ["/api/analytics/page-views"],
    queryFn: getQueryFn<PageView[]>({ on401: "throw" }),
    enabled: true,
  });
  
  if (isLoading) {
    return <div className="py-4 text-center">Loading recent page views...</div>;
  }
  
  return (
    <div className="overflow-x-auto">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Path</TableHead>
            <TableHead>Browser</TableHead>
            <TableHead>Device</TableHead>
            <TableHead>Referrer</TableHead>
            <TableHead>Time</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {pageViews.length === 0 ? (
            <TableRow>
              <TableCell colSpan={5} className="text-center h-32">No page views recorded yet</TableCell>
            </TableRow>
          ) : (
            pageViews.map((view) => (
              <TableRow key={view.id}>
                <TableCell className="font-medium">{view.path}</TableCell>
                <TableCell>{view.browser || 'Unknown'}</TableCell>
                <TableCell>{view.deviceType || 'Unknown'}</TableCell>
                <TableCell className="max-w-[200px] truncate">{view.referrer || 'Direct'}</TableCell>
                <TableCell>{view.timestamp ? format(new Date(view.timestamp), 'MMM d, h:mm a') : 'Unknown'}</TableCell>
              </TableRow>
            ))
          )}
        </TableBody>
      </Table>
    </div>
  );
}

// Clinic Change Item component
function ClinicChangeItem({ change, onReview }: { 
  change: ClinicChange, 
  onReview: (id: number, approve: boolean) => void 
}) {
  const [expanded, setExpanded] = useState(false);
  
  const getChangeTypeLabel = (type: string) => {
    switch (type) {
      case 'update': return 'Update';
      case 'add': return 'New Field';
      case 'remove': return 'Remove Field';
      case 'verification': return 'Verification';
      default: return type;
    }
  };
  
  return (
    <Card key={change.id} className="overflow-hidden">
      <CardContent className="p-4">
        <div 
          className="flex justify-between items-center cursor-pointer" 
          onClick={() => setExpanded(!expanded)}
        >
          <div>
            <div className="flex items-center gap-2">
              <Badge variant="outline" className="bg-blue-50 text-blue-600 hover:bg-blue-50">
                {getChangeTypeLabel(change.changeType)}
              </Badge>
              <h3 className="font-medium">
                {change.fieldName}
              </h3>
            </div>
            <p className="text-sm text-muted-foreground mt-1">
              Submitted by {change.submittedBy} • {change.submittedAt ? 
                formatDistance(new Date(change.submittedAt), new Date(), { addSuffix: true }) : 
                "Time not recorded"}
            </p>
          </div>
          <div>
            {expanded ? 
              <ChevronUp className="h-5 w-5 text-muted-foreground" /> : 
              <ChevronDown className="h-5 w-5 text-muted-foreground" />}
          </div>
        </div>
        
        {expanded && (
          <div className="mt-4">
            <Separator className="my-2" />
            
            <div className="grid grid-cols-2 gap-4 mb-4">
              <div>
                <h4 className="text-sm font-medium mb-2">Current Value</h4>
                <div className="p-3 rounded bg-muted/30 text-sm overflow-auto max-h-[200px]">
                  <pre className="whitespace-pre-wrap">
                    {change.oldValue ? 
                      JSON.stringify(change.oldValue, null, 2) : 
                      "None (New Field)"}
                  </pre>
                </div>
              </div>
              <div>
                <h4 className="text-sm font-medium mb-2">Proposed Change</h4>
                <div className="p-3 rounded bg-muted/30 text-sm overflow-auto max-h-[200px]">
                  <pre className="whitespace-pre-wrap">
                    {JSON.stringify(change.newValue, null, 2)}
                  </pre>
                </div>
              </div>
            </div>
            
            <div className="flex justify-end gap-2 mt-4">
              <Button 
                variant="destructive" 
                size="sm"
                onClick={() => onReview(change.id, false)}
              >
                <ThumbsDown className="h-4 w-4 mr-1" />
                Reject
              </Button>
              <Button 
                size="sm"
                onClick={() => onReview(change.id, true)}
              >
                <ThumbsUp className="h-4 w-4 mr-1" />
                Approve
              </Button>
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
}

// Clinic Changes Review Component
function ClinicChangesReview() {
  const { toast } = useToast();
  const queryClient = useQueryClient();
  
  const { data: changes = [], isLoading } = useQuery({
    queryKey: ["/api/admin/clinic-changes"],
    queryFn: getQueryFn<ClinicChange[]>({ on401: "throw" }),
    enabled: true,
  });
  
  const reviewChange = useMutation({
    mutationFn: async ({ id, approve, notes }: { id: number, approve: boolean, notes?: string }) => {
      await apiRequest('POST', `/api/admin/clinic-changes/${id}/review`, {
        approve,
        reviewedBy: 'Admin',
        notes
      });
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/admin/clinic-changes"] });
      toast({
        title: "Change Reviewed",
        description: "The clinic change has been processed.",
      });
    },
    onError: () => {
      toast({
        title: "Error",
        description: "Failed to process the clinic change. Please try again.",
        variant: "destructive",
      });
    },
  });
  
  const handleReview = (id: number, approve: boolean) => {
    reviewChange.mutate({ id, approve });
  };
  
  if (isLoading) {
    return <div className="py-8 text-center">Loading change requests...</div>;
  }
  
  const pendingChanges = changes.filter(change => change.status === 'pending');
  
  return (
    <div className="space-y-4">
      {pendingChanges.length === 0 ? (
        <div className="text-center py-8 text-muted-foreground">
          No pending clinic changes to review.
        </div>
      ) : (
        pendingChanges.map((change) => (
          <ClinicChangeItem 
            key={change.id} 
            change={change} 
            onReview={handleReview} 
          />
        ))
      )}
    </div>
  );
}

// Locked Clinic Item
function LockedClinicItem({ clinic, onUnlock }: { 
  clinic: Clinic, 
  onUnlock: (id: number) => void 
}) {
  return (
    <Card key={clinic.id} className="overflow-hidden">
      <CardContent className="p-4">
        <div className="flex justify-between items-start">
          <div>
            <h3 className="font-medium">{clinic.name}</h3>
            <div className="flex items-center mt-1">
              <Badge variant="outline" className="bg-red-50 text-red-600 hover:bg-red-50">
                <Lock className="h-3 w-3 mr-1" /> Locked
              </Badge>
              <p className="text-sm ml-2">
                by <span className="font-medium">{clinic.lockedBy}</span>
              </p>
            </div>
            <p className="text-sm text-muted-foreground mt-1">
              {clinic.lockedReason || "No reason provided"}
            </p>
            {clinic.lockedAt && (
              <p className="text-xs text-muted-foreground mt-1">
                Locked {formatDistance(new Date(clinic.lockedAt), new Date(), { addSuffix: true })}
              </p>
            )}
          </div>
          
          <Button 
            variant="outline" 
            size="sm"
            className="text-red-500"
            onClick={() => onUnlock(clinic.id)}
          >
            <Unlock className="h-4 w-4 mr-1" />
            Unlock
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}

// Locked Clinics List
function LockedClinicsList() {
  const { toast } = useToast();
  const queryClient = useQueryClient();
  const [lockReason, setLockReason] = useState("");
  const [showLockAllDialog, setShowLockAllDialog] = useState(false);
  
  const { data: clinics = [], isLoading } = useQuery({
    queryKey: ["/api/clinics/locked"],
    queryFn: getQueryFn<Clinic[]>({ on401: "throw" }),
    enabled: true,
  });
  
  const unlockClinic = useMutation({
    mutationFn: async (id: number) => {
      await apiRequest('POST', `/api/clinics/${id}/unlock`);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/clinics/locked"] });
      toast({
        title: "Clinic Unlocked",
        description: "The clinic has been unlocked successfully.",
      });
    },
    onError: () => {
      toast({
        title: "Error",
        description: "Failed to unlock the clinic. Please try again.",
        variant: "destructive",
      });
    },
  });
  
  const lockAllClinics = useMutation({
    mutationFn: async (reason: string) => {
      const response = await apiRequest('POST', `/api/clinics/lock-all`, {
        lockedBy: "Admin",
        reason: reason || "Administrative lock"
      });
      return await response.json();
    },
    onSuccess: (data: any) => {
      queryClient.invalidateQueries({ queryKey: ["/api/clinics/locked"] });
      toast({
        title: "Clinics Locked",
        description: `Successfully locked ${data.count || 0} clinics.`,
      });
      setLockReason("");
      setShowLockAllDialog(false);
    },
    onError: () => {
      toast({
        title: "Error",
        description: "Failed to lock clinics. Please try again.",
        variant: "destructive",
      });
    },
  });
  
  const handleUnlock = (id: number) => {
    unlockClinic.mutate(id);
  };
  
  const handleLockAll = () => {
    lockAllClinics.mutate(lockReason);
  };
  
  if (isLoading) {
    return <div className="py-8 text-center">Loading locked clinics...</div>;
  }
  
  return (
    <div className="space-y-4">
      <div className="flex justify-between items-center mb-4">
        <h3 className="text-lg font-medium">Locked Clinics</h3>
        <AlertDialog open={showLockAllDialog} onOpenChange={setShowLockAllDialog}>
          <AlertDialogTrigger asChild>
            <Button 
              variant="destructive" 
              className="flex items-center gap-2"
              disabled={lockAllClinics.isPending}
            >
              <Lock className="h-4 w-4" />
              Lock All Clinics
            </Button>
          </AlertDialogTrigger>
          <AlertDialogContent>
            <AlertDialogHeader>
              <AlertDialogTitle>Lock All Unlocked Clinics</AlertDialogTitle>
              <AlertDialogDescription>
                This will lock all currently unlocked clinics. This action prevents users from making 
                changes to these clinics until they are unlocked again.
              </AlertDialogDescription>
            </AlertDialogHeader>
            <div className="py-4">
              <Label htmlFor="lockReason">Reason for locking (optional)</Label>
              <Textarea 
                id="lockReason"
                placeholder="Enter a reason for locking all clinics"
                value={lockReason}
                onChange={(e) => setLockReason(e.target.value)}
                className="mt-2"
              />
            </div>
            <AlertDialogFooter>
              <AlertDialogCancel>Cancel</AlertDialogCancel>
              <AlertDialogAction 
                onClick={(e) => {
                  e.preventDefault();
                  handleLockAll();
                }}
                disabled={lockAllClinics.isPending}
              >
                {lockAllClinics.isPending ? "Locking..." : "Lock All Clinics"}
              </AlertDialogAction>
            </AlertDialogFooter>
          </AlertDialogContent>
        </AlertDialog>
      </div>
      
      {clinics.length === 0 ? (
        <div className="text-center py-8 text-muted-foreground">
          No locked clinics at the moment.
        </div>
      ) : (
        clinics.map((clinic) => (
          <LockedClinicItem
            key={clinic.id}
            clinic={clinic}
            onUnlock={handleUnlock}
          />
        ))
      )}
    </div>
  );
}

// Contact Submission Item Component
function ContactSubmissionItem({ 
  submission, 
  onStatusUpdate,
  onRespond,
  onDelete,
}: { 
  submission: ContactSubmission;
  onStatusUpdate: (id: number, status: string) => void;
  onRespond: (id: number, message: string) => void;
  onDelete: (id: number) => void;
}) {
  const [isReplying, setIsReplying] = useState(false);
  const [responseText, setResponseText] = useState('');
  const { toast } = useToast();
  
  const getStatusBadge = () => {
    switch (submission.status) {
      case 'new':
        return <Badge className="bg-blue-500">New</Badge>;
      case 'read':
        return <Badge variant="outline" className="text-amber-500 border-amber-500">Read</Badge>;
      case 'replied':
        return <Badge variant="outline" className="text-green-500 border-green-500">Replied</Badge>;
      case 'archived':
        return <Badge variant="outline" className="text-gray-500 border-gray-500">Archived</Badge>;
      default:
        return null;
    }
  };
  
  const handleSubmitResponse = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (responseText.trim() === '') {
      toast({
        title: "Empty Response",
        description: "Please enter a response message.",
        variant: "destructive"
      });
      return;
    }
    
    onRespond(submission.id, responseText);
    setIsReplying(false);
    setResponseText('');
  };
  
  return (
    <Card key={submission.id} className="overflow-hidden">
      <CardContent className="p-4">
        <div className="flex justify-between items-start mb-2">
          <div>
            <div className="flex items-center gap-2">
              <h3 className="font-bold">{submission.subject}</h3>
              {getStatusBadge()}
            </div>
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
        
        {submission.responseMessage && (
          <div className="mt-4 border-l-4 border-primary pl-4 py-2 bg-muted/30 rounded">
            <p className="text-sm font-medium mb-1">Your response:</p>
            <p className="whitespace-pre-wrap">{submission.responseMessage}</p>
            <p className="text-xs text-muted-foreground mt-1">
              {submission.respondedAt ? 
                formatDistance(new Date(submission.respondedAt), new Date(), { addSuffix: true }) : 
                ""}
            </p>
          </div>
        )}
        
        {isReplying && (
          <div className="mt-4">
            <form onSubmit={handleSubmitResponse}>
              <Textarea
                placeholder="Type your response here..."
                className="min-h-[120px] mb-2"
                value={responseText}
                onChange={(e) => setResponseText(e.target.value)}
              />
              <div className="flex justify-end gap-2">
                <Button 
                  type="button" 
                  variant="outline" 
                  size="sm"
                  onClick={() => setIsReplying(false)}
                >
                  Cancel
                </Button>
                <Button 
                  type="submit" 
                  size="sm"
                >
                  Send Response
                </Button>
              </div>
            </form>
          </div>
        )}
      </CardContent>
      <CardFooter className="bg-muted/30 py-2 px-4 flex justify-between flex-wrap gap-2">
        <div className="flex gap-2">
          {submission.status === 'new' && (
            <Button 
              variant="outline" 
              size="sm"
              onClick={() => onStatusUpdate(submission.id, 'read')}
            >
              <CheckCircle className="h-4 w-4 mr-1" />
              Mark as Read
            </Button>
          )}
          
          {!isReplying && submission.status !== 'replied' && (
            <Button 
              variant="outline" 
              size="sm" 
              className="text-primary"
              onClick={() => {
                if (submission.status === 'new') {
                  onStatusUpdate(submission.id, 'read');
                }
                setIsReplying(true);
              }}
            >
              <Mail className="h-4 w-4 mr-1" />
              {submission.responseMessage ? "Update Response" : "Respond"}
            </Button>
          )}
          
          <Button 
            variant="outline" 
            size="sm" 
            className="text-amber-500" 
            onClick={() => {
              const emailBody = `
Hello ${submission.name},

Thank you for contacting us regarding "${submission.subject}".

${submission.responseMessage ? submission.responseMessage : "[Your response here]"}

Best regards,
HealthBridge Team`;
              window.open(`mailto:${submission.email}?subject=Re: ${submission.subject}&body=${encodeURIComponent(emailBody)}`, '_blank');
            }}
          >
            <Mail className="h-4 w-4 mr-1" />
            Email
          </Button>
          
          {submission.status !== 'archived' && (
            <Button 
              variant="outline" 
              size="sm"
              className="text-gray-500"
              onClick={() => onStatusUpdate(submission.id, 'archived')}
            >
              <Archive className="h-4 w-4 mr-1" />
              Archive
            </Button>
          )}
        </div>
        
        <AlertDialog>
          <AlertDialogTrigger asChild>
            <Button variant="outline" size="sm" className="text-red-500">
              <Trash2 className="h-4 w-4 mr-1" />
              Delete
            </Button>
          </AlertDialogTrigger>
          <AlertDialogContent>
            <AlertDialogHeader>
              <AlertDialogTitle>Are you sure?</AlertDialogTitle>
              <AlertDialogDescription>
                This action cannot be undone. This will permanently delete this contact submission.
              </AlertDialogDescription>
            </AlertDialogHeader>
            <AlertDialogFooter>
              <AlertDialogCancel>Cancel</AlertDialogCancel>
              <AlertDialogAction 
                className="bg-red-500 hover:bg-red-600" 
                onClick={() => onDelete(submission.id)}
              >
                Delete
              </AlertDialogAction>
            </AlertDialogFooter>
          </AlertDialogContent>
        </AlertDialog>
      </CardFooter>
    </Card>
  );
}

// Contact Form Tab
function ContactSubmissionsTab() {
  const { toast } = useToast();
  const queryClient = useQueryClient();
  
  const { data: contactSubmissions = [], isLoading } = useQuery<ContactSubmission[]>({
    queryKey: ["/api/admin/contact"],
    queryFn: getQueryFn<ContactSubmission[]>({ on401: "throw" }),
    enabled: true,
  });
  
  // Get the current status of contact submissions
  const { data: submissionsStatus, isLoading: statusLoading, isError: statusError } = useQuery({
    queryKey: ["/api/admin/contact/submissions-status"],
    queryFn: getQueryFn({ on401: "throw" }),
    enabled: true,
    retry: 1,
    refetchOnWindowFocus: false,
  });
  
  const deleteSubmission = useMutation({
    mutationFn: async (id: number) => {
      await apiRequest('DELETE', `/api/admin/contact/${id}`);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/admin/contact"] });
      queryClient.invalidateQueries({ queryKey: ["/api/admin/contact/count"] });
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
  
  const updateSubmissionStatus = useMutation({
    mutationFn: async ({ id, status }: { id: number; status: string }) => {
      await apiRequest('PATCH', `/api/admin/contact/${id}/status`, { status });
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/admin/contact"] });
      queryClient.invalidateQueries({ queryKey: ["/api/admin/contact/count"] });
      toast({
        title: "Status Updated",
        description: "The submission status has been updated.",
      });
    },
    onError: () => {
      toast({
        title: "Error",
        description: "Failed to update the submission status. Please try again.",
        variant: "destructive",
      });
    },
  });
  
  const respondToSubmission = useMutation({
    mutationFn: async ({ id, responseMessage }: { id: number; responseMessage: string }) => {
      await apiRequest('POST', `/api/admin/contact/${id}/respond`, { responseMessage });
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/admin/contact"] });
      queryClient.invalidateQueries({ queryKey: ["/api/admin/contact/count"] });
      toast({
        title: "Response Sent",
        description: "Your response has been saved and marked as replied.",
      });
    },
    onError: () => {
      toast({
        title: "Error",
        description: "Failed to send the response. Please try again.",
        variant: "destructive",
      });
    },
  });
  
  // Mutation to toggle contact submissions
  const toggleSubmissions = useMutation({
    mutationFn: async (enabled: boolean) => {
      await apiRequest('POST', '/api/admin/contact/toggle-submissions', { 
        enabled,
        updatedBy: 'Admin'
      });
    },
    onSuccess: (_, enabled) => {
      queryClient.invalidateQueries({ queryKey: ["/api/admin/contact/submissions-status"] });
      toast({
        title: enabled ? "Submissions Enabled" : "Submissions Disabled",
        description: enabled 
          ? "Customer service submissions are now enabled." 
          : "Customer service submissions have been disabled.",
        variant: enabled ? "default" : "destructive",
      });
    },
    onError: () => {
      toast({
        title: "Error",
        description: "Failed to update submissions status. Please try again.",
        variant: "destructive",
      });
    },
  });
  
  const handleStatusUpdate = (id: number, status: string) => {
    updateSubmissionStatus.mutate({ id, status });
  };
  
  const handleRespond = (id: number, message: string) => {
    respondToSubmission.mutate({ id, responseMessage: message });
  };
  
  const handleDelete = (id: number) => {
    deleteSubmission.mutate(id);
  };
  
  if (isLoading) {
    return <div className="py-8 text-center">Loading submissions...</div>;
  }
  
  // Function to handle toggling submissions
  const handleToggleSubmissions = () => {
    // If status is available, toggle it. Otherwise set it to true as default
    const newStatus = submissionsStatus?.enabled !== undefined ? !submissionsStatus.enabled : true;
    toggleSubmissions.mutate(newStatus);
  };

  return (
    <Card>
      <CardHeader className="flex flex-row justify-between items-center">
        <div>
          <CardTitle>Contact Form Submissions</CardTitle>
          <CardDescription>
            Manage customer service requests
          </CardDescription>
        </div>
        <div className="flex items-center gap-2">
          {statusLoading ? (
            <div className="text-sm text-muted-foreground">Loading...</div>
          ) : statusError ? (
            <>
              <div className="text-sm text-amber-600">
                Status unavailable
              </div>
              <Button
                variant="outline"
                onClick={() => {
                  // Create default setting if it doesn't exist
                  toggleSubmissions.mutate(true);
                }}
                disabled={toggleSubmissions.isPending}
                size="sm"
                className="flex items-center gap-1"
              >
                {toggleSubmissions.isPending ? (
                  <RefreshCw className="h-3 w-3 animate-spin" />
                ) : (
                  <CheckCircle className="h-3 w-3" />
                )}
                Initialize Settings
              </Button>
            </>
          ) : (
            <>
              <div className={`text-sm ${submissionsStatus?.enabled ? 'text-green-600' : 'text-red-600'}`}>
                {submissionsStatus?.enabled ? 'Submissions Enabled' : 'Submissions Disabled'}
              </div>
              <Button
                variant={submissionsStatus?.enabled ? "destructive" : "default"}
                onClick={handleToggleSubmissions}
                disabled={toggleSubmissions.isPending}
                size="sm"
                className="flex items-center gap-1"
              >
                {toggleSubmissions.isPending ? (
                  <RefreshCw className="h-3 w-3 animate-spin" />
                ) : submissionsStatus?.enabled ? (
                  <AlertCircle className="h-3 w-3" />
                ) : (
                  <CheckCircle className="h-3 w-3" />
                )}
                {submissionsStatus?.enabled ? 'Disable Submissions' : 'Enable Submissions'}
              </Button>
            </>
          )}
        </div>
      </CardHeader>
      <CardContent>
        {contactSubmissions.length === 0 ? (
          <p className="text-center py-8 text-muted-foreground">
            No contact submissions yet.
          </p>
        ) : (
          <div className="space-y-4">
            {contactSubmissions.map((submission) => (
              <ContactSubmissionItem 
                key={submission.id} 
                submission={submission}
                onStatusUpdate={handleStatusUpdate}
                onRespond={handleRespond}
                onDelete={handleDelete}
              />
            ))}
          </div>
        )}
      </CardContent>
    </Card>
  );
}

// Analytics Dashboard Tab
function AnalyticsTab() {
  return (
    <>
      <div className="grid grid-cols-4 gap-4 mb-4">
        <MetricCard
          metricName="total_visits"
          title="Total Visits"
          icon={<Eye className="h-4 w-4 text-muted-foreground" />}
        />
        <MetricCard
          metricName="unique_pages_viewed"
          title="Unique Pages Viewed"
          icon={<Globe className="h-4 w-4 text-muted-foreground" />}
        />
        <MetricCard
          metricName="total_page_views"
          title="Total Page Views"
          icon={<BarChart4 className="h-4 w-4 text-muted-foreground" />}
        />
        <MetricCard
          metricName="total_contact_forms"
          title="Contact Submissions"
          icon={<Mail className="h-4 w-4 text-muted-foreground" />}
        />
      </div>
      
      <div className="grid grid-cols-2 gap-4 mb-4">
        <Card className="col-span-1">
          <CardHeader>
            <CardTitle>Most Visited Pages</CardTitle>
            <CardDescription>Top pages by visit count</CardDescription>
          </CardHeader>
          <CardContent>
            <TopPagesChart />
          </CardContent>
        </Card>
        
        <Card className="col-span-1">
          <CardHeader>
            <CardTitle>Device Usage</CardTitle>
            <CardDescription>Visitors by device type</CardDescription>
          </CardHeader>
          <CardContent>
            <DeviceChart />
          </CardContent>
        </Card>
      </div>
      
      <Card>
        <CardHeader>
          <CardTitle>Recent Page Views</CardTitle>
          <CardDescription>Latest visitor activity</CardDescription>
        </CardHeader>
        <CardContent>
          <RecentPageViews />
        </CardContent>
      </Card>
    </>
  );
}

// Clinic Moderation Tab
function ModerationTab() {
  return (
    <div className="flex gap-6">
      <Card className="flex-1">
        <CardHeader>
          <CardTitle>Clinic Change Requests</CardTitle>
          <CardDescription>Review and approve submitted changes to clinic data</CardDescription>
        </CardHeader>
        <CardContent>
          <ClinicChangesReview />
        </CardContent>
      </Card>
      
      <Card className="flex-1">
        <CardHeader>
          <CardTitle>Locked Clinics</CardTitle>
          <CardDescription>Currently locked clinics requiring attention</CardDescription>
        </CardHeader>
        <CardContent>
          <LockedClinicsList />
        </CardContent>
      </Card>
    </div>
  );
}

// Donations tracking tab
function DonationsTab() {
  const { toast } = useToast();
  const { data: donations = [], isLoading, refetch } = useQuery({
    queryKey: ['/api/admin/donations'],
    queryFn: async () => {
      const response = await apiRequest('GET', '/api/admin/donations?password=Healthbridge2025', {});
      return response;
    },
    onError: (error) => {
      console.error('Failed to fetch donations:', error);
      toast({
        title: 'Error',
        description: 'Failed to load donation data',
        variant: 'destructive'
      });
    }
  });

  // Update donation status
  const updateStatusMutation = useMutation({
    mutationFn: async ({ id, status }: { id: number, status: string }) => {
      return apiRequest('PATCH', `/api/admin/donations/${id}/status`, {
        status: status,
        password: 'Healthbridge2025'
      });
    },
    onSuccess: () => {
      toast({
        title: 'Status Updated',
        description: 'Donation status has been updated successfully.'
      });
      refetch(); // Refresh data after successful update
    },
    onError: (error) => {
      console.error('Failed to update donation status:', error);
      toast({
        title: 'Update Failed',
        description: 'Could not update donation status.',
        variant: 'destructive'
      });
    }
  });
  
  const updateDonationStatus = (id: number, newStatus: string) => {
    updateStatusMutation.mutate({ id, status: newStatus });
  };

  // Calculate statistics
  const totalDonations = donations.length;
  const completedDonations = donations.filter(d => d.status === 'completed').length;
  const totalAmount = donations
    .filter(d => d.status === 'completed')
    .reduce((sum, d) => {
      const amount = parseFloat(d.amount);
      return isNaN(amount) ? sum : sum + amount;
    }, 0)
    .toFixed(2);

  // Generate data for status chart
  const statusData = useMemo(() => {
    const statusCounts: Record<string, number> = {};
    donations.forEach(donation => {
      statusCounts[donation.status] = (statusCounts[donation.status] || 0) + 1;
    });
    
    return Object.entries(statusCounts).map(([status, count]) => ({
      name: status.charAt(0).toUpperCase() + status.slice(1),
      value: count
    }));
  }, [donations]);

  const COLORS = ['#0088FE', '#00C49F', '#FFBB28', '#FF8042', '#8884d8'];

  if (isLoading) {
    return <div className="flex justify-center p-8"><span className="loading loading-spinner loading-lg"></span></div>;
  }

  return (
    <div className="space-y-8">
      {/* Donation Statistics */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Total Donations</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-center">
              <DollarSign className="h-6 w-6 text-primary mr-2" />
              <div className="text-2xl font-bold">{totalDonations}</div>
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Completed Donations</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-center">
              <CheckCircle className="h-6 w-6 text-green-500 mr-2" />
              <div className="text-2xl font-bold">{completedDonations}</div>
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Total Amount</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-center">
              <CreditCard className="h-6 w-6 text-blue-500 mr-2" />
              <div className="text-2xl font-bold">${totalAmount}</div>
            </div>
          </CardContent>
        </Card>
      </div>
      
      {/* Charts and Recent Donations */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>Donation Status</CardTitle>
          </CardHeader>
          <CardContent className="h-72">
            {statusData.length > 0 ? (
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={statusData}
                    cx="50%"
                    cy="50%"
                    labelLine={false}
                    label={({ name, percent }) => `${name}: ${(percent * 100).toFixed(0)}%`}
                    outerRadius={80}
                    fill="#8884d8"
                    dataKey="value"
                  >
                    {statusData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip />
                  <Legend />
                </PieChart>
              </ResponsiveContainer>
            ) : (
              <div className="flex items-center justify-center h-full">
                <p className="text-muted-foreground">No donation data available</p>
              </div>
            )}
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader>
            <CardTitle>Recent Donations</CardTitle>
          </CardHeader>
          <CardContent>
            {donations.length === 0 ? (
              <p className="text-center py-4 text-muted-foreground">No donations recorded yet.</p>
            ) : (
              <div className="space-y-4">
                {donations.slice(0, 5).map((donation) => (
                  <div key={donation.id} className="flex items-center justify-between border-b pb-2">
                    <div>
                      <p className="font-medium">{donation.fullName}</p>
                      <p className="text-sm text-muted-foreground">{donation.email}</p>
                      <p className="text-sm">
                        {format(new Date(donation.createdAt), 'MMM d, yyyy')}
                      </p>
                    </div>
                    <div className="text-right">
                      <p className="font-bold">${donation.amount}</p>
                      <Badge 
                        variant={donation.status === 'completed' ? 'default' : donation.status === 'attempted' ? 'outline' : 'destructive'}>
                        {donation.status}
                      </Badge>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>
      </div>
      
      {/* All Donations Table */}
      <Card>
        <CardHeader>
          <CardTitle>All Donations</CardTitle>
        </CardHeader>
        <CardContent>
          {donations.length === 0 ? (
            <p className="text-center py-8 text-muted-foreground">No donations recorded yet.</p>
          ) : (
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>ID</TableHead>
                  <TableHead>Name</TableHead>
                  <TableHead>Email</TableHead>
                  <TableHead>Amount</TableHead>
                  <TableHead>Date</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {donations.map((donation) => (
                  <TableRow key={donation.id}>
                    <TableCell>{donation.id}</TableCell>
                    <TableCell>{donation.fullName}</TableCell>
                    <TableCell>{donation.email}</TableCell>
                    <TableCell>${donation.amount}</TableCell>
                    <TableCell>{format(new Date(donation.createdAt), 'MMM d, yyyy')}</TableCell>
                    <TableCell>
                      <Badge 
                        variant={donation.status === 'completed' ? 'default' : donation.status === 'attempted' ? 'outline' : 'destructive'}>
                        {donation.status}
                      </Badge>
                    </TableCell>
                    <TableCell>
                      <div className="flex space-x-2">
                        {donation.status !== 'completed' && (
                          <Button 
                            size="sm" 
                            variant="outline"
                            onClick={() => updateDonationStatus(donation.id, 'completed')}
                          >
                            <CheckCircle className="h-3 w-3 mr-1" /> Mark Completed
                          </Button>
                        )}
                        {donation.status !== 'cancelled' && (
                          <Button 
                            size="sm" 
                            variant="outline" 
                            className="text-destructive"
                            onClick={() => updateDonationStatus(donation.id, 'cancelled')}
                          >
                            <AlertCircle className="h-3 w-3 mr-1" /> Cancel
                          </Button>
                        )}
                      </div>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          )}
        </CardContent>
      </Card>
    </div>
  );
}

// Newsletter Subscribers Tab
function NewsletterSubscribersTab() {
  const { t } = useTranslation();
  const { toast } = useToast();
  const queryClient = useQueryClient();

  const { data: subscribers = [], isLoading } = useQuery({
    queryKey: ["/api/admin/newsletter/subscribers"],
    queryFn: getQueryFn<NewsletterSubscription[]>({ on401: "throw" }),
  });

  const updateStatus = useMutation({
    mutationFn: async ({ id, status }: { id: number; status: string }) => {
      return apiRequest('PATCH', `/api/admin/newsletter/subscribers/${id}/status`, { status });
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/admin/newsletter/subscribers"] });
      queryClient.invalidateQueries({ queryKey: ["/api/admin/newsletter/subscribers/count"] });
      toast({
        title: t("Status") + " Updated",
        description: "Subscriber status has been updated successfully.",
      });
    },
    onError: () => {
      toast({
        title: t("Error"),
        description: "Failed to update subscriber status.",
        variant: "destructive",
      });
    },
  });

  const deleteSubscriber = useMutation({
    mutationFn: async (id: number) => {
      return apiRequest('DELETE', `/api/admin/newsletter/subscribers/${id}`, {});
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/admin/newsletter/subscribers"] });
      queryClient.invalidateQueries({ queryKey: ["/api/admin/newsletter/subscribers/count"] });
      toast({
        title: "Subscriber Deleted",
        description: "Subscriber has been removed successfully.",
      });
    },
    onError: () => {
      toast({
        title: t("Error"),
        description: "Failed to delete subscriber.",
        variant: "destructive",
      });
    },
  });

  if (isLoading) {
    return <div className="flex justify-center p-8"><span className="loading loading-spinner loading-lg"></span></div>;
  }

  const activeCount = subscribers.filter(s => s.status === 'active').length;
  const unsubscribedCount = subscribers.filter(s => s.status === 'unsubscribed').length;

  return (
    <div className="space-y-6">
      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">{t("Total Subscribers")}</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{subscribers.length}</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">{t("Active")}</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-green-600">{activeCount}</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">{t("Unsubscribed")}</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-gray-500">{unsubscribedCount}</div>
          </CardContent>
        </Card>
      </div>

      {/* Subscribers List */}
      <Card>
        <CardHeader>
          <CardTitle>{t("Subscribers")} ({subscribers.length})</CardTitle>
        </CardHeader>
        <CardContent>
          {subscribers.length === 0 ? (
            <div className="py-8 text-center text-muted-foreground">
              <Mail className="h-12 w-12 mx-auto mb-4 opacity-50" />
              <p>{t("No subscribers yet.")}</p>
            </div>
          ) : (
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>{t("Name")}</TableHead>
                  <TableHead>{t("Email")}</TableHead>
                  <TableHead>{t("Preferences")}</TableHead>
                  <TableHead>{t("Subscribed")}</TableHead>
                  <TableHead>{t("Status")}</TableHead>
                  <TableHead>{t("Actions")}</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {subscribers.map((subscriber) => (
                  <TableRow key={subscriber.id} data-testid={`row-subscriber-${subscriber.id}`}>
                    <TableCell data-testid={`text-subscriber-name-${subscriber.id}`}>
                      {subscriber.fullName}
                    </TableCell>
                    <TableCell data-testid={`text-subscriber-email-${subscriber.id}`}>
                      {subscriber.email}
                    </TableCell>
                    <TableCell>
                      <Badge variant="outline">{subscriber.preferences || t('All Updates')}</Badge>
                    </TableCell>
                    <TableCell>
                      {format(new Date(subscriber.subscribedAt), 'PPP')}
                    </TableCell>
                    <TableCell>
                      <Badge variant={
                        subscriber.status === 'active' ? 'default' :
                        subscriber.status === 'unsubscribed' ? 'secondary' :
                        'destructive'
                      }>
                        {subscriber.status}
                      </Badge>
                    </TableCell>
                    <TableCell>
                      <div className="flex gap-2">
                        {subscriber.status === 'active' && (
                          <Button
                            size="sm"
                            variant="outline"
                            onClick={() => updateStatus.mutate({ id: subscriber.id, status: 'unsubscribed' })}
                            disabled={updateStatus.isPending}
                            data-testid={`button-unsubscribe-${subscriber.id}`}
                          >
                            {t("Unsubscribe")}
                          </Button>
                        )}
                        {subscriber.status === 'unsubscribed' && (
                          <Button
                            size="sm"
                            variant="outline"
                            onClick={() => updateStatus.mutate({ id: subscriber.id, status: 'active' })}
                            disabled={updateStatus.isPending}
                            data-testid={`button-resubscribe-${subscriber.id}`}
                          >
                            {t("Reactivate")}
                          </Button>
                        )}
                        <AlertDialog>
                          <AlertDialogTrigger asChild>
                            <Button 
                              size="sm" 
                              variant="destructive"
                              data-testid={`button-delete-subscriber-${subscriber.id}`}
                            >
                              <Trash2 className="h-4 w-4" />
                            </Button>
                          </AlertDialogTrigger>
                          <AlertDialogContent>
                            <AlertDialogHeader>
                              <AlertDialogTitle>{t("Delete Subscriber")}</AlertDialogTitle>
                              <AlertDialogDescription>
                                {t("Are you sure you want to delete")} {subscriber.fullName} ({subscriber.email})? 
                                {t("This action cannot be undone.")}
                              </AlertDialogDescription>
                            </AlertDialogHeader>
                            <AlertDialogFooter>
                              <AlertDialogCancel>{t("Cancel")}</AlertDialogCancel>
                              <AlertDialogAction
                                onClick={() => deleteSubscriber.mutate(subscriber.id)}
                                className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
                              >
                                {t("Delete")}
                              </AlertDialogAction>
                            </AlertDialogFooter>
                          </AlertDialogContent>
                        </AlertDialog>
                      </div>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          )}
        </CardContent>
      </Card>
    </div>
  );
}

// Newsletter form schema
const newsletterFormSchema = z.object({
  title: z.string().min(1, "Title is required"),
  content: z.string().min(1, "Content is required"),
  summary: z.string().min(1, "Summary is required"),
  author: z.string().min(1, "Author is required"),
  category: z.string().min(1, "Category is required"),
  priority: z.enum(["low", "medium", "high"]),
  tags: z.string().optional(),
});

type NewsletterFormData = z.infer<typeof newsletterFormSchema>;

// Newsletter management tab
function NewsletterTab() {
  const { t } = useTranslation();
  const { toast } = useToast();
  const queryClient = useQueryClient();
  const [isCreating, setIsCreating] = useState(false);
  const [editingPost, setEditingPost] = useState<NewsletterPost | null>(null);
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [uploadingImage, setUploadingImage] = useState(false);

  const handleImageSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setImageFile(file);
      const reader = new FileReader();
      reader.onloadend = () => setImagePreview(reader.result as string);
      reader.readAsDataURL(file);
    }
  };

  const clearImage = () => {
    setImageFile(null);
    setImagePreview(null);
  };

  const uploadImage = async (): Promise<string | null> => {
    if (!imageFile) return null;
    setUploadingImage(true);
    try {
      const formData = new FormData();
      formData.append('image', imageFile);
      formData.append('password', 'Healthbridge2025');
      const res = await fetch('/api/admin/newsletter/upload-image', {
        method: 'POST',
        body: formData,
      });
      if (!res.ok) throw new Error('Upload failed');
      const data = await res.json();
      return data.imageUrl;
    } catch (error) {
      toast({ title: "Error", description: "Failed to upload image.", variant: "destructive" });
      return null;
    } finally {
      setUploadingImage(false);
    }
  };

  // Form for creating/editing newsletter posts
  const form = useForm<NewsletterFormData>({
    resolver: zodResolver(newsletterFormSchema),
    defaultValues: {
      title: "",
      content: "",
      summary: "",
      author: "HealthBridge Team",
      category: "coverage",
      priority: "medium",
      tags: "",
    },
  });

  // Fetch all newsletter posts for admin
  const { data: posts = [], isLoading } = useQuery({
    queryKey: ["/api/admin/newsletter"],
    queryFn: async () => {
      const res = await fetch('/api/admin/newsletter?password=Healthbridge2025');
      if (!res.ok) throw new Error('Failed to fetch posts');
      return res.json();
    },
    enabled: true,
  });

  // Create newsletter post mutation
  const createPost = useMutation({
    mutationFn: async (data: NewsletterFormData) => {
      const postData = {
        ...data,
        tags: data.tags ? data.tags.split(',').map(tag => tag.trim()) : [],
        password: 'Healthbridge2025',
      };
      return apiRequest('POST', '/api/admin/newsletter', postData);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/admin/newsletter"] });
      queryClient.invalidateQueries({ queryKey: ["/api/newsletter/count"] });
      toast({
        title: "Post Created",
        description: "Newsletter post has been created successfully.",
      });
      form.reset();
      clearImage();
      setIsCreating(false);
    },
    onError: () => {
      toast({
        title: "Error",
        description: "Failed to create newsletter post. Please try again.",
        variant: "destructive",
      });
    },
  });

  // Update newsletter post mutation
  const updatePost = useMutation({
    mutationFn: async ({ id, data }: { id: number; data: NewsletterFormData }) => {
      const postData = {
        ...data,
        tags: data.tags ? data.tags.split(',').map(tag => tag.trim()) : [],
        password: 'Healthbridge2025',
      };
      return apiRequest('PUT', `/api/admin/newsletter/${id}`, postData);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/admin/newsletter"] });
      queryClient.invalidateQueries({ queryKey: ["/api/newsletter/count"] });
      toast({
        title: "Post Updated",
        description: "Newsletter post has been updated successfully.",
      });
      form.reset();
      clearImage();
      setEditingPost(null);
    },
    onError: () => {
      toast({
        title: "Error",
        description: "Failed to update newsletter post. Please try again.",
        variant: "destructive",
      });
    },
  });

  // Publish newsletter post mutation
  const publishPost = useMutation({
    mutationFn: async (id: number) => {
      return apiRequest('PUT', `/api/admin/newsletter/${id}/publish`, { password: 'Healthbridge2025' });
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/admin/newsletter"] });
      queryClient.invalidateQueries({ queryKey: ["/api/newsletter/count"] });
      toast({
        title: "Post Published",
        description: "Newsletter post has been published successfully.",
      });
    },
    onError: () => {
      toast({
        title: "Error",
        description: "Failed to publish newsletter post. Please try again.",
        variant: "destructive",
      });
    },
  });

  // Delete newsletter post mutation
  const deletePost = useMutation({
    mutationFn: async (id: number) => {
      return apiRequest('DELETE', `/api/admin/newsletter/${id}`, { password: 'Healthbridge2025' });
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/admin/newsletter"] });
      queryClient.invalidateQueries({ queryKey: ["/api/newsletter/count"] });
      toast({
        title: "Post Deleted",
        description: "Newsletter post has been deleted successfully.",
      });
    },
    onError: () => {
      toast({
        title: "Error",
        description: "Failed to delete newsletter post. Please try again.",
        variant: "destructive",
      });
    },
  });

  // Send newsletter to subscribers mutation
  const sendNewsletter = useMutation({
    mutationFn: async (id: number) => {
      const res = await fetch(`/api/admin/newsletter/${id}/send`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ password: 'Healthbridge2025' }),
      });
      if (!res.ok) {
        const errorData = await res.json().catch(() => ({}));
        throw new Error(errorData.message || 'Failed to send newsletter');
      }
      return res.json();
    },
    onSuccess: (data: any) => {
      toast({
        title: "Newsletter Sent",
        description: data.message || `Newsletter sent to ${data.sent} subscribers.`,
      });
    },
    onError: () => {
      toast({
        title: "Error",
        description: "Failed to send newsletter. Please try again.",
        variant: "destructive",
      });
    },
  });

  const handleSubmit = async (data: NewsletterFormData) => {
    let imageUrl: string | null = null;
    if (imageFile) {
      imageUrl = await uploadImage();
    } else if (editingPost?.imageUrl && imagePreview) {
      imageUrl = editingPost.imageUrl;
    }
    const dataWithImage = { ...data, imageUrl };
    if (editingPost) {
      updatePost.mutate({ id: editingPost.id, data: dataWithImage as any });
    } else {
      createPost.mutate(dataWithImage as any);
    }
  };

  const handleEdit = (post: NewsletterPost) => {
    setEditingPost(post);
    form.reset({
      title: post.title,
      content: post.content,
      summary: post.summary,
      author: post.author,
      category: post.category,
      priority: post.priority as "low" | "medium" | "high",
      tags: Array.isArray(post.tags) ? post.tags.join(', ') : '',
    });
    if (post.imageUrl) {
      setImagePreview(post.imageUrl);
    } else {
      clearImage();
    }
    setIsCreating(true);
  };

  const handleCancelEdit = () => {
    setEditingPost(null);
    setIsCreating(false);
    clearImage();
    form.reset();
  };

  if (isLoading) {
    return <div className="flex justify-center p-8"><span className="loading loading-spinner loading-lg"></span></div>;
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h2 className="text-2xl font-bold">Newsletter Management</h2>
        <p className="text-muted-foreground">Manage newsletter posts and subscribers</p>
      </div>

      {/* Tabs for Posts and Subscribers */}
      <Tabs defaultValue="posts" className="w-full">
        <TabsList>
          <TabsTrigger value="posts">Posts</TabsTrigger>
          <TabsTrigger value="subscribers">
            {t("Subscribers")}
            <NotificationBadge className="ml-2" queryKey="/api/admin/newsletter/subscribers/count" />
          </TabsTrigger>
        </TabsList>

        <TabsContent value="posts" className="space-y-6">
          {/* Create Post Button */}
          <div className="flex justify-end">
            <Button 
              onClick={() => setIsCreating(true)}
              disabled={isCreating}
            >
              <Plus className="h-4 w-4 mr-2" />
              Create Post
            </Button>
          </div>

      {/* Create/Edit Form */}
      {isCreating && (
        <Card>
          <CardHeader>
            <CardTitle>{editingPost ? 'Edit Newsletter Post' : 'Create Newsletter Post'}</CardTitle>
          </CardHeader>
          <CardContent>
            <Form {...form}>
              <form onSubmit={form.handleSubmit(handleSubmit)} className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <FormField
                    control={form.control}
                    name="title"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Title</FormLabel>
                        <FormControl>
                          <Input placeholder="Enter post title" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="author"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Author</FormLabel>
                        <FormControl>
                          <Input placeholder="Enter author name" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>

                <FormField
                  control={form.control}
                  name="summary"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Summary</FormLabel>
                      <FormControl>
                        <Textarea 
                          placeholder="Enter a brief summary of the post"
                          className="min-h-[80px]"
                          {...field} 
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="content"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Content</FormLabel>
                      <FormControl>
                        <Textarea 
                          placeholder="Enter the full content of the post"
                          className="min-h-[200px]"
                          {...field} 
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <div className="space-y-2">
                  <Label>Image (optional)</Label>
                  <div className="flex items-center gap-4">
                    <label className="cursor-pointer inline-flex items-center gap-2 px-4 py-2 border border-dashed border-gray-300 rounded-lg hover:bg-gray-50 transition-colors">
                      <ImagePlus className="h-4 w-4 text-muted-foreground" />
                      <span className="text-sm text-muted-foreground">{imageFile ? imageFile.name : 'Choose image'}</span>
                      <input type="file" accept="image/jpeg,image/png,image/gif,image/webp" onChange={handleImageSelect} className="hidden" />
                    </label>
                    {imagePreview && (
                      <Button type="button" variant="ghost" size="sm" onClick={clearImage}>
                        <X className="h-4 w-4" />
                      </Button>
                    )}
                  </div>
                  {imagePreview && (
                    <div className="mt-2">
                      <img src={imagePreview} alt="Preview" className="max-h-48 rounded-lg object-cover" />
                    </div>
                  )}
                  {uploadingImage && <p className="text-sm text-muted-foreground">Uploading image...</p>}
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <FormField
                    control={form.control}
                    name="category"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Category</FormLabel>
                        <Select onValueChange={field.onChange} defaultValue={field.value}>
                          <FormControl>
                            <SelectTrigger>
                              <SelectValue placeholder="Select category" />
                            </SelectTrigger>
                          </FormControl>
                          <SelectContent>
                            <SelectItem value="coverage">Coverage</SelectItem>
                            <SelectItem value="health">Health</SelectItem>
                            <SelectItem value="news">News</SelectItem>
                            <SelectItem value="updates">Updates</SelectItem>
                          </SelectContent>
                        </Select>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name="priority"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Priority</FormLabel>
                        <Select onValueChange={field.onChange} defaultValue={field.value}>
                          <FormControl>
                            <SelectTrigger>
                              <SelectValue placeholder="Select priority" />
                            </SelectTrigger>
                          </FormControl>
                          <SelectContent>
                            <SelectItem value="low">Low</SelectItem>
                            <SelectItem value="medium">Medium</SelectItem>
                            <SelectItem value="high">High</SelectItem>
                          </SelectContent>
                        </Select>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name="tags"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Tags (comma-separated)</FormLabel>
                        <FormControl>
                          <Input placeholder="e.g., insurance, coverage" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>

                <div className="flex justify-end gap-2">
                  <Button 
                    type="button" 
                    variant="outline" 
                    onClick={handleCancelEdit}
                  >
                    Cancel
                  </Button>
                  <Button 
                    type="submit" 
                    disabled={createPost.isPending || updatePost.isPending}
                  >
                    {editingPost ? 'Update Post' : 'Create Post'}
                  </Button>
                </div>
              </form>
            </Form>
          </CardContent>
        </Card>
      )}

      {/* Newsletter Posts List */}
      <div className="space-y-4">
        <h3 className="text-lg font-semibold">Newsletter Posts ({posts.length})</h3>
        
        {posts.length === 0 ? (
          <Card>
            <CardContent className="py-8 text-center">
              <FileText className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
              <p className="text-muted-foreground">No newsletter posts found.</p>
            </CardContent>
          </Card>
        ) : (
          posts.map((post: NewsletterPost) => (
            <Card key={post.id}>
              <CardHeader>
                <div className="flex justify-between items-start">
                  <div className="space-y-1">
                    <CardTitle className="text-lg">{post.title}</CardTitle>
                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                      <span>By {post.author}</span>
                      <span>•</span>
                      <Badge variant={post.isPublished ? "default" : "secondary"}>
                        {post.isPublished ? "Published" : "Draft"}
                      </Badge>
                      <Badge variant="outline">{post.category}</Badge>
                      <Badge variant={post.priority === 'high' ? 'destructive' : post.priority === 'medium' ? 'default' : 'secondary'}>
                        {post.priority}
                      </Badge>
                    </div>
                  </div>
                  <div className="flex gap-2">
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => handleEdit(post)}
                    >
                      <Edit3 className="h-4 w-4 mr-1" />
                      Edit
                    </Button>
                    {!post.isPublished && (
                      <Button
                        size="sm"
                        onClick={() => publishPost.mutate(post.id)}
                        disabled={publishPost.isPending}
                      >
                        <Send className="h-4 w-4 mr-1" />
                        Publish
                      </Button>
                    )}
                    {post.isPublished && (
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() => sendNewsletter.mutate(post.id)}
                        disabled={sendNewsletter.isPending}
                      >
                        <Mail className="h-4 w-4 mr-1" />
                        {sendNewsletter.isPending ? "Sending..." : "Send to Subscribers"}
                      </Button>
                    )}
                    <AlertDialog>
                      <AlertDialogTrigger asChild>
                        <Button size="sm" variant="destructive">
                          <Trash2 className="h-4 w-4 mr-1" />
                          Delete
                        </Button>
                      </AlertDialogTrigger>
                      <AlertDialogContent>
                        <AlertDialogHeader>
                          <AlertDialogTitle>Delete Newsletter Post</AlertDialogTitle>
                          <AlertDialogDescription>
                            Are you sure you want to delete "{post.title}"? This action cannot be undone.
                          </AlertDialogDescription>
                        </AlertDialogHeader>
                        <AlertDialogFooter>
                          <AlertDialogCancel>Cancel</AlertDialogCancel>
                          <AlertDialogAction
                            onClick={() => deletePost.mutate(post.id)}
                            className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
                          >
                            Delete
                          </AlertDialogAction>
                        </AlertDialogFooter>
                      </AlertDialogContent>
                    </AlertDialog>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                {post.imageUrl && (
                  <div className="mb-3">
                    <img src={post.imageUrl} alt={post.title} className="max-h-32 rounded-lg object-cover" />
                  </div>
                )}
                <p className="text-sm text-muted-foreground mb-2">{post.summary}</p>
                <div className="text-xs text-muted-foreground">
                  Created: {format(new Date(post.createdAt), 'PPP')}
                  {post.publishedAt && (
                    <span> • Published: {format(new Date(post.publishedAt), 'PPP')}</span>
                  )}
                </div>
              </CardContent>
            </Card>
          ))
        )}
      </div>
        </TabsContent>

        <TabsContent value="subscribers">
          <NewsletterSubscribersTab />
        </TabsContent>
      </Tabs>
    </div>
  );
}

// Login Component
function LoginForm({ onLogin }: { onLogin: (password: string) => void }) {
  const [password, setPassword] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onLogin(password);
  };

  return (
    <div className="max-w-md mx-auto mt-16 px-4">
      <div style={{ textAlign: "center", marginBottom: "2rem" }}>
        <p style={{ fontFamily: "'Sora', sans-serif", fontSize: "0.72rem", fontWeight: 600, letterSpacing: "0.14em", textTransform: "uppercase", color: "#c8956c", marginBottom: "0.5rem" }}>Admin Area</p>
        <h1 style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "2.5rem", fontWeight: 700, color: "#2d1810", letterSpacing: "-0.03em" }}>Dashboard Login</h1>
      </div>
      <div style={{ background: "rgba(250,246,241,0.72)", backdropFilter: "blur(24px)", border: "1px solid rgba(255,255,255,0.55)", borderRadius: 24, padding: "2rem", boxShadow: "0 4px 32px rgba(45,24,16,0.07)" }}>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <Label style={{ fontFamily: "'Sora', sans-serif", fontSize: "0.75rem", fontWeight: 600, letterSpacing: "0.07em", textTransform: "uppercase", color: "#8b7355" }} htmlFor="password">Password</Label>
            <Input
              id="password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter admin password"
              style={{ background: "rgba(250,246,241,0.6)", border: "1px solid rgba(92,61,46,0.2)", borderRadius: 12, fontFamily: "'Sora', sans-serif", fontSize: "0.93rem", color: "#2d1810" }}
            />
          </div>
          <button type="submit" className="hb-cta-primary w-full justify-center">Login</button>
        </form>
      </div>
    </div>
  );
}

// Main Admin Page
export default function AdminPage() {
  const { toast } = useToast();
  const [tab, setTab] = useState<string>("contact");
  const { isAuthenticated, isLoading: authLoading, login, logout } = useAdminAuth();

  const handleLogin = async (password: string) => {
    const success = await login(password);
    if (success) {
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
        <p style={{ fontFamily: "'Sora', sans-serif", color: "#8b7355" }}>Loading...</p>
      </div>
    );
  }

  if (!isAuthenticated) {
    return <LoginForm onLogin={handleLogin} />;
  }

  return (
    <div className="max-w-6xl mx-auto">
      {/* Admin header */}
      <div style={{ background: "linear-gradient(145deg, #3d2215, #5c3d2e)", borderRadius: 20, padding: "1.5rem 2rem", marginBottom: "1.5rem", display: "flex", justifyContent: "space-between", alignItems: "center", boxShadow: "0 8px 32px rgba(45,24,16,0.2)" }}>
        <div>
          <p style={{ fontFamily: "'Sora', sans-serif", fontSize: "0.68rem", fontWeight: 600, letterSpacing: "0.14em", textTransform: "uppercase", color: "rgba(200,149,108,0.8)", marginBottom: "0.25rem" }}>Admin Area</p>
          <h1 style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "1.8rem", fontWeight: 700, color: "#f5ebe0", letterSpacing: "-0.02em", margin: 0 }}>Dashboard</h1>
        </div>
        <button
          onClick={handleLogout}
          style={{ display: "inline-flex", alignItems: "center", gap: "0.4rem", padding: "0.5rem 1.2rem", borderRadius: 12, border: "1px solid rgba(200,149,108,0.3)", background: "rgba(200,149,108,0.1)", fontFamily: "'Sora', sans-serif", fontSize: "0.85rem", color: "rgba(245,235,224,0.85)" }}
        >
          Logout
        </button>
      </div>

      <Tabs value={tab} onValueChange={setTab} className="w-full">
        <TabsList
          className="grid w-full grid-cols-5 mb-5 h-auto p-1.5 rounded-2xl gap-1"
          style={{ background: "rgba(92,61,46,0.08)", border: "1px solid rgba(92,61,46,0.12)" }}
        >
          <TabsTrigger value="contact" className="relative rounded-xl p-2.5 text-xs font-semibold" style={{ fontFamily: "'Sora', sans-serif" }}>
            Contact Submissions
            <NotificationBadge className="absolute -top-2 -right-2" />
          </TabsTrigger>
          <TabsTrigger value="newsletter" className="rounded-xl p-2.5 text-xs font-semibold" style={{ fontFamily: "'Sora', sans-serif" }}>
            Newsletter
          </TabsTrigger>
          <TabsTrigger value="analytics" className="rounded-xl p-2.5 text-xs font-semibold" style={{ fontFamily: "'Sora', sans-serif" }}>
            Analytics
          </TabsTrigger>
          <TabsTrigger value="moderation" className="rounded-xl p-2.5 text-xs font-semibold" style={{ fontFamily: "'Sora', sans-serif" }}>
            Clinic Moderation
          </TabsTrigger>
          <TabsTrigger value="donations" className="rounded-xl p-2.5 text-xs font-semibold" style={{ fontFamily: "'Sora', sans-serif" }}>
            Donations
          </TabsTrigger>
        </TabsList>

        <TabsContent value="analytics">
          <AnalyticsTab />
        </TabsContent>

        <TabsContent value="moderation">
          <ModerationTab />
        </TabsContent>

        <TabsContent value="contact">
          <ContactSubmissionsTab />
        </TabsContent>

        <TabsContent value="newsletter">
          <NewsletterTab />
        </TabsContent>
        
        <TabsContent value="donations">
          <DonationsTab />
        </TabsContent>
      </Tabs>
    </div>
  );
}