"""Compone la música de fondo original (sin derechos de terceros): suave, cálida y con pulso tranquilo.
Genera public/musica/fondo.wav (60 s, estéreo). Uso: npm run musica"""
import subprocess, wave
from pathlib import Path
import numpy as np

SR, BPM, DUR = 44100, 92, 60.0
RAIZ = Path(__file__).resolve().parent.parent
rng = np.random.default_rng(7)
beat = 60 / BPM
N = int(SR * DUR)
L = np.zeros(N); R = np.zeros(N)

def hz(m):
    return 440 * 2 ** ((m - 69) / 12)

def poner(sig, t, pan=0.0, gan=1.0):
    i = int(t * SR); j = min(N, i + len(sig))
    if i >= N: return
    s = sig[: j - i] * gan
    L[i:j] += s * np.cos((pan + 1) * np.pi / 4); R[i:j] += s * np.sin((pan + 1) * np.pi / 4)

def epiano(m, dur, vel=1.0):
    t = np.arange(int(SR * dur)) / SR; f = hz(m)
    env = np.exp(-t * 3.2) * (1 - np.exp(-t * 400))
    s = np.sin(2 * np.pi * f * t + 0.6 * np.sin(2 * np.pi * f * 2 * t) * np.exp(-t * 6))
    s += 0.25 * np.sin(2 * np.pi * f * 2 * t) * np.exp(-t * 5)
    return s * env * vel

def pad(ms, dur):
    t = np.arange(int(SR * dur)) / SR
    env = np.minimum(1, t / 0.8) * np.minimum(1, (dur - t) / 0.8)
    s = np.zeros_like(t)
    for m in ms:
        for d in (-0.08, 0.08):
            f = hz(m) * 2 ** (d / 12)
            s += np.sin(2 * np.pi * f * t) + 0.3 * np.sin(2 * np.pi * 2 * f * t) + 0.12 * np.sin(2 * np.pi * 3 * f * t)
    return s / len(ms) * env * 0.5

def bajo(m, dur):
    t = np.arange(int(SR * dur)) / SR
    return np.sin(2 * np.pi * hz(m) * t) * np.exp(-t * 1.5) * (1 - np.exp(-t * 200))

def bombo():
    t = np.arange(int(SR * 0.35)) / SR
    f = 50 + 70 * np.exp(-t * 30)
    return np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-t * 9)

def shaker():
    t = np.arange(int(SR * 0.08)) / SR
    n = rng.standard_normal(len(t)); n = np.diff(np.concatenate([[0], n]))  # brillo
    return n * np.exp(-t * 60) * 0.5

# Progresión (un compás por acorde): Fmaj9 - G6 - Em7 - Am9  (cálida y optimista)
acordes = [([53, 57, 60, 64, 67], 41), ([55, 59, 62, 64, 69], 43), ([52, 55, 59, 62, 66], 40), ([57, 60, 64, 67, 71], 45)]
compas = 4 * beat
k = 0; t0 = 0.0
while t0 < DUR:
    notas, raiz = acordes[k % 4]
    poner(pad(notas, compas + 0.6), t0, 0.0, 0.22)
    poner(bajo(raiz - 12 + 12, compas * 0.5), t0, 0.0, 0.35)
    poner(bajo(raiz - 12 + 12, compas * 0.5), t0 + 2 * beat, 0.0, 0.25)
    patron = [0, 2, 1, 3, 2, 4, 3, 1]  # arpegio en corcheas
    for i, p in enumerate(patron):
        vel = 0.55 + 0.25 * rng.random()
        poner(epiano(notas[p] + 12, 1.2, vel), t0 + i * beat / 2 + rng.normal(0, 0.006), -0.35 + 0.7 * (i % 2), 0.16)
    for b in range(4):
        if t0 > 4 * compas - 0.01 or k >= 2:  # el ritmo entra al tercer compás
            if b in (0, 2): poner(bombo(), t0 + b * beat, 0, 0.45)
            poner(shaker(), t0 + b * beat + beat / 2, 0.4, 0.12)
    k += 1; t0 += compas

# Reverb sencilla (respuesta al impulso de ruido que decae)
ir_t = np.arange(int(SR * 1.8)) / SR
for canal in (L, R):
    ir = rng.standard_normal(len(ir_t)) * np.exp(-ir_t * 3.0); ir[0] = 0
    n = len(canal) + len(ir)
    hum = np.fft.irfft(np.fft.rfft(canal, n) * np.fft.rfft(ir, n), n)[: len(canal)]
    canal += hum * 0.04

mix = np.stack([L, R], 1)
mix /= np.abs(mix).max() / 0.9
fade = int(SR * 1.5); mix[:fade] *= np.linspace(0, 1, fade)[:, None]; mix[-fade:] *= np.linspace(1, 0, fade)[:, None]
salida = RAIZ / "public/musica/fondo.wav"; salida.parent.mkdir(parents=True, exist_ok=True)
tmp = salida.with_suffix(".tmp.wav")
with wave.open(str(tmp), "wb") as w:
    w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes((mix * 32767).astype(np.int16).tobytes())
# Ecualización suave y nivel final
subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", str(tmp), "-af", "lowpass=f=9000,highpass=f=35,loudnorm=I=-18:TP=-2", "-ar", "44100", str(salida)], check=True)
tmp.unlink()
print("Listo:", salida.relative_to(RAIZ))
