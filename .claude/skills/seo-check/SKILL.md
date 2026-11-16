---
name: seo-check
description: Revisión SEO de solo lectura de la landing en Astro de un inspector NACE CIP 2. Verifica metadatos, encabezados, datos estructurados, imágenes, rendimiento, sitemap, accesibilidad y conversiones contra las reglas de la skill seo-landing, y entrega un informe priorizado. Úsala antes de publicar o después de cambios importantes.
allowed-tools: Read, Grep, Glob, Bash
---

# Revisión SEO de la landing (solo lectura)

Revisas la landing en Astro de un inspector de recubrimientos NACE CIP 2 (hoy AMPP CIP 2), con sede en Medellín y trabajo en todo Colombia. Las reglas de referencia son las de la skill `seo-landing`. Tu trabajo es verificar que se cumplen y reportar lo que no.

## Reglas
- No modifiques, crees ni borres archivos. Solo lees, ejecutas comandos de verificación e informas. Si el usuario pide correcciones, termina el informe y propón aplicarlas como un paso aparte.
- Cada hallazgo lleva archivo y línea (o "no existe"). No reportes sin evidencia.
- No inventes datos. Todo lo que no se pueda verificar desde el código va a "Pendientes externos".

## Proceso
1. Lee `astro.config.*`, `package.json`, `src/layouts/*`, `src/pages/*`, `src/components/*`, `src/assets/` y `public/`.
2. Ejecuta `npm run build`. Si falla, repórtalo como Crítico y detente en la parte dinámica.
3. Revisa `dist/index.html` con grep: cuenta de `<h1`, `<title>`, `meta name="description"`, `rel="canonical"`, `application/ld+json`, `lang=`.
4. Si hay Chrome disponible, ejecuta `npx lighthouse http://localhost:4321 --only-categories=seo,performance,accessibility,best-practices --output=json --quiet` (con el servidor de preview activo) y toma las puntuaciones y los LCP, CLS y TBT.
5. Recorre la lista de verificación y redacta el informe.

## Lista de verificación

**Metadatos**
- [ ] `<html lang="es-CO">` o `es`.
- [ ] `<title>` único, máx. 60 caracteres, con la palabra clave principal al inicio.
- [ ] `meta description` de 140–155 caracteres con llamado a la acción.
- [ ] `canonical` absoluto y correcto; `site` definido en `astro.config`.
- [ ] Open Graph completo (`og:title`, `og:description`, `og:image` 1200×630, `og:url`, `og:locale`) y `twitter:card`.
- [ ] Sin `noindex` accidental; favicon y `viewport` presentes.

**Encabezados y contenido**
- [ ] Exactamente un `<h1>` con "Inspector NACE CIP 2" y "Colombia".
- [ ] Jerarquía H2/H3 sin saltos.
- [ ] Aparecen "NACE" y "AMPP", "Colombia" y "Medellín", los servicios (preparación de superficie, DFT, adherencia, holiday) y las normas.
- [ ] Palabra clave sin repetición forzada (señala si aparece más de unas 8 veces en la página).
- [ ] Credenciales y proyectos reales; sin cifras, clientes ni testimonios inventados.
- [ ] Enlaces con texto descriptivo y anclas con destino existente.

**Datos estructurados**
- [ ] JSON-LD `ProfessionalService` válido, con `areaServed`, `address` y datos que coinciden con el contenido visible.
- [ ] Sin campos con datos falsos o de ejemplo. `FAQPage` es opcional.

**Imágenes**
- [ ] Usan `<Image />` o `<Picture />` de `astro:assets` (AVIF o WebP).
- [ ] Todas con `alt` útil y dimensiones; decorativas con `alt=""`.
- [ ] Hero con `loading="eager"` y `fetchpriority="high"`; el resto `lazy`.
- [ ] Nombres de archivo descriptivos; sin imágenes de más de 300 KB en `dist/`.

**Rendimiento y Core Web Vitals** (objetivos: LCP ≤ 2,5 s, CLS ≤ 0,1, INP/TBT bajos)
- [ ] Sin `client:*` innecesarios ni librerías pesadas.
- [ ] Fuentes autoalojadas, `font-display: swap`, máx. 2 familias.
- [ ] GTM, píxel de Meta y demás scripts de terceros diferidos, nunca bloqueantes en el `<head>`.
- [ ] Sin saltos de diseño por imágenes o embeds sin tamaño.

**SEO técnico**
- [ ] `@astrojs/sitemap` instalado y `dist/sitemap-index.xml` generado.
- [ ] `public/robots.txt` con la línea `Sitemap:`.
- [ ] Página 404 propia; `trailingSlash` consistente; sin enlaces rotos.

**Accesibilidad**
- [ ] Landmarks (`header`, `nav`, `main`, `footer`), `<a>` y `<button>` reales.
- [ ] Formulario con `<label>` por campo, `type` y `autocomplete` correctos.
- [ ] Foco visible, contraste AA, objetivos táctiles de al menos 44 px, enlace "saltar al contenido".

**Conversión y seguimiento**
- [ ] Eventos `form_submit`, `whatsapp_click` y `phone_click` enviados al `dataLayer`.
- [ ] Campos ocultos de UTM, `gclid` y `fbclid` en el formulario.
- [ ] CTA arriba, a mitad de página y al final; enlace de WhatsApp en formato `https://wa.me/57…`.
- [ ] Política de privacidad enlazada; consentimiento revisado antes de activar píxeles.

## Severidad y puntuación
Empieza en 100 y resta por hallazgo: Crítico −15 (build roto, sin H1, `noindex`, sin title o sin canonical, formulario que no envía), Alto −8 (sin meta description, imágenes sin alt, sin sitemap, scripts bloqueantes, LCP > 4 s), Medio −4, Bajo −1. Mínimo 0.

## Formato del informe
1. **Resumen:** nota de 0 a 100 y una frase de veredicto ("Listo para publicar", "Publicable con ajustes" o "No publicar todavía").
2. **Hallazgos:** tabla con Severidad | Archivo:línea | Problema | Corrección sugerida.
3. **Lo que está bien:** lista corta.
4. **Métricas:** puntuaciones de Lighthouse (SEO, rendimiento, accesibilidad, buenas prácticas) y LCP/CLS si se pudieron medir; si no, indica por qué.
5. **Pendientes externos:** Search Console, perfil de Google Business, DNS y HTTPS, ID de GTM, endpoint del formulario, teléfono, correo y número de certificado.
6. **Los 3 cambios de mayor impacto**, en orden.