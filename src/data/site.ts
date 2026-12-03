// Datos de contacto reales. Única fuente de verdad: ver CLAUDE.md.
export const site = {
  name: "Julio Fernando Ruiz A.",
  role: "Inspector de recubrimientos · NACE CIP 2",
  email: "julioruiza@hotmail.com",
  phoneDisplay: "315 568 3037",
  // Formato con texto prellenado que pide seo-landing.
  whatsapp:
    "https://wa.me/573155683037?text=Hola%2C%20quiero%20cotizar%20una%20inspecci%C3%B3n",
  city: "Medellín, Colombia",
  // [PENDIENTE] URL del perfil de LinkedIn. No aparece en el diseño ni en
  // CLAUDE.md. Mientras esté vacía, el pie muestra el marcador en vez de
  // un enlace roto.
  linkedin: "",
} as const;

export const navLinks = [
  { href: "#servicios", label: "Servicios" },
  { href: "#industrias", label: "Industrias" },
  { href: "#trabajos", label: "Trabajos" },
  { href: "#perfil", label: "Perfil" },
] as const;
