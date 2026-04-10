import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import FeatureTicker from "./FeatureTicker";
import {
  Menu, X, Heart, Settings, Download, Building2, Mail, Shield,
  Compass, HeartPulse, MessageSquare, Smartphone,
  BookOpen, CalendarDays, MapPin, Info, FileText, Phone, Award
} from "lucide-react";
import { useState } from "react";
import VisitCounter from "./VisitCounter";
import LanguageSelector from "./LanguageSelector";
import { useTranslation } from "react-i18next";

interface MenuItem {
  href: string;
  label: string;
  icon?: React.ComponentType<{ size?: number }>;
  isNew?: boolean;
}

interface MenuGroup {
  label: string;
  icon: React.ComponentType<{ size?: number }>;
  items: MenuItem[];
}

export default function Navbar() {
  const { t } = useTranslation();
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const menuGroups: MenuGroup[] = [
    {
      label: t("Explore"),
      icon: Compass,
      items: [
        { href: "/about", label: t("About"), icon: Info },
        { href: "/resources", label: t("Resources"), icon: BookOpen },
        { href: "/events", label: t("Events"), icon: CalendarDays },
        { href: "/showcase.html", label: t("Showcase"), icon: Award, isNew: true },
      ],
    },
    {
      label: t("Healthcare"),
      icon: HeartPulse,
      items: [
        { href: "/coverage-quiz", label: t("Coverage Quiz"), isNew: true },
        { href: "/insurance-providers", label: t("Insurance Providers"), icon: Building2, isNew: true },
        { href: "/clinics", label: t("Find Clinics"), icon: MapPin },
      ],
    },
    {
      label: t("Connect"),
      icon: MessageSquare,
      items: [
        { href: "/newsletter", label: t("Newsletter"), icon: Mail },
        { href: "/contact", label: t("Contact"), icon: Phone },
        { href: "/donate", label: t("Donate"), icon: Heart },
      ],
    },
    {
      label: t("App & Info"),
      icon: Smartphone,
      items: [
        { href: "/settings", label: t("Download App"), icon: Download },
        { href: "/settings", label: t("Settings"), icon: Settings },
        { href: "/privacy-policy", label: t("Privacy Policy"), icon: Shield },
      ],
    },
  ];

  const MenuContent = () => (
    <nav className="space-y-1">
      <div className="grid grid-cols-2 gap-3">
        {menuGroups.map((group, gi) => {
          const GroupIcon = group.icon;
          return (
            <div key={gi} className="space-y-1">
              {/* Group header */}
              <div className="flex items-center gap-2 px-3 py-2 text-xs font-bold uppercase tracking-wider text-gray-400 select-none">
                <GroupIcon size={13} />
                <span>{group.label}</span>
              </div>
              {/* Group items */}
              {group.items.map((item, ii) => {
                const Icon = item.icon;
                const isExternal = item.href.startsWith("http") || item.href.endsWith(".html");
                const inner = (
                  <div
                    className="flex items-center gap-2.5 px-3 py-2.5 text-gray-700 rounded-xl cursor-pointer hover:bg-black/5 transition-colors"
                    onClick={() => setIsMenuOpen(false)}
                  >
                    {Icon && <Icon size={15} />}
                    <span className="text-sm font-medium">{item.label}</span>
                    {item.isNew && (
                      <span className="bg-blue-100 text-blue-600 px-1.5 py-0.5 rounded-full text-[10px] font-semibold ml-auto">
                        {t("New")}
                      </span>
                    )}
                  </div>
                );
                return isExternal ? (
                  <a key={ii} href={item.href}>{inner}</a>
                ) : (
                  <Link key={ii} href={item.href}>{inner}</Link>
                );
              })}
            </div>
          );
        })}
      </div>

      {/* Footer row */}
      <div className="pt-3 mt-2 border-t border-gray-200/50 flex items-center justify-between px-3">
        <div className="flex items-center gap-1.5">
          <VisitCounter />
          <span className="text-xs text-gray-500 lowercase">{t("Visitors")}</span>
        </div>
        <LanguageSelector />
      </div>
    </nav>
  );

  return (
    <header className="sticky top-0 z-50">
      <FeatureTicker />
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
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="p-2"
            aria-label="Toggle menu"
          >
            {isMenuOpen ? <X size={20} /> : <Menu size={20} />}
          </Button>
        </div>

        {isMenuOpen && (
          <div className="glass-effect rounded-2xl mt-2 p-4 border border-white/20 animate-in slide-in-from-top-2 duration-200">
            <MenuContent />
          </div>
        )}
      </div>

      {/* Desktop navigation bar */}
      <div className="glass-navbar mx-8 mt-8 hidden md:block">
        <div className="container mx-auto px-4">
          <div className="flex h-32 items-center justify-between">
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

            <div className="flex items-center gap-4">
              <div className="hidden sm:flex items-center gap-1">
                <VisitCounter />
                <span className="text-sm text-gray-600 lowercase">{t('Visitors')}</span>
              </div>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                className="glass-button text-gray-700 hover:text-gray-900 p-2 apple-bounce"
                aria-label="Toggle menu"
              >
                {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
              </Button>
            </div>
          </div>
        </div>

        {isMenuOpen && (
          <div className="glass-effect rounded-2xl mt-2 p-5 border border-white/20 animate-in slide-in-from-top-2 duration-200">
            <MenuContent />
          </div>
        )}
      </div>
    </header>
  );
}
