import React, { useState, useEffect } from 'react';
import { useLocation, Link } from 'wouter';
import { 
  Home, Info, Map, FileText, Phone, User, Settings, Download
} from 'lucide-react';
import { isAppInstalled } from '../lib/pwa';

export function MobileNavigation() {
  const [location] = useLocation();
  const [showAppButton, setShowAppButton] = useState(false);
  
  useEffect(() => {
    try {
      // Disable PWA features in Replit preview
      const isReplit = window.location.host.includes('replit');
      
      if (!isReplit) {
        // Use our improved PWA utility to check installation status
        const appInstalled = isAppInstalled();
        setShowAppButton(!appInstalled);
        
        // Listen for app installation to hide the button if installed
        const handleAppInstalled = () => setShowAppButton(false);
        window.addEventListener('app-installed', handleAppInstalled);
        
        return () => {
          window.removeEventListener('app-installed', handleAppInstalled);
        };
      } else {
        // In preview mode, don't show the button
        setShowAppButton(false);
      }
    } catch (error) {
      console.error("Error checking PWA installation status:", error);
      setShowAppButton(false);
    }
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
            <div className="flex items-center justify-center gap-2 p-3 bg-primary text-white rounded-full shadow-lg mx-auto w-48 cursor-pointer">
              <Download size={18} />
              <span className="font-medium">Get the App</span>
            </div>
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
                <div className={`flex flex-col items-center p-2 w-full cursor-pointer ${
                  active ? 'text-primary' : 'text-muted-foreground'
                }`}>
                  <Icon size={20} />
                  <span className="text-xs mt-1">{item.label}</span>
                </div>
              </Link>
            );
          })}
        </div>
      </nav>
    </>
  );
}

export default MobileNavigation;