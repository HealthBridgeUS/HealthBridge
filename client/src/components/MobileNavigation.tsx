import React from 'react';
import { useLocation, Link } from 'wouter';
import { 
  Home, Info, Map, FileText, Phone, User, Settings, Download
} from 'lucide-react';

export function MobileNavigation() {
  const [location] = useLocation();

  const isActive = (path: string) => location === path;

  const navItems = [
    { path: '/', label: 'Home', icon: Home },
    { path: '/clinics', label: 'Clinics', icon: Map },
    { path: '/resources', label: 'Resources', icon: FileText },
    { path: '/settings#install', label: 'Get App', icon: Download },
    { path: '/settings', label: 'Settings', icon: Settings }
  ];

  // Only show on mobile devices
  return (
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
  );
}

export default MobileNavigation;