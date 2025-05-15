import React, { useState, useEffect } from 'react';
import { useLocation, Link } from 'wouter';
import { 
  Home, Info, Map, FileText, Phone, User, Settings, Download
} from 'lucide-react';

export function MobileNavigation() {
  const [location] = useLocation();
  const [showAppButton, setShowAppButton] = useState(false);
  
  useEffect(() => {
    // Only show Get App button if it's not already installed
    const isAppInstalled = window.matchMedia('(display-mode: standalone)').matches || 
                    (window.navigator as any).standalone === true;
    setShowAppButton(!isAppInstalled);
  }, []);

  const isActive = (path: string) => location === path;

  // Only show 4 nav items to avoid overflow
  const navItems = [
    { path: '/', label: 'Home', icon: Home },
    { path: '/clinics', label: 'Clinics', icon: Map },
    { path: '/resources', label: 'Resources', icon: FileText },
    { path: '/settings', label: 'Settings', icon: Settings }
  ];

  // Only show on mobile devices
  return (
    <>
      {showAppButton && (
        <div className="fixed bottom-16 left-0 right-0 p-2 bg-transparent z-50 md:hidden">
          <Link href="/settings">
            <a className="flex items-center justify-center gap-2 p-3 bg-primary text-white rounded-full shadow-lg mx-auto w-48">
              <Download size={18} />
              <span className="font-medium">Get the App</span>
            </a>
          </Link>
        </div>
      )}
      <nav className="fixed bottom-0 left-0 right-0 bg-background border-t border-border z-40 md:hidden">
        <div className="flex justify-between items-center">
          {navItems.map((item) => {
            const Icon = item.icon;
            const active = isActive(item.path);
            
            return (
              <Link key={item.path} href={item.path}>
                <a className={`flex flex-col items-center p-2 w-full ${
                  active ? 'text-primary' : 'text-muted-foreground'
                }`}>
                  <Icon size={20} />
                  <span className="text-xs mt-1">{item.label}</span>
                </a>
              </Link>
            );
          })}
        </div>
      </nav>
    </>
  );
}

export default MobileNavigation;