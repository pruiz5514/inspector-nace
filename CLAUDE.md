# Landing de Julio Fernando Ruiz A. — Inspector NACE CIP 2

Landing de una sola página, en español, para captar cotizaciones de inspección de recubrimientos (desde SEO, Google Ads y Meta Ads).

## Stack y comandos
- Astro, sitio estático, sin backend propio.
- `npm run dev` (desarrollo), `npm run build` (producción), `npm run preview`.
- Iconos: `astro-icon` con un solo juego, `lucide`. Lo que no exista ahí va como `.svg` en `src/icons/`. Nunca SVG a mano en los componentes.
- Node: usa la versión del `.nvmrc` (`nvm use`); Astro 7 exige >= 22.23.4.
- Formulario: servicio externo [FORMSPREE / WEB3FORMS — PENDIENTE].
- Despliegue: [CLOUDFLARE PAGES / NETLIFY — PENDIENTE]. Dominio: [PENDIENTE].

## Datos reales (única fuente de verdad)
- Nombre: Julio Fernando Ruiz A., Ingeniero Químico (Universidad de Antioquia, 1994).
- Certificaciones: NACE CIP 1 (2007), NACE CIP 2 (2011, recertificado en 2025), instalador certificado Clock Spring. N.º de certificado: [PENDIENTE].
- Base: Medellín; trabajo en todo Colombia. En recubrimientos industriales desde 1996.
- Contacto: julioruiza@hotmail.com, WhatsApp 315 568 3037.
- Trabajos: solo los listados en `src/data/trabajos.*`.

## Reglas
- Español de Colombia. Un solo H1: "Inspector NACE CIP 2 en Colombia".
- Nunca inventes cifras, clientes, testimonios, certificados ni datos técnicos. Si falta algo, escribe [PENDIENTE].
- Menciona clientes solo como texto, sin logos.
- Diseño: ver la skill `diseno-landing`. SEO: skill `seo-landing`. Revisión: `/seo-check`.
- Imágenes siempre con `astro:assets`, `alt` descriptivo y formato AVIF/WebP.
- No añadas dependencias ni JavaScript de cliente sin avisar.

## Estructura
- `src/pages/index.astro`, `src/layouts/`, `src/components/`, `src/assets/`, `src/data/`, `public/`.

## Antes de terminar una tarea
- Corre `npm run build` y confirma que no hay errores.
- Lista en una línea lo que quedó [PENDIENTE].