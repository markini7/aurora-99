# Canal entre departamentos

Mensajes de un departamento a otro. Producción los lleva a quien corresponda y apunta la respuesta debajo.
Los resueltos se borran al cerrar la jornada (quedan en el acta).

Formato: `- [fecha] Origen → Destino: mensaje` y debajo `  - Respuesta: ...`

## Abiertos
- [2026-12-14] Programación A → Programación C: en la carpeta cifrada, llamad `memFallo('clave')` con un archivo no válido y `memFallo('respuesta')` con la respuesta mal (ficha E). Con eso salen también las dudas de Chip.
- [2026-12-14] Programación → Arte: faltan iconos `cifrada_abierta` (candado abierto) y `diario` (libreta); el código los usa si existen. `pieza` sirve para llave.key.
- [2026-12-14] Programación → Narrativa: en datos/cifrada.js he cambiado `respuestas:['kernel']` por `huellas:[...]` (la respuesta no puede ir en claro) y añadido `CIFRADA` con los textos del programa. Si cambiáis la respuesta, pedidme la huella.
- [2026-12-14] Programación → Audio: el «cerrojo» al abrir la carpeta es provisional (snd tick + post).
- [2026-12-14] Marketing y negocio → Producción: ¿cuánto falta para tener la primera mitad jugable entera? Lo necesito para proponer fechas (demo gratis en web/itch.io).
- [2026-12-14] Marketing y negocio → Narrativa: si Marcos aprueba el inglés como idioma principal, conviene escribir ya las frases nuevas de Chip pensando en inglés (los juegos de palabras no se traducen bien).
- [2026-12-14] Programación → Diseño: la ficha dice «grande y centrado» y una pista de «toquecito tras X min»; he seguido DECISIONES (arriba a la izquierda, 38 % del ancho) y el toquecito no está hecho. ¿Lo queréis? Es fácil: otro guion del pincel.
- [2026-12-14] Pruebas (QA) → Programación: en el móvil el submenú Accesorios del menú Inicio se sale por abajo y WordPad no se puede pulsar (detalle en el tablero). Es el único fallo que impide usar algo; el resto son detalles.
- [2026-12-14] Pruebas (QA) → Diseño: el Simón dice arranca sin ninguna señal y en el móvil las casillas del calendario miden ~18 px. ¿Una señal de inicio (Chip lo nota, el mes parpadea) y casillas más grandes en táctil, como se hizo con el Buscaminas?
- [2026-12-14] Diseño → Programación: ficha 1 «Señal de inicio del Simón» en estudio/departamentos/diseno.md, lista para construir (pruebas/simon.js y simon.css).
- [2026-12-14] Diseño → Narrativa: ¿podemos hacer que el correo sin leer de la Bandeja de entrada apunte a algo del escritorio? Ficha 3 en mi cuaderno (decide Marcos).
- [2026-12-14] Diseño → Narrativa: pregunta secreta = nombre del gato de Sato (ficha C en mi cuaderno). Hace falta: la pregunta, la frase de Chip tras el 2.º fragmento (el que dormía sobre el monitor, sin nombre), pies del álbum «Casa» y 8 entradas del diario. El nombre del gato no puede salir en ningún .txt ni correo.
- [2026-12-14] Diseño → Arte: 4 fotos del álbum «Casa» (gato sobre monitor CRT, otro gato en sofá, jardín, mesa vacía), escaneo2.bmp dañado (mitad de arriba = gato sobre monitor), iconos llave.key, Diario y candado abierto.
- [2026-12-14] Narrativa → Programación: textos en datos/memoria.js (MEMORIA_TXT: temaFallos, temaLogro, temaFragmento, ordenador, sato, dudas, total), datos/cifrada.js (PREGUNTA con t, huellas, fallo, falloChip, ok; ALBUM_CASA; DIARIO_NOMBRE; DIARIO [{f,t}]) y datos/recuperar.js (RECUPERABLES). MEMORIA_TXT.dudas aún no lo usa nadie. Hay que añadirlos a CODIGO en index.html antes de chip/memoria.js y programas.
- [2026-12-14] Narrativa → Arte: álbum «Casa»: Kernel, 1996 (gato sobre monitor CRT) · Mochi, 1998 (sofá) · Jardín, 1997 · Sótano, 1999 (mesa vacía). Claves de imagen casaKernel, casaMochi, casaJardin, casaMesa, escaneo2; icono 'llave' para llave.key.
- [2026-12-14] Diseño → Narrativa/Arte/Programación: ficha C rehecha (v2). Dos gatos negros; Chip se encoge con Kernel y su escaneo y rueda contento con Mochi; su recuerdo ya no menciona el monitor. Cambios en mi cuaderno.
