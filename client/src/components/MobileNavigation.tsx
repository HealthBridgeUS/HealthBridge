import React, { useState, useEffect } from 'react';
import { useLocation, Link } from 'wouter';
import { 
  Home, Info, Map, Phone, Heart, ClipboardCheck
} from 'lucide-react';

export function MobileNavigation() {
  const [location] = useLocation();

  const isActive = (path: string) => location === path;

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
      {/* Mobile header when navbar is hidden */}
      <header className="md:hidden bg-white border-b py-3 px-4 shadow-sm fixed top-0 left-0 right-0 z-50">
        <div className="flex items-center">
          <img 
            src="/assets/HealthBridgeLogo.png" 
            alt="HealthBridge Logo" 
            className="h-12 w-auto object-contain mix-blend-multiply"
          />
          <div className="ml-auto flex items-center gap-2">
            {/* You can add other mobile header items here */}
          </div>
        </div>
      </header>
      
      {/* Bottom navigation */}
      <nav className="fixed bottom-0 left-0 right-0 bg-background border-t border-border z-40 md:hidden">
        <div className="flex justify-between items-center">
          {navItems.map((item) => {
            const Icon = item.icon;
            const active = isActive(item.path);
            
            return (
              <Link key={item.path} href={item.path}>
                <div className={`flex flex-col items-center p-3 w-full cursor-pointer ${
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