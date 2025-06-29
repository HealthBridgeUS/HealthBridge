import React, { useState, useEffect } from 'react';
import { useLocation, Link } from 'wouter';
import { 
  Home, Info, Map, Phone, Heart, ClipboardCheck, Menu
} from 'lucide-react';
import { Button } from '@/components/ui/button';

interface MobileNavigationProps {
  onMenuToggle?: () => void;
}

export function MobileNavigation({ onMenuToggle }: MobileNavigationProps) {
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
      {/* Mobile header - compact design that doesn't block content */}
      <header className="md:hidden bg-background/80 backdrop-blur-md border-b border-border/20 py-2 px-4 fixed top-0 left-0 right-0 z-50">
        <div className="flex items-center justify-between">
          <Link href="/">
            <img 
              src="/assets/healthbridge-logo-new.png" 
              alt="HealthBridge" 
              className="h-10 w-auto object-contain"
            />
          </Link>
          {onMenuToggle && (
            <Button
              variant="ghost"
              size="sm"
              onClick={onMenuToggle}
              className="p-2"
            >
              <Menu className="h-5 w-5" />
            </Button>
          )}
        </div>
      </header>
      
      {/* Spacer to prevent content overlap */}
      <div className="md:hidden h-16"></div>
      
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