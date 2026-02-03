import React, { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";

// Define the BeforeInstallPromptEvent interface
interface BeforeInstallPromptEvent extends Event {
  readonly platforms: string[];
  readonly userChoice: Promise<{
    outcome: 'accepted' | 'dismissed';
    platform: string;
  }>;
  prompt(): Promise<void>;
}

export function InstallPrompt() {
  const [installPrompt, setInstallPrompt] = useState<BeforeInstallPromptEvent | null>(null);
  const [isOpen, setIsOpen] = useState(false);
  const [installDismissed, setInstallDismissed] = useState(() => {
    return localStorage.getItem('installPromptDismissed') === 'true';
  });

  // Check if app is installed (PWA)
  const isAppInstalled = (): boolean => {
    return window.matchMedia('(display-mode: standalone)').matches || 
           (window.navigator as any).standalone === true;
  };

  useEffect(() => {
    // Don't show the prompt if the app is already installed or the prompt was dismissed
    if (isAppInstalled() || installDismissed) {
      return;
    }

    // Listen for beforeinstallprompt event
    const handleBeforeInstallPrompt = (e: Event) => {
      // Prevent Chrome 67+ from automatically showing the prompt
      e.preventDefault();
      // Stash the event so it can be triggered later
      setInstallPrompt(e as BeforeInstallPromptEvent);
      
      // Show the prompt after a short delay
      setTimeout(() => {
        setIsOpen(true);
      }, 3000);
    };

    window.addEventListener('beforeinstallprompt', handleBeforeInstallPrompt);

    return () => {
      window.removeEventListener('beforeinstallprompt', handleBeforeInstallPrompt);
    };
  }, [installDismissed]);

  const handleInstall = async () => {
    if (!installPrompt) return;

    try {
      // Show the install prompt
      await installPrompt.prompt();
      
      // Wait for the user to respond to the prompt
      const choiceResult = await installPrompt.userChoice;
      
      if (choiceResult.outcome === 'accepted') {
        // Successfully installed
        setInstallPrompt(null);
        setIsOpen(false);
      }
    } catch (error) {
      console.error('Error installing app:', error);
    }
  };

  const handleDismiss = () => {
    setIsOpen(false);
    // Remember that the user dismissed the prompt
    localStorage.setItem('installPromptDismissed', 'true');
    setInstallDismissed(true);
  };

  // Don't render if there's no install prompt or if the app is installed
  if (!installPrompt || isAppInstalled()) {
    return null;
  }

  return (
    <Sheet open={isOpen} onOpenChange={setIsOpen}>
      <SheetContent side="bottom" className="rounded-t-xl">
        <SheetHeader className="text-left">
          <SheetTitle>Add Health Bridge to Home Screen</SheetTitle>
          <SheetDescription>
            Access Health Bridge quickly and use it offline like a regular app.
          </SheetDescription>
        </SheetHeader>
        <div className="flex flex-row items-center justify-center gap-4 mt-6">
          <Button variant="outline" onClick={handleDismiss}>
            Not Now
          </Button>
          <Button variant="default" onClick={handleInstall}>
            Install App
          </Button>
        </div>
        <div className="mt-4 text-center text-xs text-muted-foreground">
          You can always install from the browser menu later
        </div>
      </SheetContent>
    </Sheet>
  );
}

export default InstallPrompt;