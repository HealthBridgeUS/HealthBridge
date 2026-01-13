import { Card, CardContent } from "@/components/ui/card";
import { useTranslation } from "react-i18next";

export default function About() {
  const { t } = useTranslation();

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <section>
        <h1 className="text-4xl font-bold mb-6">{t('About HealthBridge')}</h1>
        <div className="prose prose-blue max-w-none">
          <p className="text-lg text-muted-foreground">
            {t('Our mission is to make healthcare accessible')}
          </p>
        </div>
      </section>

      <section className="grid md:grid-cols-2 gap-6">
        <Card>
          <CardContent className="pt-6">
            <h2 className="text-xl font-semibold mb-4">{t('What We Do')}</h2>
            <ul className="space-y-2">
              <li>{t('Connect people with affordable healthcare options')}</li>
              <li>{t('Provide guidance on insurance eligibility')}</li>
              <li>{t('Help locate free and low-cost clinics')}</li>
              <li>{t('Offer resources in multiple languages')}</li>
            </ul>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="pt-6">
            <h2 className="text-xl font-semibold mb-4">{t('Our Impact')}</h2>
            <ul className="space-y-2">
              <li>{t('Thousands of families connected to care')}</li>
              <li>{t('Network of over 100 partner clinics')}</li>
              <li>{t('Resources available in multiple languages')}</li>
              <li>{t('Free eligibility checks and guidance')}</li>
            </ul>
          </CardContent>
        </Card>
      </section>

      <section id="our-partners">
        <h2 className="text-2xl font-semibold mb-4">{t('Our Partners')}</h2>
        <div className="prose prose-blue max-w-none mb-8">
          <p>
            {t('partnership_and_hosting_description')}
          </p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 items-center justify-items-center mb-12">
          <div className="bg-white rounded-2xl p-6 shadow-md flex items-center justify-center h-32 w-full" data-testid="partner-logo-glow">
            <img 
              src="/attached_assets/favicon_1767381730505.png" 
              alt="Glow Community Center" 
              className="max-h-24 max-w-full object-contain"
            />
          </div>
          <div className="bg-white rounded-2xl p-6 shadow-md flex items-center justify-center h-32 w-full" data-testid="partner-logo-uca">
            <img 
              src="/attached_assets/IMG_1504_(1)_1767381734972.jpeg" 
              alt="United Cultural Association" 
              className="max-h-24 max-w-full object-contain"
            />
          </div>
          <div className="bg-white rounded-2xl p-6 shadow-md flex items-center justify-center h-32 w-full" data-testid="partner-logo-cap">
            <img 
              src="/attached_assets/95f9eabf78633985a7b35c3383b2ec5f_1767381736846.png" 
              alt="Association of Chinese American Physicians" 
              className="max-h-24 max-w-full object-contain"
            />
          </div>
        </div>

        <div className="space-y-6">
          <h3 className="text-xl font-semibold text-center">{t('Events at the Association of Chinese American Physicians')}</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="glass-card overflow-hidden rounded-2xl aspect-[4/3]">
              <img 
                src="/attached_assets/IMG_1520_1768346225761.png" 
                alt="HealthBridge event at ACAP" 
                className="w-full h-full object-cover"
              />
            </div>
            <div className="glass-card overflow-hidden rounded-2xl aspect-[4/3]">
              <img 
                src="/attached_assets/IMG_1524_1768346225762.png" 
                alt="HealthBridge presentation at ACAP" 
                className="w-full h-full object-cover"
              />
            </div>
            <div className="glass-card overflow-hidden rounded-2xl aspect-[4/3]">
              <img 
                src="/attached_assets/dd150cc642b9a2ac7a7f0e5dbb05922e.JPG_1768346225762.png" 
                alt="HealthBridge community engagement at ACAP" 
                className="w-full h-full object-cover"
              />
            </div>
            <div className="glass-card overflow-hidden rounded-2xl aspect-[4/3]">
              <img 
                src="/attached_assets/427853ef2299b63411764935cb06dcbe.JPG_1768346225762.png" 
                alt="HealthBridge audience at ACAP event" 
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}