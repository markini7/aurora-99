# Cuaderno de Programación

## En qué estoy

Jornada 1 (14/12/2026): acertijo de la Papelera construido, sin commit (cierra Producción).
- `datos/archivos.js`: `BIN={'no olvidar.bmp':{k:'paint',app:'paint',marca:'fecha'}}` (el nombre se cambia ahí).
- `sistema/archivos.js`: openFile pasa `marca` al Dibujo.
- `programas/dibujo.js`: `marca()/mascara()` dibujan FECHA_TRAZOS en un canvas aparte (38 % del ancho, -4°,
  arriba a la izquierda; trazos 6, relleno 3, round) y lo pasan a `Uint8Array` (alfa > 128). `dot()` se salta esos
  píxeles. Sin bote de Relleno (oculto); goma y «Borrar imagen» pintan blanco. `visto()` mide la fracción de puntos
  de los trazos con tinta alrededor (8 sondas a 6 px); al pasar de 0,5, `chipEvent('fecha')`. Nuevo/Abrir quitan la máscara.
- `chip/pincel.js`: con `w.chipMark` el guion del pincel va al centro del lienzo, fase `mira` (1,8 s) y se aparta.
- `chip/chip.js`: animación `reojo` (ojos y giro lento hacia `#clock`, 2,4 s). `chip/reacciones.js`: evento `fecha`
  (no si SIMON.done ni si está ocupado; se reintenta en el trazo siguiente).

Segunda tanda (rama `jornada-en-curso`, sin commit):
- Chip duda encima de la fecha: `w.chipMark` es ahora el centro de la caja de la máscara ([x,y] del lienzo) o null.
- Menú Inicio: `fitSub(li)` (sistema/escritorio.js) sube el submenú lo que se salga por debajo de `#bar`.
- Calendario: en táctil, casillas de 58 lógicos (unos 36×36 px en el móvil) y ventana de 620 (`TACTIL`).
- RUNMAP: `chip` y `chip.exe`. Instalador de Chip: la ventana lleva `w.chipInst` y no se abre otra.

Tercera tanda (sin commit):
- `visto()` ahora es sí/no: la fecha se da por leída si cada trazo de `trazos` tiene ≥ 60 % de puntos destapados y
  cada tercio del trazo ≥ 50 %. Pintar solo la mitad de arriba ya no hace mirar a Chip.
- Señal de inicio del Simón (`pruebas/simon.js`, `SIMON_ENTRADA`; `pruebas/simon.css`): el 21 parpadea 3 veces
  (120/100 ms, +2 semitonos cada vez, el primero al instante), clase `sintro` atenúa los demás días, marco
  `outline` azul marino en `.cal.simon` (outline y no box-shadow, para no pisar el hundido de `.sk`), primera ronda
  a los 400 ms. Chip gira la cara al calendario si está libre (`lookAt`).
- Ficha 2 (pista fecha → calendario): cancelada por Producción, no empezada.

## Lo que he aprendido

- Para revelar «lápiz sobre papel marcado», la máscara por píxeles en `dot()` basta: línea, rectángulo y pincel pasan por ahí.
- La máscara se guarda con su propio ancho: si el lienzo cambia de tamaño no hay que rehacerla.
- `CM.paints` solo cuenta garabatos de verdad; si Chip está ocupado (rodando, en el aire) al abrir, no hace el gesto.
- En el móvil, un toque abre los iconos (doble toque abre dos ventanas): en las pruebas, `tap()` una vez.

- En el móvil la pantalla lógica es de 620 de alto (`ALTO`) y S ≈ 0,63: 1 px real ≈ 1,6 lógicos.
- El garabato de Chip en el Dibujo normal a veces no sale (en 1 de cada 3 pruebas en el ordenador) aunque esté en reposo al abrir. Ya pasaba antes; no lo he cazado.

- En el móvil, un toque que empieza a pocos px del borde de arriba del lienzo no llega al lienzo (el navegador lo
  desvía a lo de alrededor). Puede pasarle a un jugador que empiece a rayar justo en el borde.

## Ideas para más adelante

- Pista escalonada de la ficha (toquecito con el pincel tras X min sin rayar): no construida, no estaba en DECISIONES.
- Si Chip está ocupado al abrir el archivo, reintentar el gesto cuando quede libre.
