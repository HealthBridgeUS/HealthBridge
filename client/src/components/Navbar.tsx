import { Link } from "wouter";
import { NavigationMenu, NavigationMenuList, NavigationMenuItem, NavigationMenuLink } from "@/components/ui/navigation-menu";
import LanguageSelector from "./LanguageSelector";
import VisitCounter from "./VisitCounter";
import { useTranslation } from "react-i18next";
import { Settings, Download } from "lucide-react";

export default function Navbar() {
  const { t } = useTranslation();

  return (
    <header className="border-b bg-white sticky top-0 z-50 shadow-sm">
      <div className="container mx-auto px-4">
        <div className="flex h-32 items-center justify-between">
          <Link href="/">
            <a className="flex items-center">
              <img 
                src="/assets/HealthBridgeLogo.png" 
                alt="HealthBridge Logo" 
                className="h-[180px] w-auto mt-2 object-contain mix-blend-multiply"
              />
            </a>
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
                <Link href="/clinics">
                  <NavigationMenuLink className="px-3 py-2 text-lg">{t('Find Clinics')}</NavigationMenuLink>
                </Link>
              </NavigationMenuItem>
              <NavigationMenuItem>
                <Link href="/contact">
                  <NavigationMenuLink className="px-3 py-2 text-lg">{t('Contact')}</NavigationMenuLink>
                </Link>
              </NavigationMenuItem>
            </NavigationMenuList>
          </NavigationMenu>

          <div className="flex items-center gap-4">
            <VisitCounter />
            <LanguageSelector />
            <Link href="/settings">
              <a className="flex items-center gap-1 ml-2 p-2 hover:bg-gray-100 rounded-full" title="Settings">
                <Settings size={20} />
              </a>
            </Link>
            <Link href="/settings#install">
              <a className="hidden md:flex items-center gap-2 ml-2 px-3 py-2 bg-primary text-white hover:bg-primary/90 rounded-md transition-colors text-sm font-medium">
                <Download size={14} />
                <span>Download App</span>
              </a>
            </Link>
          </div>
        </div>
      </div>
    </header>
  );
}