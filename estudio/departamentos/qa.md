# Cuaderno de Pruebas (QA)

## En qué estoy

- 2026-12-14: primera revisión completa como jugador nuevo, ordenador (1100×700) y móvil apaisado (844×390, táctil).
  Probado: arranque con `?arranque` (contraseña mala, pista, «Abrir» de la descarga, contraseña con mayúsculas y
  espacios), instalar Chip, tocar/cosquillas/arrastrar/lanzar/agitar, los 8 iconos del escritorio y las 21 entradas
  del menú Inicio, Dibujo con garabato de Chip, rama del Buscaminas completa (patrón, partida azul, las 10 minas
  escondidas), Simón dice (fallo y victoria; ganado no vuelve a arrancar), apagar y encender, aviso de girar el móvil.
  Sin errores de JavaScript en consola. Fallos apuntados en el tablero con prefijo «Fallo QA».
- 2026-12-14 (segunda pasada): revisión de la pieza «no olvidar.bmp» (Papelera → fecha escondida → Simón). Recorrido
  completo bien en los dos dispositivos, sin errores de consola. Comparado con la versión anterior (worktree en el
  temporal): el «Chip no pinta 1 de 4» es el azar del 45 % a partir de la segunda vez que se abre el Dibujo; ya pasaba.
- Pendiente de volver a probar cuando se arreglen: submenú Accesorios en el móvil, casillas del calendario en táctil.

## Lo que he aprendido

- Montaje: `python3 -m http.server 8731` en la raíz y Playwright de Node (`/opt/node-tools/node_modules/playwright`;
  no hay Playwright de Python). Guiones en el directorio temporal, con un `comun.js` que abre ordenador o móvil y
  hace `click`/`tap` y doble clic/toque según el dispositivo.
- Arrastres táctiles: `page.touchscreen` solo da toques; para arrastrar a Chip o una ventana hay que usar CDP
  `Input.dispatchTouchEvent` (touchStart, varios touchMove, touchEnd).
- El arranque completo con `?arranque` tarda ~35 s hasta que la descarga termina.
- `?prueba` da `__prueba.wins`; la ventana del Buscaminas tiene `cheat()` (ganar) y `especial()` (modo azul): útil
  para no jugar la partida entera. El orden de la secuencia del Simón se lee con un MutationObserver sobre la clase `sl`.
- La mina escondida tras Chip solo se ve si Chip se mueve (diseño, no fallo). Al pulsar minas justo después de mover
  la ventana, una vez el toque no contó (no se repitió en otra pasada): vigilar.
- Los submenús del menú Inicio solo caben en el móvil si son cortos: cada menú nuevo hay que probarlo a 390 de alto.

- Para comparar con la versión anterior: `git worktree add <temporal>/qa-antes <commit>` y servirla en otro puerto.
  Ojo: Programación sigue haciendo commits mientras pruebo; apuntar contra qué commit se prueba.
- En el táctil por CDP, un toque que empieza a 1-3 px del borde del lienzo no llega al lienzo (es el borde): empezar
  los trazos a 10 px dentro.
- Para contar si Chip pintó, mirar si hay tinta en `w.chipCv`; para saber si lo intentó, envolver `cmPaintShow`.

## Ideas para más adelante

- Un guion de humo fijo (no en el repo, en el temporal) que abra todos los programas en los dos dispositivos y mire
  la consola: tarda ~2 min y caza casi todo lo que se rompa.
- Probar en un iPhone de verdad el bloqueo por tocar mucho a Chip (sigue sin confirmar).
- Medir el tamaño de todo lo pulsable en el móvil (mínimo razonable ~30 px en pantalla): calendario, menús, botones
  pequeños de las ventanas.
- Probar con jugadores de verdad el primer minuto: sin `?arranque` no hay nada que diga qué hacer.
