import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import LanguageDetector from 'i18next-browser-languagedetector';

// English translations
const enTranslations = {
  "About": "About",
  "Resources": "Resources",
  "Eligibility": "Eligibility",
  "Find Clinics": "Find Clinics",
  "Contact": "Contact",
  "Language": "Language"
};

// Spanish translations
const esTranslations = {
  "About": "Acerca de",
  "Resources": "Recursos",
  "Eligibility": "Elegibilidad",
  "Find Clinics": "Encontrar Clínicas",
  "Contact": "Contacto",
  "Language": "Idioma"
};

// Chinese translations
const zhTranslations = {
  "About": "关于",
  "Resources": "资源",
  "Eligibility": "资格",
  "Find Clinics": "查找诊所",
  "Contact": "联系我们",
  "Language": "语言"
};

i18n
  .use(LanguageDetector)
  .use(initReactI18next)
  .init({
    resources: {
      en: { translation: enTranslations },
      es: { translation: esTranslations },
      zh: { translation: zhTranslations }
    },
    fallbackLng: 'en',
    debug: true,
    interpolation: {
      escapeValue: false
    }
  });

export default i18n;