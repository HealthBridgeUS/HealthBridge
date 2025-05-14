import React, { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import { useTranslation } from 'react-i18next';
import { Download, XCircle } from 'lucide-react';
import { Alert, AlertTitle, AlertDescription } from '@/components/ui/alert';
import { Link } from 'wouter';

// Define the BeforeInstallPromptEvent interface
interface BeforeInstallPromptEvent extends Event {
  readonly platforms: string[];
  readonly userChoice: Promise<{
    outcome: 'accepted' | 'dismissed';
    platform: string;
  }>;
  prompt(): Promise<void>;
}

interface InstallPromptProps {
  onClose?: () => void;
}

export function InstallPrompt({ onClose }: InstallPromptProps) {
  const { t } = useTranslation();
  const [installPrompt, setInstallPrompt] = useState<BeforeInstallPromptEvent | null>(null);
  const [isOpen, setIsOpen] = useState(true);
  const [isMobile, setIsMobile] = useState(false);
  const [installDismissed, setInstallDismissed] = useState(() => {
    return localStorage.getItem('installPromptDismissed') === 'true';
  });
  const [browser, setBrowser] = useState('');
  const [os, setOS] = useState('');

  // Check if app is installed (PWA)
  const isAppInstalled = (): boolean => {
    return window.matchMedia('(display-mode: standalone)').matches || 
           (window.navigator as any).standalone === true;
  };

  useEffect(() => {
    // Detect browser and device
    const ua = navigator.userAgent;
    const isMobileDevice = /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(ua);
    setIsMobile(isMobileDevice);
    
    // Detect OS
    if (/iPhone|iPad|iPod/i.test(ua)) {
      setOS('iOS');
    } else if (/Android/i.test(ua)) {
      setOS('Android');
    } else if (/Win/i.test(ua)) {
      setOS('Windows');
    } else if (/Mac/i.test(ua)) {
      setOS('macOS');
    } else if (/Linux/i.test(ua)) {
      setOS('Linux');
    }
    
    // Detect browser
    if (/CriOS/i.test(ua)) {
      setBrowser('Chrome iOS');
    } else if (/FxiOS/i.test(ua)) {
      setBrowser('Firefox iOS');
    } else if (/EdgiOS/i.test(ua)) {
      setBrowser('Edge iOS');
    } else if (/OPiOS/i.test(ua)) {
      setBrowser('Opera iOS');
    } else if (/Safari/i.test(ua) && !/Chrome/i.test(ua)) {
      setBrowser('Safari');
    } else if (/Chrome/i.test(ua) && /Android/i.test(ua)) {
      setBrowser('Chrome Android');
    } else if (/Firefox/i.test(ua)) {
      setBrowser('Firefox');
    } else if (/Edge/i.test(ua)) {
      setBrowser('Edge');
    } else if (/Chrome/i.test(ua)) {
      setBrowser('Chrome');
    } else if (/Opera|OPR/i.test(ua)) {
      setBrowser('Opera');
    }

    // Don't show the prompt if the app is already installed or the prompt was dismissed
    if (isAppInstalled() || installDismissed) {
      return;
    }

    // Listen for beforeinstallprompt event (Chrome, Edge, Opera, Firefox Android)
    const handleBeforeInstallPrompt = (e: Event) => {
      // Prevent browser from showing the default install prompt
      e.preventDefault();
      // Stash the event so it can be triggered later
      setInstallPrompt(e as BeforeInstallPromptEvent);
    };

    window.addEventListener('beforeinstallprompt', handleBeforeInstallPrompt);

    return () => {
      window.removeEventListener('beforeinstallprompt', handleBeforeInstallPrompt);
    };
  }, [installDismissed]);

  const handleInstall = async () => {
    if (installPrompt) {
      try {
        // Show the install prompt
        await installPrompt.prompt();
        
        // Wait for the user to respond to the prompt
        const choiceResult = await installPrompt.userChoice;
        
        if (choiceResult.outcome === 'accepted') {
          // Successfully installed
          setInstallPrompt(null);
          handleClose();
        }
      } catch (error) {
        console.error('Error installing app:', error);
      }
    }
  };

  const handleDismiss = () => {
    // Remember that the user dismissed the prompt
    localStorage.setItem('installPromptDismissed', 'true');
    setInstallDismissed(true);
    handleClose();
  };

  const handleClose = () => {
    setIsOpen(false);
    if (onClose) {
      onClose();
    }
  };

  // Get installation instructions based on browser and OS
  const getInstallInstructions = () => {
    // Safari on iOS
    if (browser === 'Safari' && os === 'iOS') {
      return (
        <div className="flex flex-col gap-2 my-4">
          <p className="text-sm">To install on your iPhone or iPad:</p>
          <ol className="list-decimal pl-5 text-sm space-y-2">
            <li>Tap the Share button <span className="inline-block w-5 h-5 bg-gray-200 rounded-full text-center leading-5">↑</span> at the bottom of the screen</li>
            <li>Scroll down and tap <strong>Add to Home Screen</strong></li>
            <li>Tap <strong>Add</strong> in the top right corner</li>
          </ol>
        </div>
      );
    }
    
    // Chrome on Android
    if (browser === 'Chrome Android') {
      return (
        <div className="flex flex-col gap-2 my-4">
          <p className="text-sm">To install on your Android device:</p>
          <ol className="list-decimal pl-5 text-sm space-y-2">
            <li>Tap the menu icon <span className="inline-block w-5 h-5 text-center leading-5">⋮</span> in the top right</li>
            <li>Tap <strong>Install app</strong> or <strong>Add to Home screen</strong></li>
            <li>Follow the on-screen instructions</li>
          </ol>
        </div>
      );
    }
    
    // Chrome on Desktop
    if ((browser === 'Chrome' || browser === 'Edge') && (os === 'Windows' || os === 'macOS' || os === 'Linux')) {
      return (
        <div className="flex flex-col gap-2 my-4">
          <p className="text-sm">To install on your desktop:</p>
          <ol className="list-decimal pl-5 text-sm space-y-2">
            <li>Click the install icon <span className="inline-block w-5 h-5 text-center leading-5">+</span> in the address bar</li>
            <li>Click <strong>Install</strong> in the dialog that appears</li>
          </ol>
        </div>
      );
    }
    
    // Default instructions for unsupported browsers
    return (
      <div className="flex flex-col gap-2 my-4">
        <p className="text-sm">For the best experience:</p>
        <ul className="list-disc pl-5 text-sm space-y-1">
          <li>On iOS: Use Safari and tap Share → Add to Home Screen</li>
          <li>On Android: Use Chrome and tap menu → Install app</li>
          <li>On desktop: Use Chrome or Edge and click the install icon in the address bar</li>
        </ul>
        <p className="text-sm mt-2">
          <Link href="/settings#install">
            <a className="text-primary underline">View detailed instructions</a>
          </Link>
        </p>
      </div>
    );
  };

  // As a card for in-page embed
  if (onClose) {
    return (
      <Alert className="border-primary/20 bg-primary/5">
        <div className="flex justify-between items-start">
          <div className="flex items-start gap-3">
            <Download className="h-5 w-5 text-primary" />
            <div>
              <AlertTitle className="mb-2">{t('Install Health Bridge App')}</AlertTitle>
              <AlertDescription>
                <p className="mb-2">
                  {t('Access Health Bridge quickly and enjoy features like:')}
                </p>
                <ul className="list-disc pl-5 text-sm mb-4 space-y-1">
                  <li>{t('Faster load times')}</li>
                  <li>{t('Offline access to information')}</li>
                  <li>{t('Home screen access')}</li>
                </ul>
                {getInstallInstructions()}
                <div className="flex gap-3 mt-4">
                  {installPrompt && (
                    <Button size="sm" onClick={handleInstall} className="gap-1">
                      <Download className="h-4 w-4" />
                      {t('Install Now')}
                    </Button>
                  )}
                  <Button variant="outline" size="sm" onClick={handleDismiss}>
                    {t('Not Now')}
                  </Button>
                </div>
              </AlertDescription>
            </div>
          </div>
          <Button variant="ghost" size="icon" onClick={handleClose} className="h-6 w-6 -mt-1 -mr-1">
            <XCircle className="h-5 w-5" />
          </Button>
        </div>
      </Alert>
    );
  }

  // As a bottom sheet (original behavior)
  return (
    <Sheet open={isOpen} onOpenChange={setIsOpen}>
      <SheetContent side="bottom" className="rounded-t-xl">
        <SheetHeader className="text-left">
          <SheetTitle>{t('Add Health Bridge to Home Screen')}</SheetTitle>
          <SheetDescription>
            {t('Access Health Bridge quickly and use it offline like a regular app.')}
          </SheetDescription>
        </SheetHeader>
        
        {getInstallInstructions()}
        
        <div className="flex flex-row items-center justify-center gap-4 mt-6">
          <Button variant="outline" onClick={handleDismiss}>
            {t('Not Now')}
          </Button>
          {installPrompt && (
            <Button variant="default" onClick={handleInstall} className="gap-2">
              <Download className="h-4 w-4" />
              {t('Install App')}
            </Button>
          )}
        </div>
        <div className="mt-4 text-center text-xs text-muted-foreground">
          {t('You can always install from the browser menu later')}
        </div>
      </SheetContent>
    </Sheet>
  );
}

export default InstallPrompt;

export default InstallPrompt;