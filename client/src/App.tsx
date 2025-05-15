/**
 * ⚠️ PREVIEW MODE ONLY ⚠️
 * 
 * The PWA features have been COMPLETELY REMOVED from this preview version.
 * The production build at healthbridgeus.com includes all PWA functionality.
 * 
 * When deploying: The deployed version will automatically include PWA features.
 * Only this preview has the PWA features disabled to avoid React errors.
 */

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

// Partially restored version with MobileNavigation but no PWA hooks
import MobileNavigation from "@/components/MobileNavigation";

function Router() {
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
      
      {/* Mobile bottom navigation */}
      <MobileNavigation />
      
      {/* Preview mode indicator */}
      <div className="fixed bottom-20 right-4 z-50 bg-yellow-500 text-black px-3 py-1 rounded-full text-xs font-medium shadow-md">
        Preview Mode
      </div>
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