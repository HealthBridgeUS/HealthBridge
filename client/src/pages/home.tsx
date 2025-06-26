import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Link } from "wouter";
import { ClipboardList, Stethoscope, Users } from "lucide-react";
import VisitCounter from "@/components/VisitCounter";
import i18n from "../lib/i18n";

// Safe translation function that doesn't rely on hooks
const t = (key: string): string => {
  try {
    return i18n.t(key);
  } catch (e) {
    console.warn("Translation error:", e);
    return key;
  }
};

export default function Home() {
  // Using the direct translation function instead of hooks

  return (
    <div className="w-full max-w-6xl mx-auto space-y-12 overflow-x-hidden">
      <section className="text-center w-full py-12 px-4">
        <h1 className="text-4xl font-bold mb-6">{t('Welcome to HealthBridge')}</h1>
        <p className="text-xl text-muted-foreground mb-8">
          {t('Your Gateway to Healthcare Access')}
        </p>
        
        <div className="flex flex-col sm:flex-row gap-4 justify-center mb-10">
          <Link href="/coverage-quiz">
            <Button size="lg" className="bg-gradient-to-r from-blue-600 to-green-500 hover:from-blue-700 hover:to-green-600 w-full sm:w-auto">
              <span className="flex items-center">
                <span className="bg-white/20 rounded-full p-1 mr-2">
                  <ClipboardList className="h-4 w-4" />
                </span>
                {t('Take Coverage Quiz')}
              </span>
            </Button>
          </Link>
          <Link href="/eligibility">
            <Button size="lg" className="w-full sm:w-auto">{t('Check Eligibility Now')}</Button>
          </Link>
          <Link href="/clinics">
            <Button size="lg" variant="outline" className="w-full sm:w-auto">{t('Locate Nearby Clinics')}</Button>
          </Link>
        </div>
        
        <div className="flex justify-center">
          <div className="glass-card px-6 py-3 rounded-full flex items-center gap-3 border-2 border-white/30">
            <span className="font-bold text-gray-900">{t('Trusted by')}</span>
            <VisitCounter />
            <span className="font-bold text-gray-900">{t('people')}</span>
          </div>
        </div>
      </section>

      {/* Featured Quiz Section */}
      <section className="glass-effect rounded-3xl p-6 md:p-8 depth-3 liquid-scale w-full max-w-full liquid-float">
        <div className="flex flex-col md:flex-row items-center gap-6">
          <div className="flex-1 space-y-4">
            <div className="inline-block bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm font-medium">
              {t('New Feature')}
            </div>
            <h2 className="text-2xl md:text-3xl font-bold">{t('Find the Right Health Coverage for You')}</h2>
            <p className="text-lg text-muted-foreground">
              {t('Answer a few quick questions to discover which health insurance options match your situation.')}
            </p>
            <div className="pt-2">
              <Link href="/coverage-quiz">
                <Button size="lg" className="glass-button text-white liquid-focus rounded-2xl">
                  <ClipboardList className="mr-2 h-5 w-5" />
                  {t('Start Coverage Quiz')}
                </Button>
              </Link>
            </div>
          </div>
          <div className="md:w-1/3 flex justify-center">
            <div className="bg-white p-4 rounded-lg shadow-lg border border-blue-100 max-w-[250px]">
              <div className="space-y-2">
                <div className="h-6 w-24 bg-blue-100 rounded-full mb-3"></div>
                <div className="h-4 w-full bg-gray-100 rounded-full"></div>
                <div className="h-4 w-3/4 bg-gray-100 rounded-full"></div>
                <div className="h-10 w-full bg-green-100 rounded-lg mt-3"></div>
                <div className="flex space-x-2 mt-4">
                  <div className="h-8 w-8 bg-green-500 rounded-full flex items-center justify-center text-white font-bold">1</div>
                  <div className="h-8 w-8 bg-blue-100 rounded-full flex items-center justify-center text-blue-500 font-bold">2</div>
                  <div className="h-8 w-8 bg-blue-100 rounded-full flex items-center justify-center text-blue-500 font-bold">3</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="grid md:grid-cols-3 gap-6 md:gap-8 w-full">
        <Card className="glass-card rounded-3xl liquid-scale hover:depth-3 transition-all duration-500">
          <CardContent className="pt-8 p-8">
            <div className="mb-6 liquid-float">
              <Stethoscope className="h-16 w-16 text-primary drop-shadow-lg" />
            </div>
            <h2 className="text-xl font-semibold mb-3">{t('Insurance Information')}</h2>
            <p className="text-muted-foreground mb-6">
              {t('Find out if you qualify for free or low-cost health coverage.')}
            </p>
            <Link href="/eligibility">
              <Button variant="link" className="p-0 glass-button text-white px-4 py-2 rounded-xl liquid-focus">{t('Learn More')} →</Button>
            </Link>
          </CardContent>
        </Card>

        <Card className="glass-card rounded-3xl liquid-scale hover:depth-3 transition-all duration-500">
          <CardContent className="pt-8 p-8">
            <div className="mb-6 liquid-float" style={{ animationDelay: '2s' }}>
              <ClipboardList className="h-16 w-16 text-primary drop-shadow-lg" />
            </div>
            <h2 className="text-xl font-semibold mb-3">{t('Find Nearby Clinics')}</h2>
            <p className="text-muted-foreground mb-6">
              {t('Locate affordable healthcare providers in your area.')}
            </p>
            <Link href="/clinics">
              <Button variant="link" className="p-0 glass-button text-white px-4 py-2 rounded-xl liquid-focus">{t('Find Clinics')} →</Button>
            </Link>
          </CardContent>
        </Card>

        <Card className="glass-card rounded-3xl liquid-scale hover:depth-3 transition-all duration-500">
          <CardContent className="pt-8 p-8">
            <div className="mb-6 liquid-float" style={{ animationDelay: '4s' }}>
              <Users className="h-16 w-16 text-primary drop-shadow-lg" />
            </div>
            <h2 className="text-xl font-semibold mb-3">{t('Community Programs')}</h2>
            <p className="text-muted-foreground mb-6">
              {t('Explore local health programs and support services.')}
            </p>
            <Link href="/resources">
              <Button variant="link" className="p-0 glass-button text-white px-4 py-2 rounded-xl liquid-focus">{t('View More')} →</Button>
            </Link>
          </CardContent>
        </Card>
      </section>
    </div>
  );
}