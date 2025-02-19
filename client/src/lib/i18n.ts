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

  // Home Page
  "Welcome to HealthBridge": "Welcome to HealthBridge",
  "Your Gateway to Healthcare Access": "Your Gateway to Healthcare Access",
  "Find Healthcare Resources": "Find Healthcare Resources",
  "Check Eligibility Now": "Check Eligibility Now",
  "Locate Nearby Clinics": "Locate Nearby Clinics",
  "How It Works": "How It Works",
  "Get Started": "Get Started",
  "Learn More": "Learn More",

  // About Page
  "About HealthBridge": "About HealthBridge",
  "Our Mission": "Our Mission",
  "Our Vision": "Our Vision",
  "What We Do": "What We Do",
  "Who We Serve": "Who We Serve",
  "Our Partners": "Our Partners",
  "Join Our Mission": "Join Our Mission",
  "Making Healthcare Accessible": "Making Healthcare Accessible",
  "Empowering Communities": "Empowering Communities",

  // Resources Page
  "Healthcare Resources": "Healthcare Resources",
  "Educational Materials": "Educational Materials",
  "Financial Assistance": "Financial Assistance",
  "Insurance Information": "Insurance Information",
  "Community Programs": "Community Programs",
  "Download Resources": "Download Resources",
  "View More": "View More",

  // Clinics Page
  "Find Nearby Clinics": "Find Nearby Clinics",
  "Search Clinics": "Search Clinics",
  "Filter Results": "Filter Results",
  "Distance": "Distance",
  "Services": "Services",
  "Insurance Accepted": "Insurance Accepted",
  "Languages Spoken": "Languages Spoken",
  "View Details": "View Details",
  "Get Directions": "Get Directions",
  "Call Clinic": "Call Clinic",
  "Hours of Operation": "Hours of Operation",
  "Available Services": "Available Services",

  // Contact Page
  "Contact Us": "Contact Us",
  "Get in Touch": "Get in Touch",
  "Send Message": "Send Message",
  "Name": "Name",
  "Email": "Email",
  "Message": "Message",
  "Phone Number": "Phone Number",
  "Subject": "Subject",
  "Submit": "Submit",
  "Office Hours": "Office Hours",
  "Emergency Contact": "Emergency Contact",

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

  // Home Page
  "Welcome to HealthBridge": "Bienvenido a HealthBridge",
  "Your Gateway to Healthcare Access": "Su Puerta de Acceso a la Atención Médica",
  "Find Healthcare Resources": "Encontrar Recursos de Salud",
  "Check Eligibility Now": "Verificar Elegibilidad Ahora",
  "Locate Nearby Clinics": "Localizar Clínicas Cercanas",
  "How It Works": "Cómo Funciona",
  "Get Started": "Comenzar",
  "Learn More": "Más Información",

  // About Page
  "About HealthBridge": "Acerca de HealthBridge",
  "Our Mission": "Nuestra Misión",
  "Our Vision": "Nuestra Visión",
  "What We Do": "Qué Hacemos",
  "Who We Serve": "A Quién Servimos",
  "Our Partners": "Nuestros Socios",
  "Join Our Mission": "Únase a Nuestra Misión",
  "Making Healthcare Accessible": "Haciendo Accesible la Atención Médica",
  "Empowering Communities": "Empoderando Comunidades",

  // Resources Page
  "Healthcare Resources": "Recursos de Salud",
  "Educational Materials": "Materiales Educativos",
  "Financial Assistance": "Asistencia Financiera",
  "Insurance Information": "Información de Seguros",
  "Community Programs": "Programas Comunitarios",
  "Download Resources": "Descargar Recursos",
  "View More": "Ver Más",

  // Clinics Page
  "Find Nearby Clinics": "Encontrar Clínicas Cercanas",
  "Search Clinics": "Buscar Clínicas",
  "Filter Results": "Filtrar Resultados",
  "Distance": "Distancia",
  "Services": "Servicios",
  "Insurance Accepted": "Seguros Aceptados",
  "Languages Spoken": "Idiomas Hablados",
  "View Details": "Ver Detalles",
  "Get Directions": "Obtener Direcciones",
  "Call Clinic": "Llamar a la Clínica",
  "Hours of Operation": "Horario de Atención",
  "Available Services": "Servicios Disponibles",

  // Contact Page
  "Contact Us": "Contáctenos",
  "Get in Touch": "Póngase en Contacto",
  "Send Message": "Enviar Mensaje",
  "Name": "Nombre",
  "Email": "Correo Electrónico",
  "Message": "Mensaje",
  "Phone Number": "Número de Teléfono",
  "Subject": "Asunto",
  "Submit": "Enviar",
  "Office Hours": "Horario de Oficina",
  "Emergency Contact": "Contacto de Emergencia",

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

  // Home Page
  "Welcome to HealthBridge": "欢迎来到 HealthBridge",
  "Your Gateway to Healthcare Access": "您的医疗保健通道",
  "Find Healthcare Resources": "查找医疗资源",
  "Check Eligibility Now": "立即检查资格",
  "Locate Nearby Clinics": "查找附近诊所",
  "How It Works": "如何运作",
  "Get Started": "开始使用",
  "Learn More": "了解更多",

  // About Page
  "About HealthBridge": "关于 HealthBridge",
  "Our Mission": "我们的使命",
  "Our Vision": "我们的愿景",
  "What We Do": "我们的工作",
  "Who We Serve": "服务对象",
  "Our Partners": "合作伙伴",
  "Join Our Mission": "加入我们的使命",
  "Making Healthcare Accessible": "让医疗保健更易获得",
  "Empowering Communities": "赋能社区",

  // Resources Page
  "Healthcare Resources": "医疗资源",
  "Educational Materials": "教育资料",
  "Financial Assistance": "财务援助",
  "Insurance Information": "保险信息",
  "Community Programs": "社区项目",
  "Download Resources": "下载资源",
  "View More": "查看更多",

  // Clinics Page
  "Find Nearby Clinics": "查找附近诊所",
  "Search Clinics": "搜索诊所",
  "Filter Results": "筛选结果",
  "Distance": "距离",
  "Services": "服务",
  "Insurance Accepted": "接受的保险",
  "Languages Spoken": "提供的语言",
  "View Details": "查看详情",
  "Get Directions": "获取路线",
  "Call Clinic": "致电诊所",
  "Hours of Operation": "营业时间",
  "Available Services": "可用服务",

  // Contact Page
  "Contact Us": "联系我们",
  "Get in Touch": "取得联系",
  "Send Message": "发送消息",
  "Name": "姓名",
  "Email": "电子邮件",
  "Message": "消息",
  "Phone Number": "电话号码",
  "Subject": "主题",
  "Submit": "提交",
  "Office Hours": "办公时间",
  "Emergency Contact": "紧急联系方式",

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