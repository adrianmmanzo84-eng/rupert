# Decisiones

## R001 — 2026-11-26 · Stack y resolución
Mismo stack que PIXANIMALS (Phaser 4.2.1, Vite 8, TypeScript). Mundo de 480×270 dibujado a 960×540 para que la cara de Rupert se reconozca (~112 px de alto) y los textos salgan nítidos. Fuente VT323 (licencia OFL).

## R002 — 2026-11-26 · Estilo de Rupert
Se adopta la cara de las etapas 1 a 9 generadas con ChatGPT (ojos grandes, pelo castaño rojizo) y se rehízo la etapa 0 para que coincida. Etapa 7: versión de pelo ordenado; la de pelo de punta queda descartada.

## R003 — 2026-11-26 · Prototipo fase 1
Escena del callejón con menú Mirar / Usar / Hablar, barras de Hambre, Higiene y Ánimo que bajan con el tiempo real (tope de 48 h de ausencia), tienda con monedas, aportes gratis al fondo (10 monedas = 1 PA, tope de 60 PA por día) y minijuego "Buscar en la basura" de 30 s cuyo pago depende del cuidado de Rupert (×0,5 a ×1). La comunidad del fondo se simula (1 PA por minuto) y la primera meta es de 600 PA solo para poder probar el cambio de etapa; en la fase 2 todo esto lo da Firebase.

## R004 — 2026-11-26 · Changas (minijuegos) por lugar de vida
Catálogo en `src/core/minijuegos.ts`: cada changa pertenece a un lugar de vida y solo se juega en sus etapas; al mudarse, cambian. Callejón (etapas 0–2): Buscar en la basura, Juntar para reciclar (hasta etapa 4), Collares de chapitas (hasta etapa 3) y Carrera de ratones; Lavar platos llega en la etapa 1. Plaza: volantes, arreglos, entrevista. Ciudad: reparto en bici. Pieza: cocina. Instituto: exámenes. Taller: reparar el auto. Casa: decorar. El panel "Changas" muestra las de ahora y las próximas bloqueadas. Cada changa también se abre tocando su objeto en la escena (bolsas, tarima, tubería, contenedor).
La carrera de ratones no tiene apuestas: se gana por habilidad (tocar en la zona verde) y paga según el puesto, para no caer en "juego de azar simulado" en la clasificación de edad ni en las políticas de Google Play.
Ratones y chapitas usan arte provisional dibujado por código hasta tener el de ChatGPT.

## R005 — 2026-11-26 · Carrera por patas alternadas y más objetos
La carrera de ratones cambia de mecánica: el medidor con zona verde no funcionaba bien en el celular. Ahora hay dos botones grandes, "Pata izquierda" y "Pata derecha", que responden al apoyar el dedo: alternarlos acelera (+3,2 de impulso por pisada) y repetir la misma pata frena (impulso ×0,6). El impulso se pierde solo (×0,9 cada 100 ms). Los rivales corren cada vez más rápido: 20, 24 y 27 px/s de media en las tres carreras. En la computadora también sirven las flechas.
Reciclaje: 13 objetos (antes 6) en cuatro tachos. Basura: 17 cosas que sirven y 3 que restan (antes 6 y 2); la paloma se va volando al tocarla. Se reutilizan las hojas de objetos de la plaza, la barbería y los accesorios.
Collares: 15 chapitas (colores y dibujos de estrella o punto); la bandeja empieza con 3 y suma una cada dos collares vendidos, hasta 10. Ratones y chapitas siguen dibujados por código, ahora con más detalle y 4 fotogramas de carrera.

## R006 — 2026-11-26 · Arte definitivo de los minijuegos del callejón
Se reemplazan los ratones y las chapitas dibujados por código por arte de ChatGPT (fuentes en `arte/fuentes/`, procesado con `scripts/arte/procesar_minijuegos.py`). Ratones: 4 colores × 4 fotogramas; el gris lleva moño rojo y es el del jugador. Chapitas: 5 colores de la hoja; las otras 10 se tiñen a partir de la plateada y algunas llevan estrella o punto. Reciclaje usa los 4 tachos dibujados y suma 12 objetos (25 en total); el vidrio y el plástico transparentes dejaban ver el magenta del fondo y se pasan a gris azulado. Basura suma 8 hallazgos y 4 cosas que restan (32 en total).
Los minijuegos cuentan su propio tiempo desde que empiezan: el reloj de la escena de Phaser arrastraba el valor anterior al reiniciarla y algunas changas terminaban antes.

## R007 — 2026-11-26 · Respiración por código y siesta
Los cuatro cuadros de "quieto" generados por ChatGPT cambian detalles de la cara, el pelo y el abrigo entre sí, y Rupert parecía temblar. Ahora en reposo se muestra un solo cuadro y la respiración se hace estirando el cuerpo menos del 1 % (un píxel) en un ciclo de 3,2 s. Al moverse, hablar o hacer acciones se usan las animaciones normales.
Siesta (Usar la cama, una vez cada 4 horas, +20 de ánimo): Rupert va a la cama, la escena se oscurece y salen "Z" durante 7 s; tocar la pantalla lo despierta antes. Si no puede dormir, dice cuánto falta. Mientras no haya dibujo de Rupert durmiendo, se tapa con la manta (se oculta); cuando exista `e{etapa}_dormir`, se muestra acostado sobre la cama y respira por código.

## R008 — 2026-11-26 · Modo pruebas
Abriendo el juego con `?pruebas` en el enlace se quitan las esperas de la siesta (4 h) y de la charla que sube el ánimo (1 h), para poder probarlas seguidas. Se indica "MODO PRUEBAS" abajo a la izquierda. No cambia el resto de las reglas ni queda guardado: sin el parámetro, todo vuelve a lo normal.

## R009 — 2026-11-26 · Etapas 1 a 3 de Rupert y Lavar platos
Rupert cambia de aspecto al subir a las etapas 1 (bañado, pelo largo limpio), 2 (pelo corto y afeitado) y 3 (ropa nueva: camisa, campera marrón y pantalón gris). Sprites procesados con `scripts/arte/procesar_rupert.py` desde las hojas de cada etapa. En las etapas 1 y 2 las animaciones de comer y lavarse venían en plano corto y no se usan: Rupert muestra el objeto en la mano mientras habla.
Cada meta cumplida muestra un cartel con su hito (baño, corte de pelo, ropa nueva, etc.).
Nueva changa "Lavar platos" desde la etapa 1 (puerta trasera del bar o panel Changas): se frota con el dedo cada plato o taza hasta limpiarlo; llegan platos sucios cada vez más seguido (de 3,2 s a 1,6 s) y si la pila llega a 10 termina la changa. Plato 3 puntos, taza 2.
Modo pruebas: el panel Aportar suma una fila "+300 PA" sin gastar monedas, para ver los cambios de etapa.
La etapa 3 todavía ocurre en el callejón; la mudanza a la plaza queda para el paso siguiente.

## R010 — 2026-11-26 · Rupert se muda y Reparto en bici
Sprites de las etapas 4 a 9 procesados. En algunas hojas, ChatGPT dibujó hablar, comer o lavarse en plano corto (cabeza y torso más grandes); revisadas a ojo, no se usan (lista `PLANO_CORTO` en `scripts/arte/procesar_rupert.py`): e1 y e2 comer y lavarse, e5 hablar y lavarse, e7 lavarse, e9 comer. Sin esa animación, Rupert muestra el objeto en la mano o habla quieto. Se probaron medidas automáticas (ancho del cuerpo, de la cabeza, distancia a la bufanda) y no fueron fiables.
La escena principal pasa a ser `Hogar` y se arma con los datos de `src/core/lugares.ts`: callejón (0–2), plaza (3–4), ciudad (5), pieza (6), instituto (7), taller con el auto (8) y casa propia (9). Cada lugar tiene sus zonas para Mirar y Usar, objetos del suelo, suelo transitable y, donde corresponde, lugar para la siesta (cartón, banco, cama, puerta de casa); en la ciudad, el instituto y el taller Rupert explica que ahí no duerme. Al cumplir una meta que cambia de lugar, Rupert anuncia la mudanza y la escena se rearma en el lugar nuevo.
Nueva changa "Reparto en bici" (etapas 5 y 6; bici de la ciudad o panel Changas): la calle avanza (de 90 a 170 px/s), tocar la pantalla salta; pedidos +5, monedas +2, cajas y cáscaras −4 con un segundo de inmunidad. Bici y piernas dibujadas por código con Rupert repartidor encima, hasta tener el dibujo de Rupert en bici.
Para pruebas automáticas en el navegador se exponen `window.__rupert` (juego de Phaser) y `window.__partida` (estado).

## R011 — 2026-11-26 · Tamaño de Rupert según el lugar
Los fondos de interiores están dibujados más cerca que los de exteriores. Cada escenario tiene ahora un tamaño para Rupert (`escala` en `src/core/lugares.ts`), calculado con objetos de medida conocida: pieza ×1,6 (la mesa mide unos 85 px y una mesa real unos 75 cm) e instituto ×1,35 (pupitres). Callejón, plaza, ciudad, taller y casa quedan en ×1. En esos dos lugares se bajó el suelo transitable y se reubicaron las zonas y los objetos del suelo.
Reparto en bici: ciclista ×2,05 (antes ×1,35), obstáculos y pedidos más grandes y salto más alto (−360) para que se puedan saltar a máxima velocidad; un jugador automático completó la partida con 4 choques.
El globo de texto de Rupert ya no tapa la barra del fondo cuando Rupert es alto.

## R012 — 2026-11-26 · Pizarrón adulto en el instituto
Los dibujos de tiza del fondo del instituto (árbol, nube, montañas, figuras geométricas) hacían que el aula pareciera de primaria. `scripts/arte/procesar_escena.py` los borra (la tiza pasa al verde del pizarrón, con un rastro leve como de borrado) y el juego escribe encima, con datos de `src/core/lugares.ts` (`tiza`): la ecuación x² − 5x + 6 = 0 factorizada con sus soluciones, el gráfico de esa parábola cortando el eje en 2 y 3, y una cuenta de ahorro (1200 − 950 = 250). Todo queda por debajo de y = 38 para que no lo tape la barra superior.

## R013 — 2026-11-26 · Ciclista dibujado, casa decorable y visitas de hitos
Reparto en bici usa los 4 fotogramas de Rupert pedaleando generados con ChatGPT (104 px de alto); la animación se acelera con la calle.
Etapa 9: Rupert vive en el interior de la casa (fondo `casa_interior`, Rupert ×1,3 por la mesa). Siete huecos (dos estantes, dos mesadas, la mesa y dos rincones del suelo) donde se ponen objetos comprados con monedas (`src/core/decoracion.ts`, 15 objetos de 25 a 120 monedas, con las imágenes que ya existían). Cada objeto tiene su alto real en la escena y cada hueco un alto máximo. Un objeto comprado se puede sacar y volver a poner gratis en otro hueco. El exterior de la casa pasa a ser el jardín: se sale por el borde derecho del interior y se entra por la puerta; la siesta se duerme bajo el árbol del jardín. "Decorar la casa" deja de ser una changa.
Visitas de hitos (`VISITAS` en `lugares.ts`): al llegar a la etapa 2 Rupert aparece en la barbería y en la 4 en la biblioteca, con un cartel; tocar vuelve al hogar.

## R014 — 2026-11-26 · La casa solo se decora con electrodomésticos
Los objetos de los minijuegos (radio vieja, osito, flores, libros...) quedaban mal puestos en la casa y dejan de venderse. El catálogo pasa a ser de 9 electrodomésticos y objetos de casa dibujados para eso (heladera, televisor, lámpara de pie, microondas, cafetera, tostadora, planta, reloj y radiocasete), de 60 a 300 monedas, cada uno con su lugar y su alto real. Solo se ofrecen los que tienen imagen cargada; mientras no llegue la hoja `electrodomesticos.png`, Rupert avisa que todavía no hay nada para poner. Las partidas guardadas olvidan objetos que ya no están en el catálogo.

## R015 — 2026-11-26 · Electrodomésticos en la casa
Hoja de 9 electrodomésticos de ChatGPT procesada (`arte/fuentes/electrodomesticos.png`, guardados a 64 px). Altos en la escena corregidos a medidas reales con la regla de la mesa (1 px = 1,25 cm): heladera 136, lámpara de pie 118, televisor y planta 40, cafetera 28, microondas 24, reloj y radiocasete 20, tostadora 16. Los huecos del suelo admiten hasta 140 px y las mesadas hasta 42. Los íconos del panel se ajustan a una casilla de 20 px.
Ajuste (v0.8.3): cada rincón del suelo tiene su mueble fijo, la lámpara a la izquierda y la heladera a la derecha. El televisor va solo en mesadas y la planta solo en la mesa, más chica (22 px). Si una partida vieja tiene un objeto en un hueco donde ya no va, ese objeto no se dibuja y sigue guardado.

## R016 — 2026-11-26 · Changa Exámenes de ingenio (etapas 7 a 9)
Un minuto de acertijos con cuatro opciones: cuentas, series, porcentajes y problemas de plata (cafés, ahorro, vuelto). Se generan al azar y suben de nivel cada 3 aciertos y con la etapa (la 9 empieza dos niveles más arriba). Cada acierto da 4 puntos más 1 por cada acierto seguido (hasta +4); un error resta 2 y muestra la respuesta correcta. Sin dibujos nuevos: usa el fondo del lugar.

## R017 — 2026-11-26 · Changa Entrevista de trabajo (etapa 4)
Cinco preguntas al azar de un banco de 10, cada una con tres respuestas en orden mezclado: buena (10 puntos), regular (4) y mala (0, casi siempre graciosa). Hay 12 segundos por pregunta: si se acaba el tiempo, cuenta 0 y el entrevistador dice que Rupert se quedó sin palabras. Con 40 puntos o más (4 respuestas buenas) lo contratan y gana 10 puntos extra. El entrevistador lo trata de usted. Mientras no llegue el dibujo del entrevistador, se juega con el fondo de la plaza y Rupert a la izquierda.
Ajuste (v0.9.2): el banco de la entrevista pasa a 30 preguntas. El juego recuerda las 20 últimas que salieron durante la sesión y elige primero las que no están entre ellas, así que en 4 entrevistas seguidas no se repite ninguna.

## R018 — 2026-11-26 · Las cuatro changas que faltaban, y arte para la entrevista
Seis hojas de ChatGPT procesadas con `scripts/arte/procesar_changas.py`: cocina, oficina, entrevistador, arreglos, peatones y motor. Las herramientas llevan el prefijo `herr_` porque `llave` ya era un objeto de la basura.
- **Repartir volantes (etapas 3 y 4):** los peatones cruzan la plaza y se los toca cuando pasan por la zona amarilla frente a Rupert. Un volante entregado da +3; tocar lejos de la zona resta 1; tocar al joven con auriculares o a la corredora resta 2. Tres de cada cuatro peatones aceptan el volante, y cada vez pasa gente más seguido.
- **Changas de arreglos (etapas 3 a 5):** el cliente cuenta qué se rompió y hay que elegir una de 4 herramientas. Un arreglo da 5, o 7 si se hace en menos de 3 s; la herramienta equivocada resta 2.
- **Cocinar recetas (etapas 6 a 9):** 5 recetas. Se elige el utensilio y después los ingredientes en el orden de la tarjeta. Un error resta 3 y obliga a empezar la receta de nuevo; cada plato da 4 por ingrediente más 2.
- **Reparar el auto (etapas 8 y 9):** se toca en el motor la pieza gastada y después su repuesto nuevo. Cada auto trae de 1 a 4 piezas gastadas, según los autos ya arreglados y la etapa, y da 6 por pieza más 2.
- **Entrevista:** pasa a jugarse en la oficina; el entrevistador mueve la boca al preguntar y reacciona contento, neutral o serio según la respuesta.
Con esto, todas las changas del catálogo se pueden jugar.

## R019 — 2026-11-26 · App de Android (Capacitor)
- El juego web (dist/) va dentro de la app, así que se juega sin internet.
- Paquete PROVISORIO `com.rupert.roadtoprogress`, nombre visible «Rupert». El paquete no se puede cambiar después de publicar en Google Play: hay que confirmarlo antes.
- Pantalla horizontal fija y modo inmersivo: las barras del sistema aparecen al deslizar.
- Ícono adaptable y pantalla de inicio hechos con el retrato de `icono_512.png`.
- Botón Atrás del teléfono:
  - cierra el panel o el menú abierto, o despierta a Rupert de la siesta;
  - en una changa o una visita, vuelve al hogar sin cobrar;
  - en el hogar sin nada abierto, minimiza la app.
- La partida se guarda también al pasar a segundo plano.
- Versión de la app = versión del juego (versionCode = mayor×1 000 000 + menor×1000 + parche).
- APK de prueba: lo compila GitHub Actions (`android.yml`) en cada push y lo deja en Releases «android-prueba». Se firma con una llave de prueba fija (`android/app/prueba.keystore`), así cada versión se instala encima de la anterior. Esa llave NO es la de Google Play: la de Play se crea al publicar y no va al repositorio.

## R020 — 2026-11-26 · Pantallas de título, fondo y ajustes; compras con Google Play
- **Título:** el juego ahora abre aquí. Muestra a Rupert en su lugar actual, la próxima meta con su barra, la racha y lo aportado, y los botones Jugar, Fondo y Ajustes. En el hogar, el botón «Menú» vuelve al título. El botón Atrás va del hogar al título, y en el título minimiza la app.
- **Fondo de Rupert:** pantalla completa que reemplaza al panel de antes.
  - Arriba, la meta con su barra; se aclara que en el prototipo el resto del mundo está simulado.
  - Pestaña Aportar: monedas → PA, con el tope diario visible.
  - Pestaña Ayudas: compras.
  - Pestaña Insignias.
- **Insignias:** 4 se ganan gratis por PA aportados en total (10, 100, 500 y 2000) y 4 con compras (Bronce, Plata, Oro y Marco dorado). Por ahora se dibujan como medallas con formas, hasta que haya arte propio.
- **Ajustes:** versión, créditos y borrar la partida con confirmación. El fondo y la etapa son de todos, así que no se borran.
- **Productos** (ids para Play Console):
  - ayuda_pequena: 100 PA, 2 sándwiches e insignia Bronce.
  - ayuda_mediana: 330 PA, 2 sopas, 2 cafés, 300 monedas e insignia Plata.
  - ayuda_grande: 600 PA, pack de comida y aseo, 800 monedas e insignia Oro.
  - monedas_1000: 1000 monedas.
  - pase_temporada: 200 PA, doble de monedas en changas hasta la próxima meta y Marco dorado.
  - Todos son consumibles. El pase no se vende dos veces en la misma meta. Máximo 5 compras por día.
  - La ropa cosmética que nombra el documento de concepto queda para cuando haya arte; mientras tanto, esas ayudas dan monedas y objetos.
- **Flujo de compra:** confirmación con precio, lo que se recibe y los PA → ventana de pago de Google Play → acreditar y guardar → consumir. Cada recibo se acredita una sola vez. Las compras que quedaron sin entregar se entregan al abrir la app o al volver a ella.
- **Dónde se cobra:** con Google Play solo en la app publicada. En el APK de prueba y en la web con ?pruebas la compra es simulada y no cobra nada. En la web normal no se vende nada.
- **Pendiente para la fase 2:** los PA comprados quedan anotados en `paraServidor`, para mandarlos al servidor y verificar cada compra con la API de Google Play antes de sumarla al fondo mundial.

## R021 — 2026-11-26 · Barrios: grupos con cupo, cada uno con su propio Rupert
El autor aceptó la propuesta completa:
- En vez de un único fondo mundial, cada **barrio** (grupo de jugadores) tiene su propio Rupert, su fondo y sus metas, y todos recorren las mismas etapas.
- Cupo de **500 vecinos**. Cuando todos los barrios están llenos, el servidor abre uno nuevo. Un jugador nuevo va al barrio más antiguo que tenga lugar.
- Un vecino que pasa **30 días sin entrar** libera su lugar. Si vuelve, sigue en su barrio aunque se pase del cupo.
- Asignación automática por ahora. Más adelante, unirse al barrio de un amigo con un código.
- Un barrio que termina la etapa 9 pasa a temporadas propias. La prueba cerrada usa un barrio de prueba.
- Las metas se calculan según el cupo: PA por vecino [10, 30, 60, 100, 160, 240, 360, 520, 800] × 500, que da las metas del documento de concepto (5.000 … 400.000).
- En el prototipo, el resto del barrio se simula: 384 vecinos activos que aportan 8 PA por minuto, alrededor de 11.500 por día.
- En pantalla se ve «Barrio 1». En modo pruebas, el botón de prueba suma un cuarto de la meta por toque.
- El diseño del servidor (datos y funciones) está en `docs/SERVIDOR.md`.
- Interpretado así: «comparten el objetivo» significa que todos los barrios persiguen las mismas metas. Un evento común entre barrios se puede sumar después.

## R022 — 2026-11-26 · Servidor gratis: Cloudflare Workers + D1
- **Plataforma:** el autor prefiere no usar Firebase Blaze, que pide tarjeta, así que el servidor de barrios va en Cloudflare con el plan gratuito. Ese plan da 100.000 pedidos por día al Worker y, en D1, 5 millones de filas leídas y 100.000 escritas por día, con 5 GB de almacenamiento. Por ahora no se usa Firebase; se suma más adelante, gratis, para los avisos al teléfono.
- **Cuentas:** anónimas. El servidor genera el id y la clave, y guarda solo el hash de la clave. Máximo 10 cuentas nuevas por IP y por día.
- **Aportes:** con tope de 60 PA por día (medido en hora de Argentina). Un aporte reenviado por un corte de red no se suma dos veces. Las metas se cierran en el servidor con un control de concurrencia y el sobrante pasa a la meta siguiente.
- **Barrio de prueba:** id 0, con cupo 20. Ahí van la web con ?pruebas, el modo desarrollo y el APK de prueba.
- **En el juego:** sincroniza al abrir, cada minuto y al volver a la app. Los aportes sin red quedan pendientes y se reenvían. Con conexión, el fondo y la etapa son los del servidor y no se simula nada; sin servidor o sin red, sigue con el barrio simulado. El botón de prueba del fondo se oculta con conexión.
- **Publicación:** la hace el flujo `servidor.yml` con el secreto `CLOUDFLARE_API_TOKEN`, que guarda el autor. Detalle en `docs/SERVIDOR.md`.

## R023 — 2026-11-26 · Pausa en las changas
- **Botón:** todas las changas tienen un botón de pausa «II» arriba al centro (en `montarMinijuego`).
- **Qué congela:** la changa entera (su reloj, temporizadores, animaciones y física), y abre la escena `Pausa` encima.
- **Opciones:** Continuar retoma la changa tal como estaba. «Salir con Rupert» vuelve al hogar sin cobrarla, y la pantalla lo avisa.
- **Pausa sola:** la changa también se pausa si la app pasa a segundo plano. En el teléfono, el botón Atrás pausa la changa, y en la pantalla de pausa la retoma.
- **Changa terminada:** el botón de pausa se oculta.

## R024 — 2026-11-26 · Tutorial de comandos
- **Cuándo aparece:** al entrar a jugar con una partida nueva o borrada. Las partidas guardadas de antes no lo muestran solas.
- **Formato:** 10 pasos. Cada uno oscurece la pantalla salvo la zona que explica (marco amarillo que late) y muestra un cartel con Siguiente y Saltar. Mientras está abierto no se puede tocar el juego.
- **Pasos:** saludo de Rupert, barras de necesidades, fondo del barrio, monedas, caminar tocando el suelo, explorar con Mirar y Usar (sobre una cosa de la escena que inicia una changa), tocar a Rupert para hablar, botones de abajo, Menú y pausa, y cierre (regalo diario, racha y monedas escondidas).
- **Cómo se maneja:**
  - En el teléfono, Atrás lo salta.
  - En Ajustes, «Tutorial → Ver» lo vuelve a mostrar.
  - Al terminarlo o saltarlo queda anotado en la partida (`tutorial`).

## R025 — 2026-11-26 · Correcciones de las pruebas del autor y más ritmo
- **Llave en la mano de Rupert:** la animación «usar» (agacharse a recoger) traía una llave dibujada en las 10 etapas. `scripts/arte/quitar_llave.py` la borra: quita las manchas sueltas del piso, borra el dorado de la franja de abajo en el cuadro agachado y reemplaza el cuadro «levantando la llave» por el primero limpio.
- **Cocina:** los ingredientes ya no quedan chiquitos encima de la olla. Ahora caen dentro, la olla rebota y sale vapor; la tarjeta de la receta marca lo puesto.
- **Bici:** botón «Acelerar» que se mantiene apretado (también con la flecha derecha). Mientras se acelera, la calle va un 60 % más rápido, aparecen líneas de velocidad y los pedidos y monedas valen el doble. El botón «Saltar» queda junto a él; tocar en otro lado también salta.
- **Taller:** las piezas gastadas se generan a partir de las nuevas con `scripts/arte/gastar_piezas.py`: el mismo dibujo con óxido y mugre, más un detalle propio de cada pieza (sulfato en la batería, hollín en la bujía, rajadura en la manguera...). Cada pieza montada tiene su tamaño, para llenar su hueco en el motor.
- **Ritmo por etapa:** `ritmoDeEtapa` = 1,15 + 0,05 × etapa. Acelera la basura, el reciclaje, los platos, los rivales de la carrera de ratones (raíz del ritmo), los volantes y la bici.
- **Combo de aciertos seguidos:** ×1,5 desde 3, ×2 desde 6 y ×2,5 desde 10. Lo tienen la basura, los collares, los volantes, los arreglos, la cocina, el taller y las dos changas nuevas de rompecabezas.
- **Arreglos y cocina:** tiempo límite por pedido, con una barra de paciencia o de cocción. Si se vacía, el cliente se va o la comida se pasa: resta y corta el combo.

## R026 — 2026-11-26 · Tres changas nuevas: plomería, electricidad y almacén
Las pidió el autor, con la consigna de que enganchen. Su lógica está en `src/core/rompecabezas.ts`, con pruebas.
- **Changa de plomería (etapas 5 a 9):** se tocan los caños para girarlos hasta llevar el agua de la canilla al desagüe. El agua avanza en vivo por los caños conectados.
  - Cada nivel tiene solución garantizada: se arma a partir de un camino al azar.
  - Al resolverlo da +6 s, y la cañería siguiente es más grande (de 4×3 a 7×5).
  - Puntos por tamaño, más un extra por rapidez.
- **Changa de electricidad (etapas 6 a 9):** se arrastra desde cada enchufe hasta el foco de su color, sin cruzar cables; al unirlos, los focos se encienden.
  - Cada nivel tiene solución: se arma con cables trazados al azar.
  - Al resolverlo da +6 s. Los tableros van de 5×5 con 3 pares a 7×6 con 6.
- **Reponer el almacén (etapas 2 a 9):** tres en línea con productos (sándwich, sopa, café, manzana, jabón y toalla), cada uno sobre un círculo de su color.
  - Se juega deslizando, o tocando un producto y después su vecino.
  - Línea de 4: vacía la fila o la columna. Línea de 5: vacía todo ese producto.
  - Las cascadas multiplican los puntos. Si no quedan jugadas, el tablero se reordena.
  - Desde la etapa 5 hay 6 productos en vez de 5, lo que lo hace más difícil.
- Todas usan el marco común: pausa, combo y ritmo por etapa.

## R027 — 2026-11-26 · Volver a empezar después de terminar el juego
El autor terminó las 10 etapas y no podía volver a empezar: «Borrar partida» conservaba la etapa y el fondo, porque son del barrio.
- **Sin servidor** (el barrio simulado es solo de ese teléfono): «Borrar partida» vuelve todo a cero, incluidas la etapa y el fondo, y Rupert vuelve al callejón.
- **Con servidor:** sigue igual; la etapa y el fondo son del barrio.
- **Título:** cuando Rupert cumplió todas las metas y no hay servidor, aparece el botón «Empezar de nuevo», que pide la misma confirmación.
- **Modo pruebas sin servidor:** en Ajustes, «Ir a una etapa» salta a cualquier etapa de 0 a 9 con el fondo en cero.

## R028 — 2026-11-26 · Efectos y animaciones en las changas
- **Base común** `src/ui/efectos.ts`. Las texturas de partículas se dibujan al vuelo, sin arte nuevo.
  - Estallidos, ondas, brillos dorados, polvo, chispas, salpicaduras, confeti, humo y monedas que vuelan.
  - El rebote de escala.
- **Marco común:**
  - La changa entra con un fundido.
  - El marcador cuenta hasta el valor nuevo, late y se pone verde o rojo.
  - El reloj se pone rojo y late en los últimos 5 segundos.
  - Los avisos entran con rebote. Los puntos flotantes saltan, suben suave y se desvanecen.
  - Cada acierto suelta estrellitas y cada error, polvo.
  - Subir de nivel el combo tira confeti.
  - El cartel final entra con rebote sobre un fondo que se oscurece; si se ganó algo, hay confeti y monedas que vuelan.
- **Plomería:**
  - Los caños aparecen en cascada y giran con rebote.
  - El agua llena los caños como una ola desde la canilla, con burbujas que corren en el sentido del flujo.
  - Gotea por las pérdidas (extremos abiertos); la canilla gotea si no hay caño que reciba el agua.
  - Al resolver, una onda recorre el camino, el desagüe salpica a chorros y hay destello azul y confeti.
- **Electricidad:**
  - Cables con funda oscura y brillo.
  - Pulsos de luz que viajan del enchufe al foco, y la punta del cable que se arrastra chisporrotea.
  - Al conectar, el foco echa chispas, parpadea y queda latiendo.
  - Al completar el tablero saltan arcos eléctricos entre los focos.
- **Almacén:**
  - Cada producto que se va estalla en su color, y las líneas de 4 o 5 hacen una onda grande.
  - Lo que cae rebota al llegar; la selección late; una jugada inválida se sacude.
- **Resto:**
  - Collares y cocina: confeti al vender o servir. La comida pasada echa humo.
  - Taller: chispas al montar cada pieza; al terminar el auto, confeti y humo del escape.
  - Arreglos: onda verde y brillos al arreglar.
  - Bici: estrellitas al chocar.
  - Reciclaje: confeti en las rachas.
  - Ratones: confeti al ganar.
- **Rendimiento:** en el navegador de pruebas, sin aceleración gráfica, las 15 changas corren a 55-60 cuadros por segundo.

## R029 — 2026-11-27 · Bañarse en la ducha pública
Lo pidió el autor: para asearse con jabón o shampoo hay que ir a la ducha.
- **Dónde hay ducha:** en todos los escenarios de la calle.
  - Callejón de las etapas 1 y 2: la que ya está pintada en el fondo.
  - Callejón de la etapa 0: al fondo, junto a la tubería, más chica por la distancia.
  - Plaza: entre la fuente y el kiosco.
  - Ciudad: en la vereda, adelante a la izquierda.
  - La cabina se recortó del fondo pintado (`scripts/arte/ducha_y_shampoo.py`).
- **Cómo se usa:** se toca la ducha («Usar») o el botón «Asearse»; Rupert camina hasta ella y se elige jabón, shampoo o toalla.
- **La secuencia:**
  1. Rupert entra de espaldas y se achica hasta caber en la abertura.
  2. Una puerta corrediza con vidrio esmerilado (dibujada por el juego) se cierra.
  3. Durante 2,2 s sale vapor por arriba, hay burbujas en el vidrio, la puerta tiembla y aparece «♪ La la la ♪».
  4. Se abre la puerta y Rupert sale de frente, con brillos y una frase según lo que usó.
- **Fuera de la calle** (pieza, instituto, taller, casa), «Asearse» funciona como antes, en el lugar.
- **Shampoo:** artículo nuevo de aseo. Cuesta 35 monedas y da higiene +50 y ánimo +5. El ícono está dibujado en pixel art por el script.

## R030 — 2026-11-27 · Duchas con los dibujos del autor
Al autor no le gustaron las duchas recortadas del fondo y preparó dibujos propios; reemplazan a las de R029.
- **Callejón (etapas 0, 1 y 2):** cabina cerrada, recortada del dibujo con fondo usando la silueta de la cabina de la plaza (es el mismo dibujo con otros colores). En la etapa 0 es chica y está al fondo; desde la etapa 1 es grande y tapa justo la ducha que estaba pintada en el fondo.
- **Plaza:** cabina abierta y cerrada, con el mismo recuadro para que no salte al cambiar. Se movió entre el banco y la fuente, lejos de las palomas pintadas en el fondo (antes quedaba sobre ellas).
- **Ciudad:** el fondo de los negocios se reemplazó por el nuevo y el baño es la puerta con el cartel «Baño» de la florería. Ya no hay cabina aparte. Las zonas de los locales coinciden con el fondo anterior, así que no cambió nada más.
- **Cómo se abre y se cierra:**
  - Con dibujo abierto (plaza): se cambia de un dibujo al otro.
  - Sin él (callejón y ciudad): se recorta la puerta del dibujo o del fondo y se desliza, dejando ver un interior oscuro.
  - Rupert se achica hasta entrar en la abertura, medida por el ancho de sus hombros y sin pasar del alto.
- **Datos:** cada ducha indica su dibujo (`dibujo`, `imagen`, `abierta`) o una `puerta` del fondo. `DIBUJOS_DUCHA` tiene los tamaños para calcular la abertura.
- **Imágenes:** `scripts/arte/duchas_nuevas.py` las reduce al tamaño exacto con que se muestran. Los originales están en `arte/fuentes/`.
- **Arreglo:** cuando Rupert tiene un solo cuadro de reposo, el juego lo recolocaba en cada cuadro y no podía caminar hacia la puerta. Ahora no lo recoloca mientras una animación lo tiene ocupado.

## R031 — 2026-11-27 · La ducha de la plaza, donde la marcó el autor
El autor marcó en naranja, sobre una captura, dónde quería la cabina de la plaza: a la derecha de la fuente, delante de los arbustos.
- **Medidas:** se midió la mancha en la captura y se pasó a coordenadas del mundo (480×270): unos 41 px de ancho y 67 de alto, con la base en y = 136,5. La cabina ocupa ese recuadro (la puerta abierta llega al borde derecho de la mancha).
- **Proporción con el fondo:** a esa altura la cabina mide algo más que Rupert parado en primer plano, lo razonable para algo que está más lejos.
- **Palomas:** quedan delante (más abajo) y no se tapan. Rupert se para en x = 325, y = 190 y camina hacia la cabina achicándose, igual que antes.
- **Dibujos:** `duchas_nuevas.py` genera la cabina de la plaza a 67 px de alto (134 px en pantalla), el tamaño exacto con que se muestra.
- **Comprobación:** se renderizó con el mismo tamaño de pantalla de la captura y la cabina coincide con la mancha (base a 1 px, borde izquierdo igual).

## R032 — 2026-11-27 · Revisión de diálogos y frases: la voz de Rupert
El autor pidió textos de humor ácido e irónico, al estilo de Monkey Island: que Rupert se ría de sí mismo y de sus desgracias, y sea absurdo e inocente a ratos.
- **Voz:** español rioplatense (voseo), tono seco. El chiste siempre cae sobre Rupert, nunca sobre otras personas.
- **Chistes que se repiten:** las ratas en huelga, la paloma jefa, la deuda con Don Tito, el cartón, los sándwiches, la «suite presidencial» y la bici Rayo.
- **Qué se reescribió:** textos de los lugares y de lo que se recoge en ellos, charlas (feliz, hambre, sucio, triste), hitos, entrevista (respuestas, reacciones y veredictos), descripciones e instrucciones de los 15 minijuegos, pasos del tutorial, frases de Hogar (siesta, comer, asearse, decoración, mudanza, regalo diario, ducha) y mensajes sueltos de pausa, arranque y fondo.
- **Títulos de la tarjeta final:** dos listas (`TITULOS_COBRO` y `TITULOS_SIN_COBRO`, en `comun.ts`), con título de 22 caracteres o menos para que quepa.
- **Dentro de las cadenas:** sin apóstrofes ni comillas rectas; se usan “ ” y « » para no romper las cadenas de TypeScript.
- **No se tocó, a propósito:** `compras.ts`, `ajustes.ts`, la estructura de `examenes.ts`, el subtítulo del título y las etiquetas de los paneles, porque son texto funcional o legal.
- **Comprobación:** globos de diálogo largos (hasta 125 caracteres) y pantallas de los minijuegos revisados con capturas; sin errores en consola.

## R033 — 2026-11-27 · Piezas del autor y un color distinto por auto en el taller
- **Piezas:** las 6 piezas del minijuego «Reparar el auto» (nueva y gastada) salen ahora del dibujo del autor (`arte/fuentes/piezas_motor.png`). `scripts/arte/piezas_taller.py` las recorta del fondo magenta y las reduce a 60 px de lado mayor, que se muestran a escala 1. Nueva y gastada comparten recuadro, así que al cambiar una encaja exacta. Se retiró `gastar_piezas.py`, que fabricaba las gastadas por código.
- **Sin usar por ahora:** la manguera en U y los cables de bujías de la hoja del autor. El panel de repuestos no tiene lugar para 8 y habría que ubicarlas en el motor.
- **Colores:** `scripts/arte/autos_colores.py` repinta la chapa de `motor.png` (capot y guardabarros; no el motor ni el paragolpes) y genera `motor_0..5`: amarillo, rojo, azul, verde, violeta y blanco. Cada auto nuevo toma un color distinto del anterior (`colorAuto` en `changas.ts`).

## R034 — 2026-11-27 · «Reparar el auto» rediseñado con el vano modular del autor
El autor entregó la versión final del arte (`arte/fuentes/motor_modular/`: `base_vano.png`, 10 piezas en estado sano y roto, y `montaje.json` con el lugar de cada capa). Reemplaza a las piezas sueltas de R033; los seis colores de auto se mantienen.
- **Escena:** el vano (340 × 227 px de mundo) ocupa la izquierda y la bandeja de repuestos la derecha, en 2 columnas × 5 filas. Cada pieza es una capa en su lugar exacto, en el orden de dibujo del `montaje.json`.
- **Piezas:** 13 capas, de 10 tipos. Las cuatro bujías se rompen cada una por su lado y comparten un repuesto. Hay repuesto también para el radiador y el bloque del motor.
- **Cómo se juega:** se toca la pieza rota y después su repuesto. Acertar da puntos. Un repuesto equivocado resta 2. Tocar una pieza sana resta 1. Los autos nuevos traen más averías, hasta 4.
- **Cómo se elige la pieza tocada:** se mira el dibujo de cada capa con 4 px de mundo de margen, para acertarle a las bujías y a la correa. Si bajo el dedo hay una pieza rota, gana esa aunque haya otra encima.
- **Imágenes:** `scripts/arte/taller_modular.py` las reduce al tamaño exacto con que se muestran (escala 1) y repinta la chapa del vano en seis colores (cada auto nuevo, uno distinto). Se retiraron los scripts y las imágenes de R033.
- **Pendiente de ver:** las piezas rotas se distinguen por el dibujo, sin marca; si resulta difícil en el celular, se puede agregar un destello leve.

## R035 — 2026-11-27 · Se quita «Reparar el auto» y «Reponer el almacén» se vuelve más dinámico
- **Se quita «Reparar el auto»** (no le gustó al autor): escena, arte generado, script, reglas, pruebas y su lugar en el catálogo. La etapa 8 (taller) queda con las demás changas disponibles. El auto del taller ahora solo se mira. El arte del autor sigue en `arte/fuentes/motor_modular/`.
- **Especiales en el tres en línea** (reglas en `rompecabezas.ts`, función `paso`):
  - Línea de 4: nace una *oferta relámpago* (flechas), que vacía su fila o columna.
  - Línea de 5 o más: nace una *liquidación total* (estrella), que al moverla junto a un producto vacía todos los de ese tipo.
  - Dos líneas cruzadas (L, T o +): nace un *precio bomba*, que vacía 3 × 3.
  - Un especial dentro de una línea o movido a propósito explota, y los que alcanza también (cadena).
- **Segundos de regalo** (hasta 30 s en total): línea de 4 +2, de 5 +3, bomba +2, cada especial que explota +1 (hasta 3) y +1 por cascada.
- **Combo de jugadas:** `Combo` multiplica los puntos si se encadenan jugadas; una jugada inválida o 5 s sin tocar lo cortan.
- **Efectos propios:** rayo de luz que barre la fila o columna, onda y chispas de la bomba, rayos hacia cada producto de la liquidación, destellos y golpe de cámara en las cascadas, carteles que crecen con cada nivel, monedas que vuelan al marcador.
- **Movimiento:** los productos caen al empezar, respiran, se cruzan por encima al intercambiarse, se aplastan al aterrizar y, si Rupert se queda pensando 5 s, se agitan los de una jugada posible.

## R036 — 2026-11-27 · Juego nuevo: «Escalar el edificio» (sin fin, por tiempo)
El autor eligió esta idea entre cuatro (las otras: mozo de bar, cinta de almacén y memoria de golpes).
- **Cómo se juega:** Rupert trepa por tres caños; tocar a la izquierda o a la derecha de la pantalla (o las flechas / A y D) lo pasa al caño de al lado. Se esquiva lo que cae por las ventanas (flores, latas, botellas, medias, cáscaras, zapatos, tazas y cucarachas) y se juntan las monedas.
- **Tiempo:** empieza con 30 s y no hay duración fija. Cada piso suma 1,5 s, cada moneda 1 s y cada golpe resta 3 s; cada 10 pisos hay festejo y 3 s más. Tope de 45 s acumulados. La partida termina cuando el tiempo llega a cero.
- **Dificultad:** se sube cada vez más rápido (tope 170 px/s, y más rápido en etapas altas) y cae algo más seguido (de 1,2 s a 0,45 s). Desde el piso 8 a veces caen dos a la vez, siempre con un carril libre.
- **Puntos:** 2 por piso, uno más cada 10 pisos, 3 por moneda, y el combo de pisos sin golpes los multiplica.
- **Arte:** sin imágenes nuevas. La fachada (ladrillos, ventanas, caños y balcones) se dibuja por código; Rupert usa su animación de caminar de espaldas.
- **Disponible:** en la ciudad, etapas 5 a 9. Reglas en `src/core/escalada.ts`; escena en `src/escenas/Escalada.ts`.
- **Arreglo (v0.22.1):** se quitó la línea blanca que se encendía al pasar de piso: quedaba fija a la altura de Rupert, mientras los balcones de la fachada seguían bajando, y parecía un error.

## R037 — 2026-11-27 · Rupert con ropa de trabajo escalando
El autor entregó dos tiras de 4 poses (`arte/fuentes/rupert_escalar.png` y `rupert_escalar_alt.png`). Se usó la primera, porque en ella el brazo y la pierna que suben van de lados opuestos, como al trepar de verdad. La otra queda guardada.
- `scripts/arte/rupert_escalar.py` borra el caño de la tira (el juego ya dibuja los suyos) y la deja a 54 px de alto de mundo (108 en pantalla), con el eje del caño en el centro de cada cuadro, así que al ponerlo en un carril queda justo sobre su caño.
- La animación va a 8 cuadros por segundo y se acelera con la velocidad de subida.
- Rupert sube así en todas las etapas: casco amarillo, overol azul y cinturón de herramientas.

## R038 — 2026-11-27 · «Escalar el edificio»: 30 segundos para llegar al dpto, con macetas y más peligros
El autor pidió que la partida no se haga larga: 30 segundos para trepar hasta el dpto, y más cosas que caen.
- **Meta y tiempo:** 30 s de tiempo inicial y también de tope. Hay que subir 20 pisos hasta el dpto. Cada piso devuelve 0,5 s, cada moneda 1 s y cada golpe resta 3 s. Cada 5 pisos hay festejo con 1 s de regalo. Llegar da 20 puntos más 3 por cada segundo que sobra; si se acaba el tiempo antes, se cobra lo juntado.
- **Peligros nuevos (con el arte que ya había):**
  - *Maceta* (la planta del juego), desde el piso 3. Cae más rápido y avisa con un «!» rojo sobre su caño medio segundo antes.
  - *Paloma*, desde el piso 6. Zigzaguea de un caño al de al lado.
  - *Mueble* (heladera, tele o lámpara), desde el piso 10. Es lo más pesado y también avisa.
  - Los objetos livianos suman osito, toalla y caja a los que ya caían.
- **Dpto:** al final, el piso del dpto baja por la pantalla. Rupert va a la puerta, la abre y entra. En el último tramo ya no cae nada.
- **Arte provisorio:** el piso del dpto (pared clara, puerta, ventanas con flores y felpudo) se dibuja por código hasta que haya arte del autor.

## R039 — 2026-11-27 · Arte de la escalada: fachada, dpto, golpe, entrada, ropa tendida y macetas
El autor entregó dos hojas (`arte/fuentes/escalada_fachada.png` y `escalada_extras.png`) con los diseños que faltaban.
- **Fachada:** ahora es una tira de 6 pisos (`escalada_fachada.png`) armada por `scripts/arte/escalada_fachada.py`: ladrillos con la paleta del arte, cornisas de piedra y las ventanas del autor (flores, persianas, cortinas, la abuela y el gato), colocadas entre caños para que éstos no las tapen. Reemplaza a la que se dibujaba por código.
- **Dpto 3B:** el piso con la puerta cerrada y con la puerta abierta (luz cálida), con su cartel. Rupert camina de perfil hasta la puerta (la puerta queda en `X0 + 88`), la abre, entra y desaparece.
- **Rupert golpeado:** pose de aturdido con estrellas, agarrado al caño, durante 0,7 s. `scripts/arte/escalada_extras.py` le saca el caño a la hoja, cuidando de no borrar la cara.
- **Ropa tendida (obstáculo nuevo):** una soga con remeras que cubre dos carriles contiguos, desde el piso 5. No cae: baja con la fachada, así que se ve venir. Siempre queda un carril libre. Choca a 62 px del centro de la soga.
- **Maceta:** reemplaza a la planta con la maceta nueva; al golpear, aparece la maceta rota y se cae.
- **Planta baja:** el cartel «ALMACÉN» y el toldo se ven al empezar y se van para abajo al trepar.
- **Cartelitos de golpe:** los de la soga tienen frases propias.
- Versión 0.25.0.
- **Arreglo (v0.25.1):** en el callejón, desde la etapa 1, la ducha salía dos veces: el fondo `callejon_e1` ya trae la cabina pintada y el juego le dibujaba otra encima. Se dejó la pintada (es la del autor) y se borró `ducha_callejon_1.png`. La cabina pintada ahora hace de ducha: se toca, la puerta es el hueco de adentro (`cabinaPintada` en `Ducha`, `src/core/lugares.ts`) y se cierra con un panel recortado del fondo. La etapa 0 sigue con su cabina dibujada, porque ese fondo no trae ninguna.

## R040 — 2026-11-27 · Caja de aportes en cada escenario
El autor entregó el dibujo de la «caja de donaciones» (`arte/fuentes/caja_donaciones.png`, caja de madera con un corazón rojo) y pidió ponerla en cada escenario, visible pero sin molestar.
- **Dónde:** es un objeto del suelo (campo `caja` de cada `Escenario`, `src/core/lugares.ts`) y se dibuja a la altura del suelo, así que Rupert puede pasar por delante o por detrás. Va siempre en un rincón, lejos de las zonas de trabajo y por encima de la barra de botones: callejón (junto a la farola), plaza, ciudad, taller, pieza, instituto, casa y jardín.
- **Tamaño:** 20 px de mundo en la calle; 26 o 32 en los interiores, que están dibujados más cerca (`caja_40`, `caja_52` y `caja_64` en pantalla; `scripts/arte/caja_donaciones.py`).
- **Uso:** se toca, y el menú ofrece «Mirar» (frase de Rupert) o «Usar», que abre el fondo del barrio, igual que el botón «Aportar».
- **Brillito:** cada 5 s sale un destello de 4 estrellitas, para que se note sin llamar la atención.
- **Nombre:** dentro del juego se llama «Caja de aportes» y no «de donaciones», porque `compras.ts` fija que todo es ficción y se habla de aportar al fondo, nunca de donar. Si quieres otro nombre, se cambia en `zonaCaja`.
- **Fuera:** las visitas especiales (barbería, biblioteca) no la llevan, porque son escenas cortas con Rupert en un lugar fijo.
- Versión 0.26.0.
- **Arreglo (v0.26.1):** la ducha del callejón de la etapa 0 medía 58 px de mundo y la pintada del fondo de las etapas 1 y 2, unos 88. Se regeneró `ducha_callejon_0.png` a 88 (`scripts/arte/duchas_nuevas.py`, no estirada) y se puso en el mismo lugar (x 226, y 149), así que no cambia de tamaño al pasar de etapa.

## R041 — 2026-11-27 · Epílogo de la primera parte y récords por changa
El autor pidió cerrar la historia al cumplir todas las metas, con final abierto a una segunda parte, y una revisión profunda del juego (documento aparte).
- **Epílogo** (`src/escenas/Epilogo.ts`, textos en `EPILOGO`, `CARTA_EPILOGO` y `CIERRE_EPILOGO` de `src/core/textos.ts`): 7 páginas con recuerdos (callejón, plaza, ciudad, jardín y casa), cada una con su fondo moviéndose despacio, el Rupert de esa etapa y el texto escrito letra por letra. Esa noche alguien golpea la puerta: no hay nadie, solo una caja de cartón con una llave oxidada y una carta («El callejón te necesita. Los de antes, también. Ven solo. Trae jabón.»). Cierra con «Fin de la primera parte» y «Continuará en "Rupert 2: De vuelta al barrio"». El nombre de la segunda parte es provisorio.
- **Cuándo se ve:** al cumplir la última meta, entre la mudanza y la llegada a la casa (una sola vez: `finalVisto` en la partida). Después, desde el título con el botón «Ver el final». Tocar completa el texto o pasa de página; «Saltar» va al cartel final.
- **Récords:** cada changa guarda el mejor puntaje (`records` en la partida). El cartel final muestra el récord y, al superarlo, «¡Nuevo récord!» con brillo. La primera partida de cada changa no lo anuncia.
- Versión 0.27.0.

## R042 — 2026-11-27 · Fase 1 de la revisión: sonido, vibración, carga por partes, WebP y tutorial corto
El autor aprobó la hoja de ruta de la revisión (R041) por etapas. Esta es la fase 1. Pidió además que las changas de «Recuerdos» se vean en gris: va en la fase 3, junto con ese menú.
- **Sonido** (`src/audio/sonido.ts`): todo sintetizado con Web Audio, sin archivos ni licencias. Es provisorio y se puede cambiar por música compuesta sin tocar las escenas.
  - 25 efectos: toque, abrir y cerrar panel, moneda, aporte, acierto, error, combo, récord, meta, golpe, salto, tic de los últimos 5 s, aviso, fin de changa, agua, tres golpes en la puerta, puerta, comer, pop del almacén, giro de caños, chispa, caída, tecla del epílogo y festejo.
  - Música por lugar (callejón, plaza, ciudad, interiores), una para las changas, otra para el título y otra para el epílogo. Cada tema sale de una progresión de acordes con melodía fija (semilla), así que siempre suena igual.
  - «Voz» de Rupert: un murmullo de sílabas mientras aparece su globo, más grave si está triste y con la última sílaba hacia arriba en las preguntas.
  - Se silencia al pasar a segundo plano. Un mismo efecto suena como mucho cada 35 ms.
- **Vibración** (`src/audio/vibrar.ts`, plugin `@capacitor/haptics`): suave en los aciertos, fuerte en errores y golpes, y de logro en metas, récords e insignias. En el navegador usa `navigator.vibrate` si existe.
- **Ajustes → Sonido y vibración:** música, efectos y vibración por separado. Se guardan en el teléfono (`rupert.preferencias.v1`), no en la partida.
- **Carga por partes:** `Arranque` carga solo el fondo y las tiras de Rupert de la etapa actual, los objetos y la interfaz, y abre el título. La escena `Carga` baja el resto en segundo plano, empezando por la etapa siguiente. Si se abre una changa, una visita o el epílogo antes de que termine, aparece «Rupert se pone el overol... N %» y sigue solo. En el navegador de pruebas: título en 1,0 s y todo cargado en 2,3 s.
- **WebP:** al compilar, `vite.config.ts` pasa las imágenes a WebP sin pérdida, de 7,42 a 5,61 MB (24 % menos). Los PNG siguen siendo la fuente en `public/`, y en desarrollo se usan ellos (`EXT` en `Arranque.ts`). El favicon queda en PNG.
- **Tutorial corto:** tres pasos (Rupert; caminar y explorar, sobre la primera cosa con changa; el botón Changas). El resto lo explican **consejos en contexto** que aparecen una sola vez cuando hacen falta (`consejoPendiente` en `estado.ts`):
  - necesidades, con alguna barra por debajo de 40;
  - tienda, sin comida, con hambre y monedas para comprar;
  - fondo, con 50 monedas y nada aportado;
  - hablar, con el ánimo por debajo de 50;
  - menú y pausa, después de jugar dos changas distintas.
  Las partidas anteriores, que ya vieron el tutorial largo, no reciben consejos. «Ajustes → Tutorial → Ver» muestra los consejos otra vez.
- Versión 0.28.0.

## R043 — 2026-11-27 · Fase 2 de la revisión: misiones diarias, metas intermedias, avisos, registro del barrio y día de gracia
El autor pidió avanzar con la fase 2 y revisar después.
- **Misiones diarias** (`src/core/misiones.ts`): tres por día, propias de cada jugador, con premio de 10 a 40 monedas. Completar las tres da 50 monedas y una sopa.
  - Se eligen con una semilla del día y la etapa, así que son las mismas aunque se reabra el juego.
  - Tipos: hacer 3 changas, jugar 2 veces a una changa concreta, ganar monedas en changas (60 + 20 por etapa), aportar 10 PA (20 desde la etapa 5), comer, asearse, charlar, encontrar algo en el suelo y superar un récord (solo si ya hay alguno).
  - Botón «Misiones» arriba a la derecha del hogar: muestra «n/3», o «(n!)» y late si hay alguna para cobrar.
  - Al cumplir una, en cualquier pantalla baja un cartelito con la frase de Rupert. Las misiones no avanzan antes de terminar el tutorial.
- **Metas intermedias:** al 25, 50 y 75 % de cada meta pasa algo chico (`HITOS_INTERMEDIOS` en `textos.ts`, 27 frases). Sale un cartelito, Rupert lo cuenta y da 10 monedas. Si el fondo salta varios cuartos de una vez, se festeja solo el más alto.
- **Avisos al teléfono** (`@capacitor/local-notifications`, `src/red/avisos.ts`; el plan, en `src/core/avisos.ts`): notificaciones locales que el teléfono programa al salir del juego y borra al volver. Son tres como mucho:
  - hambre, cuando vaya a bajar de 25;
  - regalo del día, mañana a las 10;
  - racha por cortarse, mañana a las 20, con racha de 2 días o más.
  Se ofrecen una vez, con un cartel de Rupert, después de cobrar la primera misión. Si acepta, aparece el cartel de permiso de Android. Se apagan en «Ajustes → Sonido, vibración y avisos». Solo en la app; se quitó el permiso de alarmas exactas que suma el plugin, porque Google Play lo restringe y no hace falta.
- **Registro del barrio:** pestaña «Vecinos» en el fondo, con los 8 últimos aportes del barrio y el apodo de quien aportó.
  - Los apodos los inventa el juego («Gato del Kiosco», «Paloma de la Fuente»; 144 combinaciones), así que no se muestra nada personal. Los aportes propios aparecen como «Tú».
  - Con servidor, los da `GET /barrio` (migración `0002_registro.sql`). Sin servidor, un vecino simulado cada 9 minutos, y la pestaña lo aclara.
  - En el hogar, Rupert agradece por su apodo cuando un vecino aporta, como mucho cada 3 minutos.
- **Día de gracia:** si se falta un solo día, la racha (de 2 o más) sigue, una vez cada 7 días. Rupert lo avisa. Si se faltan dos días, o se vuelve a faltar en esa semana, la racha se corta como antes.
- **Arreglos:**
  - El título de la meta en la pantalla del fondo se encimaba con el número: ahora muestra solo la primera frase del hito.
  - El cartelito crece si el texto ocupa más de una línea.
- Versión 0.29.0.

## R044 — 2026-11-27 · Fase 3 de la revisión: tres changas nuevas, Recuerdos en gris y cambios de catálogo
El autor pidió avanzar con todo lo propuesto en la revisión y agregó que las changas de «Recuerdos» se vean en gris.
- **Cargar la mudanza** (etapas 8 y 9; escena `Mudanza`, reglas en `src/core/mudanza.ts`): se arrastra cada caja o mueble al baúl del auto, que es una grilla de 8 × 5.
  - Se ve en verde o en rojo dónde caería. Un toque o «Girar» gira la pieza, y «Descartar» la deja en la vereda (−3).
  - Las piezas grandes salen al principio y las chicas al final, siempre una que entre si queda lugar.
  - Cuando ya no entra nada, o con «Cerrar baúl», se cobra el baúl: 40 lleno, 20 desde el 85 % y 10 desde el 70 %, con 6 s extra. Después llega otro auto.
  - También se juega tocando el auto del taller.
- **Turno en la cafetería** (etapas 7 a 9; escena `Cafeteria`, reglas en `src/core/cafeteria.ts`): tres mesas piden de 1 a 3 cosas, con pedidos más largos a medida que avanza el turno.
  - Se tocan los platos del mostrador para cargar la bandeja (hasta 3) y después la mesa.
  - Si la bandeja no es exactamente el pedido, el cliente se queja, pierde paciencia y la bandeja se vacía. Si se le acaba la paciencia, se va (−3).
  - Paga 4 por cosa y hasta 6 de propina según la paciencia que le quedaba. También se juega tocando los pupitres.
- **Cuidar el jardín** (etapa 9; escena `Jardin`): seis canteros sobre el fondo del jardín. Aparecen sed, yuyos y palomas, y tocar el cantero lo resuelve.
  - Al regar la planta crece, y a la tercera vez florece (+10).
  - Lo que se deja más de 4,2 s hace daño: la planta se achica y resta 2.
  - También se juega tocando el jardín de la casa.
- **Arte provisorio:** las tres changas usan imágenes que ya tenía el juego (electrodomésticos, cajas, osito, comida, planta, flor, paloma y los peatones de los volantes). El baúl, las mesas, el mostrador, los canteros, el yuyo y la gota se dibujan por código. La lista de arte para reemplazarlo está en la respuesta al autor y en la revisión.
- **Recuerdos:** las changas que ya quedaron atrás (`recuerdos()` en `minijuegos.ts`) se juegan desde «Changas → Recuerdos». Se ven en gris, no pagan monedas ni cuentan para las misiones, y el récord sí cuenta.
- **Panel de changas:** va en páginas de 5, con el récord de cada changa en el título. Las descripciones largas se cortan con «…» en vez de pisarse con el botón; esto vale para todos los paneles.
- **Cambios de catálogo propuestos en la revisión:**
  - La carrera de ratones pasa a ser «Carrera del domingo»: solo los domingos, en todas las etapas.
  - La entrevista de trabajo se juega una sola vez, desde la etapa 4, y después queda en Recuerdos.
  - El reparto en bici sigue hasta la etapa 9.
- **Partida:** `jugadas` cuenta cuántas veces se jugó cada changa.
- **Pendiente de arte:** la ropa de Rupert y los muebles nuevos de la casa (sillón, cama, alfombra...). Los objetos de los minijuegos ya se habían descartado como decoración (R014), así que esto espera los dibujos.
- Versión 0.30.0.

## R045 — 2026-11-30 · Arte del autor para la fase 3: cafetería, jardín, mudanza, muebles, ropa e ícono de avisos
El autor entregó siete hojas (`arte/fuentes/fase3/`). `scripts/arte/fase3_arte.py` las recorta y las deja a escala; las imágenes se convierten a WebP al compilar.
- **Cafetería:** el fondo nuevo (`fondos/cafeteria`) y tres estudiantes con su pupitre, cada uno con tres caras (espera, contento, enojado).
  - Reemplazan a los peatones y a las mesas dibujadas por código. La cara acompaña la espera: se enoja con poca paciencia, se pone contenta al recibir lo que pidió y se enoja un momento si se le sirve mal.
  - No se repite el mismo estudiante en dos mesas a la vez.
- **Jardín:** cantero de madera, brote, planta mediana, planta grande, flor, yuyo y regadera.
  - La planta va de brote a planta grande y de ahí a flor.
  - Al regar aparece la regadera, que se inclina y salpica.
  - Se ven un 35 % más grandes que en la hoja, para que se lean en el teléfono.
- **Mudanza:**
  - El auto amarillo con el baúl abierto es ahora el baúl. La grilla pasó a 10 × 4 casillas de 22 px, que es la forma del hueco del dibujo.
  - Las cuatro cajas nuevas (chica 1 × 1, alta 1 × 2, mediana 3 × 2, grande 4 × 2) reemplazan a la caja y al cartón, y ocupan sus casillas sin el fondo de cartón.
  - La tapa se cierra en amarillo y el auto se va por la derecha.
- **Muebles de la casa** (decoración):
  - sillón (350 monedas), cama (400) o estantería (220), contra la pared izquierda; la estantería también va en el rincón de la lámpara;
  - cuadro (160) en la pared de arriba;
  - alfombra (140) en el piso, con una franja fina para tocarla y que no tape el suelo;
  - perro adoptado (100) en su rincón; respira y tiene frase propia: «se llama Contenedor».
  Hay cuatro huecos nuevos: `mueble`, `pared`, `alfombra` y `perro`. Lo que está en el suelo se ordena con Rupert, así que él puede pasar por delante o por detrás.
- **Ropa de Rupert** (`src/core/ropa.ts`): gorro (80), gorra (90), sombrero (150), anteojos (120), bufanda (70) y pañuelo (60). Va una prenda por lugar (cabeza, cara y cuello).
  - Se compra y se pone desde el verbo «Ropa» al tocar a Rupert. Ponerse una ya comprada es gratis.
  - Está a la venta desde la etapa 3, cuando Rupert estrena ropa; antes tiene el pelo largo y la cabeza no se puede medir bien.
  - En cada cuadro se busca lo más alto del dibujo, así la prenda sigue el vaivén al caminar. Se usan las medidas de cabeza de cada etapa (`CABEZA`).
  - De perfil se usa el dibujo de perfil, espejado cuando camina a la izquierda. De espaldas no se ven los anteojos, y durmiendo o lavándose no se ve nada.
  - Por ahora solo se ve en el hogar.
- **Ícono de los avisos:** la silueta del autor en `drawable-*dpi/ic_stat_rupert.png`, de 24 a 96 px. Los avisos lo usan, tintado de naranja.
- Versión 0.31.0.

## R046 — 2026-12-01 · Cómo se juega al empezar cada changa, bandeja más grande y ropa gratis en pruebas
El autor pidió explicar cómo se juega al principio de cada changa, agrandar lo que se carga en la bandeja de la cafetería y poder ver la ropa en Rupert sin pagarla.
- **Cómo se juega:** al empezar cualquier changa se abre la escena `Instrucciones` (textos en `COMO_SE_JUEGA` de `minijuegos.ts`, de 2 a 4 pasos numerados por changa) con el récord si ya hay uno.
  - La changa queda congelada (reloj, animaciones, todo) y se ve detrás, sin el fundido de entrada.
  - Arranca con «¡A jugar!», tocando en cualquier lado, Enter o espacio. Hay un instante de espera para que el mismo toque que abrió la changa no la arranque de golpe.
  - Se muestra siempre, no solo la primera vez.
  - El aviso corto que cada changa mostraba al empezar ya no aparece (`aviso` lo saltea mientras la changa arranca), porque repetía lo mismo y tapaba el juego. Los avisos de durante la partida siguen.
- **Cafetería:**
  - La bandeja es más grande y lo cargado se ve a 30 px de mundo (antes 22), casi como en el mostrador. El último que se carga rebota.
  - Los globos de pedido también son más grandes (22 px).
- **Ropa gratis en el modo pruebas:** con `?pruebas` toda la ropa se pone sin pagar, para ver cómo le queda a Rupert. En el juego normal mantiene sus precios.
- Versión 0.32.0.

## R047 — 2026-12-02 · Se quita la ropa de Rupert
El autor probó la ropa (R045) y no le gustó cómo queda: pidió que no exista la opción de vestir a Rupert.
- Se borraron `src/core/ropa.ts`, el verbo «Ropa» al tocar a Rupert, su panel, el dibujo de las prendas sobre Rupert, las imágenes `acc_*` y la hoja `arte/fuentes/fase3/accesorios.png`, con su recorte en `fase3_arte.py`.
- La partida ya no guarda `ropa` ni `puesto`. Las partidas que los tenían se cargan igual: esos datos se ignoran y no se devuelven monedas, porque solo se pudo comprar en versiones de prueba y en el modo pruebas era gratis.
- Los muebles, el perro y el ícono de los avisos de R045 siguen.
- Versión 0.32.1.
- **Arreglo (v0.32.2):** en «Escalar el edificio», después de 2 o 3 golpes Rupert podía quedar transparente. El parpadeo del golpe era una animación sobre su transparencia, y cambiar de caño cortaba todas las animaciones de Rupert: si se cambiaba de caño mientras parpadeaba, quedaba a medias. Ahora el parpadeo sale del tiempo de invulnerabilidad en cada cuadro, y al cambiar de caño solo se corta el desplazamiento anterior. El rebotito al cambiar de caño se hace solo si Rupert está en su tamaño, para que no quede agrandado.

## R048 — 2026-12-03 · Mejoras de la prueba como tester
Después de jugar como tester, el autor pidió aplicar las mejoras propuestas sin cambiar la esencia del juego.
- **Economía pareja:**
  - Cada changa tiene un factor de pago (`pago` en `MINIJUEGOS`) para que las monedas por minuto queden parecidas: cafetería 0,5, escalada 0,65, basura 0,85; el resto, 1. Se midió con partidas automáticas bien jugadas: antes la cafetería pagaba unas 580 monedas por minuto y el almacén 270.
  - El combo llega como máximo a ×2 (×1,5 desde 3 aciertos seguidos y ×2 desde 6).
  - Tope blando de aportes: los primeros 60 PA del día cuestan 10 monedas cada uno y los siguientes, hasta 120, cuestan 20. El servidor acepta hasta 120 por día.
- **Dificultad:**
  - Cafetería: los pedidos se alargan cada 2 mesas y la paciencia baja más rápido con el ritmo.
  - Escalada: las caídas se aceleran más (`intervalo` de 1 s a 0,38 s) y desde el piso 6 pueden caer dos cosas juntas.
- **Primera partida:** mientras está el tutorial, tocar a Rupert no hace nada y él no saluda por encima. Los consejos empiezan después de la primera changa.
- **Costados en teléfonos largos:** a los lados del juego se ve el fondo de la escena, ampliado, borroso y oscuro, en vez de barras negras (`src/ui/lateral.ts`). Se copia una versión chica de cada fondo una sola vez.
- **Cartel final de las changas:**
  - Las misiones cumplidas en esa partida se muestran dentro del cartel (hasta 2), en vez de un cartelito que lo tapaba.
  - Botón «Aportar +N PA» con lo ganado, sin pasarse de lo que se puede aportar hoy. Usa la misma función que la pantalla del fondo (`src/red/aportes.ts`).
- **Tienda:** comprar es comer o usar en el momento («Comer ya», «Tomar ya», «Usar ya»). Si Rupert ya está lleno o limpio, se guarda. El texto del pie ya no habla del contenedor.
- **Misiones:** las que no están completas muestran «Falta N» en vez de un «Cobrar» apagado.
- **Cómo se juega:** al pie va la descripción de la changa, con el chiste de Rupert.
- **Pantalla del hogar:** solo dice «Etapa N». La versión y «MODO PRUEBAS» se ven solo en el modo pruebas.
- Versión 0.33.0.

## R049 — 2026-12-03 · Segunda prueba como tester
En la segunda prueba como tester aparecieron seis detalles. El autor pidió arreglarlos.
- **Aportar sin dejar a Rupert sin comer:** con hambre o higiene por debajo de 40 (`necesidadBaja`), el cartel final de las changas muestra «Primero, comer» o «Primero, un baño», apagado, en vez de «Aportar». El consejo «El fondo del barrio» espera a la segunda changa y a que Rupert esté comido y limpio.
- **Escalada:** cada segundo que sobra al llegar al dpto vale 6 puntos (antes 3), y el cartel lo dice. Llegar rápido rinde unas 25 monedas más por partida sin pasar a las otras changas por minuto.
- **Título del cartel:** «Misión cumplida. Creo.» se cambió por «Cobré. Ni yo me lo creo.», porque ahora las misiones se anuncian en el cartel y confundía.
- **Panel de changas:** cada changa tiene su dibujo (`icono` en `MINIJUEGOS`). Primero van las que se pueden jugar; las del domingo y las bloqueadas van después, en gris. La fila de página dice «Más changas», en gris, con «Ver más »».
- **Lo que dice Rupert cuadra con cómo está:** se queja de hambre o de suciedad con el mismo criterio que el cartel final, y no cuenta que comió sándwich si tiene hambre ni que está contentísimo si está bajoneado.
- **Consejos espaciados:** ver arriba; después de la primera changa ya no salen dos seguidos.
- Versión 0.33.1.

## R050 — 2026-12-03 · Rupert sin llave de auto y autos de colores en la mudanza
- **Sin llave en la mano (etapa 8):** en el dibujo de la etapa 8, Rupert sostenía una llave de auto. Se borró de las poses en que la tiene en la mano: quieto (de frente y de tres cuartos), caminando (de frente y de perfil), hablando y triste. El script `scripts/arte/quitar_llave_e8.py` busca el brillo blanco de la llave en cada cuadro, arma la zona de la llave y la rellena:
  - En las vistas de frente copia en espejo el otro lado de la campera.
  - En las otras vistas rellena desde los bordes hacia adentro.
  - Lo que sobresalía del cuerpo queda transparente.
  - En comer, lavarse, festejar y agacharse la llave cuelga del cinturón y no se tocó.
  - En algunos cuadros de perfil y de tres cuartos pueden quedar restos chicos. Si el autor manda una versión limpia de la hoja, se reemplaza.
- **Mudanza:**
  - Se sacó el botón «Cerrar baúl». El auto se va solo cuando ya no entra nada.
  - Se sacó la tapa dibujada por código que bajaba sobre el baúl, porque quedaba mal. Ahora el auto da un saltito, larga humo y se va.
  - Cada auto nuevo es de otro color: amarillo (el original), rojo, azul, verde, celeste, blanco y violeta. Se pinta una vez cambiando el tono de la carrocería del dibujo; las luces traseras quedan como están.
- Versión 0.33.2.
- **Vuelta atrás (v0.33.3):** el borrado de la llave se veía mal y el autor pidió deshacerlo. Las hojas de Rupert etapa 8 volvieron al dibujo original y se quitó `quitar_llave_e8.py`. Para sacar la llave hace falta una hoja limpia del autor. Lo de la mudanza sigue.
