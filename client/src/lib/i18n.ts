import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import LanguageDetector from 'i18next-browser-languagedetector';

// English translations
const enTranslations = {
  // Navigation
  "About": "About",
  "Resources": "Resources",
  "Eligibility": "Eligibility",
  "Find Clinics": "Find Clinics",
  "Contact": "Contact",
  "Language": "Language",

  // Eligibility Page
  "Check Your Eligibility": "Check Your Eligibility",
  "Find out which healthcare programs you may qualify for by completing the form below.": "Find out which healthcare programs you may qualify for by completing the form below.",
  "Annual Household Income": "Annual Household Income",
  "Enter amount": "Enter amount",
  "Household Size": "Household Size",
  "Number of people": "Number of people",
  "State of Residence": "State of Residence",
  "Select your state": "Select your state",
  "Age": "Age",
  "Your age": "Your age",
  "Check Eligibility": "Check Eligibility",
  "Programs You May Qualify For": "Programs You May Qualify For",
  "No programs found matching your criteria. Please adjust your information and try again.": "No programs found matching your criteria. Please adjust your information and try again.",
  "Income Requirements": "Income Requirements",
  "Maximum Annual Income": "Maximum Annual Income",
  "Required Documents": "Required Documents",
  "Apply for": "Apply for",
  "How to Apply for Health Insurance": "How to Apply for Health Insurance",
  "Official Resources": "Official Resources",
  "Need Help?": "Need Help?",
  "Marketplace Helpline": "Marketplace Helpline",
  "Available 24/7": "Available 24/7",
  "Local Assistance": "Local Assistance",
  "Find Local Help": "Find Local Help",
  "Get in-person assistance": "Get in-person assistance",
  "Government Websites": "Government Websites",
  "HealthCare.gov - Official Health Insurance Marketplace": "HealthCare.gov - Official Health Insurance Marketplace",
  "Medicaid.gov - Official Medicaid Website": "Medicaid.gov - Official Medicaid Website",
  "Benefits.gov - Government Benefits Finder": "Benefits.gov - Government Benefits Finder"
};

// Spanish translations
const esTranslations = {
  // Navigation
  "About": "Acerca de",
  "Resources": "Recursos",
  "Eligibility": "Elegibilidad",
  "Find Clinics": "Encontrar Clínicas",
  "Contact": "Contacto",
  "Language": "Idioma",

  // Eligibility Page
  "Check Your Eligibility": "Verifique su Elegibilidad",
  "Find out which healthcare programs you may qualify for by completing the form below.": "Descubra para qué programas de atención médica puede calificar completando el formulario a continuación.",
  "Annual Household Income": "Ingreso Anual del Hogar",
  "Enter amount": "Ingrese el monto",
  "Household Size": "Tamaño del Hogar",
  "Number of people": "Número de personas",
  "State of Residence": "Estado de Residencia",
  "Select your state": "Seleccione su estado",
  "Age": "Edad",
  "Your age": "Su edad",
  "Check Eligibility": "Verificar Elegibilidad",
  "Programs You May Qualify For": "Programas para los que Puede Calificar",
  "No programs found matching your criteria. Please adjust your information and try again.": "No se encontraron programas que coincidan con sus criterios. Ajuste su información e intente nuevamente.",
  "Income Requirements": "Requisitos de Ingresos",
  "Maximum Annual Income": "Ingreso Anual Máximo",
  "Required Documents": "Documentos Requeridos",
  "Apply for": "Aplicar para",
  "How to Apply for Health Insurance": "Cómo Solicitar Seguro Médico",
  "Official Resources": "Recursos Oficiales",
  "Need Help?": "¿Necesita Ayuda?",
  "Marketplace Helpline": "Línea de Ayuda del Mercado",
  "Available 24/7": "Disponible 24/7",
  "Local Assistance": "Asistencia Local",
  "Find Local Help": "Encontrar Ayuda Local",
  "Get in-person assistance": "Obtener asistencia en persona",
  "Government Websites": "Sitios Web Gubernamentales",
  "HealthCare.gov - Official Health Insurance Marketplace": "HealthCare.gov - Mercado Oficial de Seguros Médicos",
  "Medicaid.gov - Official Medicaid Website": "Medicaid.gov - Sitio Web Oficial de Medicaid",
  "Benefits.gov - Government Benefits Finder": "Benefits.gov - Buscador de Beneficios Gubernamentales"
};

// Chinese translations
const zhTranslations = {
  // Navigation
  "About": "关于",
  "Resources": "资源",
  "Eligibility": "资格",
  "Find Clinics": "查找诊所",
  "Contact": "联系我们",
  "Language": "语言",

  // Eligibility Page
  "Check Your Eligibility": "检查您的资格",
  "Find out which healthcare programs you may qualify for by completing the form below.": "通过完成以下表格，了解您可能符合哪些医疗保健计划。",
  "Annual Household Income": "家庭年收入",
  "Enter amount": "输入金额",
  "Household Size": "家庭人数",
  "Number of people": "人数",
  "State of Residence": "居住州",
  "Select your state": "选择您的州",
  "Age": "年龄",
  "Your age": "您的年龄",
  "Check Eligibility": "检查资格",
  "Programs You May Qualify For": "您可能符合的计划",
  "No programs found matching your criteria. Please adjust your information and try again.": "未找到符合您条件的计划。请调整您的信息并重试。",
  "Income Requirements": "收入要求",
  "Maximum Annual Income": "最高年收入",
  "Required Documents": "所需文件",
  "Apply for": "申请",
  "How to Apply for Health Insurance": "如何申请医疗保险",
  "Official Resources": "官方资源",
  "Need Help?": "需要帮助？",
  "Marketplace Helpline": "医保市场热线",
  "Available 24/7": "24/7全天候服务",
  "Local Assistance": "本地援助",
  "Find Local Help": "查找本地帮助",
  "Get in-person assistance": "获取面对面援助",
  "Government Websites": "政府网站",
  "HealthCare.gov - Official Health Insurance Marketplace": "HealthCare.gov - 官方医疗保险市场",
  "Medicaid.gov - Official Medicaid Website": "Medicaid.gov - 官方医疗补助网站",
  "Benefits.gov - Government Benefits Finder": "Benefits.gov - 政府福利查找器"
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