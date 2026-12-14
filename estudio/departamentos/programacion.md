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

Jornada 1, segunda parte (programador A, sin commit): memoria de Chip.
- `chip/memoria.js` (nuevo): `MEMORIA` (frag, fallos, logros, tema, recuperar, cola). `memFallo(que)`, `memLogro(que)`
  `memFragmento(src)` (lo llama `fragment`; ignora repetidos). `memDuda()`: entre 2.º y 3.º fragmento, con
  `memFallo('respuesta'|'clave')`, una por minuto. Mientras Chip cuenta su memoria no hace charla ni gestos sueltos.
  Umbral `MEM_FALLOS=2`. Cola `memDecir(lineas,luego)`: Chip dice las líneas cuando está libre; si no está instalado,
  `luego` se hace enseguida y las frases esperan. 1.er fragmento → `mostrarRecuperar()` (icono al escritorio y
  li al final de «Herramientas del sistema», con `ACT.push`); 3.º → `memoriaTotal()` si existe.
- Textos: `MEMORIA_TXT` {temaFallos, temaLogro, temaFragmento, ordenador, sato, total} (listas de frases).
  Acceso: `RECUPERAR_ACCESO` {a, t, i, menu} en datos (lo pone Producción).
- Enganchado (ficha E de diseño): fallos = mina (buscaminas.js), Simón (simon.js), contraseña (arranque.js);
  logros = patrón y victoria normal del Buscaminas, `won()` de cartas.js, media fecha del dibujo (dibujo.js).
- Mejora: `memPasar()` (toque en Chip mientras cuenta su memoria pasa al globo siguiente; enganchado en
  reacciones.js antes de la caricia; mientras cuenta, `cmFace` no deja empezar caricias). `fragment` hace cola (`FRAG`): el 2.º aviso espera a que se cierre el 1.º.
  Falta: la carpeta cifrada (programador C) tiene que llamar `memFallo('clave')` y `memFallo('respuesta')`.


Jornada 1, segunda parte (programador B, sin commit): **Recuperar archivos** (`programas/recuperar.js`/`.css`, id
`recuperar`), según la ficha A de Diseño. Búsqueda de 6 s por sectores (98.304) con filas que salen mientras busca,
Detener, resultados recordados en `REC`; selección múltiple (Ctrl/Mayús; en táctil cada toque marca), 1 s por archivo,
«Recuperado» en cursiva, sobrescrito no se recupera, dañado avisa. Lo recuperado va a `FS` Mis documentos y se abre
(uno) o se abre Mis documentos (varios). Llama a `chipEvent('pieza')` cuando aparece la pieza (sin reacción todavía).
También: `openFile` admite `aviso` y textos de WordPad; `APPS.wordpad` acepta `{name,text}`.

Jornada 1, segunda parte (programador C, sin commit): carpeta cifrada y diario.
- `programas/cifrada.js` y `.css` (APPS cifrada, diario, desinstalador). Sigue la ficha D de diseño (desinstalador
  dentro de la carpeta, no en Mis documentos). Clave = archivo de Mis documentos con `pieza:1` (lo copia recuperar.js).
- `datos/cifrada.js`: `PREGUNTA.huellas` (SHA-256 normalizado) en vez de `respuestas`; bloque `CIFRADA` con los textos.

- Gatos (ficha C v2): `chipSoltado()` al soltar a Chip tras arrastrarlo (chip/reacciones.js). Con 2 fragmentos o más
  y la ventana de arriba en el punto de suelta enseñando una imagen con `chip:'miedo'|'gusto'` (foto del álbum vía
  `w.foto` en programas/fotos.js, o `w.img` del Dibujo buscado en IMGS y RECUPERABLES), reacciona al tocar suelo:
  `CA.miedo` (encoge, tiembla, mira la ventana y se va rodando deprisa) o `CA.gusto` (ojos felices, rueda a la
  ventana y dos saltitos). Sin hablar.

## Lo que he aprendido

- En táctil, dos toques seguidos dan click, click y dblclick: un diálogo con los dos oyentes llama dos veces a
  `close`, y `close` de una ventana ya cerrada hace `splice(-1)` y quita la última de `wins`. Pasa en `wavPicker`.
- Arrastrar iconos con el dedo necesita `touch-action:none`; lo pongo solo mientras hace falta (clase en #screen).


- Un icono nuevo en el escritorio no hay que engancharlo: `bindIcons` escucha en todo `desk`. En el menú Inicio
  basta un `li` con `data-a` = `ACT.push(item)-1`.

- Para revelar «lápiz sobre papel marcado», la máscara por píxeles en `dot()` basta: línea, rectángulo y pincel pasan por ahí.
- La máscara se guarda con su propio ancho: si el lienzo cambia de tamaño no hay que rehacerla.
- `CM.paints` solo cuenta garabatos de verdad; si Chip está ocupado (rodando, en el aire) al abrir, no hace el gesto.
- En el móvil, un toque abre los iconos (doble toque abre dos ventanas): en las pruebas, `tap()` una vez.

- En el móvil la pantalla lógica es de 620 de alto (`ALTO`) y S ≈ 0,63: 1 px real ≈ 1,6 lógicos.
- El garabato de Chip en el Dibujo normal a veces no sale (en 1 de cada 3 pruebas en el ordenador) aunque esté en reposo al abrir. Ya pasaba antes; no lo he cazado.

- En el móvil, un toque que empieza a pocos px del borde de arriba del lienzo no llega al lienzo (el navegador lo
  desvía a lo de alrededor). Puede pasarle a un jugador que empiece a rayar justo en el borde.

- Para probar un programa sin tocar index.html: copia en el temporal con `<base href="file:///ruta/del/repo/">` y el archivo añadido a las listas.

## Ideas para más adelante

- Pista escalonada de la ficha (toquecito con el pincel tras X min sin rayar): no construida, no estaba en DECISIONES.
- Si Chip está ocupado al abrir el archivo, reintentar el gesto cuando quede libre.
