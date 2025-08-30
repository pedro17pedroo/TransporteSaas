import { createContext, useContext, useState } from "react";

type Language = "pt" | "en" | "es";

type LanguageProviderContextType = {
  language: Language;
  setLanguage: (language: Language) => void;
  t: (key: string) => string;
};

const LanguageProviderContext = createContext<LanguageProviderContextType | undefined>(undefined);

const translations = {
  pt: {
    "app.name": "App Transport",
    "nav.home": "Início",
    "nav.about": "Sobre",
    "nav.plans": "Planos e Preços",
    "nav.login": "Entrar",
    "hero.title": "Gerencie suas mudanças com facilidade",
    "hero.subtitle": "Plataforma SaaS completa para otimizar a gestão e execução de serviços de mudanças e armazenamento com rastreamento em tempo real.",
    "hero.cta": "Conheça os Planos",
    "hero.demo": "Solicitar Demo",
    "modules.title": "Módulos Integrados",
    "modules.subtitle": "Centralize e automatize todos os processos essenciais do seu negócio de transportes",
    "module.traffic.title": "Painel de Tráfego",
    "module.traffic.description": "Rastreamento em tempo real das carrinhas com tecnologia Arduino e visualização no mapa.",
    "module.commercial.title": "Agenda Comercial",
    "module.commercial.description": "Organize visitas comerciais, gere orçamentos e converta leads em serviços.",
    "module.storage.title": "Armazenamento",
    "module.storage.description": "Controle de boxes de armazenamento, períodos e alertas automáticos de expiração.",
    "module.admin.title": "Gestão Administrativa",
    "module.admin.description": "Gerencie clientes, colaboradores, fornecedores e recursos do negócio.",
    "module.stock.title": "Gestão de Stock",
    "module.stock.description": "Controle de produtos com QR codes, histórico de movimentação e relatórios.",
    "module.treasury.title": "Tesouraria",
    "module.treasury.description": "Gestão financeira completa com controle de fluxo de caixa e relatórios.",
    "cta.title": "Pronto para começar?",
    "cta.subtitle": "Escolha o plano ideal para o seu negócio e comece a otimizar suas operações hoje mesmo.",
    "cta.button": "Ver Planos e Preços",
    "plans.title": "Planos e Preços",
    "plans.subtitle": "Escolha o plano que melhor se adapta às necessidades do seu negócio",
    "plan.basic": "Básico",
    "plan.professional": "Profissional",
    "plan.enterprise": "Empresarial",
    "plan.recommended": "Recomendado",
    "plan.select": "Selecionar Plano",
    "checkout.review": "Revisão",
    "checkout.payment": "Pagamento",
    "checkout.confirmation": "Confirmação",
    "checkout.complete": "Concluir",
    "admin.dashboard": "Dashboard",
    "admin.traffic": "Painel de Tráfego",
    "admin.commercial": "Agenda Comercial",
    "admin.services": "Agenda de Serviços",
    "admin.storage": "Armazenamento",
    "admin.administrative": "Gestão Administrativa",
    "admin.stock": "Gestão de Stock",
    "admin.treasury": "Tesouraria",
    "admin.settings": "Configurações",
    "admin.logout": "Logout",
  },
  en: {
    "app.name": "App Transport",
    "nav.home": "Home",
    "nav.about": "About",
    "nav.plans": "Plans & Pricing",
    "nav.login": "Login",
    "hero.title": "Manage your moves with ease",
    "hero.subtitle": "Complete SaaS platform to optimize the management and execution of moving and storage services with real-time tracking.",
    "hero.cta": "View Plans",
    "hero.demo": "Request Demo",
    "modules.title": "Integrated Modules",
    "modules.subtitle": "Centralize and automate all essential processes of your transport business",
    "module.traffic.title": "Traffic Panel",
    "module.traffic.description": "Real-time tracking of vans with Arduino technology and map visualization.",
    "module.commercial.title": "Commercial Schedule",
    "module.commercial.description": "Organize commercial visits, generate quotes and convert leads into services.",
    "module.storage.title": "Storage",
    "module.storage.description": "Storage box control, periods and automatic expiration alerts.",
    "module.admin.title": "Administrative Management",
    "module.admin.description": "Manage clients, employees, suppliers and business resources.",
    "module.stock.title": "Stock Management",
    "module.stock.description": "Product control with QR codes, movement history and reports.",
    "module.treasury.title": "Treasury",
    "module.treasury.description": "Complete financial management with cash flow control and reports.",
    "cta.title": "Ready to start?",
    "cta.subtitle": "Choose the ideal plan for your business and start optimizing your operations today.",
    "cta.button": "View Plans & Pricing",
    "plans.title": "Plans & Pricing",
    "plans.subtitle": "Choose the plan that best fits your business needs",
    "plan.basic": "Basic",
    "plan.professional": "Professional",
    "plan.enterprise": "Enterprise",
    "plan.recommended": "Recommended",
    "plan.select": "Select Plan",
    "checkout.review": "Review",
    "checkout.payment": "Payment",
    "checkout.confirmation": "Confirmation",
    "checkout.complete": "Complete",
    "admin.dashboard": "Dashboard",
    "admin.traffic": "Traffic Panel",
    "admin.commercial": "Commercial Schedule",
    "admin.services": "Service Schedule",
    "admin.storage": "Storage",
    "admin.administrative": "Administrative Management",
    "admin.stock": "Stock Management",
    "admin.treasury": "Treasury",
    "admin.settings": "Settings",
    "admin.logout": "Logout",
  },
  es: {
    "app.name": "App Transport",
    "nav.home": "Inicio",
    "nav.about": "Acerca",
    "nav.plans": "Planes y Precios",
    "nav.login": "Iniciar Sesión",
    "hero.title": "Gestiona tus mudanzas con facilidad",
    "hero.subtitle": "Plataforma SaaS completa para optimizar la gestión y ejecución de servicios de mudanzas y almacenamiento con seguimiento en tiempo real.",
    "hero.cta": "Ver Planes",
    "hero.demo": "Solicitar Demo",
    "modules.title": "Módulos Integrados",
    "modules.subtitle": "Centraliza y automatiza todos los procesos esenciales de tu negocio de transporte",
    "module.traffic.title": "Panel de Tráfico",
    "module.traffic.description": "Seguimiento en tiempo real de las furgonetas con tecnología Arduino y visualización en mapa.",
    "module.commercial.title": "Agenda Comercial",
    "module.commercial.description": "Organiza visitas comerciales, genera presupuestos y convierte leads en servicios.",
    "module.storage.title": "Almacenamiento",
    "module.storage.description": "Control de cajas de almacenamiento, períodos y alertas automáticas de expiración.",
    "module.admin.title": "Gestión Administrativa",
    "module.admin.description": "Gestiona clientes, empleados, proveedores y recursos del negocio.",
    "module.stock.title": "Gestión de Stock",
    "module.stock.description": "Control de productos con códigos QR, historial de movimientos e informes.",
    "module.treasury.title": "Tesorería",
    "module.treasury.description": "Gestión financiera completa con control de flujo de caja e informes.",
    "cta.title": "¿Listo para empezar?",
    "cta.subtitle": "Elige el plan ideal para tu negocio y comienza a optimizar tus operaciones hoy mismo.",
    "cta.button": "Ver Planes y Precios",
    "plans.title": "Planes y Precios",
    "plans.subtitle": "Elige el plan que mejor se adapte a las necesidades de tu negocio",
    "plan.basic": "Básico",
    "plan.professional": "Profesional",
    "plan.enterprise": "Empresarial",
    "plan.recommended": "Recomendado",
    "plan.select": "Seleccionar Plan",
    "checkout.review": "Revisión",
    "checkout.payment": "Pago",
    "checkout.confirmation": "Confirmación",
    "checkout.complete": "Completar",
    "admin.dashboard": "Panel",
    "admin.traffic": "Panel de Tráfico",
    "admin.commercial": "Agenda Comercial",
    "admin.services": "Agenda de Servicios",
    "admin.storage": "Almacenamiento",
    "admin.administrative": "Gestión Administrativa",
    "admin.stock": "Gestión de Stock",
    "admin.treasury": "Tesorería",
    "admin.settings": "Configuraciones",
    "admin.logout": "Cerrar Sesión",
  },
};

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [language, setLanguage] = useState<Language>("pt");

  const t = (key: string): string => {
    return translations[language][key as keyof typeof translations[typeof language]] || key;
  };

  const value = {
    language,
    setLanguage,
    t,
  };

  return (
    <LanguageProviderContext.Provider value={value}>
      {children}
    </LanguageProviderContext.Provider>
  );
}

export const useLanguage = () => {
  const context = useContext(LanguageProviderContext);
  if (context === undefined) {
    throw new Error("useLanguage must be used within a LanguageProvider");
  }
  return context;
};
