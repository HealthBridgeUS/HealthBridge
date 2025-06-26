import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { useToast } from "@/hooks/use-toast";
import GlassButton from "@/components/GlassButton";
import { Trash2, Download, RefreshCw, CheckCircle, InfoIcon } from "lucide-react";

// Simple desktop preview version - no PWA hooks or features
export default function SettingsPage() {
  const [offlineEnabled, setOfflineEnabled] = useState(true);
  const [notificationsEnabled, setNotificationsEnabled] = useState(false);
  const [dataUsage] = useState<number | null>(5); // Fixed value for preview
  const { toast } = useToast();

  const handleOfflineToggle = (enabled: boolean) => {
    setOfflineEnabled(enabled);
    localStorage.setItem('offlineEnabled', enabled.toString());
    toast({
      title: enabled ? "Offline mode enabled" : "Offline mode disabled",
      description: enabled 
        ? "Content will be cached for offline use" 
        : "Content will not be available offline",
    });
  };

  const handleNotificationsToggle = (enabled: boolean) => {
    setNotificationsEnabled(enabled);
    localStorage.setItem('notificationsEnabled', enabled.toString());
    
    toast({
      title: enabled ? "Notifications enabled" : "Notifications disabled",
      description: "Your preference has been saved",
    });
  };

  const clearAllData = () => {
    localStorage.clear();
    sessionStorage.clear();
    toast({
      title: "All data cleared",
      description: "Your cached data has been removed",
    });
  };

  const updateApp = () => {
    toast({
      title: "App updated",
      description: "The latest version has been downloaded",
    });
  };

  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold">Settings</h1>
      
      <Card>
        <CardHeader>
          <CardTitle>App Preferences</CardTitle>
          <CardDescription>Manage your application settings</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center justify-between">
            <div className="space-y-1">
              <Label htmlFor="offline-toggle">Offline Mode</Label>
              <p className="text-sm text-muted-foreground">
                Cache content for offline use
              </p>
            </div>
            <Switch 
              id="offline-toggle" 
              checked={offlineEnabled}
              onCheckedChange={handleOfflineToggle}
            />
          </div>
          
          <div className="flex items-center justify-between">
            <div className="space-y-1">
              <Label htmlFor="notifications-toggle">Notifications</Label>
              <p className="text-sm text-muted-foreground">
                Receive updates about clinics and services
              </p>
            </div>
            <Switch 
              id="notifications-toggle" 
              checked={notificationsEnabled}
              onCheckedChange={handleNotificationsToggle}
            />
          </div>
        </CardContent>
      </Card>
      
      <Card className="border border-blue-200 shadow-sm">
        <CardHeader className="bg-blue-50">
          <CardTitle className="flex items-center gap-2 text-blue-700">
            <Download size={20} />
            App Installation (Desktop Preview)
          </CardTitle>
          <CardDescription>Available in production deployment</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center justify-between">
            <div className="space-y-1">
              <Label>Installation Status</Label>
              <p className="text-sm text-muted-foreground">
                Running in desktop preview mode
              </p>
            </div>
            <Button 
              variant="outline" 
              size="default" 
              className="flex gap-2 items-center"
              disabled
            >
              <Download size={16} />
              <span>Install App</span>
            </Button>
          </div>
          
          <div className="bg-blue-50 p-3 rounded-md text-sm text-blue-700 border border-blue-200">
            <div className="flex items-start gap-2">
              <InfoIcon className="h-5 w-5 shrink-0 mt-0.5" />
              <p>
                PWA features are disabled in desktop preview mode but fully 
                functional in the production deployment. Visit <a href="https://healthbridgeus.com" className="underline" target="_blank" rel="noopener noreferrer">healthbridgeus.com</a> to 
                see the complete mobile experience.
              </p>
            </div>
          </div>
          
          <Separator />
          
          <div className="flex items-center justify-between">
            <div className="space-y-1">
              <Label>Cached Data</Label>
              <p className="text-sm text-muted-foreground">
                {dataUsage ? `${dataUsage} MB used` : 'Calculating...'}
              </p>
            </div>
            <div className="flex gap-2">
              <GlassButton 
                variant="outline" 
                size="sm"
                onClick={updateApp}
                className="flex gap-2 items-center"
              >
                <RefreshCw size={16} />
                <span>Update App</span>
              </GlassButton>
              <GlassButton 
                variant="destructive" 
                size="sm"
                onClick={clearAllData}
                className="flex gap-2 items-center"
              >
                <Trash2 size={16} />
                <span>Clear Data</span>
              </GlassButton>
            </div>
          </div>
        </CardContent>
      </Card>
      
      <Card>
        <CardHeader>
          <CardTitle>About</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-sm text-muted-foreground">
            Health Bridge App v1.0<br />
            A comprehensive healthcare resource platform providing extensive multilingual 
            digital solutions for health information and service navigation.
          </p>
          <p className="text-sm text-muted-foreground mt-2">
            © 2025 Health Bridge
          </p>
        </CardContent>
      </Card>
    </div>
  );
}