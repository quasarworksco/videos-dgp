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

## Guiones
- Cada video empieza con un guion en `guiones/<nombre>.md`, copiado de `guiones/PLANTILLA.md`.

## Cómo trabajar
- Antes de entregar un video, revisa sus fotogramas (con `claude-video-vision` o extrayendo cuadros con FFmpeg) y corrige lo que se vea mal.
- Los videos renderizados quedan en `out/`, que no se sube a git.
- Formatos habituales: vertical 1080×1920 (Reels, TikTok, Shorts), horizontal 1920×1080 y cuadrado 1080×1080, a 30 fps.
