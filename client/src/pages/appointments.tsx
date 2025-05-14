// Make sure we have proper React imports
import { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { CalendarDays, ClipboardCheck, Clock } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';

export default function AppointmentsPage() {
  const { t } = useTranslation();

  return (
    <div className="space-y-6">
      <div className="flex flex-col space-y-2">
        <h1 className="text-3xl font-bold tracking-tight">{t('My Appointments')}</h1>
        <p className="text-muted-foreground">
          {t('Schedule and manage your healthcare appointments')}
        </p>
      </div>
      
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="flex items-center gap-2">
              <CalendarDays className="h-5 w-5 text-primary" />
              {t('Schedule Appointment')}
            </CardTitle>
            <CardDescription>
              {t('Book a new appointment with a healthcare provider')}
            </CardDescription>
          </CardHeader>
          <CardContent className="pt-0 pb-2">
            <p className="text-sm text-muted-foreground">
              {t('Select a clinic, date, and time that works for you')}
            </p>
          </CardContent>
          <CardFooter>
            <Button className="w-full" variant="outline">
              {t('Book Now')}
            </Button>
          </CardFooter>
        </Card>
        
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="flex items-center gap-2">
              <Clock className="h-5 w-5 text-primary" />
              {t('Upcoming Appointments')}
            </CardTitle>
            <CardDescription>
              {t('View or modify your scheduled appointments')}
            </CardDescription>
          </CardHeader>
          <CardContent className="pt-0 pb-2">
            <p className="text-sm">
              {t('You have no upcoming appointments')}
            </p>
          </CardContent>
          <CardFooter>
            <Button className="w-full" variant="secondary" disabled>
              {t('View All')}
            </Button>
          </CardFooter>
        </Card>
        
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="flex items-center gap-2">
              <ClipboardCheck className="h-5 w-5 text-primary" />
              {t('Past Appointments')}
            </CardTitle>
            <CardDescription>
              {t('View your appointment history')}
            </CardDescription>
          </CardHeader>
          <CardContent className="pt-0 pb-2">
            <p className="text-sm text-muted-foreground">
              {t('Access notes and follow-up information')}
            </p>
          </CardContent>
          <CardFooter>
            <Button className="w-full" variant="outline" disabled>
              {t('View History')}
            </Button>
          </CardFooter>
        </Card>
      </div>
      
      <div className="rounded-lg border p-4 mt-6">
        <h3 className="text-lg font-medium">{t('Coming Soon')}</h3>
        <p className="text-sm text-muted-foreground mt-1">
          {t('The appointments scheduling system is currently under development. You will soon be able to schedule appointments directly with healthcare providers through Health Bridge.')}
        </p>
      </div>
    </div>
  );
}