import type { Fondo } from "./marca";

export type Item = { icono: string; texto: string };
export type Numero = { valor: number; prefijo?: string; sufijo?: string; etiqueta: string };
export type Contador = { desde: number; hasta: number; prefijo?: string; sufijo?: string };
export type Sitio = { marca: string; titular: string; foto?: string; icono?: string; items: string[] };

export type Escena = {
  tipo: string;
  fondo: Fondo;
  voz: string;
  texto?: string[];
  icono?: string;
  iconos?: string[];
  temblor?: boolean;
  parpadeo?: boolean;
  girar?: boolean;
  contador?: Contador;
  consulta?: string;
  sitio?: Sitio;
  items?: (Item | Numero)[];
  foto?: string;
  check?: boolean;
  sello?: string;
};

export type Guion = { id: string; titulo: string; publico: string; escenas: Escena[] };

export type PropsEscena = { escena: Escena; duracion: number; indice: number; total: number };
