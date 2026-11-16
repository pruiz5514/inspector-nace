---
name: seo-landing
description: Reglas y código base para construir la landing en Astro de un inspector NACE CIP 2 con las mejores prácticas de SEO, rendimiento, accesibilidad y seguimiento de conversiones. Aplícala siempre que crees o edites páginas, layouts, componentes, imágenes, formularios o configuración de Astro.
---

# Construir la landing con SEO desde el inicio (Astro)

Landing en español de un inspector de recubrimientos NACE CIP 2 (hoy AMPP CIP 2), con sede en Medellín y trabajo en todo Colombia. Objetivo: captar cotizaciones desde búsqueda orgánica, Google Ads y Meta Ads. Aplica estas reglas mientras escribes el código, no al final.

## Reglas generales
- No inventes datos: nombre, teléfono, correo, certificados, clientes y cifras salen del contenido del proyecto. Si falta algo, usa [PENDIENTE].
- HTML semántico primero; JavaScript solo donde sea imprescindible (Astro no envía JS por defecto: evita `client:*` salvo necesidad real).
- Un solo `<h1>` por página. Textos en español de Colombia.

## Palabras clave
- Principales: "inspector NACE CIP 2", "inspector de recubrimientos", "inspección de recubrimientos", "inspector de pintura industrial".
- Secundarias: "AMPP CIP 2 Colombia", "inspección de pintura en tuberías", "inspección de pintura en tanques", "espesor de película seca DFT", "inspector de recubrimientos Medellín".
- Menciona "NACE" y "AMPP" juntos al menos una vez (NACE se fusionó con SSPC en 2021 para formar AMPP). Colócalas de forma natural en H1, primer párrafo, un H2 y los textos alternativos. Sin repetición forzada.

## 1. Configuración base
`astro.config.mjs` (el `site` es obligatorio para canonical y sitemap):

```js
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://[DOMINIO]',
  trailingSlash: 'never',
  integrations: [sitemap()],
});
```

`public/robots.txt`:

```
User-agent: *
Allow: /
Sitemap: https://[DOMINIO]/sitemap-index.xml
```

Crea `src/pages/404.astro` y coloca `public/og-default.jpg` (1200×630) y el favicon.

## 2. Componente de metadatos (`src/components/SEO.astro`)

```astro
---
interface Props { title: string; description: string; image?: string; noindex?: boolean }
const { title, description, image = '/og-default.jpg', noindex = false } = Astro.props;
const canonical = new URL(Astro.url.pathname, Astro.site);
const ogImage = new URL(image, Astro.site);
---
<title>{title}</title>
<meta name="description" content={description} />
<link rel="canonical" href={canonical} />
{noindex && <meta name="robots" content="noindex" />}
<meta property="og:type" content="website" />
<meta property="og:locale" content="es_CO" />
<meta property="og:title" content={title} />
<meta property="og:description" content={description} />
<meta property="og:url" content={canonical} />
<meta property="og:image" content={ogImage} />
<meta name="twitter:card" content="summary_large_image" />
```

Usa este componente dentro del `<head>` del layout, con `<html lang="es-CO">`, `<meta charset="utf-8">`, `<meta name="viewport" content="width=device-width, initial-scale=1">` y el favicon.

Reglas de contenido:
- `title`: máximo 60 caracteres, con la palabra clave principal al inicio. Ejemplo: "Inspector NACE CIP 2 en Colombia | Julio Ruiz".
- `description`: 140 a 155 caracteres, con beneficio y llamado a la acción. Ejemplo: "Inspección independiente de recubrimientos en tuberías, tanques y estructuras. Inspector NACE CIP 2 (AMPP) desde 1996. Cotiza por WhatsApp."

## 3. Estructura y contenido de la página
- Landmarks: `<header>`, `<nav>`, `<main>`, `<footer>`. Una `<section>` por bloque con su `<h2>`; `<h3>` solo debajo de un `<h2>`.
- Orden: hero (H1 con "Inspector NACE CIP 2 en Colombia"), servicios, industrias, trabajos, credenciales, proceso, preguntas frecuentes, contacto.
- Señales de confianza visibles: certificaciones y años de experiencia, normas (SSPC, ISO 8501, ASTM D4541, ASTM D3359, AMPP SP0188) y proyectos reales. Sin testimonios ni cifras inventadas.
- Enlaces con texto descriptivo; navegación por anclas (`id` en cada sección). CTA visible arriba, a mitad de página y al final.
- Acordeones con `<details>`/`<summary>`; listas y tablas reales.

## 4. Datos estructurados (JSON-LD)
Coloca un `ProfessionalService` con datos reales. Si falta un dato, omite el campo.

```astro
<script type="application/ld+json" set:html={JSON.stringify({
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  "name": "[NOMBRE]",
  "url": Astro.site,
  "image": new URL('/og-default.jpg', Astro.site),
  "telephone": "[TELÉFONO]",
  "email": "[CORREO]",
  "address": { "@type": "PostalAddress", "addressLocality": "Medellín", "addressCountry": "CO" },
  "areaServed": { "@type": "Country", "name": "Colombia" },
  "description": "Inspección independiente de recubrimientos industriales en tuberías, tanques y estructuras.",
  "knowsAbout": ["Inspección de recubrimientos", "Espesor de película seca", "Preparación de superficie", "Adherencia", "Detección de discontinuidades"]
})} />
```

`FAQPage` es opcional: Google limitó en 2023 los resultados enriquecidos de FAQ a sitios de gobierno y salud, así que no esperes fragmentos enriquecidos. El JSON-LD debe coincidir siempre con el contenido visible.

## 5. Imágenes
- Usa `<Image />` o `<Picture />` de `astro:assets`; las imágenes van en `src/assets/` para que Astro las optimice a AVIF o WebP con tamaños responsivos.
- Siempre con `alt` descriptivo (qué se ve, no solo la palabra clave) y `width`/`height` (Astro los calcula con imágenes locales). Decorativas con `alt=""`.
- Hero: `loading="eager"` y `fetchpriority="high"`. Resto: `loading="lazy"` y `decoding="async"`.
- Nombres de archivo descriptivos (`inspeccion-tuberia-gasoducto.jpg`), sin espacios ni caracteres raros.
- Peso objetivo: hero por debajo de 200 KB y resto por debajo de 150 KB (después de optimizar).

```astro
---
import { Picture } from 'astro:assets';
import hero from '../assets/hero-inspeccion.jpg';
---
<Picture src={hero} formats={['avif', 'webp']} alt="Inspector NACE CIP 2 midiendo el espesor de película seca en una tubería recubierta" loading="eager" fetchpriority="high" widths={[640, 1280, 1920]} sizes="100vw" />
```

## 6. Rendimiento y Core Web Vitals (objetivos: LCP ≤ 2,5 s, CLS ≤ 0,1, INP ≤ 200 ms)
- Fuentes autoalojadas con `@fontsource-variable/hanken-grotesk` (importada en el layout), máximo 2 familias y `font-display: swap`. Sin Google Fonts remotas.
- CSS dentro del componente (Astro lo agrupa). Sin librerías de UI pesadas ni animaciones que bloqueen el render.
- Reserva espacio para imágenes y embeds (width/height o `aspect-ratio`) para evitar saltos de diseño.
- Scripts de terceros (GTM, píxel de Meta) nunca en el `<head>` bloqueante. Cárgalos tras la primera interacción o en reposo:

```astro
<script is:inline>
  window.dataLayer = window.dataLayer || [];
  const loadGTM = () => {
    if (window.__gtm) return; window.__gtm = true;
    const s = document.createElement('script');
    s.async = true; s.src = 'https://www.googletagmanager.com/gtm.js?id=GTM-XXXXXXX';
    document.head.appendChild(s);
    window.dataLayer.push({ 'gtm.start': Date.now(), event: 'gtm.js' });
  };
  ['pointerdown','scroll','keydown'].forEach(e => addEventListener(e, loadGTM, { once: true, passive: true }));
  setTimeout(loadGTM, 4000);
</script>
```

## 7. Formulario y conversiones (sin backend propio)
- Formulario con `<form method="post" action="[ENDPOINT DEL SERVICIO]">` (Formspree, Web3Forms o similar), `<label>` asociado a cada campo, `type` correcto (`email`, `tel`), `autocomplete`, `required`, un honeypot oculto contra spam y un mensaje claro de éxito y error.
- Campos ocultos para `utm_source`, `utm_medium`, `utm_campaign`, `gclid` y `fbclid`, llenados con un script que lee la URL.
- Eventos al `dataLayer`: `form_submit` (solo si el servicio responde OK), `whatsapp_click` y `phone_click`.

```astro
<script>
  document.querySelectorAll('a[href^="https://wa.me/"]').forEach(a =>
    a.addEventListener('click', () => (window.dataLayer ||= []).push({ event: 'whatsapp_click' })));
  document.querySelectorAll('a[href^="tel:"]').forEach(a =>
    a.addEventListener('click', () => (window.dataLayer ||= []).push({ event: 'phone_click' })));
</script>
```

- Enlace de WhatsApp en formato `https://wa.me/57XXXXXXXXXX?text=Hola%2C%20quiero%20cotizar%20una%20inspecci%C3%B3n`.
- Política de privacidad enlazada; revisa el consentimiento antes de activar el píxel de Meta o Google Ads.

## 8. Accesibilidad (impacta SEO y conversión)
- `<a>` y `<button>` reales (nunca `div` clicables), foco visible, objetivos táctiles de al menos 44 px, contraste mínimo AA, enlace "saltar al contenido".
- Iconos solo decorativos con `aria-hidden="true"`; botones con solo icono con `aria-label`.

## 9. SEO local
- Nombre, dirección y teléfono idénticos en la página, el JSON-LD y el perfil de Google Business (este último se verifica fuera del código).
- Negocio de servicio en área: menciona "Colombia" y las zonas donde trabaja, sin inventar sedes.

## Antes de dar por terminado
1. `npm run build` sin errores; revisa en `dist/index.html`: un solo H1, title, meta description, canonical y el JSON-LD.
2. `dist/sitemap-index.xml` y `robots.txt` presentes.
3. Si hay Chrome: `npx lighthouse http://localhost:4321 --only-categories=seo,performance,accessibility,best-practices` y apunta a 90 o más en cada categoría.
4. Informa en una línea qué reglas aplicaste y qué quedó [PENDIENTE] (dominio, ID de GTM, endpoint del formulario, teléfono, correo, número de certificado).