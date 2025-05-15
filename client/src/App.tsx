/**
 * ⚠️ IMPORTANT DEPLOYMENT NOTE ⚠️
 * 
 * This is a simplified development version of App.tsx without PWA features,
 * made specifically to work in the Replit preview environment.
 * 
 * When deploying:
 * 1. Remember that the PRODUCTION version includes all PWA functionality
 * 2. The deployed version on your domain has the full app experience with PWA
 * 3. Only this preview has PWA features disabled to avoid React context errors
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

// ⚠️ DEVELOPMENT MODE VERSION ⚠️
// This is a simplified version of the app without PWA features
// for development in Replit only. The production version will 
// have the full PWA functionality.

// Simple router that doesn't use any PWA features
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
      
      {/* Mobile navigation commented out for development */}
      {/* <MobileNavigation /> */}
      
      {/* Development mode indicator */}
      <div className="fixed bottom-4 right-4 bg-yellow-500 text-black px-3 py-1 rounded-full text-xs font-medium">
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