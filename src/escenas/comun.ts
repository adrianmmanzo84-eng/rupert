import Phaser from 'phaser';
import { COMO_SE_JUEGA, MINIJUEGOS } from '../core/minijuegos';
import { musica, sonar } from '../audio/sonido';
import { vibrar } from '../audio/vibrar';
import { anotarRecord, multiplicador, necesidadBaja, pagarMinijuego } from '../core/estado';
import { al } from '../core/textos';
import { multiplicadorCombo, ritmoDeEtapa } from '../core/minijuegos';
import { guardarPartida, juego, misionesParaCartel, progresoMision } from '../juego';
import { aportarAhora, paConMonedas } from '../red/aportes';
import { fondoDeEtapa } from '../core/lugares';
import { ALTO, ANCHO, COLOR, E, boton, caja, texto } from '../ui/ui';
import { brillo, confeti, monedasHacia, polvo, texturasFx } from '../ui/efectos';

export interface Marcador {
  puntos(n: number): void;
  tiempo(segundos: number | string): void;
}

/** Fondo oscurecido del lugar actual, marcador de puntos y tiempo, y rendimiento de Rupert. */
export function montarMinijuego(esc: Phaser.Scene, titulo: string, oscuro = 0.45, fondoDelLugar = true): Marcador {
  if (fondoDelLugar) esc.add.image(0, 0, fondoDeEtapa(juego.e.etapa)).setOrigin(0).setScale(E);
  esc.add.rectangle(0, 0, ANCHO * E, ALTO * E, 0x0b0812, oscuro).setOrigin(0);
  const g = esc.add.graphics().setDepth(40);
  caja(g, 4, 4, 150, 34, COLOR.panel);
  const pts = texto(esc, 12, 6, 'Puntos: 0', { tam: 14, color: COLOR.oro }).setDepth(41);
  const reloj = texto(esc, 12, 20, '', { tam: 11 }).setDepth(41);
  texto(esc, ANCHO - 6, 6, titulo, { tam: 12, color: COLOR.oro }).setOrigin(1, 0).setDepth(41);
  texto(esc, ANCHO - 6, 20, `Rendimiento de Rupert x${multiplicador(juego.e).toFixed(2)}`, { tam: 10, color: '#c9b9a6' }).setOrigin(1, 0).setDepth(41);
  // Pausa (R023): botón arriba al centro; también se pausa sola si la app pasa a segundo plano.
  esc.data.set('minijuego', true);
  esc.data.set('terminado', false);
  const pausa = boton(esc, 222, 6, 36, 22, 'II', () => pausar(esc), 13);
  pausa.cont.setDepth(45);
  const alOcultar = () => {
    if (document.visibilityState === 'hidden') pausar(esc);
  };
  document.addEventListener('visibilitychange', alOcultar);
  esc.events.once('shutdown', () => document.removeEventListener('visibilitychange', alOcultar));
  esc.data.set('botonPausa', pausa.cont);
  // Entrada suave a la changa, con su música (R042).
  musica('changa');
  // Cómo se juega (R046): al terminar de armarse, la changa se congela debajo de las instrucciones.
  // El aviso corto del principio ya no hace falta (lo explican las instrucciones): `arrancando` lo saltea.
  if (COMO_SE_JUEGA[esc.scene.key]) {
    esc.data.set('arrancando', true);
    esc.events.once(Phaser.Scenes.Events.CREATE, () => {
      esc.data.set('arrancando', false);
      // Sin el fundido de entrada, así la changa se ve detrás del cartel.
      esc.cameras.main.resetFX();
      esc.scene.launch('Instrucciones', { de: esc.scene.key });
      esc.scene.pause();
    });
  }
  esc.cameras.main.fadeIn(260, 11, 8, 18);
  texturasFx(esc);
  // Marcador que cuenta hasta el valor nuevo, late y se colorea según suba o baje (R028).
  let mostrado = 0;
  let objetivo = 0;
  const cuenta = { v: 0 };
  let ultimoSegundo = -1;
  return {
    puntos: (n) => {
      if (n === objetivo) return;
      const sube = n > objetivo;
      objetivo = n;
      esc.tweens.killTweensOf(cuenta);
      cuenta.v = mostrado;
      esc.tweens.add({
        targets: cuenta, v: n, duration: 380, ease: 'Cubic.easeOut',
        onUpdate: () => {
          mostrado = Math.round(cuenta.v);
          pts.setText(`Puntos: ${mostrado}`);
        },
      });
      pts.setColor(sube ? COLOR.verde : COLOR.rojo);
      esc.tweens.killTweensOf(pts);
      pts.setScale(1);
      esc.tweens.add({ targets: pts, scale: 1.18, duration: 90, yoyo: true, ease: 'Quad.easeOut', onComplete: () => pts.setColor(COLOR.oro) });
    },
    tiempo: (s) => {
      reloj.setText(typeof s === 'string' ? s : `Tiempo: ${s} s`);
      // Últimos 5 segundos: el reloj se pone rojo y late.
      if (typeof s === 'number' && s !== ultimoSegundo) {
        ultimoSegundo = s;
        if (s <= 5 && s > 0) {
          sonar('tic');
          reloj.setColor(COLOR.rojo);
          esc.tweens.add({ targets: reloj, scale: 1.25, duration: 110, yoyo: true });
        } else reloj.setColor(COLOR.tinta);
      }
    },
  };
}

/** Aviso grande al empezar, que desaparece solo. */
export function aviso(esc: Phaser.Scene, s: string, ms = 1600): void {
  if (esc.data.get('arrancando')) return;
  sonar('aviso');
  const t = texto(esc, ANCHO / 2, ALTO / 2, s, { tam: 16, alinear: 'center', ancho: 360 }).setOrigin(0.5).setDepth(60);
  t.setScale(0.6).setAlpha(0);
  esc.tweens.add({ targets: t, scale: 1, alpha: 1, duration: 260, ease: 'Back.easeOut' });
  esc.tweens.add({ targets: t, alpha: 0, y: t.y - 10 * E, delay: Math.max(0, ms - 250), duration: 250, onComplete: () => t.destroy() });
}

/** Número que sube y se desvanece. */
export function flotar(esc: Phaser.Scene, s: string, x: number, y: number, bueno: boolean, efecto = true): void {
  // Cada acierto suelta estrellitas; cada error, polvo (R028).
  if (efecto) {
    (bueno ? brillo : polvo)(esc, x * E, (y + 8) * E);
    sonar(bueno ? 'acierto' : 'error');
    vibrar(bueno ? 'suave' : 'fuerte');
  }
  const f = texto(esc, x, y, s, { tam: 14, color: bueno ? COLOR.verde : COLOR.rojo }).setOrigin(0.5).setDepth(50);
  // Aparece con un saltito, sube despacio y se desvanece al final (R028).
  f.setScale(0.5);
  esc.tweens.add({ targets: f, scale: 1, duration: 180, ease: 'Back.easeOut' });
  esc.tweens.add({ targets: f, y: f.y - 24 * E, x: f.x + Phaser.Math.Between(-4, 4) * E, duration: 900, ease: 'Cubic.easeOut' });
  esc.tweens.add({ targets: f, alpha: 0, delay: 550, duration: 350, onComplete: () => f.destroy() });
}

/**
 * Combo de aciertos seguidos (R025): `acierto()` devuelve los puntos multiplicados y avisa al subir de nivel;
 * `error()` lo corta. Se muestra arriba al centro, debajo de la pausa.
 */
export class Combo {
  private racha = 0;
  private cartel: Phaser.GameObjects.Text;

  constructor(private esc: Phaser.Scene) {
    this.cartel = texto(esc, 240, 31, '', { tam: 12, color: COLOR.oro }).setOrigin(0.5, 0).setDepth(45);
  }

  acierto(puntos: number): number {
    const antes = multiplicadorCombo(this.racha);
    this.racha += 1;
    const m = multiplicadorCombo(this.racha);
    this.cartel.setText(m > 1 ? `Combo ×${m} (${this.racha} seguidos)` : '');
    if (m > antes) {
      this.esc.tweens.add({ targets: this.cartel, scale: { from: 1.6, to: 1 }, duration: 250, ease: 'Back.easeOut' });
      this.esc.cameras.main.flash(120, 255, 210, 90, false);
      sonar('combo');
      confeti(this.esc, 240 * E, 40 * E, 14);
    }
    return Math.round(puntos * m);
  }

  error(): void {
    if (this.racha >= 3) flotar(this.esc, 'Se cortó el combo', 240, 46, false);
    this.racha = 0;
    this.cartel.setText('');
  }
}

/** Ritmo de esta changa según la etapa actual de Rupert. */
export function ritmo(): number {
  return ritmoDeEtapa(juego.e.etapa);
}

/** Pausa la changa (si sigue en juego): congela su reloj, animaciones y física, y abre la pantalla de pausa. */
export function pausar(esc: Phaser.Scene): void {
  if (esc.data.get('terminado') || !esc.scene.isActive() || esc.scene.isActive('Pausa')) return;
  esc.scene.launch('Pausa', { de: esc.scene.key });
  esc.scene.pause();
}

/** Títulos del cartel final (R032): cortos, para que entren en el cartel, y con la ironía de Rupert. */
const TITULOS_COBRO = ['¡Terminó la changa!', '¡Sobreviví a otra!', 'Changa hecha. Ufff.', 'Otro día, otra changa', '¡Y sin demandas!', '¡Sigo vivo, y cobré!', 'Cobré. Ni yo me lo creo.'];
const TITULOS_SIN_COBRO = ['Gratis. Un clásico.', 'Cero monedas. Cómo no.', 'Fue por el ejercicio.', 'Trabajé por la fama.'];

/** Paga los puntos según el cuidado de Rupert y muestra el resultado con el botón Volver. */
export function terminarMinijuego(esc: Phaser.Scene, puntos: number, detalle = ''): number {
  esc.data.set('terminado', true);
  (esc.data.get('botonPausa') as Phaser.GameObjects.Container | undefined)?.setVisible(false);
  // Un Recuerdo (R044) se juega por el récord: no paga ni cuenta para las misiones.
  const recuerdo = esc.registry.get('recuerdo') === true;
  esc.registry.remove('recuerdo');
  const factor = MINIJUEGOS.find((m) => m.escena === esc.scene.key)?.pago ?? 1;
  const pago = recuerdo ? 0 : pagarMinijuego(juego.e, puntos, factor);
  juego.e.jugadas[esc.scene.key] = (juego.e.jugadas[esc.scene.key] ?? 0) + 1;
  musica(null);
  // Récord personal (R041): se avisa solo si ya había uno, para que la primera partida no lo regale.
  const antes = anotarRecord(juego.e, esc.scene.key, puntos);
  const record = juego.e.records[esc.scene.key] ?? 0;
  guardarPartida();
  // Misiones del día (R043); las que se cumplen ahora van adentro del cartel (R048).
  misionesParaCartel.lista = [];
  if (!recuerdo) progresoMision('changa', 1, esc.scene.key);
  if (pago > 0) progresoMision('monedas', pago);
  if (antes !== null && antes > 0) progresoMision('record');
  const cumplidas = misionesParaCartel.lista;
  misionesParaCartel.lista = null;
  if (cumplidas.length) esc.game.events.emit('mision');
  // Fondo que se oscurece detrás del cartel.
  const velo = esc.add.rectangle(0, 0, ANCHO * E, ALTO * E, 0x0b0812, 0.6).setOrigin(0).setDepth(99).setInteractive().setAlpha(0);
  esc.tweens.add({ targets: velo, alpha: 1, duration: 250 });
  const capa = esc.add.container(0, 0).setDepth(100);
  const g = esc.add.graphics();
  capa.add(g);
  capa.add(texto(esc, 240, 0, pago > 0 ? al(TITULOS_COBRO) : al(TITULOS_SIN_COBRO), { tam: 16, color: COLOR.oro }).setOrigin(0.5, 0));
  const lineas = [detalle, `Puntos: ${puntos}${antes === null ? `  (récord: ${record})` : ''}`, recuerdo ? 'Recuerdo: sin monedas, pero el récord cuenta' : `Rendimiento x${multiplicador(juego.e).toFixed(2)}`, recuerdo ? '' : `Ganaste ${pago} monedas`].filter(Boolean).join('\n');
  const cuerpo = texto(esc, 240, 0, lineas, { tam: 12, alinear: 'center' }).setOrigin(0.5, 0);
  capa.add(cuerpo);
  const extra = cumplidas.slice(0, 2).map((m) => `¡Misión cumplida! ${m.texto} (+${m.premio}, cóbrala en «Misiones»)`).join('\n');
  const mis = extra ? texto(esc, 240, 0, extra, { tam: 10, color: COLOR.verde, alinear: 'center', ancho: 300 }).setOrigin(0.5, 0) : null;
  if (mis) capa.add(mis);
  // Alto del cartel según lo que trae; centrado en la pantalla.
  const alto = 24 + cuerpo.height / E + (mis ? mis.height / E + 6 : 0) + 38;
  const y0 = Math.max(30, Math.round((ALTO - alto) / 2) - 6);
  const ancho = mis ? 320 : 260;
  caja(g, 240 - ancho / 2, y0, ancho, alto, COLOR.panel);
  (capa.list[1] as Phaser.GameObjects.Text).setY((y0 + 8) * E);
  cuerpo.setY((y0 + 30) * E);
  mis?.setY((y0 + 30 + cuerpo.height / E + 4) * E);
  const yb = y0 + alto - 30;
  // Aportar lo ganado (R048): une el momento de cobrar con el objetivo del barrio.
  // R049: con hambre o sucio, primero Rupert: el botón lo dice en vez de aportar.
  const baja = recuerdo || pago <= 0 ? null : necesidadBaja(juego.e);
  const paPosibles = recuerdo || baja ? 0 : paConMonedas(pago);
  const dos = paPosibles > 0 || baja !== null;
  const volver = boton(esc, dos ? 240 - 104 : 195, yb, dos ? 80 : 90, 22, 'Volver', () => {
    esc.cameras.main.fadeOut(220, 11, 8, 18);
    esc.cameras.main.once(Phaser.Cameras.Scene2D.Events.FADE_OUT_COMPLETE, () => esc.scene.start('Hogar'));
  });
  capa.add(volver.cont);
  if (paPosibles > 0) {
    const ap = boton(esc, 240 - 18, yb, 122, 22, `Aportar +${paPosibles} PA`, () => {
      const r = aportarAhora(paPosibles);
      if (r.n <= 0) return;
      ap.activar(false);
      ap.rotulo(`¡+${r.n} PA al fondo!`);
      sonar(r.subio ? 'meta' : 'aporte');
      vibrar(r.subio ? 'logro' : 'suave');
      monedasHacia(esc, 300 * E, yb * E, 240 * E, 8 * E, 6);
      flotar(esc, r.subio ? '¡Meta del barrio cumplida!' : 'Rupert te lo agradece. El barrio también.', 240, y0 - 10, true, false);
    }, 11);
    capa.add(ap.cont);
  } else if (baja) {
    const b = boton(esc, 240 - 18, yb, 122, 22, baja === 'hambre' ? 'Primero, comer' : 'Primero, un baño', () => {}, 11);
    b.activar(false);
    capa.add(b.cont);
  }
  if (antes !== null && antes > 0) {
    const nuevo = texto(esc, 300, 60, '¡Nuevo récord!', { tam: 12, color: COLOR.verde }).setOrigin(0.5).setAngle(8).setDepth(101).setScale(0);
    esc.tweens.add({ targets: nuevo, scale: 1, duration: 400, delay: 450, ease: 'Back.easeOut' });
    esc.tweens.add({ targets: nuevo, scale: 1.12, duration: 500, yoyo: true, repeat: -1, delay: 900, ease: 'Sine.easeInOut' });
    esc.time.delayedCall(500, () => {
      brillo(esc, 300 * E, 60 * E);
      sonar('record');
      vibrar('logro');
    });
  }
  // El cartel entra con un rebote; si se ganó algo, confeti y monedas que vuelan (R028).
  capa.setScale(0.7).setAlpha(0);
  capa.setPosition(240 * E * 0.3, 130 * E * 0.3);
  esc.tweens.add({ targets: capa, scale: 1, alpha: 1, x: 0, y: 0, duration: 320, ease: 'Back.easeOut' });
  sonar('fin');
  if (pago > 0) {
    esc.time.delayedCall(250, () => {
      confeti(esc, 240 * E, 70 * E);
      monedasHacia(esc, 240 * E, 140 * E, 40 * E, 20 * E, Math.min(10, 3 + Math.floor(pago / 10)));
    });
  }
  return pago;
}
