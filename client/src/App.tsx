import { Switch, Route } from "wouter";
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
import { useEffect } from "react";
import { setupInstallPrompt, initOfflineMode } from "./lib/pwa";
import MobileNavigation from "@/components/MobileNavigation";

// PWA-enabled App with safe initialization

function Router() {
  // Initialize PWA features after component mount, only in production
  useEffect(() => {
    try {
      // Check if we're running in production mode
      const isProd = !window.location.host.includes('replit');
      
      // Only run PWA initialization in production or when explicitly enabled
      if (isProd) {
        console.log("Initializing PWA features");
        // Set up install prompt capture
        setupInstallPrompt();
        // Initialize offline mode detection
        initOfflineMode();
      } else {
        console.log("PWA features disabled in preview mode");
      }
    } catch (error) {
      console.log("PWA feature initialization error:", error);
    }
  }, []);

  return (
    <div className="min-h-screen bg-background pb-16 md:pb-0">
      <Navbar />
      
      <main className="container mx-auto px-4 py-8">
        <Switch>
          <Route path="/" component={Home} />
          <Route path="/about" component={About} />
          <Route path="/resources" component={Resources} />
          <Route path="/eligibility" component={Eligibility} />
          <Route path="/clinics" component={Clinics} />
          <Route path="/contact" component={Contact} />
          <Route path="/admin" component={AdminPage} />
          <Route path="/settings" component={SettingsPage} />
          <Route component={NotFound} />
        </Switch>
      </main>
      
      {/* Mobile bottom navigation for app-like experience */}
      <MobileNavigation />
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