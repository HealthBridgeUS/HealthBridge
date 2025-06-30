import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import Home from "@/pages/home";
import About from "@/pages/about";
import Resources from "@/pages/resources";
import Eligibility from "@/pages/eligibility";
import Clinics from "@/pages/clinics";
import Contact from "@/pages/contact";
import DonatePage from "@/pages/donate-v2";
import CoverageQuizPage from "@/pages/coverage-quiz-new";
import AdminPage from "@/pages/admin";
import SettingsPage from "@/pages/settings";
import Newsletter from "@/pages/newsletter";
import NotFound from "@/pages/not-found";

function Router() {
  return (
    <div className="min-h-screen liquid-bg w-full overflow-x-hidden">
      <main className="w-full max-w-7xl mx-auto px-4 py-8">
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