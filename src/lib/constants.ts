export const NAV_LINKS = [
  { label: "Inicio", href: "/#inicio" },
  { label: "Cómo funciona", href: "/#como-funciona" },
  { label: "Categorías", href: "/#categorias" },
  { label: "FAQ", href: "/#faq" },
] as const;

export const HOW_IT_WORKS_STEPS = [
  {
    step: 1,
    title: "Busca",
    description: "Explora productos disponibles en Lima.",
    icon: "search" as const,
  },
  {
    step: 2,
    title: "Reserva",
    description: "Elige fechas y confirma tu alquiler.",
    icon: "calendar" as const,
  },
  {
    step: 3,
    title: "Recibe",
    description: "Coordina la entrega con el prestador.",
    icon: "package" as const,
  },
  {
    step: 4,
    title: "Devuelve",
    description: "Entrega el producto y califica la experiencia.",
    icon: "star" as const,
  },
] as const;

export const CATEGORIES = [
  { name: "Herramientas", icon: "wrench" as const },
  { name: "Tecnología", icon: "laptop" as const },
  { name: "Fotografía", icon: "camera" as const },
  { name: "Eventos", icon: "party-popper" as const },
  { name: "Deportes", icon: "bike" as const },
  { name: "Hogar", icon: "home" as const },
  { name: "Vehículos", icon: "car" as const },
  { name: "Construcción", icon: "hard-hat" as const },
] as const;

export const FAQ_ITEMS = [
  {
    question: "¿Cómo funciona AlquiGo?",
    answer:
      "Busca un producto en Lima, reserva las fechas que necesitas, coordina la entrega con el prestador y devuélvelo al finalizar.",
  },
  {
    question: "¿Es seguro alquilar?",
    answer:
      "Sí. Verificamos a los prestadores, los pagos se procesan de forma segura y contamos con soporte para resolver incidencias.",
  },
  {
    question: "¿Cómo me registro como prestador?",
    answer:
      "Completa el formulario de registro. Revisamos tu solicitud y te contactamos para activar tu cuenta.",
  },
] as const;

export const FOOTER_LINKS = {
  alquilar: [
    { label: "Cómo funciona", href: "/#como-funciona" },
    { label: "Categorías", href: "/#categorias" },
    { label: "FAQ", href: "/#faq" },
  ],
  prestadores: [
    { label: "Registrarse", href: "/registro/prestador" },
    { label: "Preguntas frecuentes", href: "/#faq" },
  ],
  legal: [
    { label: "Términos y Condiciones", href: "#" },
    { label: "Política de Privacidad", href: "#" },
  ],
} as const;

export const REGISTRO_PRESTADOR_PATH = "/registro/prestador";
