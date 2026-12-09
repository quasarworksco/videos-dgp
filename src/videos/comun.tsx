import React from "react";
import { AbsoluteFill, Easing, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { COLORES, FUENTES, paleta, type Fondo } from "./marca";
import { Icono } from "./Iconos";

export const useResorte = (retraso = 0, rigidez = 200) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  return spring({ frame: frame - retraso, fps, config: { damping: rigidez } });
};

export const tramo = (frame: number, a: number, b: number, desde = 0, hasta = 1, ease = Easing.out(Easing.cubic)) =>
  interpolate(frame, [a, b], [desde, hasta], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: ease });

// Fondo con retícula editorial de líneas finas que se desplaza despacio.
export const Lienzo: React.FC<{ fondo: Fondo; children: React.ReactNode }> = ({ fondo, children }) => {
  const frame = useCurrentFrame();
  const p = paleta(fondo);
  const desplaza = (frame * 0.4) % 180;
  return (
    <AbsoluteFill style={{ backgroundColor: p.fondo, color: p.texto, fontFamily: FUENTES.texto, overflow: "hidden" }}>
      <AbsoluteFill
        style={{
          backgroundImage: `linear-gradient(${p.linea} 1px, transparent 1px), linear-gradient(90deg, ${p.linea} 1px, transparent 1px)`,
          backgroundSize: "180px 180px",
          backgroundPosition: `0px ${desplaza}px`,
          opacity: 0.55,
        }}
      />
      {children}
    </AbsoluteFill>
  );
};

// Titular grande: cada línea sube desde una máscara, con escalonado.
export const Titular: React.FC<{
  lineas: string[]; color: string; size?: number; retraso?: number; alinear?: "left" | "center"; acento?: string; acentoLinea?: number;
}> = ({ lineas, color, size = 190, retraso = 0, alinear = "left", acento, acentoLinea }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  // Ajuste automático: Bebas Neue ocupa ~0.43 del tamaño por letra; el área útil mide 850 px (zona segura de TikTok e Historias).
  const largo = Math.max(1, ...lineas.map((l) => l.length));
  size = Math.min(size, Math.floor(850 / (largo * 0.43)));
  return (
    <div style={{ display: "flex", flexDirection: "column", alignItems: alinear === "center" ? "center" : "flex-start" }}>
      {lineas.map((l, i) => {
        const s = spring({ frame: frame - retraso - i * 5, fps, config: { damping: 200, mass: 0.7 } });
        return (
          <div key={i} style={{ overflow: "hidden", paddingTop: size * 0.06, marginBottom: -size * 0.12 }}>
            <div
              style={{
                fontFamily: FUENTES.titular, fontSize: size, lineHeight: 1, letterSpacing: 1,
                color: acento && acentoLinea === i ? acento : color,
                transform: `translateY(${(1 - s) * 110}%)`, textAlign: alinear, whiteSpace: "nowrap",
              }}
            >
              {l}
            </div>
          </div>
        );
      })}
    </div>
  );
};

// Marco común: marca arriba a la izquierda, número de escena a la derecha y barra de progreso.
export const Marco: React.FC<{ fondo: Fondo; indice: number; total: number; progreso: number }> = ({ fondo, indice, total, progreso }) => {
  const p = paleta(fondo);
  return (
    <AbsoluteFill style={{ pointerEvents: "none" }}>
      <div style={{ position: "absolute", top: 236, left: 80, right: 150, display: "flex", justifyContent: "space-between", alignItems: "center", fontFamily: FUENTES.texto, fontWeight: 700, fontSize: 30, letterSpacing: 6, color: p.suave }}>
        <span>DGP GLOBAL GROUP</span>
        <span>{String(indice + 1).padStart(2, "0")} / {String(total).padStart(2, "0")}</span>
      </div>
      <div style={{ position: "absolute", top: 286, left: 80, right: 150, height: 3, background: p.linea }}>
        <div style={{ width: `${progreso * 100}%`, height: "100%", background: p.texto }} />
      </div>
    </AbsoluteFill>
  );
};

// Botón de WhatsApp en los colores de la marca.
export const BotonWhatsApp: React.FC<{ texto?: string; fondo?: string; color?: string; escala?: number; size?: number }> = ({
  texto = "Escríbenos por WhatsApp", fondo = COLORES.blanco, color = COLORES.negro, escala = 1, size = 44,
}) => (
  <div style={{ display: "inline-flex", alignItems: "center", gap: size * 0.45, background: fondo, color, padding: `${size * 0.55}px ${size * 0.9}px`, borderRadius: 999, fontFamily: FUENTES.texto, fontWeight: 700, fontSize: size, transform: `scale(${escala})`, boxShadow: "0 20px 60px rgba(0,0,0,0.25)" }}>
    <Icono nombre="MessageCircle" size={size * 1.25} color={color} grosor={2.2} />
    {texto}
  </div>
);

export const formatear = (n: number) => Math.round(n).toLocaleString("en-US");
