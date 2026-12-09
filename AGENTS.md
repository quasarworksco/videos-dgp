# Videos DGP · sitio web de DGP Global Group

Este repositorio es el sitio web de **Videos DGP**. Lo publica GitHub Pages desde la rama `main`.

Estas instrucciones valen para Codex, Claude o cualquier asistente. Lee también `CONTEXTO-DGP.md`: explica quién es DGP Global Group, sus servicios y cómo prefiere trabajar el dueño. Respóndele en español sencillo.

## Cómo empezar: decide tú, pregunta lo mínimo
Cuando te digan "empecemos", **empieza a construir** con los datos de abajo, el logo y el rubro. No le des al dueño menús de opciones.
- **Estilo visual, estructura, colores, fuentes y textos:** si no están definidos, decídelos tú a partir del logo, del rubro y del **Estándar de diseño DGP** (en `CONTEXTO-DGP.md`), con frontend-design y taste-skill. Di en una línea qué elegiste.
- **Página de ejemplo:** si hay enlaces, revísalos y toma ideas de estructura, sin copiar diseño ni textos. Si no hay, sigue sin ella.
- **Idiomas:** si no se indicó, usa el idioma del rubro y del cliente (español por defecto) y deja el sitio listo para agregar inglés.
- **Lo único que no puedes inventar:** contacto (correo, teléfono, WhatsApp, dirección, horario), redes sociales, y servicios con precios reales. Si falta, pídelo en **un solo mensaje corto**, o termina el sitio con lo que haya (sin datos falsos, ocultando lo que no exista) y al final haz la lista de lo que falta.
- Para pedidos típicos (panel `/admin`, formulario, bilingüe, `/entrega`) sigue las recetas de `CONTEXTO-DGP.md` sin preguntar.

## Datos que ya tenemos
- **Empresa:** Videos DGP
- **Rubro / qué hace:** _sin definir_
- **Estilo visual:** _sin definir_
- **Página de ejemplo:** _sin definir_
- **Correo:** _sin definir_
- **Teléfono / WhatsApp:** _sin definir_
- **Redes sociales:** _sin definir_
- **Idiomas:** _sin definir_
- **Notas:** _sin definir_
- **Logo:** _no se subió: usa el nombre como logotipo tipográfico y pídelo en la lista de lo que falta_

## Nivel de calidad: el mínimo es All in One y JP Real Estate
Antes de diseñar, lee **"Estándar de diseño DGP"** en `CONTEXTO-DGP.md` y estudia los dos sitios de referencia: All in One (https://www.allinoneadvisor.net, repositorio `quasarworksco/All-in-One-Professional-Solutions`) y JP Real Estate (repositorio `quasarworksco/jprealstate`; si el sitio está apagado, clónalo y ábrelo en local). Este sitio tiene que quedar **al menos a ese nivel**: profesional, estético y sin aspecto de plantilla hecha por IA. Si queda más sencillo, no está listo.

## Skills de diseño instaladas (úsalas en este orden)
Este repositorio trae el kit de diseño de DGP en `.agents/skills/` (Codex) y en `.claude/skills/` (Claude Code); es el mismo contenido. Si tu herramienta no muestra una skill, abre su `SKILL.md` y sigue sus instrucciones.
1. **frontend-design** y **taste-skill** → la dirección visual: una idea propia del negocio, tipografía con carácter, fotografía real y composición editorial. Escríbela en `DESIGN.md` antes de programar.
2. **animate / choreograph / emil-design-eng / improve-animations** (Emil Kowalski) → el movimiento: con intención, fluido y rápido.
3. **impeccable** → al final, para criticar y pulir (`critique`, `audit`, `polish`). Su `init` guarda PRODUCT.md (`./.agents/skills/impeccable/scripts/impeccable context` muestra el contexto); las respuestas sácalas de este archivo, de `CONTEXTO-DGP.md` y del rubro, sin ronda de preguntas aparte.
4. **ui-ux-pro-max** → solo como consulta de accesibilidad, contraste y patrones (`python3 .agents/skills/ui-ux-pro-max/scripts/search.py "<tema>"`). **No** la uses para elegir el estilo ni la paleta.
5. **Antes de entregar, ronda de crítica y pulido (obligatoria):** capturas a 390 px y 1440 px junto a las de los dos sitios de referencia; corrige lo que quede por debajo y repite. Luego `critique` y `audit` de impeccable y **review-animations**, y corrige lo P0/P1.

## Reglas de diseño (obligatorias)
- **Todo el sitio con un solo sistema visual:** las páginas nuevas (`/admin`, `/entrega` u otras) reutilizan los colores, fuentes, componentes, animaciones y transiciones de la página principal (ver "Coherencia visual" en `CONTEXTO-DGP.md`). Documenta ese sistema en `DESIGN.md` en cuanto la página principal esté lista.
- **Diseño premium basado en el logo:** saca la paleta de colores, el estilo y la personalidad del logo (`assets/logo`). El sitio debe sentirse hecho a la medida de esa marca.
- **Sin emojis.** Solo **iconos SVG** (inline o de una librería de iconos), consistentes en estilo y grosor.
- **Fotografía real siempre:** las fotos del cliente o, si no hay, fotos profesionales gratuitas (Unsplash o Pexels) del rubro y la ciudad, descargadas al repositorio en WebP. Nada de íconos o ilustraciones de relleno donde iría una foto.
- **Que no parezca hecho por IA:** nada de degradados sin motivo, filas de tres tarjetas iguales, íconos en círculos de color ni títulos genéricos. Textos escritos para este negocio.
- Tipografía con carácter (Google Fonts o alojada en el sitio): títulos grandes, contraste claro con el texto, jerarquía y mucho aire.
- **Mobile first:** perfecto en celular (botones grandes, nada se sale de la pantalla) y en escritorio.
- Animaciones de calidad: se recomienda **GSAP + ScrollTrigger** y **Lenis** alojados en `assets/vendor/` (títulos que se revelan, parallax suave, contadores, hover con respuesta). Fluidas y rápidas; respeta `prefers-reduced-motion`.
- Botón flotante de **WhatsApp** y llamadas a la acción claras (cotizar, llamar, escribir) si hay contacto.
- **SEO básico:** `<title>`, meta description, Open Graph con imagen, favicon a partir del logo, `lang` correcto, textos alternativos en las imágenes, datos estructurados LocalBusiness si hay dirección o teléfono.
- Rendimiento: imágenes optimizadas (WebP con `srcset`), carga diferida fuera de la primera pantalla; solo las librerías que se usen.
- Nunca pidas ni muestres datos sensibles (SSN, ITIN, documentos de identidad) en formularios.
- Pie de página: © año, nombre de la empresa y "Diseñado por DGP Global Group" con enlace a https://dgpglobalgroup.com
- **Deja el CSS listo para la barra de prueba de DGP:** suma `var(--dgp-trial-h,0px)` al `top` del header fijo, a `scroll-padding-top`, al `padding-top` del hero, a la barra de progreso de scroll y al enlace "saltar al contenido". El panel pone y quita esa barra (`assets/dgp-trial.js`); no la agregues a mano.

## Cómo trabajar
- Si el negocio tiene varios servicios, haz **varias páginas** (inicio, servicios, nosotros, contacto…) que compartan `assets/estilos.css` y `assets/main.js`. Una sola página solo para negocios muy pequeños o landings de campaña.
- Cuando termines, haz commit y push a `main`: GitHub Pages publica solo.

## Página de entrega (/entrega) — cuando el sitio esté listo
Cuando el cliente apruebe el sitio (o te digan "ya está listo"), crea `entrega/index.html` (se ve en `/entrega`). Es la página que DGP le muestra al cliente para entregarle su web:
- Mismo diseño premium y colores de la marca del sitio, sin emojis (solo iconos SVG), perfecta en celular. En el idioma del sitio (si es bilingüe, con botón ES/EN).
- `<meta name="robots" content="noindex">` y que **no** aparezca en el menú ni en el sitemap del sitio.
- Contenido:
  1. Título tipo "Tu sitio web está listo" con el logo y un botón grande para abrir el sitio.
  2. Qué se entregó: las páginas y secciones del sitio, y las funciones (botón de WhatsApp, formulario, idiomas, galería, etc.).
  3. Lo que ya queda listo: candado de seguridad (https), adaptado a celular, SEO básico para Google (título, descripción, sitemap), favicon y vista previa al compartir en WhatsApp/redes.
  4. Un **código QR** que lleve al sitio (generado en la página, para imprimir o compartir) y un botón "Copiar enlace".
  5. Próximos pasos recomendados: compartir el enlace en sus redes y en la bio de Instagram, agregarlo a su perfil de Google Business, y pedir reseñas a sus clientes.
  6. **Kit de marca para imprimir y compartir**, hecho con la marca del sitio (logo, colores, fuentes y fotos), cada pieza visible en la página con un botón "Descargar":
     - **Tarjeta de presentación**, frente y reverso (3.5 × 2 in): logo, nombre del negocio (y de la persona si se conoce), servicio principal, teléfono o WhatsApp, correo, sitio web y el QR del sitio.
     - **3 flyers distintos** (carta 8.5 × 11 in, vertical): 1) presentación del negocio y sus servicios principales; 2) un servicio destacado con llamada a la acción; 3) contacto con QR, horario y zonas que atiende.
     - Descarga en PDF listo para imprimir (`@page` con el tamaño exacto, márgenes de sangrado y colores fieles) y en PNG para compartir por WhatsApp o redes.
     - Solo datos y textos reales del sitio: nada de precios, promociones ni datos inventados. Si falta un dato, no lo pongas.
  7. Soporte: "¿Cambios o dudas? Escríbenos" con WhatsApp +1 (239) 823-1738 (https://wa.me/12398231738) y info@dgpglobalgroup.com.
  8. Un botón "Déjanos tu reseña en Google" → https://g.page/r/CbcyuFX7hqvuEAI/review
  9. Pie: "Diseñado por DGP Global Group" con enlace a https://dgpglobalgroup.com
- Haz commit y push a `main`, y responde con el enlace final de `/entrega`.
