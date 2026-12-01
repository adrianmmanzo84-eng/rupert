/**
 * Ropa de Rupert (R045): accesorios que se compran con monedas y se ven sobre Rupert en el hogar.
 * Uno por lugar del cuerpo (cabeza, cara y cuello). Desde la etapa 3, que es cuando estrena ropa nueva.
 * Reglas puras, sin Phaser.
 */
import type { Estado } from './estado';

export type LugarRopa = 'cabeza' | 'cara' | 'cuello';

export interface Prenda {
  id: string;
  nombre: string;
  lugar: LugarRopa;
  precio: number;
  /** Frase de Rupert al ponérsela. */
  frase: string;
}

/** Etapa desde la que se vende ropa. */
export const ETAPA_ROPA = 3;

export const PRENDAS: Prenda[] = [
  { id: 'gorro', nombre: 'Gorro de lana', lugar: 'cabeza', precio: 80, frase: 'Gorro de lana. Calentito. Ahora el frío tiene que buscarse otra cabeza.' },
  { id: 'gorra', nombre: 'Gorra verde', lugar: 'cabeza', precio: 90, frase: 'Una gorra. Me siento deportista. Corro hasta la esquina y lo confirmo... no, mejor no.' },
  { id: 'sombrero', nombre: 'Sombrero', lugar: 'cabeza', precio: 150, frase: 'Un sombrero. Elegante, misterioso. Si alguien pregunta, soy detective. De monedas perdidas.' },
  { id: 'anteojos', nombre: 'Anteojos', lugar: 'cara', precio: 120, frase: 'Anteojos. No sé si veo mejor, pero seguro parezco más inteligente. Eso ya es un avance.' },
  { id: 'bufanda', nombre: 'Bufanda roja', lugar: 'cuello', precio: 70, frase: 'Bufanda nueva. La vieja me acompañó años; esta viene sin agujeros. Lujo.' },
  { id: 'panuelo', nombre: 'Pañuelo', lugar: 'cuello', precio: 60, frase: 'Un pañuelo al cuello. Toque de artista. El artista no sabe dibujar, pero el pañuelo sí sabe estar.' },
];

export function prenda(id: string): Prenda | undefined {
  return PRENDAS.find((p) => p.id === id);
}

/** Compra (si no la tiene) y se pone una prenda; saca la que había en ese lugar. */
/** `gratis`: en el modo pruebas (R046) la ropa no cuesta nada, para ver cómo le queda a Rupert. */
export function ponerPrenda(e: Estado, id: string, gratis = false): 'puesta' | 'sin-monedas' | 'no-existe' {
  const p = prenda(id);
  if (!p) return 'no-existe';
  if (!e.ropa.includes(id)) {
    const precio = gratis ? 0 : p.precio;
    if (e.monedas < precio) return 'sin-monedas';
    e.monedas -= precio;
    e.ropa.push(id);
  }
  e.puesto[p.lugar] = id;
  return 'puesta';
}

export function sacarPrenda(e: Estado, lugar: LugarRopa): void {
  delete e.puesto[lugar];
}

/**
 * Medidas de la cabeza de Rupert en cada etapa (px del dibujo de frente, cuadro quieto): desde lo más alto
 * de la cabeza, a qué altura está el cuello y cuánto mide de ancho la cabeza. Se midieron en los dibujos.
 */
export const CABEZA: Record<number, { cuello: number; ancho: number }> = {
  0: { cuello: 24, ancho: 25 },
  1: { cuello: 24, ancho: 24 },
  2: { cuello: 24, ancho: 23 },
  3: { cuello: 26, ancho: 22 },
  4: { cuello: 25, ancho: 24 },
  5: { cuello: 27, ancho: 25 },
  6: { cuello: 25, ancho: 23 },
  7: { cuello: 29, ancho: 29 },
  8: { cuello: 29, ancho: 30 },
  9: { cuello: 26, ancho: 29 },
};

/**
 * Dónde va cada prenda respecto de lo más alto de la cabeza (en px del dibujo): `y` es el borde de abajo
 * de la prenda y `ancho` su ancho, a partir de las medidas de la cabeza.
 */
export function lugarPrenda(lugar: LugarRopa, cab: { cuello: number; ancho: number }, id: string): { y: number; ancho: number; origenY: number } {
  if (lugar === 'cabeza') return { y: cab.cuello * (id === 'sombrero' ? 0.42 : 0.38), ancho: cab.ancho * (id === 'sombrero' ? 1.5 : 1.12), origenY: 1 };
  if (lugar === 'cara') return { y: cab.cuello * 0.52, ancho: cab.ancho * 0.82, origenY: 0.5 };
  return { y: cab.cuello - 2, ancho: cab.ancho * (id === 'bufanda' ? 1.15 : 1.05), origenY: 0 };
}
