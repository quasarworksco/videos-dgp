import React from "react";
import { AbsoluteFill, Audio, interpolate, Sequence, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { linearTiming, TransitionSeries, type TransitionPresentation } from "@remotion/transitions";
import { slide } from "@remotion/transitions/slide";
import { wipe } from "@remotion/transitions/wipe";
import { Lienzo, Marco } from "./comun";
import { ESCENAS } from "./escenas";
import { FPS, INICIO_VOZ, TRANSICION } from "./marca";
import type { Guion } from "./tipos";
import guiones from "./guiones.json";
import duraciones from "./duraciones.json";

export const GUIONES = guiones as Guion[];
const DUR = duraciones as Record<string, number[]>;

const CIERRE_EXTRA = 75; // 2.5 s de cierre después de la voz

export const inicioVoz = (i: number) => (i === 0 ? INICIO_VOZ : TRANSICION + 4);

export const cuadrosEscenas = (g: Guion) =>
  g.escenas.map((_, i) => {
    const voz = Math.ceil((DUR[g.id]?.[i] ?? 3) * FPS);
    const ultima = i === g.escenas.length - 1;
    return inicioVoz(i) + voz + (ultima ? CIERRE_EXTRA : 8 + TRANSICION);
  });

export const duracionTotal = (g: Guion) => cuadrosEscenas(g).reduce((a, b) => a + b, 0) - TRANSICION * (g.escenas.length - 1);

const EscenaConMarco: React.FC<{ g: Guion; i: number; duracion: number }> = ({ g, i, duracion }) => {
  const frame = useCurrentFrame();
  const e = g.escenas[i];
  const C = ESCENAS[e.tipo];
  if (!C) throw new Error(`Tipo de escena desconocido: ${e.tipo}`);
  return (
    <Lienzo fondo={e.fondo}>
      <C escena={e} duracion={duracion} indice={i} total={g.escenas.length} />
      {e.tipo !== "foto" && e.tipo !== "cierre" && <Marco fondo={e.fondo} indice={i} total={g.escenas.length} progreso={Math.min(1, frame / duracion)} />}
      <Sequence from={inicioVoz(i)} layout="none">
        <Audio src={staticFile(`audio/${g.id}/${i}.wav`)} />
      </Sequence>
      {e.tipo === "cierre" && (
        <Sequence from={16} layout="none">
          <Audio src={staticFile("sfx/pop.wav")} volume={0.5} />
        </Sequence>
      )}
    </Lienzo>
  );
};

// Música de fondo: baja cuando habla la voz y sube un poco en las pausas y el cierre.
const VOL_CON_VOZ = 0.13;
const VOL_SIN_VOZ = 0.26;
const RAMPA = 10;

export const Anuncio: React.FC<{ id: string }> = ({ id }) => {
  const { durationInFrames } = useVideoConfig();
  const g = GUIONES.find((x) => x.id === id)!;
  const cuadros = cuadrosEscenas(g);
  const tramosVoz: [number, number][] = [];
  let inicio = 0;
  cuadros.forEach((c, i) => {
    const a = inicio + inicioVoz(i);
    tramosVoz.push([a, a + Math.ceil((DUR[g.id]?.[i] ?? 3) * FPS)]);
    inicio += c - TRANSICION;
  });
  const volumenMusica = (f: number) => {
    // 1 = hay voz (o está por empezar/terminar dentro de la rampa), 0 = silencio
    const cerca = Math.max(0, ...tramosVoz.map(([a, b]) => (f < a ? 1 - (a - f) / RAMPA : f > b ? 1 - (f - b) / RAMPA : 1)));
    const base = VOL_SIN_VOZ + (VOL_CON_VOZ - VOL_SIN_VOZ) * Math.min(1, cerca);
    const entrada = interpolate(f, [0, 15], [0, 1], { extrapolateRight: "clamp" });
    const salida = interpolate(f, [durationInFrames - 30, durationInFrames - 1], [1, 0], { extrapolateLeft: "clamp" });
    return base * entrada * salida;
  };
  let acumulado = 0;
  const transiciones: number[] = [];
  cuadros.slice(0, -1).forEach((c) => {
    acumulado += c - TRANSICION;
    transiciones.push(acumulado);
  });
  return (
    <AbsoluteFill style={{ backgroundColor: "#0a0a0a" }}>
      <TransitionSeries>
        {g.escenas.map((_, i) => (
          <React.Fragment key={i}>
            <TransitionSeries.Sequence durationInFrames={cuadros[i]}>
              <EscenaConMarco g={g} i={i} duracion={cuadros[i]} />
            </TransitionSeries.Sequence>
            {i < g.escenas.length - 1 && (
              <TransitionSeries.Transition
                presentation={(i % 2 === 0 ? slide({ direction: "from-bottom" }) : wipe({ direction: "from-right" })) as TransitionPresentation<Record<string, unknown>>}
                timing={linearTiming({ durationInFrames: TRANSICION })}
              />
            )}
          </React.Fragment>
        ))}
      </TransitionSeries>
      <Audio src={staticFile("musica/fondo.wav")} volume={volumenMusica} />
      {transiciones.map((t, i) => (
        <Sequence key={i} from={Math.max(0, t - 4)} durationInFrames={20} layout="none">
          <Audio src={staticFile("sfx/whoosh.wav")} volume={0.22} />
        </Sequence>
      ))}
    </AbsoluteFill>
  );
};
