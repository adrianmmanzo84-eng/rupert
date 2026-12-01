import Phaser from 'phaser';
import { sonar } from '../audio/sonido';
import { CAPACIDAD_BANDEJA, MENU_CAFETERIA, type Plato, pacienciaMesa, pedidoCafeteria, pedidoCorrecto, puntosEntrega } from '../core/cafeteria';
import { COLOR, E, boton, caja, texto } from '../ui/ui';
import { brillo, monedasHacia, polvo, rebote } from '../ui/efectos';
import { Combo, type Marcador, aviso, flotar, montarMinijuego, ritmo, terminarMinijuego } from './comun';

const DURACION = 60_000;
const MESAS = [104, 240, 376];
/** Base del pupitre de cada estudiante (px del mundo). */
const Y_MESA = 186;
/** Alto del dibujo de estudiante con su pupitre (px del mundo). */
const ALTO_EST = 81;
const NOMBRES: Record<Plato, string> = { cafe: 'Café', sandwich: 'Sándwich', manzana: 'Manzana', sopa: 'Sopa' };

interface Mesa {
  x: number;
  pedido: Plato[];
  paciencia: number;
  total: number;
  cliente: Phaser.GameObjects.Image | null;
  /** Cuál de los tres estudiantes está sentado. */
  quien: number;
  /** Hasta cuándo muestra otra cara (contento o enojado) antes de volver a esperar. */
  caraHasta: number;
  globo: Phaser.GameObjects.Container | null;
  barra: Phaser.GameObjects.Graphics;
  /** Momento (ms del reloj) en que llega el próximo cliente si la mesa está vacía. */
  llega: number;
}

/**
 * Turno en la cafetería del instituto (R044, etapas 7 a 9): tres mesas piden de 1 a 3 cosas. Se tocan los
 * platos del mostrador para cargar la bandeja (hasta 3) y después la mesa para servir. Si la bandeja no es
 * exactamente el pedido, el cliente se queja y se vacía la bandeja. Si se le acaba la paciencia, se va.
 * Arte del autor (R045): la cafetería y tres estudiantes con su pupitre, cada uno con tres caras; el mostrador se dibuja por código.
 */
export class Cafeteria extends Phaser.Scene {
  private puntos = 0;
  private atendidos = 0;
  private reloj = 0;
  private fin = 0;
  private terminado = false;
  private marcador!: Marcador;
  private combo!: Combo;
  private mesas: Mesa[] = [];
  private bandeja: Plato[] = [];
  private capaBandeja!: Phaser.GameObjects.Container;

  constructor() {
    super('Cafeteria');
  }

  create(): void {
    this.puntos = 0;
    this.atendidos = 0;
    this.reloj = 0;
    this.terminado = false;
    this.bandeja = [];
    this.fin = DURACION + 1500;
    this.marcador = montarMinijuego(this, 'Turno en la cafetería', 0.15, false);
    // La cafetería del instituto (dibujo del autor, R045).
    this.add.image(0, 0, 'cafeteria').setOrigin(0).setScale(E).setDepth(-5);
    this.combo = new Combo(this);
    this.dibujarSalon();
    this.mesas = MESAS.map((x, i) => ({ x, pedido: [], paciencia: 0, total: 1, cliente: null, globo: null, barra: this.add.graphics().setDepth(22), llega: 1200 + i * 1400, quien: i, caraHasta: 0 }));
    this.capaBandeja = this.add.container(0, 0).setDepth(30);
    this.dibujarBandeja();
    aviso(this, 'Toca los platos para cargar la bandeja\ny después la mesa que los pidió.', 2200);
  }

  private dibujarSalon(): void {
    for (const x of MESAS) {
      // Zona que se toca para servir: el estudiante con su pupitre.
      const z = this.add.zone(x * E, (Y_MESA - ALTO_EST / 2) * E, 100 * E, (ALTO_EST + 30) * E).setInteractive();
      z.on('pointerdown', () => this.servir(MESAS.indexOf(x)));
    }
    // Mostrador abajo, con un botón por plato.
    const m = this.add.graphics().setDepth(20);
    caja(m, 8, 196, 464, 66, COLOR.panel);
    texto(this, 16, 199, 'Mostrador', { tam: 10, color: '#c9b9a6' }).setDepth(21);
    MENU_CAFETERIA.forEach((p, i) => {
      const x = 20 + i * 56;
      const b = this.add.zone((x + 25) * E, 236 * E, 52 * E, 40 * E).setInteractive().setDepth(22);
      const fondo = this.add.graphics().setDepth(21);
      fondo.fillStyle(0x3a2f48, 1).fillRoundedRect(x * E, 214 * E, 50 * E, 44 * E, 4 * E);
      const ic = this.add.image((x + 25) * E, 232 * E, p).setDepth(22);
      ic.setScale((24 * E) / Math.max(ic.width, ic.height));
      texto(this, x + 25, 246, NOMBRES[p], { tam: 9 }).setOrigin(0.5, 0).setDepth(22);
      b.on('pointerdown', () => this.cargar(p, ic));
    });
    boton(this, 406, 226, 58, 20, 'Vaciar', () => this.vaciar(), 10).cont.setDepth(31);
  }

  private dibujarBandeja(): void {
    const c = this.capaBandeja;
    c.removeAll(true);
    const g = this.add.graphics();
    // Bandeja más grande (R046): lo cargado se ve del mismo tamaño que en el mostrador.
    g.fillStyle(0xb8bcc4, 1).fillEllipse(330 * E, 238 * E, 134 * E, 40 * E);
    g.fillStyle(0x9097a2, 1).fillEllipse(330 * E, 240 * E, 124 * E, 32 * E);
    c.add(g);
    c.add(texto(this, 330, 199, `Bandeja ${this.bandeja.length}/${CAPACIDAD_BANDEJA}`, { tam: 10, color: '#c9b9a6' }).setOrigin(0.5, 0));
    this.bandeja.forEach((p, i) => {
      const ic = this.add.image((292 + i * 38) * E, 234 * E, p);
      ic.setScale((30 * E) / Math.max(ic.width, ic.height));
      c.add(ic);
      if (i === this.bandeja.length - 1) rebote(this, ic, 1.15, 70);
    });
  }

  private cargar(p: Plato, ic: Phaser.GameObjects.Image): void {
    if (this.terminado) return;
    if (this.bandeja.length >= CAPACIDAD_BANDEJA) {
      flotar(this, 'La bandeja está llena', 330, 196, false, false);
      sonar('error');
      return;
    }
    this.bandeja.push(p);
    sonar('pop');
    rebote(this, ic, 1.25, 80);
    this.dibujarBandeja();
  }

  private vaciar(): void {
    if (!this.bandeja.length) return;
    this.bandeja = [];
    sonar('caer');
    this.dibujarBandeja();
  }

  private llegaCliente(mesa: Mesa): void {
    mesa.pedido = pedidoCafeteria(this.atendidos);
    mesa.total = pacienciaMesa(mesa.pedido, ritmo());
    mesa.paciencia = mesa.total;
    // Uno de los tres estudiantes (que no esté en otra mesa), con su pupitre.
    const ocupados = this.mesas.filter((m) => m.cliente).map((m) => m.quien);
    const libres = [0, 1, 2].filter((q) => !ocupados.includes(q));
    mesa.quien = libres[Math.floor(Math.random() * libres.length)] ?? 0;
    const s = this.add.image(mesa.x * E, Y_MESA * E, `estudiante${mesa.quien}_espera`).setOrigin(0.5, 1).setDepth(4).setAlpha(0);
    this.tweens.add({ targets: s, alpha: 1, duration: 250 });
    mesa.cliente = s;
    mesa.caraHasta = 0;
    // Globo con el pedido.
    const g = this.add.container(mesa.x * E, (Y_MESA - ALTO_EST - 16) * E).setDepth(23);
    const fondo = this.add.graphics();
    const w = 14 + mesa.pedido.length * 26;
    fondo.fillStyle(0xf3ead8, 1).fillRoundedRect((-w / 2) * E, -16 * E, w * E, 32 * E, 6 * E);
    fondo.fillTriangle(-4 * E, 16 * E, 4 * E, 16 * E, 0, 22 * E);
    g.add(fondo);
    mesa.pedido.forEach((p, i) => {
      const ic = this.add.image((-w / 2 + 20 + i * 26) * E, 0, p);
      ic.setScale((22 * E) / Math.max(ic.width, ic.height));
      g.add(ic);
    });
    g.setScale(0);
    this.tweens.add({ targets: g, scale: 1, duration: 220, ease: 'Back.easeOut' });
    mesa.globo = g;
    sonar('aviso');
  }

  /** Cambia la cara del estudiante por un rato (o la deja fija si `ms` es 0). */
  private cara(mesa: Mesa, cara: 'espera' | 'contento' | 'enojado', ms = 0): void {
    mesa.cliente?.setTexture(`estudiante${mesa.quien}_${cara}`);
    mesa.caraHasta = ms ? this.reloj + ms : 0;
  }

  private irse(mesa: Mesa, contento: boolean): void {
    const s = mesa.cliente;
    if (s) {
      s.setTexture(`estudiante${mesa.quien}_${contento ? 'contento' : 'enojado'}`);
      this.tweens.add({ targets: s, alpha: 0, y: s.y + 6 * E, duration: 380, delay: contento ? 380 : 250, onComplete: () => s.destroy() });
    }
    mesa.globo?.destroy();
    mesa.cliente = null;
    mesa.globo = null;
    mesa.pedido = [];
    mesa.barra.clear();
    mesa.llega = this.reloj + 900 + Math.random() * 1400;
  }

  private servir(i: number): void {
    const mesa = this.mesas[i];
    if (this.terminado || !mesa.pedido.length || !this.bandeja.length) return;
    if (pedidoCorrecto(this.bandeja, mesa.pedido)) {
      const pts = this.combo.acierto(puntosEntrega(mesa.pedido, mesa.paciencia / mesa.total));
      this.puntos += pts;
      this.atendidos += 1;
      this.marcador.puntos(this.puntos);
      flotar(this, `+${pts}`, mesa.x, Y_MESA - ALTO_EST - 20, true);
      brillo(this, mesa.x * E, (Y_MESA - 50) * E);
      monedasHacia(this, mesa.x * E, (Y_MESA - 50) * E, 40 * E, 20 * E, 3);
      this.bandeja = [];
      this.dibujarBandeja();
      this.irse(mesa, true);
    } else {
      this.combo.error();
      flotar(this, al(['¡Esto no pedí!', '¿Y mi café?', 'Le falta algo...', 'Esto es de otra mesa']), mesa.x, Y_MESA - ALTO_EST - 20, false);
      polvo(this, mesa.x * E, (Y_MESA - 40) * E);
      this.cara(mesa, 'enojado', 900);
      mesa.paciencia = Math.max(0.5, mesa.paciencia - mesa.total * 0.3);
      this.bandeja = [];
      this.dibujarBandeja();
    }
  }

  override update(_t: number, dt: number): void {
    if (this.terminado) return;
    this.reloj += dt;
    for (const mesa of this.mesas) {
      if (!mesa.pedido.length) {
        if (this.reloj >= mesa.llega) this.llegaCliente(mesa);
        continue;
      }
      mesa.paciencia -= dt / 1000;
      const f = Math.max(0, mesa.paciencia / mesa.total);
      const b = mesa.barra;
      b.clear();
      const yb = Y_MESA - ALTO_EST - 36;
      b.fillStyle(0x000000, 0.6).fillRect((mesa.x - 26) * E, yb * E, 52 * E, 5 * E);
      b.fillStyle(f > 0.5 ? 0x7fd16b : f > 0.25 ? 0xffc24b : 0xff6b5b, 1).fillRect((mesa.x - 25) * E, (yb + 1) * E, 50 * f * E, 3 * E);
      // La cara acompaña la espera: se enoja cuando le queda poca paciencia.
      if (!mesa.caraHasta || this.reloj >= mesa.caraHasta) {
        const quiere = f < 0.35 ? 'enojado' : 'espera';
        if (mesa.cliente && !mesa.cliente.texture.key.endsWith(quiere)) this.cara(mesa, quiere);
        else mesa.caraHasta = 0;
      }
      if (mesa.paciencia <= 0) {
        this.combo.error();
        this.puntos = Math.max(0, this.puntos - 3);
        this.marcador.puntos(this.puntos);
        flotar(this, 'Se fue sin comer', mesa.x, Y_MESA - ALTO_EST - 20, false);
        this.irse(mesa, false);
      }
    }
    const resta = Math.max(0, this.fin - this.reloj);
    this.marcador.tiempo(Math.ceil(resta / 1000));
    if (resta <= 0) {
      this.terminado = true;
      terminarMinijuego(this, this.puntos, `Atendiste ${this.atendidos} ${this.atendidos === 1 ? 'mesa' : 'mesas'}`);
    }
  }
}

function al<T>(l: T[]): T {
  return l[Math.floor(Math.random() * l.length)];
}
