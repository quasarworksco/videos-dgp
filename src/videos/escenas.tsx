import React from "react";
import { AbsoluteFill, Img, interpolate, random, staticFile, useCurrentFrame, useVideoConfig, spring, Easing } from "remotion";
import { COLORES, FUENTES, paleta } from "./marca";
import { Icono } from "./Iconos";
import { BotonWhatsApp, formatear, Titular, tramo, useResorte } from "./comun";
import type { Contador, Item, Numero, PropsEscena } from "./tipos";

export const ZONA = { arriba: 330, abajo: 440, izquierda: 80, derecha: 150 };
const AREA: React.CSSProperties = { position: "absolute", top: ZONA.arriba, left: ZONA.izquierda, right: ZONA.derecha, bottom: ZONA.abajo, display: "flex", flexDirection: "column" };

const ContadorGrande: React.FC<{ c: Contador; color: string; inicio: number; fin: number; size?: number }> = ({ c, color, inicio, fin, size = 260 }) => {
  const frame = useCurrentFrame();
  const v = interpolate(frame, [inicio, fin], [c.desde, c.hasta], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.out(Easing.cubic) });
  return (
    <div style={{ fontFamily: FUENTES.numero, fontSize: size, lineHeight: 1, color, letterSpacing: -6 }}>
      {c.prefijo ?? ""}{formatear(v)}{c.sufijo ?? ""}
    </div>
  );
};

/* 1. Gancho: icono(s) grandes + titular */
export const Gancho: React.FC<PropsEscena> = ({ escena, duracion }) => {
  const frame = useCurrentFrame();
  const p = paleta(escena.fondo);
  const s = useResorte(2, 14);
  const iconos = escena.iconos ?? (escena.icono ? [escena.icono] : []);
  const temblor = escena.temblor ? Math.sin(frame * 1.7) * 6 * (frame % 40 < 14 ? 1 : 0) : 0;
  const parpadeo = escena.parpadeo ? (Math.floor(frame / 8) % 2 === 0 ? 1 : 0.25) : 1;
  const giro = escena.girar ? frame * 4 : 0;
  return (
    <div style={{ ...AREA, justifyContent: "center", gap: 70 }}>
      {iconos.length > 0 && (
        <div style={{ display: "flex", gap: 50, transform: `scale(${s}) translateX(${temblor}px)`, transformOrigin: "left center", opacity: parpadeo }}>
          {iconos.map((n, i) => (
            <div key={n} style={{ transform: `rotate(${giro + (escena.temblor ? Math.sin(frame * 2 + i) * 4 : 0)}deg)` }}>
              <Icono nombre={n} size={iconos.length > 1 ? 190 : 260} color={p.acento} grosor={1.3} />
            </div>
          ))}
        </div>
      )}
      <Titular lineas={escena.texto ?? []} color={p.texto} size={escena.texto && escena.texto.some((t) => t.length > 14) ? 150 : 200} retraso={6} acento={p.acento} acentoLinea={(escena.texto?.length ?? 1) - 1} />
      {escena.contador && (
        <div style={{ marginTop: 10 }}>
          <ContadorGrande c={escena.contador} color={p.acento} inicio={10} fin={Math.max(20, duracion * 0.7)} size={180} />
        </div>
      )}
    </div>
  );
};

/* 2. Búsqueda: barra que escribe y resultados; tu negocio se apaga */
export const Busqueda: React.FC<PropsEscena> = ({ escena, duracion }) => {
  const frame = useCurrentFrame();
  const p = paleta(escena.fondo);
  const consulta = escena.consulta ?? "";
  const letras = Math.floor(tramo(frame, 4, 4 + consulta.length * 1.6, 0, consulta.length, (t) => t));
  const finEscritura = 8 + consulta.length * 1.6;
  const apagar = tramo(frame, finEscritura + 30, finEscritura + 50);
  const filas = [
    { t: "Competencia A", web: true },
    { t: "Competencia B", web: true },
    { t: "Competencia C", web: true },
    { t: "Tu negocio", web: false },
  ];
  return (
    <div style={{ ...AREA, gap: 36 }}>
      <div style={{ background: COLORES.blanco, borderRadius: 999, border: `3px solid ${COLORES.negro}`, padding: "26px 40px", display: "flex", alignItems: "center", gap: 30, fontSize: 52, fontWeight: 500, color: COLORES.negro }}>
        <Icono nombre="Search" size={60} color={COLORES.negro} grosor={2.4} />
        <span>{consulta.slice(0, letras)}<span style={{ opacity: frame % 20 < 10 ? 1 : 0 }}>|</span></span>
      </div>
      <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
        {filas.map((f, i) => {
          const s = spring({ frame: frame - finEscritura - i * 5, fps: 30, config: { damping: 200 } });
          const tuyo = !f.web;
          return (
            <div key={i} style={{ transform: `translateY(${(1 - s) * 60}px)`, opacity: s * (tuyo ? 1 - apagar * 0.65 : 1), background: COLORES.blanco, color: COLORES.negro, borderRadius: 24, padding: "20px 30px", display: "flex", justifyContent: "space-between", alignItems: "center", border: `3px solid ${!tuyo && apagar > 0 ? `rgba(20,56,204,${apagar})` : "rgba(10,10,10,0.08)"}` }}>
              <div>
                <div style={{ fontWeight: 700, fontSize: 40 }}>{f.t}</div>
                <div style={{ display: "flex", gap: 8, marginTop: 10 }}>
                  {[0, 1, 2, 3, 4].map((k) => <Icono key={k} nombre="Star" size={26} color={tuyo ? COLORES.gris : COLORES.negro} grosor={2} />)}
                </div>
              </div>
              <div style={{ fontSize: 32, fontWeight: 700, padding: "14px 26px", borderRadius: 999, background: tuyo ? "transparent" : COLORES.azul, color: tuyo ? COLORES.gris : COLORES.blanco, border: tuyo ? `2px dashed ${COLORES.gris}` : "none" }}>
                {tuyo ? "Sin página web" : "Sitio web"}
              </div>
            </div>
          );
        })}
      </div>
      <div style={{ marginTop: "auto" }}>
        <Titular lineas={escena.texto ?? []} color={p.texto} size={118} retraso={Math.min(finEscritura + 20, duracion * 0.5)} acento={p.acento} acentoLinea={(escena.texto?.length ?? 1) - 1} />
      </div>
    </div>
  );
};

/* 3. Teléfono: una página que se arma sola dentro del celular */
export const Telefono: React.FC<PropsEscena> = ({ escena, duracion }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const p = paleta(escena.fondo);
  const sitio = escena.sitio!;
  const entrada = spring({ frame, fps, config: { damping: 18, mass: 0.9 } });
  const scroll = tramo(frame, duracion * 0.45, duracion * 0.85, 0, -260);
  const idioma = Math.floor(frame / 45) % 2 === 0 ? "ES" : "EN";
  const pulso = 1 + Math.sin(frame / 5) * 0.035;
  const ancho = 640, alto = 1240, escala = 0.66;
  return (
    <div style={{ ...AREA, alignItems: "center", gap: 30 }}>
      <div style={{ alignSelf: "flex-start" }}>
        <Titular lineas={escena.texto ?? []} color={p.texto} size={130} retraso={4} acento={p.acento} acentoLinea={(escena.texto?.length ?? 1) - 1} />
      </div>
      <div style={{ width: ancho * escala, height: alto * escala }}>
      <div style={{ width: ancho, height: alto, borderRadius: 80, background: COLORES.negro, padding: 18, transformOrigin: "top left", transform: `scale(${escala}) translateY(${(1 - entrada) * 900}px) rotate(${(1 - entrada) * 6}deg)`, boxShadow: "0 60px 120px rgba(0,0,0,0.35)", border: "2px solid rgba(255,255,255,0.15)" }}>
        <div style={{ width: "100%", height: "100%", borderRadius: 64, overflow: "hidden", background: COLORES.blanco, position: "relative", color: COLORES.negro }}>
          <div style={{ transform: `translateY(${scroll}px)` }}>
            <div style={{ height: 120, display: "flex", alignItems: "flex-end", justifyContent: "space-between", padding: "0 36px 18px", fontWeight: 700, fontSize: 30 }}>
              <span>{sitio.marca}</span>
              <span style={{ fontSize: 22, border: "2px solid #0a0a0a", borderRadius: 999, padding: "4px 14px" }}>{idioma}</span>
            </div>
            <div style={{ height: 520, position: "relative", background: COLORES.azul, overflow: "hidden" }}>
              {sitio.foto ? (
                <Img src={staticFile(`fotos/${sitio.foto}.jpg`)} style={{ width: "100%", height: "100%", objectFit: "cover", transform: `scale(${1.15 - entrada * 0.1})` }} />
              ) : (
                <div style={{ position: "absolute", inset: 0, display: "grid", placeItems: "center" }}>
                  <Icono nombre={sitio.icono ?? "Store"} size={240} color="rgba(255,255,255,0.4)" grosor={1} />
                </div>
              )}
              <div style={{ position: "absolute", inset: 0, background: "linear-gradient(180deg, rgba(10,10,10,0) 35%, rgba(10,10,10,0.75) 100%)" }} />
              <div style={{ position: "absolute", left: 32, right: 32, bottom: 32, color: COLORES.blanco, fontFamily: FUENTES.titular, fontSize: 70, lineHeight: 0.95, opacity: tramo(frame, 14, 26) }}>{sitio.titular}</div>
            </div>
            <div style={{ padding: 28, display: "flex", flexDirection: "column", gap: 18 }}>
              {sitio.items.map((it, i) => {
                const s = spring({ frame: frame - 20 - i * 8, fps, config: { damping: 200 } });
                return (
                  <div key={i} style={{ opacity: s, transform: `translateX(${(1 - s) * 80}px)`, border: "2px solid rgba(10,10,10,0.1)", borderRadius: 22, padding: "26px 26px", fontSize: 34, fontWeight: 700, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                    {it}
                    <span style={{ width: 46, height: 46, borderRadius: 999, background: COLORES.azul, display: "grid", placeItems: "center", color: COLORES.blanco }}><Icono nombre="ArrowRight" size={28} color={COLORES.blanco} grosor={2.6} /></span>
                  </div>
                );
              })}
              <div style={{ height: 300, borderRadius: 22, background: COLORES.hueso }} />
            </div>
          </div>
          <div style={{ position: "absolute", left: 0, right: 0, bottom: 34, display: "flex", justifyContent: "center", opacity: tramo(frame, 30, 40) }}>
            <BotonWhatsApp texto="WhatsApp" fondo={COLORES.negro} color={COLORES.blanco} size={34} escala={pulso} />
          </div>
        </div>
      </div>
      </div>
    </div>
  );
};

/* 4. Lista de lo que incluye, con líneas finas */
export const Lista: React.FC<PropsEscena> = ({ escena, duracion }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const p = paleta(escena.fondo);
  const items = (escena.items ?? []) as Item[];
  const paso = Math.max(10, (duracion * 0.62) / items.length);
  return (
    <div style={{ ...AREA, gap: 50, justifyContent: "center" }}>
      <Titular lineas={escena.texto ?? []} color={p.texto} size={140} retraso={2} acento={p.acento} acentoLinea={(escena.texto?.length ?? 1) - 1} />
      <div style={{ display: "flex", flexDirection: "column" }}>
        {items.map((it, i) => {
          const t0 = 14 + i * paso;
          const s = spring({ frame: frame - t0, fps, config: { damping: 200 } });
          const linea = tramo(frame, t0, t0 + 18);
          const marca = spring({ frame: frame - t0 - 10, fps, config: { damping: 12 } });
          return (
            <div key={i}>
              <div style={{ height: 2, background: p.linea, transform: `scaleX(${linea})`, transformOrigin: "left" }} />
              <div style={{ display: "flex", alignItems: "center", gap: 32, padding: "34px 0", opacity: s, transform: `translateY(${(1 - s) * 40}px)` }}>
                <span style={{ fontFamily: FUENTES.numero, fontSize: 34, color: p.suave, width: 60 }}>{String(i + 1).padStart(2, "0")}</span>
                <Icono nombre={it.icono} size={78} color={p.acento} grosor={1.6} />
                <span style={{ fontSize: 54, fontWeight: 700, flex: 1, lineHeight: 1.1 }}>{it.texto}</span>
                {escena.check && (
                  <div style={{ transform: `scale(${marca})`, width: 70, height: 70, borderRadius: 999, background: COLORES.azul, display: "grid", placeItems: "center" }}>
                    <Icono nombre="Check" size={44} color={COLORES.blanco} grosor={3} />
                  </div>
                )}
              </div>
            </div>
          );
        })}
        <div style={{ height: 2, background: p.linea, transform: `scaleX(${tramo(frame, 14, 40)})`, transformOrigin: "left" }} />
      </div>
    </div>
  );
};

/* 5. Números grandes que suben */
export const Numeros: React.FC<PropsEscena> = ({ escena, duracion }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const p = paleta(escena.fondo);
  const items = (escena.items ?? []) as Numero[];
  const paso = (duracion * 0.5) / items.length;
  return (
    <div style={{ ...AREA, justifyContent: "center" }}>
      {items.map((n, i) => {
        const t0 = 6 + i * paso;
        const s = spring({ frame: frame - t0, fps, config: { damping: 200 } });
        const v = interpolate(frame, [t0, t0 + 28], [0, n.valor], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.out(Easing.cubic) });
        return (
          <div key={i} style={{ opacity: s, transform: `translateY(${(1 - s) * 60}px)`, padding: "28px 0", borderTop: i === 0 ? "none" : `2px solid ${p.linea}` }}>
            <div style={{ fontFamily: FUENTES.numero, fontSize: 210, lineHeight: 0.95, letterSpacing: -7, color: i === 0 ? p.acento : p.texto }}>
              {n.prefijo ?? ""}{formatear(v)}{n.sufijo ?? ""}
            </div>
            <div style={{ fontSize: 50, fontWeight: 500, color: p.suave, marginTop: 8 }}>{n.etiqueta}</div>
          </div>
        );
      })}
    </div>
  );
};

/* 6. Foto a pantalla completa con movimiento lento */
export const Foto: React.FC<PropsEscena> = ({ escena, duracion }) => {
  const frame = useCurrentFrame();
  const escala = interpolate(frame, [0, duracion], [1.18, 1.04]);
  const mueve = interpolate(frame, [0, duracion], [-30, 30]);
  return (
    <AbsoluteFill>
      <Img src={staticFile(`fotos/${escena.foto}.jpg`)} style={{ width: "100%", height: "100%", objectFit: "cover", transform: `scale(${escala}) translateX(${mueve}px)` }} />
      <AbsoluteFill style={{ background: "linear-gradient(180deg, rgba(10,10,10,0.55) 0%, rgba(10,10,10,0.1) 35%, rgba(10,10,10,0.85) 72%, rgba(10,10,10,0.95) 100%)" }} />
      <div style={{ ...AREA, justifyContent: "flex-end" }}>
        <Titular lineas={escena.texto ?? []} color={COLORES.blanco} size={160} retraso={6} />
        {escena.contador && (
          <ContadorGrande c={escena.contador} color={COLORES.blanco} inicio={14} fin={Math.max(24, duracion * 0.8)} size={230} />
        )}
      </div>
    </AbsoluteFill>
  );
};

/* 7. Antes y después (limpieza) */
export const AntesDespues: React.FC<PropsEscena> = ({ escena, duracion }) => {
  const frame = useCurrentFrame();
  const p = paleta(escena.fondo);
  const corte = tramo(frame, 16, duracion * 0.7, 1, 0, Easing.inOut(Easing.cubic));
  const manchas = new Array(26).fill(0).map((_, i) => ({ x: random(`x${i}`) * 100, y: random(`y${i}`) * 100, r: 30 + random(`r${i}`) * 110 }));
  const W = 850, H = 760;
  const azulejos = (
    <div style={{ position: "absolute", inset: 0, backgroundImage: "linear-gradient(rgba(10,10,10,0.08) 3px, transparent 3px), linear-gradient(90deg, rgba(10,10,10,0.08) 3px, transparent 3px)", backgroundSize: "115px 115px" }} />
  );
  return (
    <div style={{ ...AREA, gap: 50 }}>
      <Titular lineas={escena.texto ?? []} color={p.texto} size={150} retraso={2} acento={p.acento} acentoLinea={1} />
      <div style={{ position: "relative", width: W, height: H, borderRadius: 40, overflow: "hidden", background: COLORES.blanco }}>
        {azulejos}
        {[0, 1, 2].map((k) => (
          <div key={k} style={{ position: "absolute", left: 120 + k * 260, top: 260 + (k % 2) * 260, transform: `scale(${0.8 + Math.sin(frame / 8 + k) * 0.2})` }}>
            <Icono nombre="Sparkles" size={110} color={COLORES.azul} grosor={1.6} />
          </div>
        ))}
        <div style={{ position: "absolute", inset: 0, clipPath: `inset(0 ${(1 - corte) * 100}% 0 0)`, background: "#b9b4a6" }}>
          {azulejos}
          {manchas.map((m, i) => (
            <div key={i} style={{ position: "absolute", left: `${m.x}%`, top: `${m.y}%`, width: m.r, height: m.r * 0.7, borderRadius: "50%", background: "rgba(70,60,40,0.35)", filter: "blur(10px)" }} />
          ))}
        </div>
        <div style={{ position: "absolute", top: 0, bottom: 0, left: `${corte * 100}%`, width: 8, marginLeft: -4, background: COLORES.azul }}>
          <div style={{ position: "absolute", top: "50%", left: -46, width: 100, height: 100, marginTop: -50, borderRadius: 999, background: COLORES.azul, color: COLORES.blanco, display: "grid", placeItems: "center", fontSize: 46, fontWeight: 700 }}><Icono nombre="ArrowLeftRight" size={54} color={COLORES.blanco} grosor={2.6} /></div>
        </div>
        <div style={{ position: "absolute", top: 36, left: 36, fontFamily: FUENTES.texto, fontWeight: 700, fontSize: 36, letterSpacing: 4, background: COLORES.negro, color: COLORES.blanco, padding: "10px 22px", borderRadius: 999, opacity: corte > 0.12 ? 1 : 0 }}>ANTES</div>
        <div style={{ position: "absolute", top: 36, right: 36, fontFamily: FUENTES.texto, fontWeight: 700, fontSize: 36, letterSpacing: 4, background: COLORES.azul, color: COLORES.blanco, padding: "10px 22px", borderRadius: 999, opacity: corte < 0.88 ? 1 : 0 }}>DESPUÉS</div>
      </div>
    </div>
  );
};

/* 8. Tres preguntas numeradas */
export const Preguntas: React.FC<PropsEscena> = ({ escena, duracion }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const p = paleta(escena.fondo);
  const lineas = escena.texto ?? [];
  const paso = (duracion * 0.6) / lineas.length;
  return (
    <div style={{ ...AREA, justifyContent: "center", gap: 20 }}>
      {lineas.map((l, i) => {
        const t0 = duracion * 0.18 + i * paso;
        const s = spring({ frame: frame - t0, fps, config: { damping: 200 } });
        return (
          <div key={i} style={{ borderTop: `2px solid ${p.linea}`, padding: "40px 0", opacity: s, transform: `translateX(${(1 - s) * -80}px)` }}>
            <div style={{ fontFamily: FUENTES.numero, fontSize: 40, color: p.acento }}>{String(i + 1).padStart(2, "0")}</div>
            <div style={{ fontFamily: FUENTES.titular, fontSize: 150, lineHeight: 1 }}>{l}</div>
          </div>
        );
      })}
    </div>
  );
};

/* 9. Formulario largo tachado y reemplazado por WhatsApp */
export const Formulario: React.FC<PropsEscena> = ({ escena, duracion }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const p = paleta(escena.fondo);
  const tachar = tramo(frame, duracion * 0.35, duracion * 0.5);
  const fuera = tramo(frame, duracion * 0.55, duracion * 0.65);
  const boton = spring({ frame: frame - duracion * 0.6, fps, config: { damping: 10 } });
  const campos = ["Nombre", "Apellido", "Correo", "Teléfono", "Marca del carro", "Modelo y año", "Describe el problema", "Fecha preferida"];
  return (
    <div style={{ ...AREA, gap: 50 }}>
      <Titular lineas={escena.texto ?? []} color={p.texto} size={150} retraso={2} />
      <div style={{ position: "relative", flex: 1 }}>
        <div style={{ position: "absolute", inset: 0, background: COLORES.blanco, borderRadius: 36, padding: 40, display: "flex", flexDirection: "column", gap: 20, opacity: 1 - fuera, transform: `scale(${1 - fuera * 0.15})` }}>
          {campos.map((c, i) => (
            <div key={i} style={{ border: "2px solid rgba(10,10,10,0.15)", borderRadius: 16, padding: "18px 24px", color: COLORES.gris, fontSize: 34, opacity: tramo(frame, 4 + i * 2, 12 + i * 2) }}>{c}</div>
          ))}
          <svg style={{ position: "absolute", inset: 0 }} viewBox="0 0 100 100" preserveAspectRatio="none">
            <line x1="6" y1="8" x2="94" y2="92" stroke={COLORES.negro} strokeWidth="1.6" strokeDasharray="130" strokeDashoffset={130 * (1 - tachar)} />
            <line x1="94" y1="8" x2="6" y2="92" stroke={COLORES.negro} strokeWidth="1.6" strokeDasharray="130" strokeDashoffset={130 * (1 - tramo(frame, duracion * 0.42, duracion * 0.55))} />
          </svg>
        </div>
        <div style={{ position: "absolute", inset: 0, display: "grid", placeItems: "center", opacity: boton > 0.01 ? 1 : 0 }}>
          <BotonWhatsApp texto="Escríbenos" size={70} escala={boton} />
        </div>
      </div>
    </div>
  );
};

/* 10. Agenda que se llena sola */
export const Agenda: React.FC<PropsEscena> = ({ escena, duracion }) => {
  const frame = useCurrentFrame();
  const p = paleta(escena.fondo);
  const dias = ["LUN", "MAR", "MIÉ", "JUE", "VIE"];
  const horas = ["9:00", "10:30", "12:00", "2:00", "3:30", "5:00"];
  const orden = new Array(30).fill(0).map((_, i) => i).sort((a, b) => random(`o${a}`) - random(`o${b}`));
  const llenas = Math.floor(tramo(frame, 10, duracion * 0.8, 0, 30, (t) => t));
  return (
    <div style={{ ...AREA, gap: 36 }}>
      <Titular lineas={escena.texto ?? []} color={p.texto} size={120} retraso={2} />
      <div style={{ background: COLORES.blanco, borderRadius: 36, padding: 28, color: COLORES.negro }}>
        <div style={{ display: "grid", gridTemplateColumns: "110px repeat(5, 1fr)", gap: 12, fontWeight: 700, fontSize: 28 }}>
          <div />
          {dias.map((d) => <div key={d} style={{ textAlign: "center", letterSpacing: 2 }}>{d}</div>)}
          {horas.map((h, f) => (
            <React.Fragment key={h}>
              <div style={{ color: COLORES.gris, alignSelf: "center" }}>{h}</div>
              {dias.map((d, c) => {
                const idx = f * 5 + c;
                const llena = orden.indexOf(idx) < llenas;
                return (
                  <div key={d} style={{ height: 82, borderRadius: 14, background: llena ? COLORES.azul : COLORES.hueso, display: "grid", placeItems: "center" }}>
                    {llena && <Icono nombre="Check" size={44} color={COLORES.blanco} grosor={3} />}
                  </div>
                );
              })}
            </React.Fragment>
          ))}
        </div>
      </div>
      <div style={{ alignSelf: "flex-start", opacity: tramo(frame, 14, 24) }}>
        <BotonWhatsApp texto="Agendar por WhatsApp" size={44} />
      </div>
    </div>
  );
};

/* 11. Sello que cae */
export const Sello: React.FC<PropsEscena> = ({ escena }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const p = paleta(escena.fondo);
  const golpe = spring({ frame: frame - 14, fps, config: { damping: 9, stiffness: 160 } });
  const sacudida = frame > 18 && frame < 28 ? Math.sin(frame * 3) * (28 - frame) * 1.5 : 0;
  return (
    <div style={{ ...AREA, justifyContent: "center", alignItems: "center", gap: 80, transform: `translate(${sacudida}px, ${sacudida * 0.5}px)` }}>
      <Titular lineas={escena.texto ?? []} color={p.texto} size={170} alinear="center" />
      <div style={{ transform: `scale(${3 - golpe * 2}) rotate(-8deg)`, opacity: Math.min(1, golpe * 2), border: `14px solid ${COLORES.blanco}`, borderRadius: 30, padding: "10px 60px", fontFamily: FUENTES.titular, fontSize: 300, lineHeight: 1, color: COLORES.blanco }}>
        {escena.sello}
      </div>
    </div>
  );
};

/* 12. Cierre: fondo blanco con el logo vectorial de DGP */
export const Cierre: React.FC<PropsEscena> = ({ escena }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const logo = spring({ frame: frame - 2, fps, config: { damping: 14, mass: 0.8 } });
  const nombre = spring({ frame: frame - 8, fps, config: { damping: 200 } });
  const boton = spring({ frame: frame - 18, fps, config: { damping: 11 } });
  const pulso = 1 + Math.max(0, Math.sin((frame - 32) / 6)) * 0.04;
  const lineas = escena.texto ?? [];
  return (
    <div style={{ ...AREA, justifyContent: "center", alignItems: "center", textAlign: "center", gap: 44 }}>
      <Img src={staticFile("logo/dgp-logo.svg")} style={{ height: 300, transform: `scale(${logo}) translateY(${(1 - logo) * 40}px)` }} />
      <div style={{ opacity: nombre, transform: `translateY(${(1 - nombre) * 30}px)`, color: COLORES.negro }}>
        <div style={{ fontFamily: FUENTES.numero, fontSize: 120, lineHeight: 0.9, letterSpacing: -3 }}>DGP</div>
        <div style={{ fontFamily: FUENTES.texto, fontWeight: 700, fontSize: 34, letterSpacing: 16, marginTop: 10 }}>GLOBAL GROUP</div>
      </div>
      <div style={{ width: tramo(frame, 10, 30, 0, 420), height: 3, background: COLORES.azul }} />
      <Titular lineas={lineas} color={COLORES.negro} size={140} alinear="center" retraso={12} acento={COLORES.azul} acentoLinea={lineas.length - 1} />
      <div style={{ transform: `scale(${boton * pulso})` }}>
        <BotonWhatsApp texto="+1 (239) 823-1738" size={48} fondo={COLORES.azul} color={COLORES.blanco} />
      </div>
      <div style={{ fontSize: 40, fontWeight: 700, letterSpacing: 2, color: COLORES.negro, opacity: tramo(frame, 26, 38) }}>dgpglobalgroup.com</div>
    </div>
  );
};

export const ESCENAS: Record<string, React.FC<PropsEscena>> = {
  gancho: Gancho, busqueda: Busqueda, telefono: Telefono, lista: Lista, numeros: Numeros, foto: Foto,
  antesdespues: AntesDespues, preguntas: Preguntas, formulario: Formulario, agenda: Agenda, sello: Sello, cierre: Cierre,
};
