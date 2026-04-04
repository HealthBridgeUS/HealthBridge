import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Link } from "wouter";
import { ClipboardList, Stethoscope, Users, Building2, Globe } from "lucide-react";
import VisitCounter from "@/components/VisitCounter";
import GlassButton from "@/components/GlassButton";
import SlidingText from "@/components/SlidingText";
import LanguageSelector from "@/components/LanguageSelector";
import { useTranslation } from "react-i18next";

export default function Home() {
  const { t } = useTranslation();

  return (
    <div className="w-full max-w-6xl mx-auto space-y-12 overflow-x-hidden">
      <section className="text-center w-full py-12 px-4">
        <h1 className="text-4xl font-bold mb-6 liquid-float">{t('Welcome to {{HealthBridge}}')}</h1>
        <div className="mb-8">
          <SlidingText />
        </div>
        
        <div className="flex flex-col sm:flex-row gap-4 justify-center mb-10">
          <Link href="/coverage-quiz">
            <Button data-testid="button-take-coverage-quiz" size="lg" className="bg-gradient-to-r from-blue-600 to-green-500 hover:from-blue-700 hover:to-green-600 w-full sm:w-auto">
              <span className="flex items-center">
                <span className="bg-white/20 rounded-full p-1 mr-2">
                  <ClipboardList className="h-4 w-4" />
                </span>
                {t('Take Coverage Quiz')}
              </span>
            </Button>
          </Link>
          <Link href="/clinics">
            <Button data-testid="button-locate-clinics" size="lg" variant="outline" className="w-full sm:w-auto">{t('Locate Nearby Clinics')}</Button>
          </Link>
        </div>
        
        <div className="flex justify-center">
          <div className="glass-card px-6 py-3 rounded-full flex items-center gap-3 border-2 border-white/30">
            <span className="font-bold text-gray-900">{t('Trusted by')}</span>
            <VisitCounter />
            <span className="font-bold text-gray-900">{t('people')}</span>
          </div>
        </div>

        {/* Language Selector */}
        <div className="flex justify-center mt-6">
          <div className="glass-card px-5 py-3 rounded-2xl flex items-center gap-3 border border-white/30 shadow-sm">
            <Globe className="h-4 w-4 text-gray-500 shrink-0" />
            <span className="text-sm font-medium text-gray-600">{t('Language')}</span>
            <LanguageSelector />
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
                <GlassButton size="lg">
                  <ClipboardList className="mr-2 h-5 w-5" />
                  {t('Start Coverage Quiz')}
                </GlassButton>
              </Link>
            </div>
          </div>
          <div className="md:w-1/3 flex justify-center">
            <div className="p-4 rounded-lg shadow-lg max-w-[250px]" style={{ backgroundColor: 'var(--card-bg)', border: 'var(--card-border)' }}>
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

      <section className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8 w-full">
        <Card className="glass-card rounded-3xl liquid-scale hover:depth-3 transition-all duration-500">
          <CardContent className="pt-8 p-8">
            <div className="mb-6 liquid-float">
              <Stethoscope className="h-16 w-16 text-primary drop-shadow-lg" />
            </div>
            <h2 className="text-xl font-semibold mb-3">{t('Insurance Information')}</h2>
            <p className="text-muted-foreground mb-6">
              {t('Find out if you qualify for free or low-cost health coverage.')}
            </p>
            <Link href="/coverage-quiz">
              <GlassButton variant="link" size="sm">{t('Learn More')} →</GlassButton>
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
              <GlassButton variant="link" size="sm">{t('Find Clinics')} →</GlassButton>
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
              <GlassButton variant="link" size="sm">{t('View More')} →</GlassButton>
            </Link>
          </CardContent>
        </Card>

        <Card className="glass-card rounded-3xl liquid-scale hover:depth-3 transition-all duration-500">
          <CardContent className="pt-8 p-8">
            <div className="mb-6 liquid-float" style={{ animationDelay: '6s' }}>
              <Building2 className="h-16 w-16 text-primary drop-shadow-lg" />
            </div>
            <h2 className="text-xl font-semibold mb-3">{t('Insurance Providers')}</h2>
            <p className="text-muted-foreground mb-6">
              {t('Browse 50+ health insurance providers and compare plans.')}
            </p>
            <Link href="/insurance-providers">
              <GlassButton variant="link" size="sm">{t('View Providers')} →</GlassButton>
            </Link>
          </CardContent>
        </Card>
      </section>

      {/* Partnership Announcement Section */}
      <section className="glass-effect rounded-3xl p-6 md:p-8 depth-3 liquid-scale w-full max-w-full liquid-float bg-gradient-to-r from-green-50 to-blue-50">
        <div className="text-center space-y-4">
          <div className="inline-block bg-green-100 text-green-800 px-4 py-2 rounded-full text-sm font-medium">
            {t('New Partnership')}
          </div>
          <h2 className="text-2xl md:text-3xl font-bold text-green-800">
            {t('Partnering with Glow Community Center')}
          </h2>
          <p className="text-lg text-gray-700 max-w-3xl mx-auto">
            {t('We are excited to announce our new partnership with Glow Community Center to expand healthcare access and wellness programs in our community. Together, we are bringing more resources and support directly to families who need it most.')}
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center mt-6">
            <Link href="/about">
              <Button data-testid="button-partnership-learn-more" className="bg-green-600 hover:bg-green-700 text-white px-6 py-2">
                {t('Learn More About Our Partnership')}
              </Button>
            </Link>
            <Link href="/contact">
              <Button data-testid="button-partnership-get-involved" variant="outline" className="border-green-600 text-green-600 hover:bg-green-50 px-6 py-2">
                {t('Get Involved')}
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Upcoming Events Section */}
      <section className="w-full max-w-full">
        <h2 className="text-xl font-semibold text-gray-700 mb-4">{t('Upcoming Events')}</h2>
        <div className="rounded-3xl overflow-hidden shadow-xl bg-black flex flex-col md:flex-row">
          {/* Image panel */}
          <div className="md:w-2/5 bg-black flex items-center justify-center p-8 min-h-[180px]">
            <img
              src="/assets/techweek-ny-black.png"
              alt="NYC Tech Week 2026"
              className="w-full max-w-[280px] object-contain"
            />
          </div>
          {/* Content panel */}
          <div className="flex-1 bg-gradient-to-br from-gray-900 via-gray-800 to-black p-7 flex flex-col justify-center space-y-4">
            <div className="flex flex-wrap gap-2">
              <span className="bg-white text-black px-3 py-1 rounded-full text-xs font-bold">{t('Upcoming')}</span>
              <span className="bg-blue-500 text-white px-3 py-1 rounded-full text-xs font-semibold">June 1–7, 2026</span>
              <span className="bg-gray-700 text-gray-200 px-3 py-1 rounded-full text-xs font-medium">Manhattan, NYC</span>
            </div>
            <h3 className="text-2xl md:text-3xl font-bold text-white">{t('NYC Tech Week 2026')}</h3>
            <p className="text-gray-300 text-sm leading-relaxed">
              {t('HealthBridge is hosting an event at NYC Tech Week 2026 — one of the largest tech gatherings in New York. Join us June 1–7 in Manhattan as we bring together founders, technologists, and healthcare innovators to explore the future of accessible healthcare.')}
            </p>
            <p className="text-gray-400 text-xs font-medium">#NYCTechWeek</p>
          </div>
        </div>
      </section>

      {/* Previous Events Section */}
      <section className="w-full max-w-full">
        <h2 className="text-xl font-semibold text-gray-500 mb-4">{t('Previous Events')}</h2>
        <div className="glass-card rounded-2xl p-5 flex flex-col sm:flex-row items-center gap-5 opacity-80">
          <div className="shrink-0">
            <div className="rounded-xl p-3 bg-blue-900/10">
              <img
                src="/assets/congressional-app-challenge.png"
                alt="Congressional App Challenge"
                className="h-20 w-auto object-contain"
              />
            </div>
          </div>
          <div className="flex-1 text-center sm:text-left space-y-1">
            <div className="inline-block bg-yellow-100 text-yellow-800 px-3 py-1 rounded-full text-xs font-bold mb-1">
              🏆 {t('1st Place Winner')}
            </div>
            <h3 className="text-lg font-semibold">{t('Congressional App Challenge Winner')}</h3>
            <p className="text-sm text-muted-foreground">
              {t('{{HealthBridge}} is proud to announce that we have won 1st place in the Congressional App Challenge for New York\'s 3rd Congressional District, represented by Congressman Tom Suozzi.')}
            </p>
          </div>
        </div>
      </section>

      {/* Social Media Section */}
      <section className="text-center space-y-6 py-8">
        <h2 className="text-2xl font-semibold">{t('Connect With Us')}</h2>
        <p className="text-muted-foreground mb-8">
          {t('Follow us on social media for health tips, community updates, and latest resources')}
        </p>
        <div className="flex justify-center gap-6">
          <a 
            href="https://www.instagram.com/health_bridge_us/?hl=en"
            target="_blank"
            rel="noopener noreferrer"
            className="glass-card rounded-2xl p-4 liquid-scale hover:depth-2 transition-all duration-300 group"
          >
            <div className="flex flex-col items-center gap-3">
              <div className="w-12 h-12 bg-gradient-to-br from-purple-500 via-pink-500 to-orange-400 rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                <svg className="w-6 h-6 text-white" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
                </svg>
              </div>
              <span className="text-sm font-medium">Instagram</span>
            </div>
          </a>
          
          <a 
            href="https://www.reddit.com/user/Health_Bridge/"
            target="_blank"
            rel="noopener noreferrer"
            className="glass-card rounded-2xl p-4 liquid-scale hover:depth-2 transition-all duration-300 group"
          >
            <div className="flex flex-col items-center gap-3">
              <div className="w-12 h-12 bg-gradient-to-br from-orange-600 to-red-500 rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                <svg className="w-6 h-6 text-white" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0zm5.01 4.744c.688 0 1.25.561 1.25 1.249a1.25 1.25 0 0 1-2.498.056l-2.597-.547-.8 3.747c1.824.07 3.48.632 4.674 1.488.308-.309.73-.491 1.207-.491.968 0 1.754.786 1.754 1.754 0 .716-.435 1.333-1.01 1.614a3.111 3.111 0 0 1 .042.52c0 2.694-3.13 4.87-7.004 4.87-3.874 0-7.004-2.176-7.004-4.87 0-.183.015-.366.043-.534A1.748 1.748 0 0 1 4.028 12c0-.968.786-1.754 1.754-1.754.463 0 .898.196 1.207.49 1.207-.883 2.878-1.43 4.744-1.487l.885-4.182a.342.342 0 0 1 .14-.197.35.35 0 0 1 .238-.042l2.906.617a1.214 1.214 0 0 1 1.108-.701zM9.25 12C8.561 12 8 12.562 8 13.25c0 .687.561 1.248 1.25 1.248.687 0 1.248-.561 1.248-1.249 0-.688-.561-1.249-1.249-1.249zm5.5 0c-.687 0-1.248.561-1.248 1.25 0 .687.561 1.248 1.249 1.248.688 0 1.249-.561 1.249-1.249 0-.687-.562-1.249-1.25-1.249zm-5.466 3.99a.327.327 0 0 0-.231.094.33.33 0 0 0 0 .463c.842.842 2.484.913 2.961.913.477 0 2.105-.056 2.961-.913a.361.361 0 0 0 .029-.463.33.33 0 0 0-.464 0c-.547.533-1.684.73-2.512.73-.828 0-1.979-.196-2.512-.73a.326.326 0 0 0-.232-.095z"/>
                </svg>
              </div>
              <span className="text-sm font-medium">Reddit</span>
            </div>
          </a>
        </div>
      </section>
    </div>
  );
}