---
name: diseno-landing
description: Contrato visual de la landing del inspector NACE CIP 2 — tokens, tipografía, rejilla mobile-first, componentes, breakpoints y nombres de clase. Aplícala siempre que crees o edites páginas, layouts, componentes o CSS, para que lo nuevo coincida con el diseño aprobado y no derive.
---

# Contrato visual de la landing (mobile-first)

Fuente de verdad: artifact de Design **«Julio Fernando Ruiz A. · Inspector NACE CIP 2»**
<https://claude.ai/artifact/TjyN3qhxGr8GR31YkdfLSM>

- Tablero móvil (base): `project/GlobalM.dc.html` — «7 · Móvil (390 px)».
- Tablero escritorio (capa superior): `project/Global2.dc.html` — «7 · Firma global v2 (píldoras + collage)».

Los tableros están escritos desktop-first; **aquí la cascada va al revés**: la base es el móvil y las `@media (min-width:…)` añaden. Si un valor no aparece en una capa, se hereda de la de abajo. Ante una duda que estas reglas no resuelvan, lee el tablero antes de inventar.

## Reglas generales
- No inventes valores visuales. Si el diseño no lo define, pregunta o deja `[PENDIENTE]`.
- El diseño usa marcadores visibles: `[FOTO: descripción]`, `[AGREGAR TRABAJO + FOTO]`, `[N.º DE CERTIFICADO]`. En el proyecto se traducen a `[PENDIENTE]` (ver `CLAUDE.md`); nunca se rellenan con datos inventados.
- **Todos los nombres en inglés**: componentes, archivos, clases, props, campos de datos y tokens. El contenido visible va en español de Colombia; el código, en inglés.
- **Tailwind primero.** Las utilidades van en el marcado; el CSS suelto es la excepción (ver «Cómo se escribe el CSS»). No copies las clases abreviadas del lienzo (`.c`, `.g`, `.ix`, `.mz`): no se portan, se traducen a utilidades.
- Nada de `border-radius` salvo la excepción documentada abajo. En Tailwind el valor por defecto ya es recto, así que basta con poner `rounded-full` donde toca y no escribir nada en el resto.

## Tokens

Están declarados en `@theme` en `src/styles/global.css`, así que Tailwind genera las utilidades (`bg-navy`, `text-ink-muted`…). **Usa estos nombres; no declares colores nuevos ni repitas los hexadecimales en los componentes.**

| Token | Valor | Para qué |
|---|---|---|
| `--color-navy` | `#0E2245` | Fondos `.dark-section`, títulos, bordes fuertes |
| `--color-ocean` | `#0A4DA3` | Enlaces, iconos, contornos, anillo de foco |
| `--color-sky` | `#A8D8EC` | Fondo del panel de certificaciones |
| `--color-sky-light` | `#EAF5FA` | Etiquetas, hover del botón de icono |
| `--color-gray-light` | `#F5F5F5` | Secciones alternas y panel de normas |
| `--color-sand` | `#E4E2DE` | Una celda del collage del perfil |
| `--color-ink` | `#1B1D1F` | Texto base |
| `--color-ink-muted` | `#4E5258` | Texto secundario |
| `--color-line` | `#D9DDE1` | Separadores suaves |
| `--color-accent` | `#D6262F` | Rojo: **solo** la acción principal (cotización) |
| `--color-accent-dark/-rust/-wine` | `#B71C2B` `#C2331F` `#A61E4D` | Alternativas de acento que contempla el diseño |
| `--color-photo-1…4` | `#3E5E85` `#4F6F96` `#5C7BA0` `#466690` | Rellenos de los marcadores de foto (1 = hero) |
| `--font-sans` | Hanken Grotesk | Única familia |

Sobre fondo oscuro: títulos `#fff`, párrafos `#DCE5F1`, bordes `rgba(255,255,255,.35)`.
Velos sobre foto: `rgba(14,34,69,…)` — nunca negro.
Literales que todavía no son token y conviene añadir si se repiten: `#DCE5F1` (texto sobre oscuro), `#E6EEF6` (texto sobre foto), `#7C8790` (borde de campo de formulario).

## Tipografía

Hanken Grotesk, pesos 300/400/500/600, con `system-ui, sans-serif` de reserva.

> Los tableros la cargan con un `<link>` a Google Fonts. **Eso no se copia al proyecto**: `seo-landing` exige autoalojarla con `@fontsource-variable/hanken-grotesk` importada en el layout, sin Google Fonts remotas. Es la única regla del diseño que una skill posterior anula.

| | Móvil (base) | Desde 900 px |
|---|---|---|
| Cuerpo | `17px / 1.6` | `18px / 1.65` |
| `h1` | `40px`, `line-height:1.06` | `clamp(36px,5.2vw,64px)`, `1.08` |
| `h2` de sección | `30px` | `clamp(30px,3.4vw,40px)` |
| `h2` de bloque oscuro | `34px` | `clamp(34px,4.2vw,52px)` |
| `h3` | `19px` | `20px` |
| Interlínea de títulos | `1.14` | `1.12` |

Títulos siempre en peso **500** con `letter-spacing:-.015em` y color `--color-navy` (o `#fff` dentro de `.dark-section`). El `h1` lleva `letter-spacing:-.025em`. Los números de los pasos van en peso **300** con `letter-spacing:-.03em` y `font-variant-numeric:tabular-nums`.

Un solo `h1` en toda la página: «Inspector NACE CIP 2 en Colombia».

## Rejilla y ritmo

Solo `container-page` es una utilidad propia. El ritmo vertical y la rejilla se escriben con utilidades de Tailwind, y **estas son las cadenas canónicas**: cópialas tal cual para que todas las secciones respiren igual.

```astro
<!-- Ritmo vertical de sección: 56px en móvil, clamp(64,8vw,112) desde lg -->
<section class="py-14 lg:py-[clamp(64px,8vw,112px)]">

  <!-- Contenedor + rejilla de 12 columnas (una sola columna en móvil) -->
  <div class="container-page grid gap-y-9 lg:grid-cols-12 lg:items-start lg:gap-x-6 lg:gap-y-0">

    <div class="lg:col-span-4">…título…</div>       <!-- span 4 -->
    <div class="lg:col-span-7 lg:col-start-6">…</div> <!-- de la 6 al final -->
```

- `container-page`: 1200 px con `padding-inline:clamp(20px,4vw,40px)`, que en móvil ya resuelve a los 20 px del diseño.
- El hueco entre columnas es **24 px** (`gap-x-6`) y al colapsar a una columna el hueco entre filas es **36 px** (`gap-y-9`).
- El reparto que se repite en escritorio: título en `lg:col-span-4`, contenido en `lg:col-span-7 lg:col-start-6` (servicios, preguntas, contacto). En «cómo trabajo» el título va en `lg:col-span-3` y los pasos en `lg:col-span-9 lg:col-start-4`.
- Dos secciones no siguen el ritmo estándar y es a propósito: la declaración (`Statement`) lleva un relleno inferior muy corto porque enlaza con Servicios, y el hero tiene alto propio.

## Formas

Regla global: **todo a canto recto**. En Tailwind es el valor por defecto, así que no hay que declarar nada.

Excepciones, y son las únicas:
- **Píldora** (`rounded-full`): botones, filtros, botones de icono y flechas del carrusel.
- **8 px** (`rounded-lg`): las celdas del collage del perfil.
- **12 px** (`rounded-xl`): la tarjeta del formulario de contacto y sus campos (entradas, selector y área de texto).

El redondeo del formulario no está en el tablero: se decidió después. El resto de tarjetas, paneles y secciones **siguen a canto recto** (tarjetas de trabajo, paneles de normas, ventana de detalle), y los botones siguen en píldora. Si algún día se extiende el redondeo al resto, hazlo de una vez y no a medias: mezclar los dos lenguajes se ve peor que cualquiera de los dos puro.

## Componentes

Cada sección del tablero tiene un archivo, y los nombres son estos. Si añades una sección, el criterio es: ¿lo usa más de una sección? → `ui/`. ¿Está en todas las páginas? → `layout/`. ¿Es un trozo de la página que aparece una vez? → `sections/`.

| Sección del tablero | Archivo |
|---|---|
| Cabecera y menú móvil | `layout/Header.astro` |
| Pie | `layout/Footer.astro` |
| Barra inferior | `layout/StickyBar.astro` |
| Hero | `sections/Hero.astro` |
| Declaración e industrias | `sections/Statement.astro` |
| Servicios de inspección | `sections/Services.astro` |
| Por qué un inspector independiente | `sections/WhyIndependent.astro` |
| Trabajos (filtros, carrusel, modal) | `sections/Work.astro` + `sections/WorkCard.astro` |
| Normas y certificaciones | `sections/Standards.astro` |
| Perfil y collage | `sections/Profile.astro` |
| Cómo trabajo | `sections/Process.astro` |
| Preguntas frecuentes | `sections/Faq.astro` |
| Contacto y formulario | `sections/Contact.astro` |
| Botón (3 variantes) | `ui/Button.astro` |
| Enlace de WhatsApp | `ui/WhatsappLink.astro` |
| Metadatos y JSON-LD | `SEO.astro` (ruta fijada por `seo-landing`) |

`layout/` lo monta `Base.astro`; `sections/` lo monta `index.astro`, en el orden de la tabla.

**Botones** — `min-height:52px`, texto `600 13px` en mayúsculas con `letter-spacing:.12em` (móvil) / `.14em` (escritorio). En móvil ocupan el ancho completo (`display:flex; width:100%`); desde 640 px son `inline-flex` con ancho automático y `padding:0 28px`. Variantes:
- `Button variant="primary"` — fondo `--color-accent`. Acción principal: solicitar cotización.
- `Button variant="outline-white"` — solo dentro de `.dark-section`.
- `Button variant="outline-blue"` — contorno `--color-ocean`, sobre fondo claro.

**Cabecera** — `border-top:4px solid --color-navy` y `border-bottom:1px solid --color-line`. En móvil es `position:sticky; top:0; z-index:50`, con altura mínima 64 px y botón de hamburguesa que despliega el panel de navegación (enlaces de 56 px + los dos botones al pie). Desde 900 px deja de ser pegajosa, se oculta la hamburguesa y el menú pasa a horizontal con `gap:34px` y altura mínima 80 px.

**Barra inferior** (`StickyBar.astro`) — solo móvil: `position:sticky; bottom:0; z-index:40`, cotización + icono de WhatsApp, con `padding-bottom:calc(10px + env(safe-area-inset-bottom))`. Se oculta desde 900 px. Sustituye al botón flotante del tablero de escritorio: no uses los dos.

**Hero** — foto a sangre con velo degradado. En móvil: `min-height:660px`, contenido alineado al fondo (`flex-direction:column; justify-content:flex-end`) y un solo velo de abajo arriba. Desde 900 px: `height:720px`, contenido desde arriba con `padding-top:clamp(96px,13vw,168px)` y dos velos (uno lateral izquierdo, uno inferior).

**Lista de servicios** — borde superior `1px solid --color-navy`, cada ítem con `border-bottom:1px solid --color-line`, nombre en 600 y descripción en `--color-ink-muted`, con flecha `→` en `--color-ocean` a la derecha.

**Motivos** (por qué un inspector independiente) — en móvil, una columna con el icono en una pista de 44 px a la izquierda y separadores horizontales. Desde 1000 px, cuadrícula 2×2 encerrada en bordes de `rgba(255,255,255,.35)`.

**Trabajos** — filtros en píldora con scroll horizontal en móvil (sangran al borde con `margin-inline:-20px` y `padding-inline:20px`), y se reparten en varias líneas desde 1000 px. El activo va con fondo `--color-ocean` y texto blanco, y se marca con `aria-pressed`. El carrusel usa `scroll-snap-type:x mandatory`; tarjetas al `82%` de ancho con `aspect-ratio:4/5` en móvil, y `min(300px,78%)` con `3/4` en escritorio. Las flechas van `space-between` en móvil y alineadas a la derecha en escritorio. El modal entra desde abajo en móvil (`align-items:flex-end`, panel a ancho completo) y centrado con `max-width:920px` en escritorio.

**Normas y certificaciones** — dos paneles apilados en móvil, a dos columnas desde 1000 px: normas sobre `--color-gray-light`, certificaciones sobre `--color-sky`.

**Perfil** — en móvil, texto y después el collage cuadrado de 6×6 con `gap:8px`. Desde 1280 px el collage se posiciona en absoluto a ambos lados del texto (`588×588` a la derecha, `488×288` a la izquierda) y la sección pasa a `height:720px`.

**Pasos** — en móvil, filas con el número en una pista de 56 px. Desde 640 px, dos columnas; desde 1000 px, las cuatro en línea, separadas por `border-right:1px solid --color-line`.

**Preguntas** — `<details>`/`<summary>` nativos, sin JS. El marcador propio se oculta y se usa `::after` con `+` que pasa a `−` (`\2212`) al abrir. `min-height` del summary: 64 px en móvil, 68 px en escritorio.

**Formulario** — tarjeta blanca dentro de la sección oscura. Una columna en móvil, dos desde `sm:` (los campos anchos ocupan las dos). Tipografía de 16 px en móvil (evita el zoom de iOS) y 17 desde `lg:`.

> **Se apartó del tablero a propósito**, porque el original se veía sin diseñar. Los cambios acordados: borde de campo en `--color-line` en reposo, `--color-ink-muted` al pasar por encima y `--color-ocean` al enfocar, en vez del gris fijo `#7C8790` sin estados; campos de 52 px para igualar la altura de los botones, redondeados a 12 px igual que la tarjeta; área de texto de alto fijo (160 px, 180 desde `lg:`) y sin tirador de redimensionado; selector con `appearance-none` y chevron propio en vez del nativo del sistema; botón de envío a ancho completo (`<Button block>`); y las etiquetas marcan lo **opcional** en lugar de sembrar asteriscos en lo obligatorio. El token `--color-field-border` quedó sin uso.

**Tarjeta clara sobre fondo oscuro** — lleva la utilidad `light-card`. `dark-section` tiñe a todos sus descendientes y esa herencia se cuela en cualquier superficie blanca que tenga dentro, dejando el texto en azul claro sobre blanco. `light-card` lo revierte con especificidad suficiente. Si metes otra tarjeta clara en una sección oscura, ponle esta clase.

**Pie** — columnas de enlaces: 2 en móvil, 3 desde 640 px, 5 desde 1000 px.

## Accesibilidad visual
- Foco: `outline:3px solid var(--color-ocean); outline-offset:3px`; dentro de `.dark-section`, `outline-color:#fff`. No lo elimines nunca.
- Objetivos táctiles: 52 px en botones, 48 px en los de la barra inferior, 44 px en enlaces de navegación, iconos y filtros, 56 px en los enlaces del menú móvil.
- Los iconos decorativos llevan `aria-hidden="true"`; los botones de solo icono, `aria-label`.
- Cada sección se ancla con `aria-labelledby` al id de su título.

## Iconos

**No escribas SVG a mano.** Se usa `astro-icon` sobre Iconify, que resuelve el icono en tiempo de build, mete solo los que se usan y no manda JavaScript:

```astro
---
import { Icon } from "astro-icon/components";
---
<Icon name="lucide:search" class="size-6" aria-hidden="true" />
```

**Un solo juego de iconos: `lucide`.** No añadas otros juegos de Iconify, ni para una sola pieza: un juego entero son megas en `node_modules` a cambio de un icono.

- **`lucide:*`** coincide con el diseño (trazo uniforme, remates redondos). Lucide los trae a `stroke-width:2`; `global.css` los normaliza a los **1,5** del diseño con una regla que apunta a las formas, porque el atributo de presentación del `<path>` le gana a la herencia. No lo vuelvas a declarar en el componente.
- **Lo que no exista en Lucide se dibuja a mano** y va como archivo en `src/icons/`, usándose sin prefijo de juego: `src/icons/linkedin.svg` → `<Icon name="linkedin" />`. **No instales otro juego de Iconify para sacar un icono, ni siquiera temporalmente con `--no-save`.** Construye la forma con primitivas (`rect`, `circle`, `path`) y usa `fill-rule="evenodd"` para calar los huecos de una marca; comprueba el resultado al tamaño real de uso, no solo ampliado.
- El caso típico son las **marcas**, que son macizas y sin trazo: la **única excepción** a la regla de iconos de línea. La de WhatsApp se acepta porque se reconoce al instante y eso ayuda a la conversión; no la sustituyas por un icono de línea genérico.
- El tamaño se da con utilidades (`size-6`, `size-[26px]`), no con atributos `width`/`height`.
- Comenta con `{/* … */}` en la plantilla o con `//` en el frontmatter, **nunca con `<!-- … -->`**: los comentarios HTML viajan al navegador, y las notas de implementación no son para quien visita la página.
- Decorativos con `aria-hidden="true"`; si el icono es la única etiqueta de un control, el `aria-label` va en el control, no en el icono.

## Breakpoints

Mobile-first, y **solo los de Tailwind**. No declares `--breakpoint-*` en `@theme` ni uses medidas arbitrarias tipo `min-[900px]:`. Si necesitas un media query en CSS suelto, léelo de Tailwind: `@media (width >= theme(--breakpoint-lg))`.

El tablero tiene cuatro saltos (640 / 900 / 1000 / 1280) y se mapean así:

| Salto del diseño | Prefijo | Qué cambia |
|---|---|---|
| 640 | `sm:` | Botones a ancho automático; formulario a 2 columnas; pie a 3 columnas; industrias y pasos a 2 columnas |
| 900 y 1000 | `lg:` (1024) | **Se fusionan.** Entra la rejilla de 12 columnas; menú horizontal y cabecera no pegajosa; desaparece la barra inferior; hero de altura fija; tipografía de escritorio; motivos a 2×2; normas a 2 columnas; industrias a 3; pasos a 4; pie a 5 columnas |
| 1280 | `xl:` | El collage del perfil pasa a posición absoluta a los lados del texto |

**`md:` (768) no se usa, y hay una razón medida para ello.** La cabecera de escritorio necesita unos 830 px de contenido: a 768 px solo hay 706 disponibles y el grupo de acciones se desborda 62 px. La rejilla de 12 columnas tampoco aguanta ahí — columnas de 43 px, un título en `span 4` mediría 172 px. Por eso el paso a escritorio es `lg:` y no `md:`. Si alguna vez metes `md:` en una utilidad de layout, estás reabriendo esto.

Los dos saltos intermedios del tablero (900 y 1000) estaban a 100 px uno del otro y no justifican dos escalones: todo lo que el diseño activa en cualquiera de los dos entra junto en `lg:`.

## Cómo se escribe el CSS

Tailwind 4 con el plugin de Vite. El orden de preferencia, de arriba abajo:

1. **Utilidades en el marcado.** Es el caso normal: `grid`, `gap-5`, `bg-navy`, `text-ink-muted`, `md:grid-cols-12`.
2. **Tokens en `@theme`** para lo que se repite con un valor propio del diseño. Los colores ya están; añade también las escalas tipográficas en vez de repartir `clamp()` por el marcado:
   ```css
   @theme {
     --text-h1:         clamp(36px, 5.2vw, 64px);
     --text-h2-section: clamp(30px, 3.4vw, 40px);
     --text-h2-dark:    clamp(34px, 4.2vw, 52px);
     --text-statement:  clamp(26px, 3.1vw, 42px);
   }
   ```
   Eso da `text-h1`, `text-h2-section`, `text-h2-dark` y `text-statement`.
3. **Un componente de Astro** cuando el patrón se repite con marcado, no solo con clases: `Button.astro`, `WhatsappLink.astro`, `WorkCard.astro`. En Tailwind lo que se reutiliza es el componente, no una clase con `@apply`. **No uses `@apply`.**
4. **Dos utilidades propias**, registradas con `@utility` en `global.css`, porque se repiten mucho y una de ellas estiliza descendientes (algo que las utilidades no expresan):
   - `container-page` — el contenedor de 1200 px con su `padding-inline`; sale 11 veces.
   - `dark-section` — fondo `navy` y los colores de títulos, párrafos, bordes y foco de todo lo que lleva dentro; sale 4 veces.
5. **`<style>` dentro del componente**, como último recurso y solo para lo que en utilidades queda ilegible. Hasta ahora hace falta **en un único sitio**: los velos degradados del hero (`Hero.astro`), porque cambian de dirección y de paradas entre móvil y escritorio.
   El collage del perfil y el carrusel de trabajos se escribieron íntegros con utilidades, incluidos el posicionamiento absoluto en `xl:`, los desbordes negativos, el `scroll-snap` y el sangrado al borde. Antes de abrir un `<style>`, inténtalo con utilidades: casi siempre salen.

Las preguntas frecuentes sí se resuelven con utilidades: `open:` y `after:content-['+']` cubren el marcador sin CSS suelto.

## Lo que no cubre esta skill
Metadatos, JSON-LD, imágenes con `astro:assets`, Core Web Vitals, envío del formulario y seguimiento de conversiones: eso es `seo-landing`. Los datos reales (nombre, contacto, certificaciones, trabajos) están en `CLAUDE.md` y en `src/data/`.
