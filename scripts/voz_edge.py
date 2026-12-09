"""Voz neural de Microsoft (es-MX Jorge/Dalia) vía edge-tts.
Uso: python scripts/voz_edge.py "texto" salida.mp3 [voz] [velocidad]"""
import asyncio, os, sys
import certifi
# Detrás de un proxy con su propia CA (como en la nube de Claude), usa ese certificado.
if os.path.exists("/root/.ccr/ca-bundle.crt"):
    certifi.where = lambda: "/root/.ccr/ca-bundle.crt"
import edge_tts

VOCES = {"jorge": "es-MX-JorgeNeural", "dalia": "es-MX-DaliaNeural"}

async def _hablar(texto, salida, voz="jorge", velocidad="+5%"):
    await edge_tts.Communicate(texto, VOCES.get(voz, voz), rate=velocidad).save(salida)

def hablar(texto, salida, voz="jorge", velocidad="+5%"):
    asyncio.run(_hablar(texto, salida, voz, velocidad))

if __name__ == "__main__":
    hablar(*sys.argv[1:])
