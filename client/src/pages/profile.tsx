// Make sure we have proper React imports
import { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { User, Bell, Calendar, Heart, Settings, Shield, LogOut, FileText } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Separator } from '@/components/ui/separator';
import { Badge } from '@/components/ui/badge';

export default function ProfilePage() {
  const { t } = useTranslation();

  // Placeholder user data
  const userInitials = "HB";

  const menuItems = [
    { icon: Bell, label: t('Notifications'), href: '#notifications' },
    { icon: Calendar, label: t('Appointments'), href: '/appointments' },
    { icon: Heart, label: t('Saved Clinics'), href: '#saved' },
    { icon: FileText, label: t('Health Records'), href: '#records' },
    { icon: Shield, label: t('Privacy'), href: '#privacy' },
    { icon: Settings, label: t('Settings'), href: '/settings' },
  ];

  return (
    <div className="space-y-6">
      <div className="flex flex-col space-y-2">
        <h1 className="text-3xl font-bold tracking-tight">{t('My Profile')}</h1>
        <p className="text-muted-foreground">
          {t('Manage your account and preferences')}
        </p>
      </div>

      <Card>
        <CardHeader className="pb-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex items-center gap-4">
              <Avatar className="h-16 w-16 border-2 border-primary/20">
                <AvatarFallback className="text-xl bg-primary/10 text-primary">{userInitials}</AvatarFallback>
              </Avatar>
              <div>
                <p className="text-xl font-medium">{t('Health Bridge User')}</p>
                <p className="text-sm text-muted-foreground">{t('Account created May 2025')}</p>
              </div>
            </div>
            <Button variant="outline" className="sm:self-start gap-2" size="sm">
              <User className="h-4 w-4" />
              {t('Edit Profile')}
            </Button>
          </div>
        </CardHeader>
        <Separator />
        <CardContent className="pt-6">
          <Tabs defaultValue="account">
            <TabsList className="mb-4">
              <TabsTrigger value="account">{t('Account')}</TabsTrigger>
              <TabsTrigger value="preferences">{t('Preferences')}</TabsTrigger>
            </TabsList>
            <TabsContent value="account">
              <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                {menuItems.map((item, index) => {
                  const Icon = item.icon;
                  return (
                    <a 
                      key={index} 
                      href={item.href}
                      className="flex items-center gap-3 p-4 rounded-lg border hover:bg-accent/50 transition-colors"
                    >
                      <Icon className="h-5 w-5 text-primary" />
                      <span>{item.label}</span>
                    </a>
                  );
                })}
              </div>
            </TabsContent>
            <TabsContent value="preferences">
              <div className="space-y-4">
                <div className="grid gap-2">
                  <h3 className="text-lg font-medium">{t('Language Preferences')}</h3>
                  <p className="text-sm text-muted-foreground">{t('Select your preferred language for the interface and content')}</p>
                </div>
                <div className="grid gap-2">
                  <h3 className="text-lg font-medium">{t('Email Notifications')}</h3>
                  <p className="text-sm text-muted-foreground">{t('Manage email alerts for appointment reminders and clinic updates')}</p>
                </div>
              </div>
            </TabsContent>
          </Tabs>
        </CardContent>
        <CardFooter className="flex justify-between border-t pt-6">
          <p className="text-xs text-muted-foreground">{t('Your data is stored securely and never shared without your permission.')}</p>
          <Button variant="ghost" size="sm" className="gap-2 text-destructive hover:text-destructive">
            <LogOut className="h-4 w-4" />
            {t('Log Out')}
          </Button>
        </CardFooter>
      </Card>
      
      <div className="rounded-lg border p-4 mt-6">
        <div className="flex items-center gap-2">
          <Badge variant="outline">{t('Coming Soon')}</Badge>
          <h3 className="text-lg font-medium">{t('User Profiles')}</h3>
        </div>
        <p className="text-sm text-muted-foreground mt-1">
          {t('User profile management is currently under development. Soon you will be able to create and manage your Health Bridge profile, save favorite clinics, track appointments, and manage your preferences.')}
        </p>
      </div>
    </div>
  );
}