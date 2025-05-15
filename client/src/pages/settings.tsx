import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { useToast } from "@/hooks/use-toast";
import { Trash2, Download, RefreshCw } from "lucide-react";

export default function SettingsPage() {
  const [offlineEnabled, setOfflineEnabled] = useState(true);
  const [notificationsEnabled, setNotificationsEnabled] = useState(false);
  const [dataUsage, setDataUsage] = useState<number | null>(null);
  const [isAppInstalled, setIsAppInstalled] = useState(false);
  const { toast } = useToast();

  useEffect(() => {
    // Check if app is installed as PWA
    const isStandalone = window.matchMedia('(display-mode: standalone)').matches || 
                         (window.navigator as any).standalone === true;
    setIsAppInstalled(isStandalone);
    
    // Get stored preferences
    const storedOfflinePreference = localStorage.getItem('offlineEnabled');
    if (storedOfflinePreference !== null) {
      setOfflineEnabled(storedOfflinePreference === 'true');
    }
    
    const storedNotificationPreference = localStorage.getItem('notificationsEnabled');
    if (storedNotificationPreference !== null) {
      setNotificationsEnabled(storedNotificationPreference === 'true');
    }
    
    // Estimate cached data usage
    if ('navigator' in window && 'storage' in navigator) {
      navigator.storage.estimate().then((estimate) => {
        if (estimate.usage) {
          setDataUsage(Math.round(estimate.usage / (1024 * 1024))); // Convert to MB
        }
      });
    }
  }, []);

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
    
    if (enabled && 'Notification' in window) {
      Notification.requestPermission().then((permission) => {
        if (permission !== 'granted') {
          setNotificationsEnabled(false);
          localStorage.setItem('notificationsEnabled', 'false');
          toast({
            title: "Notifications blocked",
            description: "Please enable notifications in your browser settings",
            variant: "destructive",
          });
        }
      });
    }
  };

  const clearAllData = () => {
    if ('caches' in window) {
      caches.keys().then((keyList) => {
        return Promise.all(keyList.map((key) => caches.delete(key)));
      }).then(() => {
        localStorage.clear();
        sessionStorage.clear();
        toast({
          title: "All data cleared",
          description: "Your cached data has been removed",
        });
        // Refresh data usage
        navigator.storage.estimate().then((estimate) => {
          if (estimate.usage) {
            setDataUsage(Math.round(estimate.usage / (1024 * 1024)));
          }
        });
      });
    }
  };

  const updateApp = () => {
    if ('serviceWorker' in navigator) {
      navigator.serviceWorker.getRegistration().then((registration) => {
        if (registration) {
          registration.update().then(() => {
            toast({
              title: "App updated",
              description: "The latest version has been downloaded",
            });
          });
        }
      });
    }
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
      
      <Card className="border-2 border-primary/50 shadow-lg">
        <CardHeader className="bg-primary-50">
          <CardTitle className="flex items-center gap-2 text-primary">
            <Download size={20} />
            Download Health Bridge App
          </CardTitle>
          <CardDescription>Install the app on your device for offline access</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center justify-between">
            <div className="space-y-1">
              <Label>Installation Status</Label>
              <p className="text-sm text-muted-foreground">
                {isAppInstalled ? 'Installed as an app' : 'Running in browser'}
              </p>
            </div>
            {!isAppInstalled && (
              <Button 
                variant="default" 
                size="default" 
                className="flex gap-2 items-center"
                onClick={() => {
                  console.log('Install button clicked');
                  if (window.deferredPrompt) {
                    console.log('Using deferred prompt');
                    window.deferredPrompt.prompt();
                    window.deferredPrompt.userChoice.then((choiceResult) => {
                      if (choiceResult.outcome === 'accepted') {
                        setIsAppInstalled(true);
                        toast({
                          title: "App installed",
                          description: "Health Bridge has been added to your device",
                        });
                      }
                      window.deferredPrompt = null;
                    });
                  } else {
                    console.log('No deferred prompt available, showing instructions');
                    // Display installation instructions instead
                    toast({
                      title: "Manual installation required",
                      description: "You can install this app by following these steps in your browser settings",
                    });
                    
                    // Show a dialog with browser-specific instructions
                    const userAgent = navigator.userAgent.toLowerCase();
                    let installInstructions = '';
                    
                    if (userAgent.includes('chrome')) {
                      installInstructions = 'Click the menu button (⋮) in the top right, then select "Install Health Bridge..."';
                    } else if (userAgent.includes('firefox')) {
                      installInstructions = 'Click the menu button (≡) in the top right, then click on the "+" icon in the address bar';
                    } else if (userAgent.includes('safari')) {
                      installInstructions = 'Click the Share button (□↑) and select "Add to Home Screen"';
                    } else {
                      installInstructions = 'Use your browser menu to find "Add to Home Screen" or "Install" option';
                    }
                    
                    // Alert with proper instructions
                    alert(`Installation instructions:\n\n${installInstructions}`);
                  }
                }}
              >
                <Download size={16} />
                <span>Install App</span>
              </Button>
            )}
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
              <Button 
                variant="outline" 
                size="sm"
                onClick={updateApp}
                className="flex gap-2 items-center"
              >
                <RefreshCw size={16} />
                <span>Update App</span>
              </Button>
              <Button 
                variant="destructive" 
                size="sm"
                onClick={clearAllData}
                className="flex gap-2 items-center"
              >
                <Trash2 size={16} />
                <span>Clear Data</span>
              </Button>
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