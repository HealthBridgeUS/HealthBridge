import React, { useState, useEffect } from 'react';
import { useLocation, Link } from 'wouter';
import { 
  Home, Info, Map, Phone, Heart, ClipboardCheck
} from 'lucide-react';

export function MobileNavigation() {
  const [location] = useLocation();
  const [isHeaderVisible, setIsHeaderVisible] = useState(true);
  const [lastScrollY, setLastScrollY] = useState(0);

  const isActive = (path: string) => location === path;

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      
      if (currentScrollY < lastScrollY || currentScrollY < 50) {
        // Scrolling up or at top
        setIsHeaderVisible(true);
      } else if (currentScrollY > lastScrollY && currentScrollY > 100) {
        // Scrolling down
        setIsHeaderVisible(false);
      }
      
      setLastScrollY(currentScrollY);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [lastScrollY]);

  // Mobile navigation items
  const navItems = [
    { path: '/', label: 'Home', icon: Home },
    { path: '/coverage-quiz', label: 'Quiz', icon: ClipboardCheck },
    { path: '/clinics', label: 'Clinics', icon: Map },
    { path: '/contact', label: 'Contact', icon: Phone },
    { path: '/donate', label: 'Donate', icon: Heart }
  ];

  // Only show on mobile devices
  return (
    <>
      {/* Mobile header with scroll-based visibility */}
      <header className={`md:hidden glass-navbar py-4 px-4 fixed top-0 left-0 right-0 z-50 transition-transform duration-300 ${
        isHeaderVisible ? 'translate-y-0' : '-translate-y-full'
      }`}>
        <div className="flex items-center">
          <img 
            src="/assets/healthbridge-logo-new.png" 
            alt="HealthBridge Logo" 
            className="h-16 w-auto object-contain liquid-float"
          />
          <div className="ml-auto flex items-center gap-2">
            {/* You can add other mobile header items here */}
          </div>
        </div>
      </header>
      
      {/* Spacer to prevent content overlap */}
      <div className="md:hidden h-24"></div>
      
      {/* Bottom navigation */}
      <nav className="fixed bottom-0 left-0 right-0 glass-effect z-40 md:hidden rounded-t-3xl mx-2 mb-2">
        <div className="flex justify-between items-center">
          {navItems.map((item) => {
            const Icon = item.icon;
            const active = isActive(item.path);
            
            return (
              <Link key={item.path} href={item.path}>
                <div className={`flex flex-col items-center p-4 w-full cursor-pointer liquid-scale transition-all duration-300 ${
                  active ? 'text-primary glass-button rounded-2xl' : 'text-muted-foreground hover:text-primary'
                }`}>
                  <Icon size={22} className="drop-shadow-sm" />
                  <span className="text-xs mt-2 font-medium">{item.label}</span>
                </div>
              </Link>
            );
          })}
        </div>
      </nav>
      
      {/* Bottom spacer to prevent content overlap */}
      <div className="md:hidden h-20"></div>
    </>
  );
}

export default MobileNavigation;