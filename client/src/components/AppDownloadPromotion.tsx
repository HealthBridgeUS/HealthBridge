import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ChevronRight, Smartphone, Download, Chrome, Globe, Apple, AlertCircle } from "lucide-react";
import { Link } from "wouter";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Alert, AlertDescription } from "@/components/ui/alert";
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

export default function AppDownloadPromotion() {
  // Using the safe translation function instead of hooks
  
  return (
    <section className="border-t py-16 mt-8 hidden md:block !bg-[#f5ebe0]" style={{ backgroundColor: '#f5ebe0' }}>
      <div className="container mx-auto px-4">
        <div className="text-center mb-8">
          <h2 className="text-3xl font-bold text-primary mb-3">{t("Get the HealthBridge App")}</h2>
          <p className="max-w-3xl mx-auto" style={{ color: 'var(--text-secondary)' }}>
            {t("Install HealthBridge as an app on your device for faster access, offline capability, and a better mobile experience.")}
          </p>
        </div>

        <Card className="max-w-5xl mx-auto" style={{ backgroundColor: 'var(--card-bg)', border: 'var(--card-border)' }}>
          <CardContent className="p-6">
            <Tabs defaultValue="chrome">
              <TabsList className="grid grid-cols-3 mb-6">
                <TabsTrigger value="chrome" className="flex items-center gap-2">
                  <Chrome size={18} />
                  <span>Chrome</span>
                </TabsTrigger>
                <TabsTrigger value="safari" className="flex items-center gap-2">
                  <Apple size={18} />
                  <span>Safari</span>
                </TabsTrigger>
                <TabsTrigger value="other" className="flex items-center gap-2">
                  <Globe size={18} />
                  <span>{t("Other Browsers")}</span>
                </TabsTrigger>
              </TabsList>

              <TabsContent value="chrome">
                <div className="grid md:grid-cols-2 gap-8">
                  <div>
                    <h3 className="text-xl font-semibold mb-4">{t("Install on Chrome")}</h3>
                    <ol className="list-decimal pl-5 space-y-3">
                      <li>{t("Click on the three dots menu in the top-right corner of Chrome")}</li>
                      <li>{t("Select 'Install HealthBridge...' from the dropdown menu")}</li>
                      <li>{t("Click 'Install' on the confirmation dialog that appears")}</li>
                      <li>{t("The app will be installed on your desktop and added to your Start menu or applications folder")}</li>
                    </ol>
                    <Alert className="mt-4">
                      <AlertCircle className="h-4 w-4 mr-2" />
                      <AlertDescription>
                        {t("If you don't see the install option, you may be using an unsupported browser or device.")}
                      </AlertDescription>
                    </Alert>
                  </div>
                  <div className="flex justify-center items-center">
                    <img 
                      src="/assets/chrome-browser.svg" 
                      alt="Chrome Installation Instructions" 
                      className="max-w-full h-auto rounded-lg shadow-md border"
                    />
                  </div>
                </div>
              </TabsContent>

              <TabsContent value="safari">
                <div className="grid md:grid-cols-2 gap-8">
                  <div>
                    <h3 className="text-xl font-semibold mb-4">{t("Install on Safari (iOS)")}</h3>
                    <ol className="list-decimal pl-5 space-y-3">
                      <li>{t("Tap the Share button at the bottom of the screen")}</li>
                      <li>{t("Scroll down and tap 'Add to Home Screen'")}</li>
                      <li>{t("Name the app 'HealthBridge' and tap 'Add'")}</li>
                      <li>{t("The app icon will appear on your home screen")}</li>
                    </ol>
                    <Alert className="mt-4">
                      <AlertCircle className="h-4 w-4 mr-2" />
                      <AlertDescription>
                        {t("Safari on macOS doesn't support app installation. Please use Chrome or another browser on desktop.")}
                      </AlertDescription>
                    </Alert>
                  </div>
                  <div className="flex justify-center items-center">
                    <img 
                      src="/assets/safari-browser.svg" 
                      alt="Safari Installation Instructions" 
                      className="max-w-full h-auto rounded-lg shadow-md border"
                    />
                  </div>
                </div>
              </TabsContent>

              <TabsContent value="other">
                <div className="grid md:grid-cols-2 gap-8">
                  <div>
                    <h3 className="text-xl font-semibold mb-4">{t("Install on Other Browsers")}</h3>
                    <p className="mb-4">{t("Most modern browsers support installing Progressive Web Apps:")}</p>
                    <ul className="list-disc pl-5 space-y-3">
                      <li><strong>Edge:</strong> {t("Click the three dots menu → Apps → Install HealthBridge")}</li>
                      <li><strong>Firefox:</strong> {t("Look for a + icon in the address bar or visit Settings → Install app")}</li>
                      <li><strong>Samsung Internet:</strong> {t("Tap menu → Add page to → Home screen")}</li>
                      <li><strong>Opera:</strong> {t("Click the + icon in the address bar → Install App")}</li>
                    </ul>
                    <div className="mt-6">
                      <Link href="/settings">
                        <Button className="flex items-center gap-2">
                          <Smartphone size={16} />
                          <span>{t("More Installation Options")}</span>
                          <ChevronRight size={16} />
                        </Button>
                      </Link>
                    </div>
                  </div>
                  <div className="flex flex-col justify-center items-center space-y-4">
                    <div className="text-center p-4 rounded-lg border w-full" style={{ backgroundColor: 'var(--card-bg)', borderColor: 'var(--card-border)' }}>
                      <Smartphone className="h-16 w-16 mx-auto mb-3 text-primary" />
                      <h4 className="font-semibold mb-2">{t("Benefits of the App")}</h4>
                      <ul className="text-sm text-left space-y-2">
                        <li className="flex items-start gap-2">
                          <ChevronRight className="h-4 w-4 text-primary shrink-0 mt-0.5" />
                          <span>{t("Works offline when you don't have internet")}</span>
                        </li>
                        <li className="flex items-start gap-2">
                          <ChevronRight className="h-4 w-4 text-primary shrink-0 mt-0.5" />
                          <span>{t("Faster loading times and better performance")}</span>
                        </li>
                        <li className="flex items-start gap-2">
                          <ChevronRight className="h-4 w-4 text-primary shrink-0 mt-0.5" />
                          <span>{t("Looks and works like a native application")}</span>
                        </li>
                        <li className="flex items-start gap-2">
                          <ChevronRight className="h-4 w-4 text-primary shrink-0 mt-0.5" />
                          <span>{t("No app store downloads or updates needed")}</span>
                        </li>
                      </ul>
                    </div>
                  </div>
                </div>
              </TabsContent>
            </Tabs>

            <div className="flex justify-center mt-8">
              <Button size="lg" className="flex items-center gap-2">
                <Download size={18} />
                <span>{t("Install HealthBridge App")}</span>
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </section>
  );
}