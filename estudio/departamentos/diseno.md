# Cuaderno de Diseño

## En qué estoy

Jornada 1, segunda parte: fichas A–E de la primera mitad (abajo), listas para construir.

Jornada 1, segunda tanda: fichas de señal del Simón (construir ya), pista fecha→calendario y rumbo al entrar (abajo).

Jornada 1 (14/12/2026): ficha del acertijo de la Papelera (rama del Dibujo). Borrador abajo, pendiente de
narrativa (nombre del archivo, por qué lo borró Sato) y arte (letra de la fecha).

### Ficha · «no olvidar.bmp» (versión 2, según DECISIONES.md; construido en jornada 1)

- **Qué ve:** en la Papelera, solo `no olvidar.bmp` (nombre de narrativa). Abierto en el Dibujo: lienzo en blanco.
  Con este archivo no aparece el Relleno; la goma y «Borrar imagen» pintan blanco.
- **Cómo sabe que hay algo (sin decirlo):** está borrado, dice «no olvidar» y está vacío. Chip, que otras veces pinta
  su garabato, acerca el pincel, se queda dudando y se aparta sin pintar. **Debe dudar encima de la fecha** (arriba a
  la izquierda), no en el centro: así el gesto también señala dónde rayar.
- **Qué hace:** rayajos con lápiz, pincel, línea o rectángulo. La máscara (fecha más relleno débil: círculo, flecha,
  espiral) no recibe tinta y queda en blanco.
- **Formato:** `21/4/98` a mano, algo torcida, arriba a la izquierda, a un 38 % del ancho. No va centrada porque en el
  centro se vería el truco. El día es mayor que 12 (así no hay confusión con el formato inglés).
- **Al destaparse más de la mitad:** Chip mira de reojo al reloj de la barra, despacio y sin hablar (instinto, no
  recuerdo). Una vez por archivo abierto; si está ocupado, al siguiente trazo. Umbral del 50 %: bien (destapar rápido
  es jugar bien).
- **Si ya conoce la fecha:** el Simón arranca igual. Si lo ganó, se destapa igual pero Chip no mira al reloj.
  Al reabrir, vuelve en blanco.
- **Toquecito (otra jornada):** si el archivo lleva 90 s abierto y en primer plano sin un solo trazo, y Chip está
  libre, va a la fecha y hace **un trazo corto (unos 25 px) que cruza un palo de la fecha**: sale tinta con un hueco.
  Se aparta sin hablar. Una vez por archivo abierto y como mucho dos por partida. Al primer trazo del jugador se
  cancela.
- **Gesto perdido:** si Chip está ocupado al abrir, no hace el gesto. No es grave (es una pista de tres). Otra
  jornada: reintentarlo una vez cuando quede libre, si el archivo sigue abierto.

### Ficha 1 · Señal de inicio del Simón (para construir YA, jornada 1)

Problema (QA): al pulsar el 21 el día no queda marcado (`.cal.simon .td{background:none}` le quita el resaltado) y
pasan ~800 ms en silencio (`later(round,300)` + 500 ms de la primera ronda). Parece que no ha pasado nada.

- **Cuándo:** al elegir 21/04/1998 en Fecha y hora y solo si `!SIMON.done` (como ahora).
- **Qué ve y oye (unos 0,9 s, sin texto):**
  1. Al instante, el 21 se ilumina en el amarillo del Simón (`sl`) y suena su nota (`simonTone(21)`).
  2. Parpadea tres veces (encendido 120 ms / apagado 100 ms), cada vez con la nota un poco más aguda: «se ha
     despertado algo».
  3. A la vez, el calendario entero cambia de modo: los demás días se atenúan un momento y la rejilla gana un marco
     azul marino de 2 px (el mismo del `sl`) que **se queda mientras dure el juego**. Es la señal permanente de
     «esto ya no es un calendario normal»; se quita en `stop()`, al ganar y al tocar las flechas.
  4. Pausa de 400 ms y empieza la primera ronda (el primer día que se ilumina puede ser cualquiera).
- **Cómo sabe que va bien:** el marco sigue ahí; cada ronda alarga la serie. El fallo (rojo + error) ya se entiende.
- **No hace falta:** cambiar el título de la ventana ni que Chip hable. Opcional si es barato: Chip, si está libre,
  gira la cara hacia la ventana (sin moverse ni decir nada).
- **Archivos:** `pruebas/simon.js` (intro antes de `round()` dentro de `simonStart`; tiempos nuevos), `pruebas/simon.css`
  (clase de marco, p. ej. `.cal.simon{box-shadow:0 0 0 2px #000080}`, y atenuado breve `.cal.sintro [data-d]`).
  `programas/fecha-hora.js` no cambia.
- **Probar:** ordenador y móvil; que el parpadeo se vea en el móvil (casillas de 36 px) y que tocar durante la intro
  no cuente (`busy` sigue a true hasta que acabe la primera ronda).

### Ficha 2 · Pista fecha → calendario más visible (otra jornada)

Compatible con narrativa: Chip no recuerda, actúa por instinto, no habla de ello.
- **Escalera de tres peldaños**, cada uno solo si el jugador aún no ha abierto Fecha y hora tras destapar la fecha:
  1. (ya hecho) Al destapar más de la mitad, mirada de reojo al reloj. Hacerla algo más larga (1,5 s) y que la
     cara gire de verdad hacia abajo a la derecha: hoy casi no se ve.
  2. A los 45 s: Chip baja rodando a la barra y se queda junto al reloj (el «rincón cómodo», ya en el tablero),
     mirándolo. Al llegar, el reloj muestra su globito de sistema con la fecha en números (como Win98 al pasar el
     ratón). Es el sistema quien dice «fecha», no Chip.
  3. A los 2 min: Chip da un golpecito al reloj (como a un aparato que no va) y se ríe flojito. El reloj ya abre
     Fecha y hora al pulsarlo; el gesto enseña que se puede pulsar.
- Se cancela al abrir Fecha y hora. Una vez por partida.
- **Archivos:** `chip/comportamiento.js` y `chip/movimiento.js` (ir al reloj), `programas/dibujo.js` (temporizadores),
  `sistema/escritorio.js` (globito del reloj), `chip/chip.css`.

### Ficha 3 · Rumbo nada más entrar (otra jornada)

Principio: el escritorio debe tener **una sola cosa fuera de sitio** y Chip debe mirarla.
- **Papelera llena:** icono de Papelera con papeles (como Win98 cuando no está vacía). En un escritorio limpio es lo
  único «sucio». Barato y sin historia.
- **Curiosidad de Chip:** tras el saludo, en su primer rato libre, Chip rueda hasta la Papelera, se asoma, se
  aparta, y vuelve a hacerlo de vez en cuando hasta que el jugador la abra. Luego hace lo mismo con el Álbum y el
  Buscaminas (las otras ramas). Sin hablar. *Para Marcos:* es un rasgo de personalidad (Chip curioso, que husmea las
  cosas de Sato); recomiendo aprobarlo porque es la pista que menos rompe el juego.
- **El correo sin leer** («Bandeja de entrada (1)») atrae y es un callejón sin salida (bienvenida genérica). *Para
  Marcos (historia):* que ese correo sin leer sea de alguien cercano a Sato y apunte, sin explicar, a algo del
  escritorio. Si no, quitarle la marca de no leído para no prometer lo que no da.
- **Sin tutoriales ni flechas.** Si a los 3 min no ha abierto nada de las ramas, Chip repite la visita a la Papelera
  con más insistencia (empuja el icono un poco).
- **Archivos:** `sistema/base.js` (icono Papelera llena), `sistema/escritorio.js`, `chip/comportamiento.js`
  (`cmThink`: objetivo de curiosidad), `datos/correo.js`.

## Primera mitad (jornada 1, segunda parte · fichas para construir)

Principio: el jugador es adulto. Ninguna ventana explica qué hacer con lo que ya se entiende solo.

### Ficha A · Recuperar archivos (programas/recuperar.js · datos/recuperar.js)

- **Cuándo aparece:** con el 1.er fragmento. Icono «Recuperar archivos» en el escritorio y en Inicio > Programas >
  Accesorios > Herramientas del sistema (junto a Comprobar disco). Chip lo recuerda, no lo explica.
- **Qué ve:** utilidad de 1999 (estilo Norton UnErase). Arriba: unidad `C:` (lista con solo C:) y botón
  **Buscar**. Debajo, una tabla: Nombre · Carpeta original · Tamaño · Fecha de borrado · Estado. Abajo: botón
  **Recuperar** (gris hasta elegir fila) y barra de estado.
- **Búsqueda:** 6 s. Barra de progreso por sectores («Leyendo sector 41.230 de 98.304...»), con ruido de disco
  (`snd`). Las filas aparecen **mientras busca**, no al final (a 1,5 s, 2,5 s, 3,5 s, 4,5 s, 5,5 s). Se puede
  cancelar. Si se vuelve a abrir, recuerda el resultado (no obliga a buscar otra vez).
- **Archivos (5):**
  | Nombre | Carpeta | Estado | Al recuperar | Abre con |
  |---|---|---|---|---|
  | `llave.key` | C:\Mis documentos | Bueno | Mis documentos | nada: «Archivo de clave de Cifrado Aurora. Úselo desde la carpeta cifrada.» |
  | `lista compra.txt` | C:\Mis documentos | Bueno | Mis documentos | Bloc de notas (relleno; incluye «arena del gato», sin nombre) |
  | `escaneo2.bmp` | C:\Mis documentos | Dañado | Mis documentos | Dibujo: mitad de arriba bien, abajo ruido gris (se ve un gato sobre un monitor, cortado) |
  | `carta banco.doc` | C:\Mis documentos | Dañado | Mis documentos | WordPad: texto con huecos `▒▒▒`; relleno con sabor (narrativa) |
  | `~WRL0412.tmp` | C:\Windows\Temp | Sobrescrito | no se puede | — («El espacio que ocupaba ya está en uso.») |
- **Recuperar:** se elige una o varias filas → 1 s de barra por archivo → Estado pasa a «Recuperado» (cursiva) y el
  archivo aparece en Mis documentos. Los dañados se recuperan igual, con aviso: «El archivo se ha recuperado con
  errores.» Ya recuperado, la fila no se puede recuperar otra vez.
- **Cómo sabe que va bien:** las filas aparecen solas y `llave.key` pide a gritos la carpeta del candado.
- **Pistas:** ninguna. Chip, al aparecer `llave.key`, mira de reojo la carpeta cifrada (sin hablar).

### Ficha B · La pieza: `llave.key`

- Icono de llave (arte). Es una clave a medias: la carpeta pide «Archivo de clave» **y** «Respuesta».
- **Uso (las dos formas):** arrastrar el archivo desde Mis documentos (o desde la ventana de Recuperar) a la
  casilla «Archivo de clave» de la carpeta cifrada, **o** pulsar **Examinar...**, que abre una lista de
  Mis documentos. Cualquier otro archivo: «Este archivo no es una clave válida.» (cuenta como fallo).
- Con la clave puesta, la casilla muestra el icono y el nombre; queda puesta aunque se cierre la ventana.

### Ficha C · Pregunta secreta (versión 2, tras el veto de Marcos)

**Respuestas a Dirección creativa (v1):**
1. Nada: «te miraba» = «vigila». Chip daba la respuesta traducida.
2. Nada: el recuerdo salía solo al coger el fragmento.
3. Sí, y eso es peor: la foto del gato sobre el monitor ya respondía sola; el segundo gato era relleno.
4. Ninguna: las tres decían lo mismo.
5. Manda el diario: Kernel deja el monitor en abril de 1998, cuando Chip habla (21/04). El 22/04/1998 de
   `escaneo2.bmp` es la fecha de **borrado**, no de la foto. «Cuando llegué yo, se bajó» se quita.

**Ficha nueva.** Chip no sabe la respuesta; **es el instrumento**: el jugador lo usa para averiguarla.
- **Pregunta (igual):** «¿Quién vigila mi ordenador?» Respuesta: `Kernel`. Ventana sin cambios.
- **Dos gatos negros, iguales a simple vista.** Álbum «Casa»: «Kernel, 1996» (en el alféizar) y «Mochi, 1998»
  (en el sofá). Ninguno sobre el monitor. Mirando fotos no se puede decidir.
- **El que vigilaba:** `escaneo2.bmp` (recuperado, dañado): un gato negro tumbado encima del monitor CRT; la cabeza
  y la mitad de abajo, en ruido. Es uno de los dos, pero no se sabe cuál. Esfuerzo 1: recuperarlo y entender que
  la pregunta habla de él.
- **Chip distingue a los gatos (participa):** tras el 2.º fragmento recuerda «algo negro que me miraba desde la
  puerta toda la noche y me bufaba» (sin nombre, sin monitor). Desde ese momento **reacciona a las imágenes**:
  - Kernel (foto del álbum o `escaneo2.bmp`): se encoge, tiembla, se aparta de la ventana. Sin hablar.
  - Mochi: se acerca, rueda contento.
  - Lo hace solo si pasa cerca de la ventana; y si el jugador **arrastra a Chip y lo suelta sobre la ventana**
    (Chip ya se arrastra), mira dentro y reacciona al momento. Antes del 2.º fragmento, curiosidad normal.
- **Razonamiento (esfuerzo 2):** «Chip tiembla igual con el escaneo que con Kernel; con Mochi, no.» → Kernel.
  Al acertar, Chip: «Ah. Ese.» y se aparta del icono (inquieta; adelanta la segunda mitad).
- Quien adivine entre dos nombres puede acertar al 50 %; se acepta: el camino razonado existe y Chip ya ha
  enseñado algo de su lado oscuro.

**Cambios de datos:**
- `datos/memoria.js` (`sato`): quitar monitor, calentito, «se bajó» y «te miraba trabajar»; poner «algo negro, la
  puerta, me bufaba, no sé qué le hice» (narrativa).
- `datos/cifrada.js`: `ok` → «Ah. Ese.»; comentarios de ALBUM_CASA: dos gatos **negros**, Kernel en el alféizar.
- `datos/imagenes.js`/`ALBUM_CASA` y `datos/recuperar.js`: campo `chip:'miedo'` (casaKernel, escaneo2) y
  `chip:'gusto'` (casaMochi).
- Imágenes (arte): gatos negros casi iguales; `escaneo2` sin cabeza.
- Programación A/B: reacción de Chip a la imagen de la ventana (al pasar cerca o al soltarlo encima).

### Ficha D · Carpeta cifrada y diario (programas/cifrada.js)

- **Antes:** icono en el escritorio con candado desde el principio («Privado»). Al abrirla: ventana pequeña
  «Cifrado Aurora»: casilla de clave + Examinar..., la pregunta, campo de respuesta, botón **Abrir**.
- **Al acertar las dos:** sonido de cerrojo, el candado del icono se abre (se queda así), y la ventana pasa a ser
  una carpeta normal con dos archivos: `Diario` (icono de libreta) y `desinstalar.exe`.
- **Diario:** visor propio tipo agenda: una entrada por página, fecha arriba, flechas ◄ ►, «Página 3 de 8».
  8 entradas de 1996 a la víspera del apagado (12/11/1999; `STOP_DATE` es el 13). Las tres últimas hablan de
  Chip (narrativa). Se puede leer en cualquier orden con las flechas.
- **3.er fragmento:** al llegar a la última página por primera vez, a los 2 s (lo justo para leerla empezada),
  sale el fragmento con `fragment(src)` desde el diario. Luego, memoria total (segunda mitad).
- **Desinstalador:** se queda en la carpeta (ya abierta para siempre). Si se abre ahora: «No se puede
  desinstalar chip.exe mientras está en uso.» Nada más: el jugador lo recordará solo.

### Ficha E · Memoria de Chip: fallos y logros de hoy

- **Fallo (+1 cada uno):** perder una partida de Buscaminas (normal o especial); fallar en el Simón; contraseña mal
  al iniciar sesión (con `?arranque`); clave no válida o respuesta incorrecta en la carpeta cifrada. Abrir la
  carpeta cerrada sin hacer nada **no** cuenta.
- **Logro (uno basta):** destapar más de la mitad de la fecha en `no olvidar.bmp`; empezar la partida especial del
  Buscaminas (poner el patrón); ganar una partida normal de Buscaminas, Solitario o Carta Blanca.
- El aviso salta con lo primero de: 2 fallos, 1 logro o 1 fragmento (como dice el plan). Una sola vez.

## Lo que he aprendido

- Una fecha con día > 12 evita la ambigüedad DD/MM frente a MM/DD (público inglés).
- El comportamiento habitual de Chip es la mejor pista: romper su rutina avisa sin palabras.
- Toda pista que cambia el estado de un programa necesita una señal inmediata (< 150 ms) y otra que dure mientras
  dure el cambio; si no, el jugador cree que no ha pasado nada (lección del Simón).
- Veto de Marcos: si Chip dice la respuesta (aunque sea con sinónimos), el jugador no hace nada. Chip debe ser
  instrumento: el jugador lo usa y lee sus reacciones.
- Una pregunta secreta con una sola fuente de pistas se adivina; con dos candidatos visibles y un dato de Chip que
  decide entre ellos, se razona.
- Las pistas suben por peldaños de tiempo y se cancelan al acertar: el jugador rápido no ve ninguna.

## Ideas para más adelante

- Recuperar al estilo DOS UNDELETE («?LAVE.KEY: escriba la primera letra»): detalle de época, sin dificultad real.


- Defensa final «Dibujo retorcido»: el lienzo esconde algo pero la máscara se mueve o Chip pinta encima para taparlo.
