import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import { Menu, X, Heart, Settings, Download, Building2, Mail, Shield } from "lucide-react";
import { useState } from "react";
import VisitCounter from "./VisitCounter";
import LanguageSelector from "./LanguageSelector";
import { useTranslation } from "react-i18next";

export default function Navbar() {
  const { t } = useTranslation();
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = () => setIsMenuOpen(!isMenuOpen);

  const menuItems = [
    { href: "/about", label: t("About") },
    { href: "/resources", label: t("Resources") },
    { href: "/events", label: t("Events") },
    { href: "/newsletter", label: t("Newsletter"), icon: Mail },
    { href: "/coverage-quiz", label: t("Coverage Quiz"), isNew: true },
    { href: "/insurance-providers", label: t("Insurance Providers"), icon: Building2, isNew: true },
    { href: "/clinics", label: t("Find Clinics") },
    { href: "/contact", label: t("Contact") },
    { href: "/donate", label: t("Donate"), icon: Heart },
    { href: "/settings", label: t("Settings"), icon: Settings },
    { href: "/settings", label: t("Download App"), icon: Download },
    { href: "/privacy-policy", label: t("Privacy Policy"), icon: Shield }
  ];

  return (
    <header className="sticky top-0 z-50">
      {/* Mobile navigation bar */}
      <div className="md:hidden py-3 px-3">
        <div className="glass-effect rounded-full py-2 px-4 flex items-center justify-between border border-white/30 shadow-lg">
          <Link href="/">
            <img 
              src="/assets/healthbridge-logo-new.png" 
              alt="HealthBridge" 
              className="h-10 w-auto object-contain"
            />
          </Link>
          <Button
            variant="ghost"
            size="sm"
            onClick={toggleMenu}
            className="p-2"
            aria-label="Toggle menu"
          >
            {isMenuOpen ? <X size={20} /> : <Menu size={20} />}
          </Button>
        </div>
        
        {/* Mobile Menu Dropdown */}
        {isMenuOpen && (
          <div className="glass-effect rounded-2xl mt-2 p-4 border border-white/20 animate-in slide-in-from-top-2 duration-200">
            <nav className="space-y-3">
              {menuItems.map((item, index) => {
                const Icon = item.icon;
                return (
                  <Link key={index} href={item.href}>
                    <div 
                      className="flex items-center gap-3 px-4 py-3 text-gray-700 rounded-xl cursor-pointer hover:bg-gray-100"
                      onClick={() => setIsMenuOpen(false)}
                    >
                      {Icon && <Icon size={18} />}
                      <span className="font-medium">{item.label}</span>
                      {item.isNew && (
                        <span className="bg-blue-100 text-blue-600 px-2 py-0.5 rounded-full text-xs font-medium ml-auto">
                          {t("New")}
                        </span>
                      )}
                    </div>
                  </Link>
                );
              })}
              
              {/* Mobile visitor counter and language selector */}
              <div className="pt-4 border-t border-gray-200/50 space-y-3">
                <div className="px-4 py-2 flex items-center gap-2">
                  <span className="font-medium text-gray-700">{t("Visitors")}:</span>
                  <VisitCounter />
                </div>
                <div className="px-4 py-2">
                  <div className="flex items-center gap-2">
                    <span className="font-medium text-gray-700">{t("Language")}:</span>
                    <LanguageSelector />
                  </div>
                </div>
              </div>
            </nav>
          </div>
        )}
      </div>

      {/* Desktop navigation bar - full width, hidden on mobile */}
      <div className="glass-navbar mx-8 mt-8 hidden md:block">
        <div className="container mx-auto px-4">
          <div className="flex h-32 items-center justify-between">
            {/* Left side: Logo */}
            <div className="flex items-center">
              <Link href="/">
                <div className="flex items-center cursor-pointer liquid-scale">
                  <img 
                    src="/assets/healthbridge-logo-new.png" 
                    alt="HealthBridge Logo" 
                    className="h-28 w-auto object-contain drop-shadow-lg"
                    style={{ filter: 'brightness(1.05) contrast(1.1)' }}
                  />
                </div>
              </Link>
            </div>
            
            {/* Right side: Visitor counter and hamburger menu */}
            <div className="flex items-center gap-4">
              <div className="hidden sm:flex items-center gap-1">
                <VisitCounter />
                <span className="text-sm text-gray-600 lowercase">{t('Visitors')}</span>
              </div>
              {/* Hamburger Menu Button - Always visible */}
              <Button
                variant="ghost"
                size="sm"
                onClick={toggleMenu}
                className="glass-button text-gray-700 hover:text-gray-900 p-2 apple-bounce"
                aria-label="Toggle menu"
              >
                {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
              </Button>
            </div>
          </div>
        </div>

        {/* Desktop Menu Dropdown */}
        {isMenuOpen && (
          <div className="glass-effect rounded-2xl mt-2 p-4 border border-white/20 animate-in slide-in-from-top-2 duration-200">
            <nav className="space-y-3">
              {menuItems.map((item, index) => {
                const Icon = item.icon;
                return (
                  <Link key={index} href={item.href}>
                    <div 
                      className="glass-menu-item flex items-center gap-3 px-4 py-3 text-gray-700 rounded-xl cursor-pointer apple-spring"
                      onClick={() => setIsMenuOpen(false)}
                    >
                      {Icon && <Icon size={18} />}
                      <span className="font-medium">{item.label}</span>
                      {item.isNew && (
                        <span className="bg-blue-100 text-blue-600 px-2 py-0.5 rounded-full text-xs font-medium ml-auto">
                          {t("New")}
                        </span>
                      )}
                    </div>
                  </Link>
                );
              })}
              
              {/* Desktop visitor counter and language selector */}
              <div className="pt-4 border-t border-gray-200/50 space-y-3">
                <div className="px-4 py-2 flex items-center gap-2">
                  <span className="font-medium text-gray-700">{t("Visitors")}:</span>
                  <VisitCounter />
                </div>
                <div className="px-4 py-2">
                  <div className="flex items-center gap-2">
                    <span className="font-medium text-gray-700">{t("Language")}:</span>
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