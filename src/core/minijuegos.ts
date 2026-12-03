/**
 * Catálogo de minijuegos ("changas"). Cada uno pertenece a un lugar de vida de Rupert y solo se juega
 * en las etapas indicadas: al mudarse, cambian las changas disponibles.
 */

export type LugarVida = 'callejon' | 'plaza' | 'ciudad' | 'pieza' | 'instituto' | 'taller' | 'casa';

export interface Minijuego {
  id: string;
  nombre: string;
  descripcion: string;
  lugar: LugarVida;
  /** Primera y última etapa (incluidas) en que está disponible. */
  desde: number;
  hasta: number;
  /** Escena de Phaser; si falta, todavía no está programado. */
  escena?: string;
  /** Solo los domingos, en cualquier etapa del rango (R044). */
  domingo?: boolean;
  /** Se juega una sola vez como parte de la historia; después queda en Recuerdos (R044). */
  unaVez?: boolean;
  /** Monedas por punto (1 si falta), para que todas paguen parecido por minuto (R048). */
  pago?: number;
  /** Dibujo del panel de changas (R049). */
  icono?: string;
}

/** Lo que el catálogo necesita saber además de la etapa: si hoy es domingo y qué changas ya se jugaron. */
export interface ContextoChangas {
  domingo?: boolean;
  jugadas?: Record<string, number>;
}

export const LUGARES: Record<LugarVida, string> = {
  callejon: 'Callejón',
  plaza: 'Plaza',
  ciudad: 'Ciudad',
  pieza: 'Pieza alquilada',
  instituto: 'Instituto',
  taller: 'Taller',
  casa: 'Casa propia',
};

/** Lugar de vida de Rupert según la etapa (coincide con los escenarios del documento de concepto). */
export function lugarDeEtapa(etapa: number): LugarVida {
  if (etapa <= 2) return 'callejon';
  if (etapa <= 4) return 'plaza';
  if (etapa === 5) return 'ciudad';
  if (etapa === 6) return 'pieza';
  if (etapa === 7) return 'instituto';
  if (etapa === 8) return 'taller';
  return 'casa';
}

export const MINIJUEGOS: Minijuego[] = [
  { id: 'basura', nombre: 'Buscar en la basura', descripcion: 'Atrapa lo que sirve y esquiva lo que no. Mi especialidad.', lugar: 'callejon', desde: 0, hasta: 2, escena: 'Basura', icono: 'lata', pago: 0.85 },
  { id: 'reciclaje', nombre: 'Juntar para reciclar', descripcion: 'Separa cada cosa en su tacho. La vida no tiene tachos, pero esto sí.', lugar: 'callejon', desde: 0, hasta: 4, escena: 'Reciclaje', icono: 'botella_plastico' },
  { id: 'collares', nombre: 'Collares de chapitas', descripcion: 'Arma el collar que pide el cliente y véndelo. Alta joyería de chapitas.', lugar: 'callejon', desde: 0, hasta: 3, escena: 'Collares', icono: 'chapa_roja_estrella' },
  { id: 'ratones', nombre: 'Carrera del domingo', descripcion: 'La carrera de ratones del barrio, solo los domingos. Se apuesta queso, nunca plata.', lugar: 'callejon', desde: 0, hasta: 9, escena: 'Ratones', icono: 'raton0_0', domingo: true },
  { id: 'platos', nombre: 'Lavar platos en el bar', descripcion: 'Friega rápido antes de que se apilen. Con jabón y desesperación.', lugar: 'callejon', desde: 1, hasta: 3, escena: 'Platos', icono: 'plato_sucio' },
  { id: 'volantes', nombre: 'Repartir volantes', descripcion: 'Entrega volantes a quien pasa. Casi nadie los quiere; yo, tampoco.', lugar: 'plaza', desde: 3, hasta: 4, escena: 'Volantes', icono: 'volantes' },
  { id: 'arreglos', nombre: 'Changas de arreglos', descripcion: 'Repara cosas del barrio con las herramientas justas. O casi justas, y mucha fe.', lugar: 'plaza', desde: 3, hasta: 5, escena: 'Arreglos', icono: 'herr_martillo' },
  { id: 'entrevista', nombre: 'Entrevista de trabajo', descripcion: 'Una sola vez, como en la vida. Elige bien: yo solo sé decir “soy puntual”.', lugar: 'plaza', desde: 4, hasta: 9, escena: 'Entrevista', icono: 'reloj', unaVez: true },
  { id: 'reparto', nombre: 'Reparto en bici', descripcion: 'Salta los obstáculos y entrega los pedidos. La bici tiene frenos. A veces.', lugar: 'ciudad', desde: 5, hasta: 9, escena: 'Reparto', icono: 'bici_ok' },
  { id: 'cocina', nombre: 'Cocinar recetas', descripcion: 'Sigue la receta con el hornillo. Hasta hoy, nada explotó.', lugar: 'pieza', desde: 6, hasta: 9, escena: 'Cocina', icono: 'olla' },
  { id: 'examenes', nombre: 'Exámenes de ingenio', descripcion: 'Acertijos contra reloj. El único reloj que me importa es el del estómago.', lugar: 'instituto', desde: 7, hasta: 9, escena: 'Examenes', icono: 'libro' },
  { id: 'almacen', nombre: 'Reponer el almacén', descripcion: 'Tres en línea: ordena el estante. Con 4, 5 o una cruz nacen ofertas especiales, y las buenas jugadas regalan segundos. Nadie me grita. Pura vida.', lugar: 'plaza', desde: 2, hasta: 9, escena: 'Almacen', icono: 'manzana' },
  { id: 'escalada', nombre: 'Escalar el edificio', descripcion: '30 segundos para trepar 20 pisos hasta el dpto, esquivando macetas, palomas, ropa tendida y hasta muebles. Mi vértigo y yo discrepamos.', lugar: 'ciudad', desde: 5, hasta: 9, escena: 'Escalada', icono: 'maceta', pago: 0.65 },
  { id: 'plomeria', nombre: 'Changa de plomería', descripcion: 'Gira los caños para que corra el agua. Si falla, el mojado soy yo.', lugar: 'ciudad', desde: 5, hasta: 9, escena: 'Plomeria', icono: 'canilla_ok' },
  { id: 'cafeteria', nombre: 'Turno en la cafetería', descripcion: 'Carga la bandeja y lleva cada pedido a su mesa antes de que se impacienten. Los estudiantes tienen hambre y poco presupuesto. Como yo.', lugar: 'instituto', desde: 7, hasta: 9, escena: 'Cafeteria', icono: 'cafe', pago: 0.5 },
  { id: 'mudanza', nombre: 'Cargar la mudanza', descripcion: 'Encastra cajas y muebles en el baúl del auto. Si sobra algo, lo llevo en la falda.', lugar: 'taller', desde: 8, hasta: 9, escena: 'Mudanza', icono: 'caja_media' },
  { id: 'jardin', nombre: 'Cuidar el jardín', descripcion: 'Riega, saca yuyos y espanta palomas. Mi primer jardín. Mi primer enemigo: el yuyo.', lugar: 'casa', desde: 9, hasta: 9, escena: 'Jardin', icono: 'flor_jardin' },
  { id: 'electricidad', nombre: 'Changa de electricidad', descripcion: 'Une cada enchufe con su foco sin cruzar cables. Mi pelo ya está electrizado de sobra.', lugar: 'pieza', desde: 6, hasta: 9, escena: 'Electricidad', icono: 'lampara' },
];

/** `domingo`: hoy no es domingo · `hecho`: ya se jugó (las de una sola vez). */
export type EstadoMinijuego = 'disponible' | 'proximamente' | 'bloqueado' | 'superado' | 'domingo' | 'hecho';

export function estadoMinijuego(m: Minijuego, etapa: number, ctx: ContextoChangas = {}): EstadoMinijuego {
  if (etapa < m.desde) return 'bloqueado';
  if (etapa > m.hasta) return 'superado';
  if (!m.escena) return 'proximamente';
  if (m.unaVez && (ctx.jugadas?.[m.escena] ?? 0) > 0) return 'hecho';
  if (m.domingo && !ctx.domingo) return 'domingo';
  return 'disponible';
}

/** Minijuegos para mostrar en el panel: los de ahora primero, luego los que vienen. Los superados no se muestran. */
export function catalogo(etapa: number, ctx: ContextoChangas = {}): { m: Minijuego; estado: EstadoMinijuego }[] {
  const orden: Record<EstadoMinijuego, number> = { disponible: 0, domingo: 1, proximamente: 2, bloqueado: 3, superado: 4, hecho: 4 };
  return MINIJUEGOS.map((m) => ({ m, estado: estadoMinijuego(m, etapa, ctx) }))
    .filter((x) => x.estado !== 'superado' && x.estado !== 'hecho')
    .sort((a, b) => orden[a.estado] - orden[b.estado] || a.m.desde - b.m.desde);
}

/**
 * Recuerdos (R044): las changas que ya quedaron atrás (de lugares donde Rupert ya no vive, o las de una sola
 * vez ya jugadas). Se pueden volver a jugar por el récord, sin monedas. Los eventos del domingo no entran.
 */
export function recuerdos(etapa: number, ctx: ContextoChangas = {}): Minijuego[] {
  return MINIJUEGOS.filter((m) => m.escena && !m.domingo && ['superado', 'hecho'].includes(estadoMinijuego(m, etapa, ctx)));
}

/** Puntos que da cada puesto en la carrera de ratones (no se apuesta nada). */
export const PREMIO_CARRERA = [30, 16, 8, 4];

/**
 * Chapitas para los collares: color y dibujo. Están ordenadas de más fácil a más difícil de distinguir;
 * cada nivel suma la siguiente de la lista.
 */
export const CHAPAS = [
  'roja', 'azul', 'amarilla', 'verde', 'plateada', 'naranja', 'violeta', 'negra',
  'roja_estrella', 'azul_punto', 'dorada_estrella', 'verde_punto', 'rosa', 'celeste', 'blanca_estrella',
] as const;
export type Chapa = (typeof CHAPAS)[number];

/** Cuántas chapitas distintas hay en juego según los collares ya vendidos (de 3 a 10). */
export function opcionesCollar(vendidos: number): number {
  return Math.min(10, 3 + Math.floor(vendidos / 2));
}

/** Pedido de collar: largo creciente con los collares ya vendidos (de 3 a 8 chapitas). */
export function pedidoCollar(vendidos: number, azar: () => number = Math.random): Chapa[] {
  const largo = Math.min(8, 3 + Math.floor(vendidos / 2));
  const colores = opcionesCollar(vendidos);
  return Array.from({ length: largo }, () => CHAPAS[Math.floor(azar() * colores)]);
}

/** Lo que paga un collar terminado: más largo, más valioso. */
export function precioCollar(largo: number): number {
  return largo * 2 + (largo >= 6 ? 4 : 0);
}

export type Tacho = 'plastico' | 'vidrio' | 'papel' | 'metal';

/** A qué tacho va cada objeto en el reciclaje. */
export const RECICLABLES: Record<string, Tacho> = {
  botella_plastico: 'plastico',
  botella_aplastada: 'plastico',
  vaso_yogur: 'plastico',
  bidon: 'plastico',
  bolsa: 'plastico',
  peine: 'plastico',
  secador: 'plastico',
  botella: 'vidrio',
  botella_vino: 'vidrio',
  frasco: 'vidrio',
  vaso: 'vidrio',
  salsa: 'vidrio',
  perfume: 'vidrio',
  caja: 'papel',
  carton: 'papel',
  maple: 'papel',
  revistas: 'papel',
  diario: 'papel',
  volantes: 'papel',
  lata: 'metal',
  conserva: 'metal',
  llave: 'metal',
  tijeras: 'metal',
  rueda: 'metal',
  caja_herramientas: 'metal',
};

/** Ritmo medio de los ratones rivales en cada carrera (px/s del mundo): cada carrera es más difícil. */
export const RIVALES_POR_CARRERA = [20, 24, 27];

/** Impulso del ratón del jugador: alternar patas suma, repetir la misma pata lo frena. */
export function pisada(impulso: number, pata: 'izq' | 'der', anterior: 'izq' | 'der' | null): number {
  if (anterior === pata) return impulso * 0.6;
  return impulso + 3.2;
}

/**
 * Ritmo de las changas según la etapa (R025): todas van un 15 % más rápido que al principio del prototipo
 * y suben un 5 % por etapa (etapa 9: ×1,6). Divide esperas y multiplica velocidades.
 */
export function ritmoDeEtapa(etapa: number): number {
  return 1.15 + 0.05 * Math.max(0, etapa);
}

/** Multiplicador por aciertos seguidos: ×1,5 desde 3, ×2 desde 6, ×2,5 desde 10. Un error lo corta. */
export function multiplicadorCombo(racha: number): number {
  // Tope ×2 (R048): con ×2,5 las changas de aciertos rápidos pagaban de más.
  return racha >= 6 ? 2 : racha >= 3 ? 1.5 : 1;
}

/**
 * Cómo se juega cada changa (R046): se muestra al empezar, con la changa congelada hasta tocar «¡A jugar!».
 * Por nombre de escena. Pasos cortos, en el orden en que se hacen.
 */
export const COMO_SE_JUEGA: Record<string, string[]> = {
  Basura: ['Del contenedor salen cosas: toca las que sirven antes de que caigan.', 'No toques la cáscara ni la espina: restan puntos.', 'Tienes 30 segundos. Cuanto más rápido, más encuentras.'],
  Reciclaje: ['Aparece una cosa por vez: toca el tacho que le corresponde (plástico, vidrio, papel o metal).', 'Cada cosa tiene su tiempo: si se acaba, se pierde.', 'Cinco aciertos seguidos dan premio extra.'],
  Collares: ['Arriba está el collar que pide el cliente.', 'Toca las chapitas de la bandeja en el mismo orden, una por una.', 'Si te equivocas de color, el collar vuelve a empezar. Con el tiempo llegan chapitas nuevas.'],
  Ratones: ['Tu ratón es el de la bufanda roja.', 'Toca las dos patas alternadas: izquierda, derecha, izquierda...', 'Repetir la misma pata lo frena. Llega primero a la meta.'],
  Platos: ['Frota cada plato sucio con el dedo, de un lado a otro, hasta que brille.', 'Los platos limpios van solos a la pila del costado.', 'Si se juntan 10 platos sucios, se termina el turno.'],
  Volantes: ['La gente cruza la plaza: tócala justo cuando pase por la zona amarilla, frente a Rupert.', 'No toques a los apurados (los que corren): se enojan y restan.', 'Cada volante bien entregado suma.'],
  Arreglos: ['Lee qué se rompió en el cartel del cliente.', 'Elige la herramienta justa de la caja.', 'La herramienta equivocada resta. Cuanto más rápido arregles, más cobras.'],
  Entrevista: ['Te hacen una pregunta y hay varias respuestas: toca la mejor.', 'Cada pregunta tiene su tiempo.', 'Se juega una sola vez, como en la vida. Después queda en Recuerdos.'],
  Reparto: ['La ciudad pasa sola: toca la pantalla (o «Saltar») para que Rupert salte.', 'Agarra los pedidos y las monedas; esquiva las cajas y las cáscaras.', 'Mantén «Acelerar»: vas más rápido y todo vale el doble.'],
  Cocina: ['Mira la receta del pedido.', 'Elige el utensilio y después pon los ingredientes en el orden de la receta.', 'Un ingrediente fuera de orden arruina el plato.'],
  Examenes: ['Aparece un acertijo con cuatro respuestas: toca la correcta.', 'Tienes un minuto para responder todo lo que puedas.', 'Los aciertos seguidos valen más.'],
  Almacen: ['Desliza un producto hacia su vecino (o toca uno y después el otro) para cambiarlos de lugar.', 'Arma líneas de 3 o más iguales para reponerlas.', 'Con 4, con 5 o con una cruz nacen productos especiales que vacían filas, columnas o todo un tipo.', 'Las buenas jugadas regalan segundos.'],
  Escalada: ['Rupert trepa solo: toca a la izquierda o a la derecha para pasarlo al caño de al lado.', 'Esquiva lo que cae de las ventanas: cada golpe cuesta segundos. Las macetas y los muebles avisan con un «!».', 'Las monedas devuelven segundos. Llega al dpto, 20 pisos más arriba, en 30 segundos.'],
  Plomeria: ['Toca un caño para girarlo.', 'Arma un camino para que el agua vaya de la canilla al desagüe.', 'Cada cañería resuelta da tiempo extra y la siguiente es más grande.'],
  Electricidad: ['Arrastra el dedo desde cada enchufe hasta el foco de su mismo color.', 'Los cables no se pueden cruzar.', 'Al unir todos se encienden los focos y viene un tablero más grande.'],
  Mudanza: ['Arrastra cada caja o mueble al baúl del auto: el verde marca dónde entra.', 'Tócala (o «Girar») para girarla. Si no hay lugar, «Descartar».', 'Cuando ya no entra nada, el auto se va solo: cuanto más lleno, más puntos y más segundos. Después llega otro, de otro color.'],
  Cafeteria: ['Cada estudiante pide de 1 a 3 cosas: lo ves en su globo.', 'Toca los platos del mostrador para cargar la bandeja (hasta 3) y después toca al estudiante.', 'Si no es exactamente lo que pidió, se enoja. Si tardas mucho, se va sin comer.'],
  Jardin: ['En los canteros aparecen problemas: una gota (sed), un yuyo o una paloma.', 'Toca el cantero para regar, arrancar el yuyo o espantar la paloma.', 'Regada tres veces, la planta florece. Si dejas un problema mucho rato, hace daño.'],
};
