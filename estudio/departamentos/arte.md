# Cuaderno de Arte

## En qué estoy

- Fecha escondida del lienzo en blanco (Papelera): `FECHA_TRAZOS` al final de `datos/imagenes.js` (21/4/98 a mano,
  círculo, flecha y espiral). Falta revisar con capturas la máscara que monte Programación (844×390 y 1100×700).

- 2026-12-14: iconos de la primera mitad (cifrada, recuperar, pieza, pieza_puzle, desinstalador) listos para pegar en
  `arte-iconos.txt`; pendiente que Producción los pegue en `ICON` y que Diseño diga qué es la pieza.

- 2026-12-14: álbum «Casa» y `escaneo2` hechos (ficha C v2: dos gatos negros). Fotos en `imagenes/`, datos en
  `IMGS` (datos/imagenes.js); `programas/fotos.js` suma `ALBUM_CASA` al abrir. Icono `llave` en `arte-iconos.txt`.

### Fotos y licencias (Wikimedia Commons)

| Archivo | Original en Commons | Licencia |
|---|---|---|
| imagenes/casa-kernel.jpg | Black cat on window.JPG | dominio público (cedido por su autor) |
| imagenes/casa-mochi.jpg | Black cat curled up on a sofa in Newcastle upon Tyne, UK.jpg | CC0 |
| imagenes/casa-jardin.jpg | Novice garden.jpg | **sin verificar** (no pude abrir su página; cambiarla si no es libre) |
| imagenes/casa-mesa.jpg | Computer home station.jpg (Jon Sullivan, PD Photo.org) | dominio público |
| escaneo2 (datos/imagenes.js) | Cat-and-computer-monitor-3388.jpg (Vmenkov, 2007) | CC BY-SA 1.0/2.0: hay que acreditar «Vmenkov, CC BY-SA» en los créditos del juego; la imagen derivada hereda la licencia |

Licencias según los buscadores (commons.wikimedia.org no está permitido en la red de la sesión); conviene
confirmarlas en la página de cada archivo antes de publicar fuera.

## Lo que he aprendido

- La letra a mano resulta creíble así: glifos como polilíneas, inclinación de 0,18, un punto cada 3,5 px y un temblor
  suave (ruido acumulado de ±0,5 px). Con más temblor parece letra temblorosa, no escrita deprisa.
- En la caja de 240×110, unas cifras de 40 px de alto con grosor 6 se leen bien. El círculo tiene que dejar aire al 2,
  porque la inclinación lo empuja hacia fuera.

- A 16 px solo se lee la silueta: candado y llave en amarillo oscuro (#e0b000) con contorno negro se distinguen bien
  sobre la carpeta; una flecha con dos puntas confunde, mejor una sola.

- Fotos de Commons sin la API: la ruta es `upload.wikimedia.org/wikipedia/commons/thumb/a/ab/Nombre/960px-Nombre`
  (a/ab = primeros caracteres del md5 del nombre con guiones bajos). Solo valen tamaños estándar (960, 500, 330...).
  Responde 429 a ráfagas: reintentar cada 5-7 s con un User-Agent con descripción.
- El aspecto de carrete se mete en el JPG (blando, cálido, negros lavados, grano, viñeta): igual en todas partes, sin CSS.
- Lo que abre el Dibujo va en base64 dentro del código: si no, con doble clic (file://) el lienzo queda bloqueado.
- Un gato carey muy oscuro pasa por negro a 256 colores si se llevan a gris oscuro los píxeles pardos y oscuros.

## Ideas para más adelante
