import { loadFont } from "@remotion/fonts";
import { staticFile } from "remotion";

// Fuentes alojadas en public/fonts (licencia libre OFL), sin depender de internet al renderizar.
loadFont({ family: "Bebas Neue", url: staticFile("fonts/BebasNeue.ttf"), weight: "400" });
loadFont({ family: "Archivo Black", url: staticFile("fonts/ArchivoBlack.ttf"), weight: "400" });
loadFont({ family: "DM Sans", url: staticFile("fonts/DMSans-500.ttf"), weight: "500" });
loadFont({ family: "DM Sans", url: staticFile("fonts/DMSans-700.ttf"), weight: "700" });

// Marca DGP Global Group: solo azul, blanco y negro.
export const COLORES = {
  azul: "#1438cc",
  azulClaro: "#4d78ff",
  negro: "#0a0a0a",
  blanco: "#ffffff",
  hueso: "#f4f4f1",
  gris: "#8a8f9c",
  linea: "rgba(127,127,127,0.25)",
};

export const FUENTES = {
  titular: "'Bebas Neue', Impact, sans-serif",
  numero: "'Archivo Black', Arial Black, sans-serif",
  texto: "'DM Sans', Helvetica, Arial, sans-serif",
};

export type Fondo = "negro" | "azul" | "blanco";

export const paleta = (fondo: Fondo) => {
  switch (fondo) {
    case "azul":
      return { fondo: COLORES.azul, texto: COLORES.blanco, suave: "rgba(255,255,255,0.72)", acento: COLORES.blanco, contraAcento: COLORES.azul, linea: "rgba(255,255,255,0.18)", tarjeta: "rgba(255,255,255,0.08)" };
    case "blanco":
      return { fondo: COLORES.hueso, texto: COLORES.negro, suave: "rgba(10,10,10,0.6)", acento: COLORES.azul, contraAcento: COLORES.blanco, linea: "rgba(10,10,10,0.12)", tarjeta: COLORES.blanco };
    default:
      return { fondo: COLORES.negro, texto: COLORES.blanco, suave: "rgba(255,255,255,0.62)", acento: COLORES.azulClaro, contraAcento: COLORES.blanco, linea: "rgba(255,255,255,0.12)", tarjeta: "rgba(255,255,255,0.06)" };
  }
};

export const FPS = 30;
export const TRANSICION = 12; // cuadros que dura cada transición entre escenas
export const INICIO_VOZ = 8; // cuadros antes de que empiece la voz en cada escena
