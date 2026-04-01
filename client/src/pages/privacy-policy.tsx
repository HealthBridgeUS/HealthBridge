import { useTranslation } from "react-i18next";
import { Card, CardContent } from "@/components/ui/card";
import { Shield, Globe, Smartphone, Eye, Database, Bell, MapPin, Mail, ClipboardList, MessageSquare, Heart } from "lucide-react";

export default function PrivacyPolicy() {
  const { t } = useTranslation();

  return (
    <div className="max-w-4xl mx-auto space-y-8 pb-12">
      <section className="text-center space-y-3">
        <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl glass-effect mb-2">
          <Shield className="w-8 h-8 text-[#1a75ff]" />
        </div>
        <h1 className="text-4xl font-bold">{t("Privacy Policy")}</h1>
        <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
          {t("Your privacy matters to us. {{HealthBridge}} is committed to transparency about how we handle your information.")}
        </p>
        <p className="text-sm text-muted-foreground">{t("Last updated: February 6, 2026")}</p>
      </section>

      <Card className="border-[#1a75ff]/20">
        <CardContent className="pt-6">
          <div className="flex items-start gap-3 mb-4">
            <Eye className="w-5 h-5 text-[#1a75ff] mt-1 shrink-0" />
            <div>
              <h2 className="text-xl font-semibold mb-2">{t("Our Commitment")}</h2>
              <p className="text-muted-foreground">
                {t("{{HealthBridge}} is designed to help people find healthcare resources. We believe in minimal data collection — we only gather what is strictly necessary to provide our services. We do not sell, share, or monetize your personal data in any way.")}
              </p>
            </div>
          </div>
        </CardContent>
      </Card>

      <div className="space-y-3">
        <h2 className="text-2xl font-semibold flex items-center gap-2">
          <Globe className="w-6 h-6 text-[#1a75ff]" />
          {t("Website (healthbridgeus.com)")}
        </h2>
        <p className="text-muted-foreground mb-4">
          {t("The following outlines what information is and is not collected when you use the {{HealthBridge}} website.")}
        </p>
      </div>

      <div className="grid gap-4">
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-start gap-3">
              <ClipboardList className="w-5 h-5 text-[#1a75ff] mt-1 shrink-0" />
              <div>
                <h3 className="font-semibold mb-1">{t("Coverage Quiz")}</h3>
                <p className="text-sm text-muted-foreground">
                  {t("The Coverage Quiz asks about household size, income, and state of residence to estimate insurance eligibility.")} <strong>{t("None of your quiz responses are stored, saved, or transmitted to any server.")}</strong> {t("All calculations happen entirely in your browser and are discarded when you leave the page.")}
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="pt-6">
            <div className="flex items-start gap-3">
              <MapPin className="w-5 h-5 text-[#1a75ff] mt-1 shrink-0" />
              <div>
                <h3 className="font-semibold mb-1">{t("Find Clinics")}</h3>
                <p className="text-sm text-muted-foreground">
                  {t("The clinic finder allows you to search and filter healthcare facilities. Search queries and filter selections are not stored. If you choose to submit a new clinic through the \"Add Clinic\" form, the clinic information you provide (name, address, services) is saved to our database to help other users — no personal information about the submitter is collected.")}
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="pt-6">
            <div className="flex items-start gap-3">
              <MessageSquare className="w-5 h-5 text-[#1a75ff] mt-1 shrink-0" />
              <div>
                <h3 className="font-semibold mb-1">{t("Contact Form")}</h3>
                <p className="text-sm text-muted-foreground">
                  {t("When you submit the contact form, your name, email, and message are stored so our team can respond to your inquiry. This information is only used for communication purposes and is not shared with third parties.")}
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="pt-6">
            <div className="flex items-start gap-3">
              <Mail className="w-5 h-5 text-[#1a75ff] mt-1 shrink-0" />
              <div>
                <h3 className="font-semibold mb-1">{t("Newsletter")}</h3>
                <p className="text-sm text-muted-foreground">
                  {t("If you subscribe to our newsletter, your email address is stored to send you updates about {{HealthBridge}} news and healthcare resources. You can unsubscribe at any time. We do not share your email with any third parties.")}
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="pt-6">
            <div className="flex items-start gap-3">
              <Heart className="w-5 h-5 text-[#1a75ff] mt-1 shrink-0" />
              <div>
                <h3 className="font-semibold mb-1">{t("Donations")}</h3>
                <p className="text-sm text-muted-foreground">
                  {t("Donations are processed entirely through PayPal or Venmo. {{HealthBridge}} does not collect, store, or have access to any payment information. All transactions are handled by the respective payment provider's privacy policies.")}
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="pt-6">
            <div className="flex items-start gap-3">
              <Database className="w-5 h-5 text-[#1a75ff] mt-1 shrink-0" />
              <div>
                <h3 className="font-semibold mb-1">{t("Visitor Analytics")}</h3>
                <p className="text-sm text-muted-foreground">
                  {t("We track unique visitor counts using a privacy-preserving hashed IP address. Your actual IP address is never stored — only an irreversible hash is used to count unique visits. No browsing behavior, pages visited, or session data is tracked.")}
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="pt-6">
            <div className="flex items-start gap-3">
              <Globe className="w-5 h-5 text-[#1a75ff] mt-1 shrink-0" />
              <div>
                <h3 className="font-semibold mb-1">{t("Language & Settings")}</h3>
                <p className="text-sm text-muted-foreground">
                  {t("Your language preference and display settings are stored locally in your browser (localStorage) and are never sent to our servers.")}
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="border-t border-border my-8" />

      <div className="space-y-3">
        <h2 className="text-2xl font-semibold flex items-center gap-2">
          <Smartphone className="w-6 h-6 text-[#1a75ff]" />
          {t("iOS App")}
        </h2>
        <p className="text-muted-foreground mb-4">
          {t("The following outlines what information is and is not collected when you use the {{HealthBridge}} iOS app.")}
        </p>
      </div>

      <div className="grid gap-4">
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-start gap-3">
              <ClipboardList className="w-5 h-5 text-[#1a75ff] mt-1 shrink-0" />
              <div>
                <h3 className="font-semibold mb-1">{t("Coverage Quiz")}</h3>
                <p className="text-sm text-muted-foreground">
                  {t("Just like the website, the Coverage Quiz in the iOS app processes all responses locally on your device.")} <strong>{t("No quiz data is stored, transmitted, or sent to any server.")}</strong> {t("Results are calculated on-device and discarded when you leave the screen.")}
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="pt-6">
            <div className="flex items-start gap-3">
              <MapPin className="w-5 h-5 text-[#1a75ff] mt-1 shrink-0" />
              <div>
                <h3 className="font-semibold mb-1">{t("Clinics & Map")}</h3>
                <p className="text-sm text-muted-foreground">
                  {t("When online, the app fetches clinic data from our API. When offline, it uses locally bundled data. The app does not access your device's location unless you explicitly grant permission for map features. Your location data stays on your device and is not sent to our servers.")}
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="pt-6">
            <div className="flex items-start gap-3">
              <Bell className="w-5 h-5 text-[#1a75ff] mt-1 shrink-0" />
              <div>
                <h3 className="font-semibold mb-1">{t("Push Notifications")}</h3>
                <p className="text-sm text-muted-foreground">
                  {t("If you enable push notifications, your device token is stored on our server to deliver notifications about healthcare resources and updates. No personal information is associated with your device token. You can disable notifications at any time through your device settings.")}
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="pt-6">
            <div className="flex items-start gap-3">
              <Database className="w-5 h-5 text-[#1a75ff] mt-1 shrink-0" />
              <div>
                <h3 className="font-semibold mb-1">{t("Local Storage")}</h3>
                <p className="text-sm text-muted-foreground">
                  {t("The iOS app stores your preferences (such as language selection, dismissed disclaimers, and display settings) locally on your device using Apple's standard storage. This data never leaves your device.")}
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="pt-6">
            <div className="flex items-start gap-3">
              <MessageSquare className="w-5 h-5 text-[#1a75ff] mt-1 shrink-0" />
              <div>
                <h3 className="font-semibold mb-1">{t("Contact & Newsletter")}</h3>
                <p className="text-sm text-muted-foreground">
                  {t("Contact form submissions and newsletter subscriptions in the iOS app work identically to the website. Only the information you voluntarily provide (name, email, message) is stored for the purpose of responding to inquiries or sending newsletters.")}
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="border-t border-border my-8" />

      <Card className="border-[#1a75ff]/20">
        <CardContent className="pt-6 space-y-4">
          <h2 className="text-xl font-semibold">{t("Summary")}</h2>
          <div className="grid sm:grid-cols-2 gap-4">
            <div className="space-y-2">
              <h3 className="font-medium text-sm text-[#1a75ff]">{t("What we DO NOT collect")}</h3>
              <ul className="text-sm text-muted-foreground space-y-1">
                <li className="flex items-start gap-2">
                  <span className="text-green-600 mt-0.5">✓</span>
                  {t("Quiz responses or health information")}
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-green-600 mt-0.5">✓</span>
                  {t("Payment or financial information")}
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-green-600 mt-0.5">✓</span>
                  {t("Browsing history or page tracking")}
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-green-600 mt-0.5">✓</span>
                  {t("Your actual IP address")}
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-green-600 mt-0.5">✓</span>
                  {t("Device location (without permission)")}
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-green-600 mt-0.5">✓</span>
                  {t("Third-party tracking or advertising data")}
                </li>
              </ul>
            </div>
            <div className="space-y-2">
              <h3 className="font-medium text-sm text-[#1a75ff]">{t("What we DO collect (only when you provide it)")}</h3>
              <ul className="text-sm text-muted-foreground space-y-1">
                <li className="flex items-start gap-2">
                  <span className="text-blue-500 mt-0.5">•</span>
                  {t("Contact form submissions (name, email, message)")}
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-blue-500 mt-0.5">•</span>
                  {t("Newsletter email subscriptions")}
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-blue-500 mt-0.5">•</span>
                  {t("User-submitted clinic information")}
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-blue-500 mt-0.5">•</span>
                  {t("Hashed visitor count (privacy-preserving)")}
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-blue-500 mt-0.5">•</span>
                  {t("Push notification device tokens (iOS)")}
                </li>
              </ul>
            </div>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardContent className="pt-6">
          <h2 className="text-xl font-semibold mb-2">{t("Questions?")}</h2>
          <p className="text-sm text-muted-foreground">
            {t("If you have any questions about this privacy policy or how your data is handled, please reach out through our")} <a href="/contact" className="text-[#1a75ff] underline hover:no-underline">{t("Contact page")}</a>{t(". We are happy to address any concerns.")}
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
