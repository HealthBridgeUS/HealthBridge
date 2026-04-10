import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { useEffect, useState } from "react";
import "./lib/i18n";
import Navbar from "@/components/Navbar";
import { MobileNavigation } from "@/components/MobileNavigation";
import AppDownloadPromotion from "@/components/AppDownloadPromotion";
import Home from "@/pages/home";
import About from "@/pages/about";
import Resources from "@/pages/resources";
import Eligibility from "@/pages/eligibility";
import Clinics from "@/pages/clinics";
import Contact from "@/pages/contact";
import DonatePage from "@/pages/donate-new";
import CoverageQuizPage from "@/pages/coverage-quiz-new";
import AdminPage from "@/pages/admin";
import SettingsPage from "@/pages/settings";
import Events from "@/pages/events";
import InsuranceProviders from "@/pages/insurance-providers";
import Newsletter from "@/pages/newsletter";
import PrivacyPolicy from "@/pages/privacy-policy";
import NotFound from "@/pages/not-found";
import ChatWidget from "@/components/ChatWidget";
import AnnouncementPopup from "@/components/AnnouncementPopup";
import GlobalEffects from "@/components/GlobalEffects";

function Router() {
  const [isPWA, setIsPWA] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    // Check if running in PWA mode
    const isPWAMode = window.matchMedia('(display-mode: standalone)').matches ||
                     (window.navigator as any).standalone ||
                     document.referrer.includes('android-app://');
    setIsPWA(isPWAMode);

    // Check if mobile
    const checkMobile = () => {
      setIsMobile(window.innerWidth <= 768);
    };
    
    checkMobile();
    window.addEventListener('resize', checkMobile);
    
    return () => {
      window.removeEventListener('resize', checkMobile);
    };
  }, []);
  
  // Always use mobile-style navigation since we want hamburger menu on all screen sizes
  const showMobileNav = true;
  
  const toggleMobileMenu = () => setIsMobileMenuOpen(!isMobileMenuOpen);
  
  return (
    <div className="min-h-screen liquid-bg w-full overflow-x-hidden">
      <GlobalEffects />

      {/* Always show navbar with hamburger menu */}
      <Navbar />
      
      <main className={`w-full max-w-7xl mx-auto px-4 ${showMobileNav ? 'py-4 pb-20 mt-4' : 'py-8 mt-4'}`}>
        <Switch>
          <Route path="/" component={Home} />
          <Route path="/about" component={About} />
          <Route path="/resources" component={Resources} />
          <Route path="/eligibility" component={Eligibility} />
          <Route path="/clinics" component={Clinics} />
          <Route path="/contact" component={Contact} />
          <Route path="/donate" component={DonatePage} />
          <Route path="/coverage-quiz" component={CoverageQuizPage} />
          <Route path="/events" component={Events} />
          <Route path="/newsletter" component={Newsletter} />
          <Route path="/insurance-providers" component={InsuranceProviders} />
          <Route path="/admin" component={AdminPage} />
          <Route path="/Admin" component={AdminPage} />
          <Route path="/settings" component={SettingsPage} />
          <Route path="/privacy-policy" component={PrivacyPolicy} />
          <Route component={NotFound} />
        </Switch>
      </main>
      
      {/* Show mobile navigation on mobile devices or when in PWA mode */}
      {showMobileNav && <MobileNavigation />}
      
      {/* App Download Promotion for Desktop only */}
      {!isPWA && !isMobile && <AppDownloadPromotion />}
      
      <ChatWidget />
      <AnnouncementPopup />
    </div>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <Router />
      <Toaster />
    </QueryClientProvider>
  );
}

export default App;