"""Arte de la fase 3 (R045), a partir de las hojas del autor en arte/fuentes/fase3/ (fondo magenta):
cafetería (fondo y 9 estudiantes), accesorios de Rupert (frente y perfil), jardín, baúl del auto y cajas,
muebles de la casa y el ícono de los avisos de Android."""
import os
import numpy as np
from PIL import Image
from scipy import ndimage as ndi

RAIZ = os.path.join(os.path.dirname(__file__), '..', '..')
F = os.path.join(RAIZ, 'arte', 'fuentes', 'fase3')
MJ = os.path.join(RAIZ, 'public', 'assets', 'minijuegos')
OB = os.path.join(RAIZ, 'public', 'assets', 'objetos')
FO = os.path.join(RAIZ, 'public', 'assets', 'fondos')


def hoja(nombre):
    a = np.asarray(Image.open(os.path.join(F, nombre)).convert('RGB')).astype(float)
    fig = np.abs(a - a[3, 3]).sum(-1) > 150
    return a, fig


def reducir(rgb, f, escala):
    h, w = f.shape
    nw, nh = max(1, round(w * escala)), max(1, round(h * escala))
    al = np.asarray(Image.fromarray((f * 255).astype(np.uint8)).resize((nw, nh), Image.BOX)).astype(float) / 255
    c = np.asarray(Image.fromarray((rgb * f[..., None]).astype(np.uint8)).resize((nw, nh), Image.BOX)).astype(float)
    c = np.where(al[..., None] > 0, c / np.maximum(al[..., None], 1e-3), 0).clip(0, 255)
    return Image.fromarray(np.dstack([c, (al > 0.5) * 255]).astype(np.uint8), 'RGBA')


def recorte(a, fig, caja, escala, nombre, carpeta=MJ, componente=True):
    x0, y0, x1, y1 = caja
    rgb, f = a[y0:y1, x0:x1], fig[y0:y1, x0:x1].copy()
    if componente:
        lab, n = ndi.label(ndi.binary_dilation(f, iterations=6))
        f &= lab == (np.argmax(ndi.sum(f, lab, range(1, n + 1))) + 1)
    ys, xs = np.nonzero(f)
    im = reducir(rgb[ys.min():ys.max() + 1, xs.min():xs.max() + 1], f[ys.min():ys.max() + 1, xs.min():xs.max() + 1], escala)
    im.save(os.path.join(carpeta, nombre + '.png'))
    print(nombre, im.size)
    return im


# ---- Cafetería: fondo a 480×270 (mundo) y 9 estudiantes (pantalla, 0,48)
fondo = Image.open(os.path.join(F, 'cafeteria_fondo.png')).convert('RGB').resize((480, 270), Image.BOX)
fondo.save(os.path.join(FO, 'cafeteria.png'))
a, fig = hoja('estudiantes.png')
CAJAS = [[(71, 4, 459, 359), (572, 6, 960, 359), (1076, 6, 1467, 359)],
         [(66, 343, 461, 694), (572, 343, 962, 694), (1074, 343, 1468, 694)],
         [(67, 678, 455, 1024), (572, 678, 961, 1024), (1074, 678, 1463, 1024)]]
for i, fila in enumerate(CAJAS):
    for cara, caja in zip(['espera', 'contento', 'enojado'], fila):
        recorte(a, fig, caja, 0.48, f'estudiante{i}_{cara}')

# ---- Accesorios de Rupert: unos 64 px de ancho (el juego los ajusta a la cabeza de cada etapa)
a, fig = hoja('accesorios.png')
ACC = [('gorro_f', (36, 64, 324, 304)), ('gorro_p', (385, 64, 653, 317)), ('sombrero_f', (742, 83, 1078, 301)), ('sombrero_p', (1102, 83, 1432, 301)),
       ('gorra_f', (48, 415, 313, 651)), ('gorra_p', (370, 423, 700, 632)), ('bufanda_f', (773, 415, 1033, 712)), ('bufanda_p', (1118, 416, 1391, 712)),
       ('panuelo_f', (47, 806, 305, 1030)), ('panuelo_p', (386, 806, 661, 1038)), ('anteojos_f', (756, 844, 1062, 963)), ('anteojos_p', (1126, 845, 1391, 963))]
for n, caja in ACC:
    recorte(a, fig, caja, 0.25, f'acc_{n}', OB, componente=n.startswith('anteojos') is False)

# ---- Jardín (pantalla): las plantas a la misma escala, para que crezcan de verdad
a, fig = hoja('jardin.png')
for n, caja, e in [('cantero', (17, 194, 501, 399), 0.22), ('brote', (622, 228, 805, 387), 0.2), ('planta_media', (980, 163, 1245, 392), 0.2),
                   ('planta_grande', (1378, 18, 1728, 405), 0.2), ('flor_jardin', (110, 552, 343, 802), 0.2), ('yuyo', (496, 552, 804, 841), 0.2),
                   ('regadera', (910, 506, 1329, 828), 0.15)]:
    recorte(a, fig, caja, e, n)

# ---- Baúl del auto y cajas. El hueco del baúl mide 220×88 px de mundo (10×4 casillas de 22).
a, fig = hoja('baul_cajas.png')
x0, y0, x1, y1 = 338, 5, 1186, 720
rgb, f = a[y0:y1, x0:x1], fig[y0:y1, x0:x1].copy()
oscuro = (rgb.sum(-1) < 170) & f
lab, n = ndi.label(oscuro)
hueco = lab == (np.argmax(ndi.sum(oscuro, lab, range(1, n + 1))) + 1)
hy, hx = np.nonzero(hueco)
ESC_AUTO = (220 / (hx.max() - hx.min())) * 2  # a pantalla
auto = reducir(rgb, f, ESC_AUTO)
auto.save(os.path.join(MJ, 'baul.png'))
print('baul', auto.size, 'hueco (pantalla):', round(hx.min() * ESC_AUTO), round(hy.min() * ESC_AUTO), round(hx.max() * ESC_AUTO), round(hy.max() * ESC_AUTO))
for nom, caja in [('caja_chica', (104, 829, 283, 1008)), ('caja_alta', (369, 737, 542, 1019)), ('caja_media', (622, 801, 926, 1010)), ('caja_grande', (1005, 759, 1446, 1012))]:
    recorte(a, fig, caja, 0.3, nom)

# ---- Muebles de la casa (objetos): el juego los escala a su alto real
a, fig = hoja('muebles.png')
for nom, caja in [('sillon', (2, 114, 510, 430)), ('cama', (569, 50, 967, 482)), ('alfombra', (1026, 162, 1531, 412)),
                  ('cuadro', (61, 564, 451, 933)), ('estanteria', (537, 580, 999, 957)), ('perro', (1140, 583, 1450, 940))]:
    recorte(a, fig, caja, 0.4, nom, OB)

# ---- Ícono de los avisos (Android): silueta blanca sobre transparente, en cada densidad
ic = np.asarray(Image.open(os.path.join(F, 'icono_aviso.png')).convert('RGBA'))
al = ic[..., 3] > 128
ys, xs = np.nonzero(al)
lado = max(ys.max() - ys.min(), xs.max() - xs.min()) + 40
cy, cx = (ys.min() + ys.max()) // 2, (xs.min() + xs.max()) // 2
cuadro = np.zeros((lado, lado), np.uint8)
sub = al[max(0, cy - lado // 2):cy + lado // 2, max(0, cx - lado // 2):cx + lado // 2]
cuadro[:sub.shape[0], :sub.shape[1]] = sub * 255
base = Image.fromarray(cuadro)
RES = os.path.join(RAIZ, 'android', 'app', 'src', 'main', 'res')
for dens, px in [('mdpi', 24), ('hdpi', 36), ('xhdpi', 48), ('xxhdpi', 72), ('xxxhdpi', 96)]:
    d = os.path.join(RES, f'drawable-{dens}')
    os.makedirs(d, exist_ok=True)
    m = np.asarray(base.resize((px, px), Image.LANCZOS))
    out = np.dstack([np.full_like(m, 255)] * 3 + [m])
    Image.fromarray(out, 'RGBA').save(os.path.join(d, 'ic_stat_rupert.png'))
print('icono listo')
