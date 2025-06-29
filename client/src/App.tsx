import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { useEffect, useState } from "react";
import Navbar from "@/components/Navbar";
import MobileNavigation from "@/components/MobileNavigation";
import AppDownloadPromotion from "@/components/AppDownloadPromotion";
import Home from "@/pages/home";
import About from "@/pages/about";
import Resources from "@/pages/resources";
import Eligibility from "@/pages/eligibility";
import Clinics from "@/pages/clinics";
import Contact from "@/pages/contact";
import DonatePage from "@/pages/donate-v2";
import CoverageQuizPage from "@/pages/coverage-quiz";
import AdminPage from "@/pages/admin";
import SettingsPage from "@/pages/settings";
import Newsletter from "@/pages/newsletter";
import NotFound from "@/pages/not-found";
import "./lib/i18n"; // Import i18n configuration

function Router() {
  const [isPWA, setIsPWA] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  
  useEffect(() => {
    // Check if app is running as installed PWA
    const isStandalone = window.matchMedia('(display-mode: standalone)').matches;
    // Safari on iOS sets navigator.standalone to true when running as PWA
    const isIOSStandalone = ('standalone' in window.navigator) && 
      (window.navigator as any).standalone === true;
    const isWebView = window.navigator.userAgent.includes('wv');
    const isInAppBrowser = isIOSStandalone || isWebView;
    
    setIsPWA(isStandalone || isInAppBrowser);
    
    // Check if device is mobile - using more comprehensive detection
    const checkMobile = () => {
      const width = window.innerWidth;
      const isTouchDevice = 'ontouchstart' in window || navigator.maxTouchPoints > 0;
      const isMobileUserAgent = /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent);
      
      // Consider it mobile if screen is small OR it's a touch device with mobile user agent
      setIsMobile(width < 1024 || (isTouchDevice && isMobileUserAgent));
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
          <Route path="/newsletter" component={Newsletter} />
          <Route path="/admin" component={AdminPage} />
          <Route path="/settings" component={SettingsPage} />
          <Route component={NotFound} />
        </Switch>
      </main>
      
      {/* Show mobile navigation on mobile devices or when in PWA mode */}
      {showMobileNav && <MobileNavigation onMenuToggle={toggleMobileMenu} />}
      
      {/* App Download Promotion for Desktop only */}
      {!isPWA && !isMobile && <AppDownloadPromotion />}
      
      {/* Preview indicator - only in desktop preview */}
      {!isPWA && (
        <div className="fixed bottom-4 right-4 z-50 bg-blue-100 text-blue-800 px-2 py-1 rounded text-xs font-medium shadow-sm border border-blue-200">
          Desktop Preview
        </div>
      )}
    </div>
  );
}

function App() {
  return (
    <>
      <Router />
      <Toaster />
    </>
  );
}

export default App;