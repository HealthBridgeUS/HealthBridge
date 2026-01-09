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
            {t('We work closely with community health centers, nonprofit organizations, and government agencies to provide comprehensive support for those seeking affordable healthcare options. Our partners include the Glow Community Center and the United Cultural Association.')}
          </p>
        </div>
      </section>

      <section id="hosting-organizations">
        <h2 className="text-2xl font-semibold mb-4">{t('Organizations That Have Allowed Us To Host Events')}</h2>
        <div className="prose prose-blue max-w-none mb-8">
          <p>
            {t('We have been allowed to host events at The Association of the Chinese American Physicians.')}
          </p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 items-center justify-items-center">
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
      </section>
    </div>
  );
}