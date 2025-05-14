import React, { useEffect, useState } from 'react';
import { useLocation, Link } from 'wouter';
import { 
  Home, Map, FileText, CalendarDays, User, Settings, 
  PanelBottom, ChevronUp, Menu, Search
} from 'lucide-react';
import { useTranslation } from 'react-i18next';

export function MobileNavigation() {
  // Get current location
  const [location, navigate] = useLocation();
  
  // Get translation function
  let t;
  try {
    const translation = useTranslation();
    t = translation.t;
  } catch(e) {
    console.error("Error using translation hook:", e);
    t = (key: string) => key;
  }
  
  // Local state
  const [isPortrait, setIsPortrait] = useState(true);
  const [isPWA, setIsPWA] = useState(false);

  useEffect(() => {
    try {
      // Check if the app is running as a PWA
      const isStandalone = window.matchMedia('(display-mode: standalone)').matches || 
                          (window.navigator as any).standalone === true;
      setIsPWA(isStandalone);
      
      // Check if device is in portrait mode
      const checkOrientation = () => {
        setIsPortrait(window.innerHeight > window.innerWidth);
      };
      
      // Initial check
      checkOrientation();
      
      // Add event listener for orientation changes
      window.addEventListener('resize', checkOrientation);
      
      return () => {
        window.removeEventListener('resize', checkOrientation);
      };
    } catch(e) {
      console.error("Error in MobileNavigation useEffect:", e);
    }
  }, []);

  const isActive = (path: string) => {
    if (path === '/') {
      return location === path;
    }
    return typeof location === 'string' && location.startsWith(path);
  };

  // Main navigation items
  const mainNavItems = [
    { path: '/', label: t('Home'), icon: Home },
    { path: '/clinics', label: t('Clinics'), icon: Map },
    { path: '/resources', label: t('Resources'), icon: FileText },
    { path: '/appointments', label: t('Appointments'), icon: CalendarDays },
    { path: '/profile', label: t('Profile'), icon: User }
  ];

  // If not running as a PWA and in portrait mode, show app download button
  if (!isPWA && isPortrait) {
    mainNavItems.splice(4, 0, { 
      path: '/settings#install', 
      label: t('Get App'), 
      icon: PanelBottom 
    });
  }

  // Only show on mobile devices and in portrait orientation when installed as PWA
  return (
    <nav className={`fixed bottom-0 left-0 right-0 bg-background border-t border-border shadow-lg z-40 md:hidden ${
      !isPortrait && 'hidden'
    }`}>
      <div className="flex justify-between items-center px-1 py-1">
        {mainNavItems.map((item) => {
          const Icon = item.icon;
          const active = isActive(item.path);
          
          return (
            <Link key={item.path} href={item.path}>
              <span className={`flex flex-col items-center justify-center p-2 rounded-lg transition-colors cursor-pointer ${
                active ? 'text-primary bg-primary/10' : 'text-muted-foreground hover:bg-muted/50'
              }`}>
                <Icon size={22} className={active ? 'animate-pulse' : ''} />
                <span className="text-xs mt-1 font-medium">{item.label}</span>
              </span>
            </Link>
          );
        })}
        
        <Link href="/settings">
          <span className={`flex flex-col items-center justify-center p-2 rounded-lg transition-colors cursor-pointer ${
            isActive('/settings') ? 'text-primary bg-primary/10' : 'text-muted-foreground hover:bg-muted/50'
          }`}>
            <Settings size={22} className={isActive('/settings') ? 'animate-pulse' : ''} />
            <span className="text-xs mt-1 font-medium">{t('Settings')}</span>
          </span>
        </Link>
      </div>
      
      {/* Add safe area padding for iOS devices */}
      <div className="h-[env(safe-area-inset-bottom, 0px)]"></div>
    </nav>
  );
}

export default MobileNavigation;