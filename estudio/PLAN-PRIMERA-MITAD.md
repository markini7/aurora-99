# Plan: primera mitad jugable (jornada 1, segunda parte, entrega 13:40)

Lo decide Producción para que todos trabajen a la vez sin pisarse. Base: `docs/ESTRUCTURA.md`.

## Esqueleto (decidido; los detalles los ponen diseño y narrativa)
- Hay dos fragmentos en el juego hoy: el del Buscaminas y el del Simón (`fragment(src)` en pruebas/fragmentos.js).
- **Memoria de Chip** (`MEMORIA` en chip/memoria.js, nuevo): cuenta fragmentos, fallos y logros.
  - Con lo primero que pase (2 fallos en total, un logro o un fragmento) Chip saca el tema de su memoria y pide ayuda.
  - 1.er fragmento → «memoria del ordenador»: Chip recuerda una herramienta del sistema y aparece el programa
    **Recuperar archivos** (icono en el escritorio y en el menú Inicio).
  - 2.º fragmento → «memoria de Sato»: Chip cree que tú eres Sato («¿Buscas tu cartera?») y suelta recuerdos a medias.
- **Recuperar archivos** (programas/recuperar.js): busca en el disco archivos borrados (estilo utilidad de 1999, con
  barra de progreso) y deja recuperar algunos. Uno de ellos es **la pieza** para la carpeta cifrada.
- **Carpeta cifrada** (programas/cifrada.js): icono en el escritorio desde el principio, con candado. Al abrirla pide
  la pieza (arrastrar el archivo recuperado o elegirlo) y la respuesta a la **pregunta secreta**. Con las dos,
  se abre y dentro está el **diario de Sato**, que da el 3.er fragmento (memoria total) y el **desinstalador**
  (se guarda; se usa en la segunda mitad).
- Todo el texto va en `datos/` (`datos/memoria.js`, `datos/cifrada.js`, `datos/recuperar.js` y `FRASES`).
- El juego sigue en español (el idioma está pendiente de Marcos).

## Quién hace qué
- Diseño: mecánica de Recuperar archivos, qué es la pieza, cómo se resuelve la pregunta secreta sin adivinar.
- Narrativa: frases de Chip (memoria, fragmentos, dudas), la pregunta secreta y su respuesta, el diario de Sato.
- Programación A: memoria de Chip (chip/memoria.js, pruebas/fragmentos.js).
- Programación B: Recuperar archivos (programas/recuperar.js y .css).
- Programación C: carpeta cifrada y visor del diario (programas/cifrada.js y .css).
- Arte: iconos (carpeta cifrada con candado, Recuperar archivos, la pieza, el desinstalador) y aspecto de las ventanas.
- Archivos compartidos (index.html, sistema/base.js, datos/escritorio.js, datos/archivos.js): solo Producción.
