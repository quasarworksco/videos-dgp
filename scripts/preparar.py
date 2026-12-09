"""Prepara los videos a partir de src/videos/guiones.json:
- genera la voz de cada escena (Microsoft Jorge por defecto, o Piper) (public/audio/<id>/<n>.wav), solo si el texto cambió;
- mide cuánto dura cada voz y lo guarda en src/videos/duraciones.json;
- escribe el guion legible en guiones/<id>.md;
- crea los efectos de sonido (public/sfx) si faltan.

Uso: npm run preparar            (todos)
     npm run preparar -- 08-restaurantes
"""
import hashlib, json, subprocess, sys, wave
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))
from locucion import locutar, locutar_edge  # noqa: E402
from voz import descargar  # noqa: E402

RAIZ = Path(__file__).resolve().parent.parent
GUIONES = json.loads((RAIZ / "src/videos/guiones.json").read_text(encoding="utf-8"))
DUR_PATH = RAIZ / "src/videos/duraciones.json"
# Motor de voz: "edge" (Microsoft Jorge/Dalia, la más natural) o "piper" (sin internet).
MOTOR, VOZ, VELOCIDAD = "edge", "jorge", "+5%"
VERSION_LOCUCION = "4"  # cambia si cambia la forma de locutar, para regenerar todo


def efectos():
    sfx = RAIZ / "public/sfx"; sfx.mkdir(parents=True, exist_ok=True)
    if not (sfx / "whoosh.wav").exists():
        subprocess.run(["ffmpeg", "-v", "error", "-y", "-f", "lavfi", "-i", "anoisesrc=d=0.6:c=pink:a=0.9",
                        "-af", "highpass=f=300,lowpass=f=4000,afade=t=in:d=0.25:curve=exp,afade=t=out:st=0.3:d=0.3,volume=0.8",
                        "-ar", "44100", str(sfx / "whoosh.wav")], check=True)
    if not (sfx / "pop.wav").exists():
        subprocess.run(["ffmpeg", "-v", "error", "-y", "-f", "lavfi",
                        "-i", "aevalsrc='0.8*sin(2*PI*(520+900*t)*t)*exp(-22*t)':d=0.25:s=44100",
                        str(sfx / "pop.wav")], check=True)


def duracion(p: Path) -> float:
    with wave.open(str(p)) as w:
        return w.getnframes() / w.getframerate()


def escribir_md(g, segs):
    total = sum(segs) + 0.4 * len(segs) + 2.5
    md = [f"# Guion {g['id'][:2]}: {g['titulo']}", "",
          "- **Formato:** vertical 1080×1920 (Reels, TikTok, Shorts), 30 fps",
          f"- **Duración:** unos {round(total)} segundos",
          f"- **Para quién:** {g['publico']}",
          "- **Estilo:** motion graphics con la marca DGP (azul #1438cc, blanco y negro; Bebas Neue, Archivo Black y DM Sans)",
          f"- **Voz:** {MOTOR}, voz `{VOZ}` (español de México)",
          "- **Cierre:** WhatsApp +1 (239) 823-1738 · dgpglobalgroup.com",
          f"- **Video:** `out/{g['id']}.mp4`", "",
          "## Voz en off", " ".join(e["voz"] for e in g["escenas"]), "",
          "## Escenas", "", "| # | Tipo | Fondo | Texto en pantalla | Voz |", "|---|---|---|---|---|"]
    for i, e in enumerate(g["escenas"], 1):
        texto = " ".join(e.get("texto", [])) or e.get("consulta", "")
        if e.get("items"):
            texto += " · " + " · ".join(str(it.get("texto") or f"{it.get('prefijo','')}{it.get('valor')}{it.get('sufijo','')} {it.get('etiqueta','')}") for it in e["items"])
        md.append(f"| {i} | {e['tipo']} | {e['fondo']} | {texto.strip(' ·')} | {e['voz']} |")
    (RAIZ / "guiones" / f"{g['id']}.md").write_text("\n".join(md) + "\n", encoding="utf-8")


def main():
    efectos()
    solo = set(sys.argv[1:])
    dur = json.loads(DUR_PATH.read_text()) if DUR_PATH.exists() else {}
    for g in GUIONES:
        if solo and g["id"] not in solo:
            continue
        carpeta = RAIZ / "public/audio" / g["id"]; carpeta.mkdir(parents=True, exist_ok=True)
        segs = []
        for i, e in enumerate(g["escenas"]):
            wav, firma = carpeta / f"{i}.wav", carpeta / f"{i}.txt"
            clave = hashlib.sha1(f"{VOZ}|{VELOCIDAD}|{VERSION_LOCUCION}|{e['voz']}".encode()).hexdigest()
            if not wav.exists() or not firma.exists() or firma.read_text() != clave:
                if MOTOR == "edge":
                    locutar_edge(e["voz"], wav, VOZ, VELOCIDAD)
                else:
                    locutar(e["voz"], descargar(VOZ), wav, round(1 / VELOCIDAD, 3))
                firma.write_text(clave)
            segs.append(round(duracion(wav), 3))
        dur[g["id"]] = segs
        escribir_md(g, segs)
        print(f"{g['id']}: {len(segs)} escenas, {sum(segs):.1f} s de voz")
    DUR_PATH.write_text(json.dumps(dur, indent=1) + "\n")


if __name__ == "__main__":
    main()
