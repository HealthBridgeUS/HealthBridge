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

      <section>
        <h2 className="text-2xl font-semibold mb-4">{t('Our Partners')}</h2>
        <div className="prose prose-blue max-w-none">
          <p>
            {t('We work closely with community health centers, nonprofit organizations, and government agencies to provide comprehensive support for those seeking affordable healthcare options.')}
          </p>
        </div>
      </section>
    </div>
  );
}