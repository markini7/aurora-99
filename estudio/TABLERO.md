# Tablero

Cada tarea: qué es, departamento responsable y, si hace falta, quién revisa. Lo hecho se queda unas jornadas y
luego se borra (queda en las actas y en `docs/ESTADO.md`).

## Por hacer

Heredado de lo decidido en Aurora 98 (`docs/ESTADO.md`, «Decidido, sin hacer»):
- Programas de Sato: consola de comandos, programa de cifrado y chat tipo IRC; su contenido está por diseñar (diseño + narrativa primero).
- Caricia nueva con ratón: parar sobre la cara y moverlo de lado a lado (programación; arte revisa).
- Travesuras de Chip: cerrar una ventana y reírse; saltar sobre una ventana; esconderse (diseño + programación).
- Rincón cómodo de Chip bajo la barra, junto a la hora (arte + programación).
- Modo malo de Chip (arte + programación; narrativa revisa). La personalidad de Chip es decisión de Marcos.
- Guardar la partida (programación).
- Estudio de mercado y juegos parecidos (marketing).

Fallos de la revisión de QA (2026-12-14):
- Fallo QA (molesta, móvil 844×390): en el menú Inicio, Programas > Accesorios se sale por abajo de la pantalla; WordPad queda fuera y no se puede pulsar, y Mapa de caracteres queda medio tapado por la barra. Repetir: Inicio > Programas > Accesorios en el móvil apaisado. Los submenús siempre se abren hacia abajo (`.menu .menu{top:-3px}` en `sistema/sistema.css`); deberían subir para caber, como en Windows 98 (programación).
- Fallo QA (molesta, móvil): las casillas del calendario de Fecha y hora miden unos 18×15 px en pantalla; para el Simón dice (6 días seguidos con el dedo) son demasiado pequeñas y es fácil fallar. Repetir: reloj de la barra > abril de 1998 > 21, en el móvil (programación + arte).
- Fallo QA (detalle, ambos): no se nota que empieza el Simón dice: al pulsar el 21 el día ni siquiera queda marcado y durante casi un segundo no pasa nada; Chip tampoco reacciona. Repetir: elegir 21/04/1998 en Fecha y hora (diseño).
- Fallo QA (detalle, ambos): abrir chip.exe dos veces seguidas antes de que termine la instalación abre dos ventanas de «Instalación de Chip» (una encima de otra). No rompe nada: Chip sale una vez. Repetir: doble clic (o dos toques) dos veces en chip.exe (programación; `chipInstall` en `chip/chip.js` no mira si ya hay un instalador abierto).
- Fallo QA (detalle, ambos): en Ejecutar, escribir «chip» o «chip.exe» dice «No se encuentra». Es lo primero que probaría alguien que acaba de descargar chip.exe. Repetir: Inicio > Ejecutar > chip (falta en `RUNMAP`, `datos/escritorio.js`) (programación).
- Fallo QA (detalle, ambos): la bandera del Buscaminas, en pequeño, parece un «1» rojo; en la captura del Álbum el patrón se puede leer como números y no como banderas (arte).
- Fallo QA (detalle, ambos): en el Correo, «Bandeja de entrada (1)» se corta en la columna izquierda («(1» sin cerrar) (programación).
- Pregunta QA (detalle): el juego se llama Aurora 99 pero dentro todo dice Aurora 98 (ScanDisk, inicio de sesión, banda del menú Inicio, «Acerca de»). ¿Es a propósito? (narrativa/producción).

## En curso

- Jornada 1: dibujo de la Papelera que esconde la fecha del Simón dice. Arte (trazos), programación (máscara, Papelera, Chip), narrativa (nombre del archivo); diseño y QA revisan.
- Jornada 1: revisión completa como jugador nuevo (QA) y arreglo de lo que bloquee.
- Jornada 1: estudio de mercado (marketing).

## En revisión

## Hecho
- Revisión completa del juego como jugador nuevo, en ordenador y móvil (QA, 2026-12-14): fallos arriba, en «Por hacer».
