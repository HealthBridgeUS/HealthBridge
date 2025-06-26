import { Link } from "wouter";
import { NavigationMenu, NavigationMenuList, NavigationMenuItem, NavigationMenuLink } from "@/components/ui/navigation-menu";
import LanguageSelector from "./LanguageSelector";
import VisitCounter from "./VisitCounter";
import { Settings, Download, Heart } from "lucide-react";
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
  // No hooks here - we use the safe t function defined above

  return (
    <header className="glass-navbar sticky top-0 z-50 liquid-scale">
      <div className="container mx-auto px-4">
        <div className="flex h-32 items-center justify-between">
          <Link href="/">
            <div className="flex items-center cursor-pointer">
              <img 
                src="/assets/healthbridge-logo.jpeg" 
                alt="HealthBridge Logo" 
                className="h-20 w-auto object-contain drop-shadow-sm"
                style={{ filter: 'brightness(1.1) contrast(1.05)' }}
              />
            </div>
          </Link>

          <NavigationMenu>
            <NavigationMenuList className="hidden md:flex space-x-4">
              <NavigationMenuItem>
                <Link href="/about">
                  <NavigationMenuLink className="px-3 py-2 text-lg">{t('About')}</NavigationMenuLink>
                </Link>
              </NavigationMenuItem>
              <NavigationMenuItem>
                <Link href="/resources">
                  <NavigationMenuLink className="px-3 py-2 text-lg">{t('Resources')}</NavigationMenuLink>
                </Link>
              </NavigationMenuItem>
              <NavigationMenuItem>
                <Link href="/eligibility">
                  <NavigationMenuLink className="px-3 py-2 text-lg">{t('Eligibility')}</NavigationMenuLink>
                </Link>
              </NavigationMenuItem>
              <NavigationMenuItem>
                <Link href="/coverage-quiz">
                  <NavigationMenuLink className="px-3 py-2 text-lg flex items-center">
                    <span className="bg-blue-100 text-blue-600 px-2 py-0.5 rounded-full text-xs font-medium mr-2">New</span>
                    Coverage Quiz
                  </NavigationMenuLink>
                </Link>
              </NavigationMenuItem>
              <NavigationMenuItem>
                <Link href="/clinics">
                  <NavigationMenuLink className="px-3 py-2 text-lg">{t('Find Clinics')}</NavigationMenuLink>
                </Link>
              </NavigationMenuItem>
              <NavigationMenuItem>
                <Link href="/contact">
                  <NavigationMenuLink className="px-3 py-2 text-lg">{t('Contact')}</NavigationMenuLink>
                </Link>
              </NavigationMenuItem>
              <NavigationMenuItem>
                <Link href="/donate">
                  <NavigationMenuLink className="px-3 py-2 text-lg flex items-center">
                    <Heart className="mr-1 h-4 w-4" />
                    {t('Donate')}
                  </NavigationMenuLink>
                </Link>
              </NavigationMenuItem>
            </NavigationMenuList>
          </NavigationMenu>

          <div className="flex items-center gap-4">
            <VisitCounter />
            <LanguageSelector />
            <Link href="/settings">
              <div className="flex items-center gap-1 ml-2 p-2 hover:bg-gray-100 rounded-full cursor-pointer" title="Settings">
                <Settings size={20} />
              </div>
            </Link>
            <Link href="/settings">
              <div className="hidden md:flex items-center gap-2 ml-2 px-3 py-2 bg-primary text-white hover:bg-primary/90 rounded-md transition-colors text-sm font-medium cursor-pointer">
                <Download size={14} />
                <span>Download App</span>
              </div>
            </Link>
          </div>
        </div>
      </div>
    </header>
  );
}