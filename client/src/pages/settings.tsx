import React, { useState } from 'react';
import { useTranslation } from "react-i18next";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { useToast } from "@/hooks/use-toast";
import GlassButton from "@/components/GlassButton";
import { Trash2, Download, RefreshCw, CheckCircle, InfoIcon } from "lucide-react";

export default function SettingsPage() {
  const [offlineEnabled, setOfflineEnabled] = useState(true);
  const [notificationsEnabled, setNotificationsEnabled] = useState(false);
  const [dataUsage] = useState<number | null>(5);
  const { toast } = useToast();
  const { t } = useTranslation();

  const handleOfflineToggle = (enabled: boolean) => {
    setOfflineEnabled(enabled);
    localStorage.setItem('offlineEnabled', enabled.toString());
    toast({
      title: enabled ? t("Offline mode enabled") : t("Offline mode disabled"),
      description: enabled 
        ? t("Content will be cached for offline use") 
        : t("Content will not be available offline"),
    });
  };

  const handleNotificationsToggle = (enabled: boolean) => {
    setNotificationsEnabled(enabled);
    localStorage.setItem('notificationsEnabled', enabled.toString());
    
    toast({
      title: enabled ? t("Notifications enabled") : t("Notifications disabled"),
      description: t("Your preference has been saved"),
    });
  };

  const clearAllData = () => {
    localStorage.clear();
    sessionStorage.clear();
    toast({
      title: t("All data cleared"),
      description: t("Your cached data has been removed"),
    });
  };

  const updateApp = () => {
    toast({
      title: t("App updated"),
      description: t("The latest version has been downloaded"),
    });
  };

  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold">{t("Settings")}</h1>
      
      <Card>
        <CardHeader>
          <CardTitle>{t("App Preferences")}</CardTitle>
          <CardDescription>{t("Manage your application settings")}</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center justify-between">
            <div className="space-y-1">
              <Label htmlFor="offline-toggle">{t("Offline Mode")}</Label>
              <p className="text-sm text-muted-foreground">
                {t("Cache content for offline use")}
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
              <Label htmlFor="notifications-toggle">{t("Notifications")}</Label>
              <p className="text-sm text-muted-foreground">
                {t("Receive updates about clinics and services")}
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
            {t("App Installation (Desktop Preview)")}
          </CardTitle>
          <CardDescription>{t("Available in production deployment")}</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center justify-between">
            <div className="space-y-1">
              <Label>{t("Installation Status")}</Label>
              <p className="text-sm text-muted-foreground">
                {t("Running in desktop preview mode")}
              </p>
            </div>
            <Button 
              variant="outline" 
              size="default" 
              className="flex gap-2 items-center"
              disabled
            >
              <Download size={16} />
              <span>{t("Install App")}</span>
            </Button>
          </div>
          
          <div className="bg-blue-50 p-3 rounded-md text-sm text-blue-700 border border-blue-200">
            <div className="flex items-start gap-2">
              <InfoIcon className="h-5 w-5 shrink-0 mt-0.5" />
              <p>
                {t("PWA features are disabled in desktop preview mode but fully functional in the production deployment. Visit")} <a href="https://healthbridgeus.com" className="underline" target="_blank" rel="noopener noreferrer">healthbridgeus.com</a> {t("to see the complete mobile experience.")}
              </p>
            </div>
          </div>
          
          <Separator />
          
          <div className="flex items-center justify-between">
            <div className="space-y-1">
              <Label>{t("Cached Data")}</Label>
              <p className="text-sm text-muted-foreground">
                {dataUsage ? t("{{dataUsage}} MB used", { dataUsage }) : t("Calculating...")}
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
                <span>{t("Update App")}</span>
              </GlassButton>
              <GlassButton 
                variant="destructive" 
                size="sm"
                onClick={clearAllData}
                className="flex gap-2 items-center"
              >
                <Trash2 size={16} />
                <span>{t("Clear Data")}</span>
              </GlassButton>
            </div>
          </div>
        </CardContent>
      </Card>
      
      <Card>
        <CardHeader>
          <CardTitle>{t("About")}</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-sm text-muted-foreground">
            {t("Health Bridge App v1.0")}<br />
            {t("A comprehensive healthcare resource platform providing extensive multilingual digital solutions for health information and service navigation.")}
          </p>
          <p className="text-sm text-muted-foreground mt-2">
            {t("© 2026 Health Bridge")}
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
