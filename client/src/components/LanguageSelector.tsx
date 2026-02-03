import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useTranslation } from "react-i18next";

const languages = [
  { code: "en", name: "English" },
  { code: "es", name: "Español" },
  { code: "zh", name: "中文" },
  { code: "fr", name: "Français" },
  { code: "ar", name: "العربية" },
  { code: "hi", name: "हिन्दी" },
  { code: "bn", name: "বাংলা" },
  { code: "ru", name: "Русский" },
  { code: "pt", name: "Português" },
  { code: "ja", name: "日本語" },
  { code: "de", name: "Deutsch" },
  { code: "ko", name: "한국어" },
  { code: "it", name: "Italiano" },
  { code: "vi", name: "Tiếng Việt" },
  { code: "tl", name: "Tagalog" },
  { code: "ur", name: "اردو" },
  { code: "pl", name: "Polski" },
  { code: "ha", name: "Hausa" }
];

export default function LanguageSelector() {
  const { i18n } = useTranslation();
  
  const getCurrentLanguageName = () => {
    const currentLang = languages.find(lang => lang.code === i18n.language);
    return currentLang ? currentLang.name : "English";
  };

  return (
    <Select value={i18n.language || "en"} onValueChange={i18n.changeLanguage} defaultValue="en">
      <SelectTrigger className="w-[160px] glass-effect">
        <SelectValue>
          {getCurrentLanguageName()}
        </SelectValue>
      </SelectTrigger>
      <SelectContent className="glass-effect z-50">
        {languages.map((lang) => (
          <SelectItem key={lang.code} value={lang.code} className="hover:bg-blue-50">
            {lang.name}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  );
}