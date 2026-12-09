"""Locución natural con Piper: frase por frase, con pausas donde van y pronunciación corregida."""
import re, subprocess, tempfile, wave
from pathlib import Path
import numpy as np

# Cómo se debe pronunciar en español de México lo que el sintetizador lee mal.
PRONUNCIACION = [
    (r"\bDGP Global Group\b", "De Ge Pe Glóbal Grup"),
    (r"\bDGP\b", "De Ge Pe"),
    (r"\bWhatsApp\b", "guasap"),
    (r"\bGoogle\b", "gúgol"),
    (r"\bLLC\b", "ele ele ce"),
    (r"\bonline\b", "en línea"),
    (r"\bemail\b", "correo"),
]
# Silencio (segundos) después de cada signo.
PAUSAS = {",": 0.22, ";": 0.3, ":": 0.32, ".": 0.48, "?": 0.5, "!": 0.45, "…": 0.5}

_voces = {}


def pronunciar(texto: str) -> str:
    for patron, reemplazo in PRONUNCIACION:
        texto = re.sub(patron, reemplazo, texto, flags=re.IGNORECASE)
    return texto


def frases(texto: str):
    """Corta el texto después de cada signo de puntuación, sin perder el signo."""
    partes = re.findall(r"[^,;:.?!…]+[,;:.?!…]*", texto)
    return [p.strip() for p in partes if p.strip()]


def _recortar(x: np.ndarray, sr: int, umbral=350):
    idx = np.where(np.abs(x) > umbral)[0]
    if len(idx) == 0:
        return x
    margen = int(0.03 * sr)
    return x[max(0, idx[0] - margen): idx[-1] + margen]


def locutar(texto: str, modelo: Path, salida: Path, escala: float = 1.0):
    from piper import PiperVoice, SynthesisConfig
    if str(modelo) not in _voces:
        _voces[str(modelo)] = PiperVoice.load(str(modelo))
    voz = _voces[str(modelo)]
    cfg = SynthesisConfig(length_scale=escala, noise_scale=0.6, noise_w_scale=0.7)
    bloques, sr = [], 22050
    lista = frases(pronunciar(texto))
    for i, f in enumerate(lista):
        audio = []
        for ch in voz.synthesize(f, syn_config=cfg):
            sr = ch.sample_rate
            audio.append(np.frombuffer(ch.audio_int16_bytes, dtype=np.int16))
        x = _recortar(np.concatenate(audio), sr)
        bloques.append(x)
        if i < len(lista) - 1:
            bloques.append(np.zeros(int(PAUSAS.get(f[-1], 0.12) * sr), dtype=np.int16))
    datos = np.concatenate(bloques)
    with tempfile.NamedTemporaryFile(suffix=".wav", delete=False) as t:
        crudo = Path(t.name)
    with wave.open(str(crudo), "wb") as w:
        w.setnchannels(1); w.setsampwidth(2); w.setframerate(sr); w.writeframes(datos.tobytes())
    salida.parent.mkdir(parents=True, exist_ok=True)
    # Limpieza de voz: quita graves sobrantes, da presencia, comprime suave y nivela a -16 LUFS.
    subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", str(crudo), "-af",
                    "highpass=f=75,equalizer=f=3000:t=q:w=1.2:g=2.5,equalizer=f=250:t=q:w=1:g=-1.5,"
                    "acompressor=threshold=-20dB:ratio=2.5:attack=8:release=120,loudnorm=I=-16:TP=-1.5:LRA=7",
                    "-ar", "44100", str(salida)], check=True)
    crudo.unlink()


def locutar_edge(texto: str, salida: Path, voz: str = "jorge", velocidad: str = "+5%"):
    """Voz neural de Microsoft (Jorge/Dalia). Ya pronuncia bien y hace sus propias pausas."""
    from voz_edge import hablar
    with tempfile.NamedTemporaryFile(suffix=".mp3", delete=False) as t:
        crudo = Path(t.name)
    for intento in range(4):
        try:
            hablar(texto, str(crudo), voz, velocidad)
            break
        except Exception:
            if intento == 3:
                raise
    salida.parent.mkdir(parents=True, exist_ok=True)
    # Quita el silencio del principio y del final, y nivela a -16 LUFS sin cambiar el timbre.
    subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", str(crudo), "-af",
                    "silenceremove=start_periods=1:start_threshold=-45dB,areverse,"
                    "silenceremove=start_periods=1:start_threshold=-45dB,areverse,"
                    "highpass=f=70,loudnorm=I=-16:TP=-1.5:LRA=7",
                    "-ar", "44100", "-ac", "1", str(salida)], check=True)
    crudo.unlink()
