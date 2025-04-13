import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Link } from "wouter";
import { ClipboardList, Stethoscope, Users } from "lucide-react";
import { useTranslation } from "react-i18next";
import VisitCounter from "@/components/VisitCounter";

export default function Home() {
  const { t } = useTranslation();

  return (
    <div className="space-y-12">
      <section className="text-center max-w-4xl mx-auto py-12">
        <h1 className="text-4xl font-bold mb-6">{t('Welcome to HealthBridge')}</h1>
        <p className="text-xl text-muted-foreground mb-8">
          {t('Your Gateway to Healthcare Access')}
        </p>
        
        <div className="flex gap-4 justify-center mb-10">
          <Link href="/eligibility">
            <Button size="lg">{t('Check Eligibility Now')}</Button>
          </Link>
          <Link href="/clinics">
            <Button size="lg" variant="outline">{t('Locate Nearby Clinics')}</Button>
          </Link>
        </div>
        
        <div className="flex justify-center">
          <div className="bg-muted px-4 py-2 rounded-full flex items-center gap-2">
            <span className="font-medium text-primary">{t('Trusted by')}</span>
            <VisitCounter />
            <span className="font-medium text-primary">{t('people')}</span>
          </div>
        </div>
      </section>

      <section className="grid md:grid-cols-3 gap-6">
        <Card>
          <CardContent className="pt-6">
            <div className="mb-4">
              <Stethoscope className="h-12 w-12 text-primary" />
            </div>
            <h2 className="text-xl font-semibold mb-2">{t('Insurance Information')}</h2>
            <p className="text-muted-foreground mb-4">
              {t('Find out if you qualify for free or low-cost health coverage.')}
            </p>
            <Link href="/eligibility">
              <Button variant="link" className="p-0">{t('Learn More')} →</Button>
            </Link>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="pt-6">
            <div className="mb-4">
              <ClipboardList className="h-12 w-12 text-primary" />
            </div>
            <h2 className="text-xl font-semibold mb-2">{t('Find Nearby Clinics')}</h2>
            <p className="text-muted-foreground mb-4">
              {t('Locate affordable healthcare providers in your area.')}
            </p>
            <Link href="/clinics">
              <Button variant="link" className="p-0">{t('Find Clinics')} →</Button>
            </Link>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="pt-6">
            <div className="mb-4">
              <Users className="h-12 w-12 text-primary" />
            </div>
            <h2 className="text-xl font-semibold mb-2">{t('Community Programs')}</h2>
            <p className="text-muted-foreground mb-4">
              {t('Explore local health programs and support services.')}
            </p>
            <Link href="/resources">
              <Button variant="link" className="p-0">{t('View More')} →</Button>
            </Link>
          </CardContent>
        </Card>
      </section>
    </div>
  );
}