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

## Lo que he aprendido

- Para revelar «lápiz sobre papel marcado», la máscara por píxeles en `dot()` basta: línea, rectángulo y pincel pasan por ahí.
- La máscara se guarda con su propio ancho: si el lienzo cambia de tamaño no hay que rehacerla.
- `CM.paints` solo cuenta garabatos de verdad; si Chip está ocupado (rodando, en el aire) al abrir, no hace el gesto.
- En el móvil, un toque abre los iconos (doble toque abre dos ventanas): en las pruebas, `tap()` una vez.

## Ideas para más adelante

- Pista escalonada de la ficha (toquecito con el pincel tras X min sin rayar): no construida, no estaba en DECISIONES.
- Si Chip está ocupado al abrir el archivo, reintentar el gesto cuando quede libre.
