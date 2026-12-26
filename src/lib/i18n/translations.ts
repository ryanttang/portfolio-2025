export const languages = [
  { code: "en", short: "EN", name: "English" },
  { code: "vi", short: "VI", name: "Tiếng Việt" },
  { code: "es", short: "ES", name: "Español" },
] as const;

export type Lang = (typeof languages)[number]["code"];

export function isLang(value: unknown): value is Lang {
  return languages.some((l) => l.code === value);
}

/**
 * Translations for /hello and /services, keyed by the exact English text.
 * Text edited in the admin that has no matching entry here shows in English,
 * so when you change copy, update its key and translations too.
 *
 * Payment lines must keep their leading percentage ("50% ..."): the terms tab
 * highlights it.
 */
const translations: Record<string, Record<Exclude<Lang, "en">, string>> = {
  // Navigation and picker
  "My Services": { vi: "Dịch vụ", es: "Mis servicios" },
  "Email Me": { vi: "Gửi email", es: "Escríbeme" },
  Resume: { vi: "Hồ sơ năng lực", es: "Currículum" },
  "Toggle menu": { vi: "Mở hoặc đóng menu", es: "Abrir o cerrar el menú" },
  Language: { vi: "Ngôn ngữ", es: "Idioma" },

  // Shared hero
  "Digital & Marketing Strategist": {
    vi: "Chuyên gia chiến lược số & marketing",
    es: "Estratega digital y de marketing",
  },
  "Websites • Marketing • Strategy • Automation • AI • Analytics • Branding": {
    vi: "Website • Marketing • Chiến lược • Tự động hóa • AI • Phân tích • Thương hiệu",
    es: "Sitios web • Marketing • Estrategia • Automatización • IA • Analítica • Marca",
  },
  "Start a Conversation": { vi: "Bắt đầu trò chuyện", es: "Conversemos" },

  // Hello: greeting
  "Ryan Tang · Hello": { vi: "Ryan Tang · Xin chào", es: "Ryan Tang · Hola" },
  "I design and build digital & marketing systems that help businesses grow.": {
    vi: "Tôi thiết kế và xây dựng các hệ thống số và marketing giúp doanh nghiệp phát triển.",
    es: "Diseño y desarrollo sistemas digitales y de marketing que ayudan a los negocios a crecer.",
  },
  "Let me help you build your ideal business tool and marketing funnels, customized to how you work.": {
    vi: "Hãy để tôi giúp bạn xây dựng công cụ kinh doanh và phễu marketing lý tưởng, phù hợp với cách bạn làm việc.",
    es: "Te ayudo a crear la herramienta de negocio y los embudos de marketing ideales, adaptados a tu forma de trabajar.",
  },
  "Available for projects, retainers, and consulting.": {
    vi: "Sẵn sàng nhận dự án, hợp tác hằng tháng và tư vấn.",
    es: "Disponible para proyectos, servicios mensuales y consultoría.",
  },
  "View Portfolio": { vi: "Xem dự án", es: "Ver portafolio" },
  "Connect With Me": { vi: "Liên hệ với tôi", es: "Contáctame" },

  // Hello: who I can help
  "Who I Can Help": { vi: "Tôi có thể giúp ai", es: "A quién puedo ayudar" },
  "Independent shops, local storefronts, and restaurants": {
    vi: "Cửa hàng độc lập, cửa tiệm địa phương và nhà hàng",
    es: "Tiendas independientes, comercios locales y restaurantes",
  },
  "Independents who grow through bookings and appointments": {
    vi: "Người kinh doanh độc lập phát triển nhờ lịch đặt chỗ và lịch hẹn",
    es: "Independientes que crecen con reservas y citas",
  },
  "Service businesses without an in-house marketing team": {
    vi: "Doanh nghiệp dịch vụ chưa có đội ngũ marketing nội bộ",
    es: "Empresas de servicios sin equipo interno de marketing",
  },
  "Creators and founders launching or refreshing their brand": {
    vi: "Nhà sáng tạo và nhà sáng lập đang ra mắt hoặc làm mới thương hiệu",
    es: "Creadores y fundadores que lanzan o renuevan su marca",
  },
  "Small teams that need strategy, web, and growth in one place": {
    vi: "Đội ngũ nhỏ cần chiến lược, website và tăng trưởng ở cùng một nơi",
    es: "Equipos pequeños que necesitan estrategia, web y crecimiento en un solo lugar",
  },
  "Owners who want clear systems instead of one-off fixes": {
    vi: "Chủ doanh nghiệp muốn có hệ thống rõ ràng thay vì các giải pháp tạm thời",
    es: "Dueños que quieren sistemas claros en lugar de arreglos puntuales",
  },

  // Hello: section headings
  "What I Can Help With": { vi: "Tôi có thể giúp gì", es: "En qué puedo ayudarte" },
  "How I Work": { vi: "Cách tôi làm việc", es: "Cómo trabajo" },
  "Retainers Services": { vi: "Dịch vụ hằng tháng", es: "Servicios mensuales" },
  "Consulting Services": { vi: "Dịch vụ tư vấn", es: "Servicios de consultoría" },
  "Website Development": { vi: "Phát triển website", es: "Desarrollo web" },
  "Rewards & Loyalty Systems": {
    vi: "Hệ thống tích điểm & khách hàng thân thiết",
    es: "Sistemas de recompensas y fidelización",
  },
  "Brand Development": { vi: "Phát triển thương hiệu", es: "Desarrollo de marca" },
  "Strategy, consulting, analytics, and optimization for teams with internal staff who need senior guidance.": {
    vi: "Chiến lược, tư vấn, phân tích và tối ưu cho đội ngũ có nhân sự nội bộ cần sự định hướng từ chuyên gia giàu kinh nghiệm.",
    es: "Estrategia, consultoría, analítica y optimización para equipos con personal interno que necesitan orientación experta.",
  },
  "Strategy plus ongoing marketing execution for businesses ready for consistent campaign and channel support.": {
    vi: "Chiến lược kèm triển khai marketing liên tục cho doanh nghiệp sẵn sàng nhận hỗ trợ đều đặn về chiến dịch và các kênh.",
    es: "Estrategia y ejecución continua de marketing para negocios listos para un apoyo constante en campañas y canales.",
  },
  "Strategy Intensive": { vi: "Tư vấn chiến lược chuyên sâu", es: "Sesión intensiva de estrategia" },
  "Focused consulting to clarify priorities and next steps for your marketing and digital ecosystem.": {
    vi: "Buổi tư vấn tập trung giúp làm rõ các ưu tiên và bước tiếp theo cho hệ sinh thái số và marketing của bạn.",
    es: "Consultoría enfocada en aclarar las prioridades y los próximos pasos de tu ecosistema digital y de marketing.",
  },
  "Ready to talk?": { vi: "Sẵn sàng trao đổi?", es: "¿Hablamos?" },
  "Feel free to reach out to discuss any project ideas": {
    vi: "Hãy liên hệ để trao đổi về bất kỳ ý tưởng dự án nào",
    es: "Escríbeme para conversar sobre cualquier idea de proyecto",
  },

  // Hello: portfolio modal
  "Development Projects": { vi: "Dự án phát triển", es: "Proyectos de desarrollo" },
  Close: { vi: "Đóng", es: "Cerrar" },
  "Cannabis events calendar and community platform": {
    vi: "Lịch sự kiện và nền tảng cộng đồng về cần sa",
    es: "Calendario de eventos y plataforma comunitaria de cannabis",
  },
  "Cannabis lounge events and event space in Hawthorne, CA": {
    vi: "Sự kiện lounge cần sa và không gian tổ chức sự kiện tại Hawthorne, CA",
    es: "Eventos de lounge de cannabis y espacio para eventos en Hawthorne, CA",
  },
  "Creative studio showcase and business landing page": {
    vi: "Trang giới thiệu studio sáng tạo và landing page doanh nghiệp",
    es: "Presentación de estudio creativo y landing page del negocio",
  },
  "Electronic Press Kit and music showcase": {
    vi: "Bộ tài liệu báo chí điện tử và giới thiệu âm nhạc",
    es: "Dossier de prensa electrónico y muestra musical",
  },
  "Cannabis Brands Logo Search & Bulk Downloader": {
    vi: "Công cụ tìm kiếm và tải hàng loạt logo thương hiệu cần sa",
    es: "Buscador y descarga masiva de logotipos de marcas de cannabis",
  },

  // Services: hero and tabs
  "Ryan Tang · Services": { vi: "Ryan Tang · Dịch vụ", es: "Ryan Tang · Servicios" },
  "I design and build digital systems that help businesses grow.": {
    vi: "Tôi thiết kế và xây dựng các hệ thống số giúp doanh nghiệp phát triển.",
    es: "Diseño y desarrollo sistemas digitales que ayudan a los negocios a crecer.",
  },
  "Service categories": { vi: "Danh mục dịch vụ", es: "Categorías de servicios" },
  "Project categories": { vi: "Danh mục dự án", es: "Categorías de proyectos" },
  Overview: { vi: "Tổng quan", es: "Resumen" },
  Services: { vi: "Dịch vụ", es: "Servicios" },
  Retainers: { vi: "Gói hằng tháng", es: "Planes mensuales" },
  Consulting: { vi: "Tư vấn", es: "Consultoría" },
  Terms: { vi: "Điều khoản", es: "Condiciones" },

  // Services: overview
  From: { vi: "Từ", es: "Desde" },
  "/mo": { vi: "/tháng", es: "/mes" },
  "$6,000/mo": { vi: "$6,000/tháng", es: "$6,000/mes" },
  "Web & Marketing Strategy": { vi: "Chiến lược web & marketing", es: "Estrategia web y de marketing" },
  "Web & Marketing Projects": { vi: "Dự án web & marketing", es: "Proyectos web y de marketing" },
  "Website Design & Development": { vi: "Thiết kế & phát triển website", es: "Diseño y desarrollo web" },
  "Monthly Support": { vi: "Hỗ trợ hằng tháng", es: "Soporte mensual" },
  "Full Lifecycle": { vi: "Quy trình trọn vẹn", es: "Ciclo completo" },
  "What I Provide": { vi: "Những gì tôi cung cấp", es: "Lo que ofrezco" },
  "Strategy → Implementation → Growth": {
    vi: "Chiến lược → Triển khai → Tăng trưởng",
    es: "Estrategia → Implementación → Crecimiento",
  },
  "Identify opportunities": { vi: "Xác định cơ hội", es: "Identificar oportunidades" },
  "Develop the strategy": { vi: "Xây dựng chiến lược", es: "Desarrollar la estrategia" },
  "Design the solution": { vi: "Thiết kế giải pháp", es: "Diseñar la solución" },
  "Build the technology": { vi: "Xây dựng công nghệ", es: "Construir la tecnología" },
  "Launch the marketing": { vi: "Triển khai marketing", es: "Lanzar el marketing" },
  "Measure performance": { vi: "Đo lường hiệu quả", es: "Medir el rendimiento" },
  "Optimize continuously": { vi: "Tối ưu liên tục", es: "Optimizar continuamente" },
  "Combined Disciplines": { vi: "Các lĩnh vực kết hợp", es: "Disciplinas combinadas" },
  "Brand Positioning": { vi: "Định vị thương hiệu", es: "Posicionamiento de marca" },
  "UX Strategy": { vi: "Chiến lược UX", es: "Estrategia de UX" },
  "Web Design": { vi: "Thiết kế web", es: "Diseño web" },
  Development: { vi: "Lập trình", es: "Desarrollo" },
  SEO: { vi: "SEO", es: "SEO" },
  Analytics: { vi: "Phân tích dữ liệu", es: "Analítica" },
  "Conversion Optimization": { vi: "Tối ưu chuyển đổi", es: "Optimización de conversiones" },
  "Email Capture": { vi: "Thu thập email", es: "Captación de correos" },
  "Email/SMS Marketing": { vi: "Email/SMS marketing", es: "Marketing por email/SMS" },
  Campaigns: { vi: "Chiến dịch", es: "Campañas" },
  Retention: { vi: "Giữ chân khách hàng", es: "Retención de clientes" },
  "Marketing Automation": { vi: "Tự động hóa marketing", es: "Automatización de marketing" },
  "Launch Strategy": { vi: "Chiến lược ra mắt", es: "Estrategia de lanzamiento" },
  Skills: { vi: "Kỹ năng", es: "Habilidades" },
  "Full Stack Development": { vi: "Lập trình full stack", es: "Desarrollo full stack" },
  "Campaigns & Automations": { vi: "Chiến dịch & tự động hóa", es: "Campañas y automatizaciones" },
  "Data & Analytics": { vi: "Dữ liệu & phân tích", es: "Datos y analítica" },
  "Graphic Design": { vi: "Thiết kế đồ họa", es: "Diseño gráfico" },
  Copywriting: { vi: "Viết nội dung quảng cáo", es: "Redacción publicitaria" },

  // Services: consulting
  "Web & Digital Marketing Consulting": {
    vi: "Tư vấn web & digital marketing",
    es: "Consultoría web y de marketing digital",
  },
  Strategy: { vi: "Chiến lược", es: "Estrategia" },
  "Direction, priorities, and decision support": {
    vi: "Định hướng, ưu tiên và hỗ trợ ra quyết định",
    es: "Dirección, prioridades y apoyo en la toma de decisiones",
  },
  Deliverables: { vi: "Sản phẩm bàn giao", es: "Entregables" },
  "Hands-on outputs and executed work": {
    vi: "Kết quả cụ thể và công việc được thực hiện",
    es: "Resultados concretos y trabajo ejecutado",
  },
  "Up to six hours of consulting": { vi: "Tối đa sáu giờ tư vấn", es: "Hasta seis horas de consultoría" },
  "Marketing and digital ecosystem review": {
    vi: "Đánh giá hệ sinh thái số và marketing",
    es: "Revisión del ecosistema digital y de marketing",
  },
  "Prioritized recommendations": { vi: "Đề xuất theo thứ tự ưu tiên", es: "Recomendaciones priorizadas" },
  "Pre-session questionnaire": { vi: "Bảng câu hỏi trước buổi tư vấn", es: "Cuestionario previo a la sesión" },
  "30-day action roadmap": { vi: "Lộ trình hành động 30 ngày", es: "Plan de acción de 30 días" },
  "One follow-up call": { vi: "Một cuộc gọi theo dõi sau tư vấn", es: "Una llamada de seguimiento" },
  "Common Uses": { vi: "Các nhu cầu phổ biến", es: "Usos comunes" },
  "Marketing Strategy Workshops": { vi: "Workshop chiến lược marketing", es: "Talleres de estrategia de marketing" },
  "Website Planning & Architecture": {
    vi: "Lập kế hoạch & cấu trúc website",
    es: "Planificación y arquitectura web",
  },
  "Brand and Digital Audits": {
    vi: "Đánh giá thương hiệu và kênh số",
    es: "Auditorías de marca y digitales",
  },
  "Campaign Planning": { vi: "Lập kế hoạch chiến dịch", es: "Planificación de campañas" },
  "Analytics & Conversion Reviews": {
    vi: "Đánh giá số liệu & chuyển đổi",
    es: "Revisiones de analítica y conversión",
  },
  "On-Site Consulting": { vi: "Tư vấn trực tiếp tại chỗ", es: "Consultoría presencial" },
  "Marketing-Team Training": { vi: "Đào tạo đội ngũ marketing", es: "Capacitación de equipos de marketing" },
  "Executive Strategy Sessions": {
    vi: "Buổi họp chiến lược cho lãnh đạo",
    es: "Sesiones de estrategia para directivos",
  },

  // Services: retainers
  "Digital Advisor": { vi: "Cố vấn số", es: "Asesor digital" },
  "Strategy, consulting, analytics, and optimization": {
    vi: "Chiến lược, tư vấn, phân tích và tối ưu",
    es: "Estrategia, consultoría, analítica y optimización",
  },
  "Teams with internal staff who need senior guidance": {
    vi: "Dành cho đội ngũ có nhân sự nội bộ cần sự định hướng từ chuyên gia giàu kinh nghiệm",
    es: "Para equipos con personal interno que necesitan orientación experta",
  },
  "~16 hours of access": { vi: "~16 giờ hỗ trợ", es: "~16 horas de acceso" },
  "Monthly marketing strategy": { vi: "Chiến lược marketing hằng tháng", es: "Estrategia de marketing mensual" },
  "Analytics and KPI review": { vi: "Đánh giá số liệu và KPI", es: "Revisión de analítica y KPI" },
  "Campaign review": { vi: "Đánh giá chiến dịch", es: "Revisión de campañas" },
  "Two strategy meetings": { vi: "Hai buổi họp chiến lược", es: "Dos reuniones de estrategia" },
  "Website and conversion recommendations": {
    vi: "Đề xuất cải thiện website và chuyển đổi",
    es: "Recomendaciones para el sitio web y la conversión",
  },
  "SEO guidance": { vi: "Hướng dẫn SEO", es: "Orientación de SEO" },
  "Strategy plus ongoing marketing execution": {
    vi: "Chiến lược kèm triển khai marketing liên tục",
    es: "Estrategia y ejecución continua de marketing",
  },
  "Businesses ready for consistent campaign and channel support": {
    vi: "Dành cho doanh nghiệp sẵn sàng nhận hỗ trợ đều đặn về chiến dịch và các kênh",
    es: "Para negocios listos para un apoyo constante en campañas y canales",
  },
  "~20–25 hours allocated": { vi: "~20–25 giờ làm việc", es: "~20–25 horas asignadas" },
  "Digital strategy": { vi: "Chiến lược số", es: "Estrategia digital" },
  "Campaign planning": { vi: "Lập kế hoạch chiến dịch", es: "Planificación de campañas" },
  "Website optimization": { vi: "Tối ưu website", es: "Optimización del sitio web" },
  "SEO improvements": { vi: "Cải thiện SEO", es: "Mejoras de SEO" },
  "Email marketing support": { vi: "Hỗ trợ email marketing", es: "Apoyo en email marketing" },
  "Creative and design support": { vi: "Hỗ trợ sáng tạo và thiết kế", es: "Apoyo creativo y de diseño" },
  "Monthly reporting": { vi: "Báo cáo hằng tháng", es: "Informes mensuales" },

  // Services: projects
  "Rates shown are starting points — final pricing depends on scope.": {
    vi: "Mức giá hiển thị là giá khởi điểm — giá cuối cùng tùy thuộc vào phạm vi công việc.",
    es: "Los precios mostrados son de partida; el precio final depende del alcance.",
  },
  "Marketing Strategy & Branding": {
    vi: "Chiến lược marketing & thương hiệu",
    es: "Estrategia de marketing y marca",
  },
  "Digital Marketing Audit": { vi: "Đánh giá digital marketing", es: "Auditoría de marketing digital" },
  "Full Marketing Strategy": { vi: "Chiến lược marketing toàn diện", es: "Estrategia de marketing completa" },
  "Brand Identity Package": { vi: "Gói nhận diện thương hiệu", es: "Paquete de identidad de marca" },
  Websites: { vi: "Website", es: "Sitios web" },
  "Landing Page": { vi: "Landing page", es: "Landing page" },
  "Small Business Website": { vi: "Website doanh nghiệp nhỏ", es: "Sitio web para pequeños negocios" },
  "Custom Marketing Website": { vi: "Website marketing theo yêu cầu", es: "Sitio web de marketing a medida" },
  "E-Commerce Website": { vi: "Website thương mại điện tử", es: "Tienda en línea" },
  "Website Redesign": { vi: "Thiết kế lại website", es: "Rediseño de sitio web" },
  "SEO Optimization": { vi: "Tối ưu SEO", es: "Optimización SEO" },
  "Marketing Systems & Campaigns": {
    vi: "Hệ thống & chiến dịch marketing",
    es: "Sistemas y campañas de marketing",
  },
  "SEO Foundation Project": { vi: "Dự án nền tảng SEO", es: "Proyecto de base SEO" },
  "Email/SMS Automation Setup": {
    vi: "Thiết lập tự động hóa email/SMS",
    es: "Configuración de automatización de email/SMS",
  },
  "Marketing Dashboard": { vi: "Dashboard marketing", es: "Panel de marketing" },
  "Custom Build": { vi: "Phát triển theo yêu cầu", es: "Desarrollo a medida" },
  "Custom Web Application": { vi: "Ứng dụng web theo yêu cầu", es: "Aplicación web a medida" },
  "Custom Built Internal Tools": { vi: "Công cụ nội bộ theo yêu cầu", es: "Herramientas internas a medida" },
  "Project Management Tools": { vi: "Công cụ quản lý dự án", es: "Herramientas de gestión de proyectos" },
  "Data Dashboards": { vi: "Dashboard dữ liệu", es: "Paneles de datos" },
  "Basic Website": { vi: "Website cơ bản", es: "Sitio web básico" },
  "Design & Development": { vi: "Thiết kế & phát triển", es: "Diseño y desarrollo" },
  "Website design and development as a standalone deliverable.": {
    vi: "Thiết kế và phát triển website như một hạng mục riêng.",
    es: "Diseño y desarrollo del sitio web como entregable independiente.",
  },
  "Growth-Focused": { vi: "Tập trung tăng trưởng", es: "Enfocado en el crecimiento" },
  "Business Growth System": { vi: "Hệ thống tăng trưởng kinh doanh", es: "Sistema de crecimiento empresarial" },
  "Strategy, custom site, SEO, analytics, lead gen, and launch support.": {
    vi: "Chiến lược, website theo yêu cầu, SEO, phân tích, thu hút khách hàng tiềm năng và hỗ trợ ra mắt.",
    es: "Estrategia, sitio a medida, SEO, analítica, generación de prospectos y apoyo en el lanzamiento.",
  },

  // Services: pricing factors
  "What Drives Pricing": { vi: "Yếu tố ảnh hưởng đến giá", es: "Qué influye en el precio" },
  "Strategy & Discovery": { vi: "Chiến lược & khảo sát nhu cầu", es: "Estrategia y análisis inicial" },
  "Custom vs. Template": { vi: "Thiết kế riêng hay dùng mẫu", es: "A medida o con plantilla" },
  Integrations: { vi: "Tích hợp", es: "Integraciones" },
  "E-Commerce": { vi: "Thương mại điện tử", es: "Comercio electrónico" },
  "Custom Functionality": { vi: "Tính năng theo yêu cầu", es: "Funciones a medida" },
  CRM: { vi: "CRM", es: "CRM" },
  Automation: { vi: "Tự động hóa", es: "Automatización" },
  Testing: { vi: "Kiểm thử", es: "Pruebas" },
  Training: { vi: "Đào tạo", es: "Capacitación" },
  "Post-Launch Support": { vi: "Hỗ trợ sau ra mắt", es: "Soporte posterior al lanzamiento" },
  "Build Time": { vi: "Thời gian xây dựng", es: "Tiempo de desarrollo" },
  Maintenance: { vi: "Bảo trì", es: "Mantenimiento" },
  "SEO Audit Depth": { vi: "Độ sâu đánh giá SEO", es: "Profundidad de la auditoría SEO" },
  "Keyword & Content Scope": { vi: "Phạm vi từ khóa & nội dung", es: "Alcance de palabras clave y contenido" },
  "Technical Fixes": { vi: "Khắc phục lỗi kỹ thuật", es: "Correcciones técnicas" },
  "Email/SMS Channels": { vi: "Kênh email/SMS", es: "Canales de email/SMS" },
  "Automation Flows": { vi: "Quy trình tự động", es: "Flujos de automatización" },
  "Audience Segmentation": { vi: "Phân khúc khách hàng", es: "Segmentación de audiencia" },
  "Platform Integrations": { vi: "Tích hợp nền tảng", es: "Integraciones de plataformas" },
  "CRM Sync": { vi: "Đồng bộ CRM", es: "Sincronización con CRM" },
  "Data Sources": { vi: "Nguồn dữ liệu", es: "Fuentes de datos" },
  "KPI Selection": { vi: "Lựa chọn KPI", es: "Selección de KPI" },
  "Custom Reporting": { vi: "Báo cáo theo yêu cầu", es: "Informes personalizados" },
  "Dashboard Complexity": { vi: "Độ phức tạp của dashboard", es: "Complejidad del panel" },
  "Testing & QA": { vi: "Kiểm thử & QA", es: "Pruebas y control de calidad" },
  "Training & Handoff": { vi: "Đào tạo & bàn giao", es: "Capacitación y entrega" },

  // Services: terms
  "Project Terms": { vi: "Điều khoản dự án", es: "Condiciones de proyectos" },
  "Retainer Terms": { vi: "Điều khoản gói hằng tháng", es: "Condiciones de planes mensuales" },
  "Payment Terms": { vi: "Điều khoản thanh toán", es: "Condiciones de pago" },
  "50% to begin": { vi: "50% khi bắt đầu", es: "50% para comenzar" },
  "25% after design approval": { vi: "25% sau khi duyệt thiết kế", es: "25% tras la aprobación del diseño" },
  "25% before launch": { vi: "25% trước khi ra mắt", es: "25% antes del lanzamiento" },
  "Smaller projects: 50% / 50%": { vi: "Dự án nhỏ: 50% / 50%", es: "Proyectos pequeños: 50% / 50%" },
  "Two revision rounds included; additional revisions billed separately": {
    vi: "Bao gồm hai vòng chỉnh sửa; các lần chỉnh sửa thêm được tính phí riêng",
    es: "Incluye dos rondas de revisión; las revisiones adicionales se facturan por separado",
  },
  "Client delays may shift the delivery timeline": {
    vi: "Sự chậm trễ từ phía khách hàng có thể làm thay đổi thời gian bàn giao",
    es: "Los retrasos del cliente pueden modificar el plazo de entrega",
  },
  "Out-of-scope requests require a change order": {
    vi: "Yêu cầu ngoài phạm vi cần có văn bản thay đổi công việc",
    es: "Las solicitudes fuera del alcance requieren una orden de cambio",
  },
  "Rush projects carry a 25–50% premium": {
    vi: "Dự án gấp tính thêm phụ phí 25–50%",
    es: "Los proyectos urgentes tienen un recargo del 25–50%",
  },
  "Paid at the beginning of each month": {
    vi: "Thanh toán vào đầu mỗi tháng",
    es: "Se paga al inicio de cada mes",
  },
  "Three-month initial commitment": { vi: "Cam kết ban đầu ba tháng", es: "Compromiso inicial de tres meses" },
  "Defined monthly capacity": { vi: "Số giờ hằng tháng được xác định trước", es: "Capacidad mensual definida" },
  "Unused capacity expires": {
    vi: "Số giờ không sử dụng sẽ hết hiệu lực",
    es: "La capacidad no utilizada caduca",
  },
  "Additional work billed at $150/hour or quoted separately": {
    vi: "Công việc phát sinh tính $150/giờ hoặc báo giá riêng",
    es: "El trabajo adicional se factura a $150/hora o se cotiza por separado",
  },
  "30-day cancellation notice after the initial term": {
    vi: "Báo trước 30 ngày khi hủy sau thời hạn ban đầu",
    es: "Aviso de cancelación de 30 días después del período inicial",
  },
  "Back to portfolio": { vi: "Quay lại portfolio", es: "Volver al portafolio" },
};

export function translate(lang: Lang, text: string): string {
  if (lang === "en") return text;
  return translations[text.trim()]?.[lang] ?? text;
}
