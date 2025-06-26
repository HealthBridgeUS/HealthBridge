import { Link } from "wouter";
import { NavigationMenu, NavigationMenuList, NavigationMenuItem, NavigationMenuLink } from "@/components/ui/navigation-menu";
import LanguageSelector from "./LanguageSelector";
import VisitCounter from "./VisitCounter";
import { Settings, Download, Heart, Menu, X } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import i18n from "../lib/i18n";

// Safe translation function that doesn't rely on hooks
const t = (key: string): string => {
  try {
    return i18n.t(key);
  } catch (e) {
    console.warn("Translation error:", e);
    return key;
  }
};

export default function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = () => setIsMenuOpen(!isMenuOpen);

  const menuItems = [
    { href: "/about", label: t('About') },
    { href: "/resources", label: t('Resources') },
    { href: "/eligibility", label: t('Eligibility') },
    { href: "/coverage-quiz", label: "Coverage Quiz", isNew: true },
    { href: "/clinics", label: t('Find Clinics') },
    { href: "/contact", label: t('Contact') },
    { href: "/donate", label: t('Donate'), icon: Heart },
    { href: "/settings", label: "Settings", icon: Settings },
    { href: "/settings", label: "Download App", icon: Download }
  ];

  return (
    <header className="glass-navbar sticky top-0 z-50">
      <div className="container mx-auto px-4">
        <div className="flex h-20 items-center justify-between">
          <Link href="/">
            <div className="flex items-center cursor-pointer liquid-scale">
              <img 
                src="/assets/healthbridge-logo-new.png" 
                alt="HealthBridge Logo" 
                className="h-16 w-auto object-contain drop-shadow-lg"
                style={{ filter: 'brightness(1.05) contrast(1.1)' }}
              />
            </div>
          </Link>

          {/* Right side: Visitor counter and hamburger menu */}
          <div className="flex items-center gap-4">
            <div className="hidden sm:block">
              <VisitCounter />
            </div>
            {/* Hamburger Menu Button - Always visible */}
            <Button
              variant="ghost"
              size="sm"
              onClick={toggleMenu}
              className="glass-button text-gray-700 hover:text-gray-900 p-2"
              aria-label="Toggle menu"
            >
              {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </Button>
          </div>
        </div>

        {/* Mobile/Tablet Menu Dropdown */}
        {isMenuOpen && (
          <div className="glass-effect rounded-2xl mt-2 p-4 border border-white/20 animate-in slide-in-from-top-2 duration-200">
            <nav className="space-y-3">
              {menuItems.map((item, index) => {
                const Icon = item.icon;
                return (
                  <Link key={index} href={item.href}>
                    <div 
                      className="flex items-center gap-3 px-4 py-3 text-gray-700 hover:bg-white/50 rounded-xl transition-all duration-200 cursor-pointer liquid-scale"
                      onClick={() => setIsMenuOpen(false)}
                    >
                      {Icon && <Icon size={18} />}
                      <span className="font-medium">{item.label}</span>
                      {item.isNew && (
                        <span className="bg-blue-100 text-blue-600 px-2 py-0.5 rounded-full text-xs font-medium ml-auto">
                          New
                        </span>
                      )}
                    </div>
                  </Link>
                );
              })}
              
              {/* Mobile visitor counter and language selector */}
              <div className="pt-4 border-t border-gray-200/50 space-y-3">
                <div className="px-4 py-2 flex items-center gap-2">
                  <span className="font-medium text-gray-700">Visitors:</span>
                  <VisitCounter />
                </div>
                <div className="px-4 py-2">
                  <div className="flex items-center gap-2">
                    <span className="font-medium text-gray-700">Language:</span>
                    <LanguageSelector />
                  </div>
                </div>
              </div>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
}