# Videos DGP · estudio de videos animados

Este repositorio sirve solo para producir videos animados (motion graphics y animación por código) y exportarlos a MP4. Respóndele al dueño en español sencillo.

## Herramientas
- **Remotion 4** (React + TypeScript): las composiciones van en `src/` y se registran en `src/Root.tsx`.
- **FFmpeg**, **Node 18+** y **Python 3** deben estar instalados en el equipo.
- Paquetes listos para usar: `gsap`, `lucide-react` (iconos SVG) y `three` (3D).

## Comandos
- `npm run dev`: abre Remotion Studio para ver el video.
- `npm run prueba`: renderiza el video de prueba de 5 s en `out/prueba.mp4`.
- `npx remotion render <Id> out/<nombre>.mp4`: renderiza cualquier composición.

## Skills
- `.claude/skills/motion-graphics`: motion graphics con Canvas, SVG y Three.js renderizados a MP4.
- `.claude/skills/remotion-*`: los skills oficiales de Remotion (`remotion-best-practices` es el índice) y `remotion-motion-graphics`.
- `.claude/skills/elevenlabs-*`: voz, música y efectos de sonido. Necesitan `ELEVENLABS_API_KEY`; no la escribas nunca en el repositorio.
- Plugins del proyecto (en `.claude/settings.json`): `animation-skills` (11 estilos para Reels y videos explicativos) y `claude-video-vision` (ver los fotogramas del video y corregir errores visuales).

## Voz en off gratis (Piper)
- La primera vez en un equipo: `npm run voz:instalar` (crea `.venv` e instala Piper).
- `npm run voz -- --texto "..." --salida public/audio/<nombre>.wav` (o `--archivo texto.txt`). Opciones: `--voz`, `--velocidad` (1.1–1.2 para Reels), `--pausa`.
- `npm run voz -- --lista` muestra las voces: `claude` (por defecto), `ald`, `davefx` en español; `joe`, `kristin` en inglés. Todas con licencia apta para uso comercial; no agregues voces con licencia NC (no comercial), como `lessac`, `ryan` o `hfc_*`.
- Los modelos se descargan solos en `voces/` (no se suben a git). En Remotion el audio se usa con `<Audio src={staticFile("audio/<nombre>.wav")} />`.
- ElevenLabs suena más natural pero es de pago para uso comercial; úsalo solo si hay `ELEVENLABS_API_KEY`.

## Guiones y videos de DGP (cómo están hechos)
- **Fuente única:** `src/videos/guiones.json`. Cada video es una lista de escenas (`gancho`, `busqueda`, `telefono`, `lista`, `numeros`, `foto`, `antesdespues`, `preguntas`, `formulario`, `agenda`, `sello`, `cierre`) con su texto en pantalla y su frase de voz (`voz`).
- `npm run preparar` genera la voz de cada escena con Piper (solo si cambió), mide su duración en `src/videos/duraciones.json` y reescribe los guiones legibles en `guiones/<id>.md`. No edites esos `.md` a mano: edita el JSON.
- `npm run videos` renderiza todos a `out/<id>.mp4` (o `npm run videos -- 08-restaurantes`). Las composiciones se llaman `v<id>`.
- Las escenas están en `src/videos/escenas.tsx`; la marca (colores y fuentes) en `src/videos/marca.ts`.
- **Marca DGP:** solo azul `#1438cc`, blanco y negro (nada de dorado). Fuentes Bebas Neue, Archivo Black y DM Sans, alojadas en `public/fonts`.
- **Sin nombres de clientes** en los videos. Fotos: solo CC0 o dominio público, sin caras reconocibles; créditos en `public/fotos/CREDITOS.md`.
- **Voz:** Microsoft Jorge (es-MX) vía edge-tts (`scripts/voz_edge.py`), elegida por el dueño, que aceptó usarla en anuncios aunque esa vía gratuita no tenga licencia comercial explícita. Se cambia en `scripts/preparar.py` (`MOTOR`, `VOZ`: `jorge` o `dalia`; o `piper` para la voz sin internet, que usa `scripts/locucion.py` con su mapa de pronunciación). Escribe los números en letras.
- **Música:** `public/musica/fondo.wav` es original (la compone `npm run musica`). Suena baja bajo la voz y sube un poco en las pausas.
- **Logo:** `public/logo/dgp-logo.svg` (vectorizado del logo de dgpglobalgroup.com). El cierre va en fondo blanco con el logo.
- **Zona segura de TikTok/Historias:** todo el texto debe quedar dentro de `ZONA` en `escenas.tsx` (330 px arriba, 440 abajo, 80 a la izquierda y 150 a la derecha).
- Para un video nuevo, copia `guiones/PLANTILLA.md` como borrador y luego pásalo al JSON.

## Cómo trabajar
- Antes de entregar un video, revisa sus fotogramas (con `claude-video-vision` o extrayendo cuadros con FFmpeg) y corrige lo que se vea mal.
- Los videos renderizados quedan en `out/`, que no se sube a git.
- Formatos habituales: vertical 1080×1920 (Reels, TikTok, Shorts), horizontal 1920×1080 y cuadrado 1080×1080, a 30 fps.
