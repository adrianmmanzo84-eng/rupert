import { revisarInsignias } from '../core/compras';
import { aportar, comprobarMeta, costoDePA, puedeAportarPA } from '../core/estado';
import { guardarPartida, juego, progresoMision } from '../juego';
import { enviarAporte } from './servidor';

/**
 * Aportar al fondo desde cualquier pantalla (R048): descuenta las monedas, cuenta para las misiones, lo anota
 * en el registro del barrio, revisa insignias y meta, guarda y lo manda al servidor (o queda pendiente).
 */
export function aportarAhora(pa: number): { n: number; subio: boolean; insignias: string[] } {
  const n = aportar(juego.e, pa);
  if (n <= 0) return { n: 0, subio: false, insignias: [] };
  progresoMision('aportar', n);
  juego.propios.push({ apodo: juego.apodo || 'Tú', pa: n, en: Date.now() });
  const nuevas = revisarInsignias(juego.e).map((i) => i.nombre);
  const subio = comprobarMeta(juego.e);
  if (subio) juego.subioPendiente = true;
  guardarPartida();
  void enviarAporte(n);
  return { n, subio, insignias: nuevas };
}

/** Cuántos PA se pueden aportar con las monedas ganadas en una changa (sin pasarse de lo permitido hoy). */
export function paConMonedas(monedas: number): number {
  const max = puedeAportarPA(juego.e);
  let n = 0;
  while (n < max && costoDePA(juego.e, n + 1) <= monedas) n += 1;
  return n;
}
