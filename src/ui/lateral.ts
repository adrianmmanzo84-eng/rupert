import type Phaser from 'phaser';

/**
 * Costados en pantallas alargadas (R048). El juego es 16:9 y la mayoría de los teléfonos son más alargados:
 * a los costados quedaban franjas negras (casi un 20 % del ancho). Detrás del juego se pone el mismo fondo de
 * la escena, agrandado, desenfocado y oscurecido, así la pantalla se ve llena sin mover nada del juego.
 * Cada medio segundo mira qué fondo grande muestra la escena de adelante y, si cambió, lo copia.
 */
const SIN_FONDO = new Set(['Carga', 'Instrucciones', 'Pausa']);

/**
 * Copia chica (160 px de ancho) de la imagen de un fondo, una sola vez por textura. Las imágenes del juego
 * se cargan con direcciones temporales que dejan de valer, así que se copia lo ya dibujado.
 */
const copias = new Map<string, string>();
function copia(t: Phaser.Textures.Texture): string {
  const ya = copias.get(t.key);
  if (ya !== undefined) return ya;
  let url = '';
  try {
    const fuente = t.getSourceImage() as HTMLImageElement | HTMLCanvasElement;
    const c = document.createElement('canvas');
    c.width = 160;
    c.height = Math.max(1, Math.round((160 * fuente.height) / fuente.width));
    c.getContext('2d')!.drawImage(fuente, 0, 0, c.width, c.height);
    url = c.toDataURL('image/jpeg', 0.7);
  } catch {
    url = '';
  }
  copias.set(t.key, url);
  return url;
}

export function iniciarCostados(game: Phaser.Game): void {
  const capa = document.createElement('div');
  capa.id = 'costados';
  Object.assign(capa.style, {
    position: 'fixed', inset: '-40px', zIndex: '0', pointerEvents: 'none',
    backgroundSize: 'cover', backgroundPosition: 'center', imageRendering: 'pixelated',
    filter: 'blur(10px) brightness(0.42) saturate(0.85)', transition: 'background-image 0.4s', opacity: '0',
  });
  document.body.prepend(capa);
  let actual = '';
  const mirar = () => {
    const canvas = game.canvas;
    // Solo hace falta si sobran costados.
    const sobra = canvas && canvas.getBoundingClientRect().width < window.innerWidth - 8;
    if (!sobra) {
      capa.style.opacity = '0';
      return;
    }
    const escenas = game.scene.getScenes(true).filter((s) => !SIN_FONDO.has(s.scene.key));
    const esc = escenas[escenas.length - 1] ?? game.scene.getScenes(false).find((s) => s.scene.isPaused());
    if (!esc) return;
    // El fondo: la imagen más grande de la escena (ocupa casi toda la pantalla).
    let mejor: { src: string; area: number } | null = null;
    for (const o of esc.children.list) {
      const img = o as Phaser.GameObjects.Image;
      if (img.type !== 'Image' && img.type !== 'TileSprite') continue;
      const area = img.displayWidth * img.displayHeight;
      if (area < 700 * 350 || !img.visible || !img.texture) continue;
      const src = copia(img.texture);
      if (src && (!mejor || area > mejor.area)) mejor = { src, area };
    }
    if (!mejor || mejor.src === actual) {
      // Sin fondo grande (por ejemplo, una changa con fondo dibujado por código): queda el último.
      capa.style.opacity = mejor ? '1' : capa.style.opacity;
      return;
    }
    actual = mejor.src;
    capa.style.backgroundImage = `url("${actual}")`;
    capa.style.opacity = '1';
  };
  window.setInterval(mirar, 500);
}
