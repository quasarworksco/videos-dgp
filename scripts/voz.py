"""Genera voz en off gratis y sin internet con Piper.

Uso:
  npm run voz -- --texto "Hola, esto es Videos DGP" --salida public/audio/hola.wav
  npm run voz -- --archivo guiones/mi-video.txt --voz davefx
  npm run voz -- --lista

La primera vez que se usa una voz, se descarga (unos 60-110 MB) en voces/.
Solo se incluyen voces cuya licencia permite uso comercial.
"""

import argparse
import subprocess
import sys
import urllib.request
from pathlib import Path

RAIZ = Path(__file__).resolve().parent.parent
CARPETA_VOCES = RAIZ / "voces"
BASE = "https://huggingface.co/rhasspy/piper-voices/resolve/main"

# alias: (ruta en piper-voices, nombre del modelo, descripción, licencia)
VOCES = {
    "claude": ("es/es_MX/claude/high", "es_MX-claude-high", "Español de México, hombre, calidad alta", "Apache-2.0"),
    "ald": ("es/es_MX/ald/medium", "es_MX-ald-medium", "Español de México, hombre", "Unlicense"),
    "davefx": ("es/es_ES/davefx/medium", "es_ES-davefx-medium", "Español de España, hombre", "CC0"),
    "joe": ("en/en_US/joe/medium", "en_US-joe-medium", "Inglés de EE. UU., hombre", "CC0"),
    "kristin": ("en/en_US/kristin/medium", "en_US-kristin-medium", "Inglés de EE. UU., mujer", "Dominio público"),
}


def descargar(alias: str) -> Path:
    ruta, nombre, _, _ = VOCES[alias]
    CARPETA_VOCES.mkdir(exist_ok=True)
    modelo = CARPETA_VOCES / f"{nombre}.onnx"
    for archivo in (modelo, Path(f"{modelo}.json")):
        if not archivo.exists():
            print(f"Descargando {archivo.name}...", file=sys.stderr)
            temporal = archivo.with_suffix(archivo.suffix + ".parcial")
            urllib.request.urlretrieve(f"{BASE}/{ruta}/{archivo.name}", temporal)
            temporal.rename(archivo)
    return modelo


def main() -> None:
    p = argparse.ArgumentParser(description="Voz en off con Piper")
    p.add_argument("--texto", help="Texto a leer")
    p.add_argument("--archivo", help="Archivo .txt con el texto a leer")
    p.add_argument("--voz", default="claude", choices=VOCES.keys())
    p.add_argument("--salida", default="public/audio/voz.wav", help="Archivo WAV de salida")
    p.add_argument("--velocidad", type=float, default=1.0,
                   help="Más de 1 = más rápido (1.15 va bien para Reels)")
    p.add_argument("--pausa", type=float, default=0.3, help="Segundos de silencio entre frases")
    p.add_argument("--lista", action="store_true", help="Muestra las voces disponibles")
    a = p.parse_args()

    if a.lista:
        for alias, (_, nombre, desc, lic) in VOCES.items():
            print(f"{alias:8} {desc}  ({nombre}, licencia {lic})")
        return

    if a.archivo:
        texto = Path(a.archivo).read_text(encoding="utf-8")
    elif a.texto:
        texto = a.texto
    else:
        p.error("Falta --texto o --archivo")

    modelo = descargar(a.voz)
    salida = (RAIZ / a.salida) if not Path(a.salida).is_absolute() else Path(a.salida)
    salida.parent.mkdir(parents=True, exist_ok=True)

    subprocess.run(
        [sys.executable, "-m", "piper", "-m", str(modelo), "-f", str(salida),
         "--length-scale", str(round(1 / a.velocidad, 3)),
         "--sentence-silence", str(a.pausa)],
        input=texto.encode("utf-8"), check=True,
    )
    print(f"Listo: {salida.relative_to(RAIZ) if salida.is_relative_to(RAIZ) else salida}")


if __name__ == "__main__":
    main()
