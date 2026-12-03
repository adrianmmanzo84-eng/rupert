import Phaser from 'phaser';
import { COMO_SE_JUEGA, MINIJUEGOS } from '../core/minijuegos';
import { juego } from '../juego';
import { sonar } from '../audio/sonido';
import { ALTO, ANCHO, COLOR, E, boton, caja, texto } from '../ui/ui';

/**
 * Cómo se juega (R046): se abre encima de cada changa al empezar, con la changa congelada (reloj, animaciones,
 * todo), y la retoma al tocar «¡A jugar!».
 */
export class Instrucciones extends Phaser.Scene {
  private de = '';
  private listo = false;

  constructor() {
    super('Instrucciones');
  }

  init(datos: { de: string }): void {
    this.de = datos.de;
    this.listo = false;
  }

  create(): void {
    const pasos = COMO_SE_JUEGA[this.de] ?? [];
    const m = MINIJUEGOS.find((x) => x.escena === this.de);
    this.add.rectangle(0, 0, ANCHO * E, ALTO * E, 0x0b0812, 0.6).setOrigin(0).setInteractive().on('pointerdown', () => this.jugar());
    const w = 380;
    const x = (ANCHO - w) / 2;
    // Cada paso puede ocupar una o dos líneas: se mide antes de dibujar la caja.
    const lineas = pasos.map((p, i) => texto(this, x + 30, 0, p, { tam: 11, ancho: w - 46 }).setData('n', i));
    const altos = lineas.map((l) => l.height / E + 6);
    // Al pie, la descripción de la changa con el chiste de Rupert (R048).
    const pie = m ? texto(this, ANCHO / 2, 0, `«${m.descripcion}»`, { tam: 10, ancho: w - 40, alinear: 'center', color: '#c9b9a6' }).setOrigin(0.5, 0).setDepth(3) : null;
    const altoPie = pie ? pie.height / E + 6 : 0;
    const h = 64 + altos.reduce((s, a) => s + a, 0) + altoPie + 36;
    const y = Math.max(6, (ALTO - h) / 2);
    const g = this.add.graphics().setDepth(1);
    caja(g, x, y, w, h, COLOR.panel);
    // Los textos se crearon antes que la caja (para medirlos): van por encima.
    for (const l of lineas) l.setDepth(3);
    texto(this, ANCHO / 2, y + 8, m?.nombre ?? 'Changa', { tam: 16, color: COLOR.oro }).setOrigin(0.5, 0).setDepth(3);
    const record = juego.e.records[this.de];
    texto(this, ANCHO / 2, y + 28, record ? `Cómo se juega · tu récord: ${record}` : 'Cómo se juega', { tam: 10, color: '#c9b9a6' }).setOrigin(0.5, 0).setDepth(3);
    let yy = y + 46;
    lineas.forEach((l, i) => {
      // Número del paso en un circulito.
      g.fillStyle(0xd9a55b, 1).fillCircle((x + 18) * E, (yy + 7) * E, 6 * E);
      texto(this, x + 18, yy + 1, String(i + 1), { tam: 10, color: '#1b1424' }).setOrigin(0.5, 0).setDepth(3);
      l.setY(yy * E);
      yy += altos[i];
    });
    pie?.setY((yy + 2) * E);
    boton(this, ANCHO / 2 - 60, y + h - 30, 120, 24, '¡A jugar!', () => this.jugar(), 14).cont.setDepth(3);
    this.input.keyboard?.once('keydown-ENTER', () => this.jugar());
    this.input.keyboard?.once('keydown-SPACE', () => this.jugar());
    // Un momento antes de aceptar toques, para que el mismo toque que abrió la changa no la arranque de golpe.
    this.time.delayedCall(350, () => (this.listo = true));
  }

  private jugar(): void {
    if (!this.listo) return;
    this.listo = false;
    sonar('toque');
    this.scene.resume(this.de);
    this.scene.stop();
  }
}
