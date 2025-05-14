import { useState, useEffect } from "react";
import { Link, useLocation } from "wouter";
import { NavigationMenu, NavigationMenuList, NavigationMenuItem, NavigationMenuLink } from "@/components/ui/navigation-menu";
import LanguageSelector from "./LanguageSelector";
import VisitCounter from "./VisitCounter";
import { useTranslation } from "react-i18next";
import { Settings, Download, Menu, X } from "lucide-react";

export default function Navbar() {
  const { t } = useTranslation();
  const [location] = useLocation();
  const [showMobileMenu, setShowMobileMenu] = useState(false);
  const [isPWA, setIsPWA] = useState(false);

  useEffect(() => {
    // Check if the app is running as a PWA
    const isStandalone = window.matchMedia('(display-mode: standalone)').matches || 
                        (window.navigator as any).standalone === true;
    setIsPWA(isStandalone);
    
    // Close mobile menu when location changes
    setShowMobileMenu(false);
  }, [location]);

  // Reduce header height on mobile for PWA
  const headerClass = `border-b bg-white sticky top-0 z-50 shadow-sm ${
    isPWA ? 'pt-env(safe-area-inset-top, 0px)' : ''
  }`;
  
  const logoHeight = isPWA ? 'h-[120px]' : 'h-[180px]';
  
  const navItems = [
    { path: '/about', label: t('About') },
    { path: '/resources', label: t('Resources') },
    { path: '/eligibility', label: t('Eligibility') },
    { path: '/clinics', label: t('Find Clinics') },
    { path: '/contact', label: t('Contact') }
  ];

  return (
    <header className={headerClass}>
      <div className="container mx-auto px-4">
        <div className="flex h-24 sm:h-32 items-center justify-between">
          <Link href="/">
            <span className="flex items-center cursor-pointer">
              <img 
                src="/assets/HealthBridgeLogo.png" 
                alt="HealthBridge Logo" 
                className={`${logoHeight} w-auto mt-2 object-contain mix-blend-multiply`}
              />
            </span>
          </Link>

          {/* Desktop Navigation */}
          <NavigationMenu className="hidden md:block">
            <NavigationMenuList className="flex space-x-4">
              {navItems.map(item => (
                <NavigationMenuItem key={item.path}>
                  <Link href={item.path}>
                    <span className={`px-3 py-2 text-lg cursor-pointer hover:text-primary/80 transition-colors ${
                      location === item.path ? 'font-medium text-primary' : ''
                    }`}>{item.label}</span>
                  </Link>
                </NavigationMenuItem>
              ))}
            </NavigationMenuList>
          </NavigationMenu>

          {/* Mobile Menu Button - Only visible on md and below */}
          <button 
            className="md:hidden p-2 rounded-md hover:bg-gray-100"
            onClick={() => setShowMobileMenu(!showMobileMenu)}
            aria-label={showMobileMenu ? "Close menu" : "Open menu"}
          >
            {showMobileMenu ? <X size={24} /> : <Menu size={24} />}
          </button>

          {/* Right Side Tools */}
          <div className="hidden md:flex items-center gap-4">
            <VisitCounter />
            <LanguageSelector />
            <Link href="/settings">
              <span className="flex items-center gap-1 ml-2 p-2 hover:bg-gray-100 rounded-full cursor-pointer" title="Settings">
                <Settings size={20} />
              </span>
            </Link>
            {!isPWA && (
              <Link href="/settings#install">
                <span className="hidden md:flex items-center gap-2 ml-2 px-3 py-2 bg-primary text-white hover:bg-primary/90 rounded-md transition-colors text-sm font-medium cursor-pointer">
                  <Download size={14} />
                  <span>Download App</span>
                </span>
              </Link>
            )}
          </div>
        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      {showMobileMenu && (
        <div className="md:hidden bg-white border-t shadow-md">
          <div className="container mx-auto px-4 py-4">
            <nav className="flex flex-col space-y-4">
              {navItems.map(item => (
                <Link key={item.path} href={item.path}>
                  <a className={`py-2 px-4 ${
                    location === item.path ? 'bg-primary/10 text-primary font-medium rounded-md' : ''
                  }`}>
                    {item.label}
                  </a>
                </Link>
              ))}
              <div className="flex items-center pt-4 border-t">
                <LanguageSelector />
              </div>
            </nav>
          </div>
        </div>
      )}
    </header>
  );
}