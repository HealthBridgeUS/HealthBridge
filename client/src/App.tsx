import { useEffect, useState } from "react";
import { Switch, Route, useLocation } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import Navbar from "@/components/Navbar";
import Home from "@/pages/home";
import About from "@/pages/about";
import Resources from "@/pages/resources";
import Eligibility from "@/pages/eligibility";
import Clinics from "@/pages/clinics";
import Contact from "@/pages/contact";
import AdminPage from "@/pages/admin";
import SettingsPage from "@/pages/settings";
import NotFound from "@/pages/not-found";
import "./lib/i18n"; // Import i18n configuration
import MobileNavigation from "@/components/MobileNavigation";
import OfflineBanner from "@/components/OfflineBanner";
import InstallPrompt from "@/components/InstallPrompt";
import { useTranslation } from "react-i18next";

// PWA components enabled

function Router() {
  const [location] = useLocation();
  const { t } = useTranslation();
  const [showInstallPrompt, setShowInstallPrompt] = useState(false);
  const [isPWA, setIsPWA] = useState(false);

  useEffect(() => {
    // Check if the app is running as a PWA
    const isStandalone = window.matchMedia('(display-mode: standalone)').matches || 
                        (window.navigator as any).standalone === true;
    setIsPWA(isStandalone);

    // Only show the install prompt on the homepage and if not already installed
    if (location === '/' && !isStandalone) {
      // Delay showing the prompt to not overwhelm users immediately
      const timer = setTimeout(() => {
        setShowInstallPrompt(true);
      }, 3000);
      
      return () => clearTimeout(timer);
    } else {
      setShowInstallPrompt(false);
    }
  }, [location]);

  // Add padding at the bottom when mobile navigation is visible (for small screens)
  const mainClass = `container mx-auto px-4 py-8 ${!isPWA ? 'pb-16 sm:pb-8' : ''}`;

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Navbar />
      <OfflineBanner />
      
      {showInstallPrompt && (
        <div className="px-4 mb-4">
          <InstallPrompt onClose={() => setShowInstallPrompt(false)} />
        </div>
      )}
      
      <main className={mainClass}>
        <Switch>
          <Route path="/" component={Home} />
          <Route path="/about" component={About} />
          <Route path="/resources" component={Resources} />
          <Route path="/eligibility" component={Eligibility} />
          <Route path="/clinics" component={Clinics} />
          <Route path="/contact" component={Contact} />
          <Route path="/admin" component={AdminPage} />
          <Route path="/settings" component={SettingsPage} />
          <Route path="/appointments" component={() => import('./pages/appointments').then(module => ({ default: module.default }))} />
          <Route path="/profile" component={() => import('./pages/profile').then(module => ({ default: module.default }))} />
          <Route component={NotFound} />
        </Switch>
      </main>
      
      {/* Bottom Navigation for Mobile */}
      <MobileNavigation />
    </div>
  );
}

function App() {
  useEffect(() => {
    // Register service worker
    if ('serviceWorker' in navigator) {
      window.addEventListener('load', () => {
        navigator.serviceWorker.register('/sw.js')
          .then(registration => {
            console.log('Service Worker registered with scope:', registration.scope);
          })
          .catch(error => {
            console.error('Service Worker registration failed:', error);
          });
      });
    }
    
    // Set viewport-fit=cover for iOS devices to handle notches and home indicators
    const meta = document.createElement('meta');
    meta.name = 'viewport';
    meta.content = 'width=device-width, initial-scale=1.0, viewport-fit=cover';
    document.head.appendChild(meta);
  }, []);

  return (
    <QueryClientProvider client={queryClient}>
      <Router />
      <Toaster />
    </QueryClientProvider>
  );
}

export default App;