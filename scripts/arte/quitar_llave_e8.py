"""Quita la llave de auto que Rupert sostiene en las hojas de la etapa 8 (R050).

Busca en cada cuadro el brillo blanco de la llave (debajo de la cabeza), arma la zona de la llave alrededor
y la rellena mezclando, fila por fila, los colores de la campera que quedan a cada lado.
Uso: python3 scripts/arte/quitar_llave_e8.py [carpeta_salida]  (por defecto, pisa public/assets/rupert)
"""
import colorsys, json, sys
from pathlib import Path
from PIL import Image

RAIZ = Path(__file__).resolve().parents[2] / 'public/assets/rupert'
SALIDA = Path(sys.argv[1]) if len(sys.argv) > 1 else RAIZ
ANIM = json.loads((RAIZ / 'anim.json').read_text())

def hsv(p):
    r, g, b, a = p
    return colorsys.rgb_to_hsv(r / 255, g / 255, b / 255)

def es_blanco(p):
    h, s, v = hsv(p)
    return p[3] > 128 and s < 0.16 and v > 0.82

def es_piel(p):
    h, s, v = hsv(p)
    return p[3] > 128 and 0.03 < h < 0.13 and s > 0.35 and v > 0.55

def es_gris(p):
    h, s, v = hsv(p)
    return p[3] >= 128 and s < 0.25 and v > 0.25


def es_oscuro(p):
    h, s, v = hsv(p)
    return p[3] >= 128 and v < 0.35 and (s < 0.45 or v < 0.15)


def es_cuerpo_llave(p):
    h, s, v = hsv(p)
    return p[3] >= 128 and 0.12 < h < 0.32 and s < 0.5 and v < 0.6


def es_negro(p):
    return p[3] >= 128 and max(p[:3]) < 60


CONTORNO = (26, 18, 20, 255)


FRENTE = False


def limpiar(cuadro, nombre):
    w, h = cuadro.size
    px = cuadro.load()
    # 1) El brillo blanco de la llave, por debajo de la cara (los ojos también son blancos).
    blancos = [(x, y) for y in range(int(h * 0.36), int(h * 0.8)) for x in range(w) if es_blanco(px[x, y])]
    if not blancos:
        return 0
    grupos = []
    for b in blancos:
        for g in grupos:
            if any(abs(b[0] - c[0]) <= 3 and abs(b[1] - c[1]) <= 4 for c in g):
                g.append(b); break
        else:
            grupos.append([b])
    # El brillo de la llave está rodeado del cuerpo oscuro de la llave; el de la camisa, no.
    def oscuros(g):
        n = 0
        for x0, y0 in g:
            for dx in range(-2, 3):
                for dy in range(-2, 3):
                    x, y = x0 + dx, y0 + dy
                    if 0 <= x < w and 0 <= y < h and (es_oscuro(px[x, y]) or (es_gris(px[x, y]) and hsv(px[x, y])[1] < 0.15 and hsv(px[x, y])[2] < 0.8)):
                        n += 1
        return n / len(g)
    # Todos los brillos de la llave (a veces el brillo viene partido en dos o tres pedazos).
    buenos = [g for g in grupos if oscuros(g) >= 1.5]
    if not buenos:
        return 0
    g = [b for gg in buenos for b in gg]
    cx = round(sum(x for x, _ in g) / len(g))
    ya, yb = min(y for _, y in g), max(y for _, y in g)
    # 2) La llave: grises y blancos cerca del brillo, más su contorno negro. Creciendo desde el brillo.
    X0, X1, Y0, Y1 = max(0, cx - 6), min(w - 1, cx + 6), max(0, ya - 8), min(h - 1, yb + 10)
    llave = set(g)
    pila = list(g)
    while pila:
        x, y = pila.pop()
        for dx, dy in ((1, 0), (-1, 0), (0, 1), (0, -1), (1, 1), (-1, 1), (1, -1), (-1, -1)):
            nx, ny = x + dx, y + dy
            if not (X0 <= nx <= X1 and Y0 <= ny <= Y1) or (nx, ny) in llave:
                continue
            if es_gris(px[nx, ny]) or es_oscuro(px[nx, ny]) or es_cuerpo_llave(px[nx, ny]):
                llave.add((nx, ny)); pila.append((nx, ny))
    # El contorno negro pegado a la llave también es llave.
    for x, y in list(llave):
        for dx, dy in ((1, 0), (-1, 0), (0, 1), (0, -1)):
            nx, ny = x + dx, y + dy
            if X0 <= nx <= X1 and Y0 <= ny <= Y1 and es_negro(px[nx, ny]):
                llave.add((nx, ny))
    llave = {(x, y) for x, y in llave if not es_piel(px[x, y])}
    # 3) Relleno fila por fila con lo que hay a los costados. Si un lado es aire, la llave sobresalía del cuerpo:
    #    lo de afuera del borde del cuerpo (tomado de las filas de arriba y abajo) queda transparente.
    filas = {}
    for x, y in llave:
        filas.setdefault(y, []).append(x)
    def borde(y, lado):
        for d in range(1, 8):
            for yy in (y - d, y + d):
                if 0 <= yy < h and yy not in filas:
                    xs = [x for x in range(X0 - 2, X1 + 3) if 0 <= x < w and px[x, yy][3] >= 128]
                    if xs:
                        return min(xs) if lado < 0 else max(xs)
        return None
    original = cuadro.copy().load()
    # Eje del cuerpo (vistas de frente): el centro de la camisa clara, a la altura de la llave.
    def es_camisa(p):
        hh, ss, vv = hsv(p)
        return p[3] >= 128 and 0.08 < hh < 0.18 and 0.12 < ss < 0.5 and vv > 0.7
    cam = [x for y in range(max(0, ya - 12), min(h, yb + 4)) for x in range(w) if es_camisa(px[x, y]) and abs(x - cx) > 3]
    eje = sum(cam) / len(cam) if (FRENTE and cam) else None
    for y, xs in filas.items():
        xs.sort()
        tramos = []
        for x in xs:
            if tramos and x == tramos[-1][1] + 1:
                tramos[-1][1] = x
            else:
                tramos.append([x, x])
        for a0, a1 in tramos:
            ia, ib = a0 - 1, a1 + 1
            pa = original[ia, y] if ia >= 0 else (0, 0, 0, 0)
            pb = original[ib, y] if ib < w else (0, 0, 0, 0)
            aire_a, aire_b = pa[3] < 128, pb[3] < 128
            if aire_a and aire_b:
                for x in range(a0, a1 + 1):
                    px[x, y] = (0, 0, 0, 0)
                continue
            lim_a = lim_b = None
            if aire_a:
                lim_a = borde(y, -1); pa = pb
            if aire_b:
                lim_b = borde(y, 1); pb = pa
            # De frente se copia el lado opuesto del cuerpo, en espejo; si no, se mezclan los colores de los costados.
            largo = a1 - a0 + 1
            for x in range(a0, a1 + 1):
                if lim_a is not None and x < lim_a or lim_b is not None and x > lim_b:
                    px[x, y] = (0, 0, 0, 0)
                    continue
                if x == lim_a or x == lim_b:
                    px[x, y] = CONTORNO
                    continue
                fuente = None
                if eje is not None:
                    mx = round(2 * eje - x)
                    if 0 <= mx < w and (mx, y) not in llave and original[mx, y][3] >= 128:
                        fuente = original[mx, y]
                if fuente is None:
                    t = (x - ia) / max(1, ib - ia)
                    fuente = tuple(round(pa[k] * (1 - t) + pb[k] * t) for k in range(3)) + (255,)
                px[x, y] = fuente
    if eje is None:
        # Sin espejo: se rellena desde todos los vecinos hacia adentro (más parejo que mezclar por filas).
        faltan = {(x, y) for x, y in llave if px[x, y][3] >= 128 and px[x, y] != CONTORNO}
        conocido = lambda x, y: 0 <= x < w and 0 <= y < h and (x, y) not in faltan and px[x, y][3] >= 128
        for _ in range(30):
            if not faltan:
                break
            listos = {}
            for x, y in faltan:
                vs = [px[x + dx, y + dy] for dx, dy in ((1, 0), (-1, 0), (0, 1), (0, -1)) if conocido(x + dx, y + dy)]
                if vs:
                    listos[(x, y)] = tuple(round(sum(v[k] for v in vs) / len(vs)) for k in range(3)) + (255,)
            if not listos:
                break
            for (x, y), c in listos.items():
                px[x, y] = c
            faltan -= set(listos)
    # Restos sueltos de la llave en el aire (la cadenita): píxeles con 3 o 4 lados de aire, dentro de la zona.
    for _ in range(4):
        sacar = []
        for y in range(Y0, Y1 + 1):
            for x in range(X0 - 2, X1 + 3):
                if not (0 <= x < w) or px[x, y][3] < 128 or es_piel(px[x, y]):
                    continue
                aire = sum(1 for dx, dy in ((1, 0), (-1, 0), (0, 1), (0, -1))
                           if not (0 <= x + dx < w and 0 <= y + dy < h) or px[x + dx, y + dy][3] < 128)
                if aire >= 3:
                    sacar.append((x, y))
        for x, y in sacar:
            px[x, y] = (0, 0, 0, 0)
    return len(llave)


# Solo las poses en que la tiene en la mano; en comer, lavarse, festejar y agacharse cuelga del cinturón.
EN_LA_MANO = ('e8_quieto_frente', 'e8_quieto_34', 'e8_caminar_frente', 'e8_caminar_perfil', 'e8_hablar', 'e8_triste')

for nombre, d in ANIM.items():
    if nombre not in EN_LA_MANO:
        continue
    FRENTE = nombre not in ('e8_quieto_34', 'e8_caminar_perfil', 'e8_usar')
    hoja = Image.open(RAIZ / f'{nombre}.png').convert('RGBA')
    total = 0
    for i in range(d['n']):
        caja = (i * d['w'], 0, (i + 1) * d['w'], d['h'])
        c = hoja.crop(caja)
        total += limpiar(c, nombre)
        hoja.paste(c, caja)
    hoja.save(SALIDA / f'{nombre}.png')
    print(nombre, total, 'px')
