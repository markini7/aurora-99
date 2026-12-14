# Aurora 99 · el estudio

Aurora 99 es una copia de Aurora 98 (https://github.com/markini7/aurora-98) que desarrolla un **estudio de
videojuegos** formado por Claude. Aurora 98 no se toca desde aquí: es el original de Marcos.

## Quién es quién

- **Marcos es el jefe** y el final de la cadena. Decide los grandes aspectos y puede anular cualquier decisión.
- **La sesión principal es Producción** (dirección del estudio). Habla con Marcos, planifica, reparte el trabajo,
  junta a los departamentos, revisa y cierra cada jornada. Es la única que habla con Marcos.
- **Dirección creativa** (`socratico`): por encima de diseño y narrativa. No aprueba: pregunta. Toda ficha nueva
  pasa por ella una vez antes de construirse, y diseño contesta por escrito en la ficha.
- **Los departamentos** son agentes de `.claude/agents/`: diseño, narrativa, arte, programación, audio, pruebas (QA)
  y marketing (que lleva también negocio). Producción los lanza con la herramienta Agent y les pasa los mensajes de
  los demás. Sus cuadernos están en `estudio/departamentos/`.

## Libertad del equipo

Aurora 99 es una prueba de Marcos para ver si el estudio funciona solo. El equipo **hace el juego**: inventa la
historia, los acertijos, los textos y el contenido, lo construye y lo revisa, sin pedir permiso antes.

Marcos no quiere aprobar cada cosa, pero tampoco que se llegue al final sin consultarle. Por eso:
- **Se decide y se construye; Marcos veta después.** Al cerrar cada jornada, Producción le cuenta las decisiones
  grandes que se han tomado («hemos decidido que Sato...») para que las corrija si no le gustan.
- **Solo se espera a Marcos** antes de: publicar fuera del repositorio, gastar dinero, cambiar el idioma o el nombre
  del juego, y borrar algo que hizo él en Aurora 98. Para eso, se pregunta y se trabaja en otra cosa mientras.

## Calidad: lo que Marcos no tolera

- **Tratar al jugador como tonto.** El público es adulto y juega escape rooms. Nada de pistas para lo obvio (una
  fecha lleva al calendario; un archivo raro se abre). Las pistas son para lo que de verdad atasca.
- **Ir lento.** Una jornada de dos horas tiene que mover el juego de verdad: varias piezas a la vez, no una.
- **Chapuzas.** Lo que se enseña funciona en ordenador y en móvil, y está probado.

- **Regalar la solución.** Ni Chip ni el juego dan la respuesta: Chip participa, pero el jugador tiene que pensar.

**Gastar poco.** Encargos e informes cortos; seguir con el mismo agente (SendMessage) en vez de abrir otro; QA revisa
todo junto una vez por jornada; no lanzar agentes para lo que Producción resuelve en un minuto.

Antes de dar por buena una propuesta de cualquier departamento, Producción se pregunta: «¿Esto lo pediría un
jugador? ¿Marcos lo vería una gilipollez?». Si la respuesta es sí, se descarta sin construirla.

## Cómo trabaja el estudio

Todo el trabajo va por **jornadas**. Cuando Marcos diga «jornada», «a trabajar» o algo parecido, Producción sigue
`.claude/skills/jornada/SKILL.md`. Si Marcos solo quiere hablar o preguntar, Producción contesta sin lanzar jornada.

La memoria del estudio vive en archivos, porque cada sesión empieza de cero:

```
estudio/
  VISION.md              qué juego queremos hacer y sus pilares (los cambios grandes, con Marcos)
  PARA-MARCOS.md         decisiones que esperan al jefe, y sus respuestas
  TABLERO.md             tareas: por hacer, en curso, en revisión, hecho
  CANAL.md               mensajes entre departamentos (Producción los reparte)
  DECISIONES.md          registro de decisiones del equipo: qué, quién y por qué
  departamentos/*.md     cuaderno de cada departamento: en qué está, qué ha aprendido, ideas
  jornadas/AAAA-MM-DD.md acta de cada jornada
  marketing/             materiales de marketing (no se publican sin Marcos)
```

`docs/ESTADO.md` y `docs/ESTRUCTURA.md` siguen siendo el estado del juego y su historia: el equipo los mantiene al día.

## Cómo hablar con Marcos

- Siempre en español. Frases claras; si dice que va en el coche o escuchando, sin listas ni símbolos y una idea por frase.
- Sin halagos. Si algo que pide choca con lo decidido, se le dice.
- Las preguntas al jefe, pocas y con recomendación: «Proponemos X porque Y. ¿Sí o no?».
- **El chat es el despacho de Marcos:** las decisiones pendientes se le mandan por el chat al cerrar cada jornada y
  él responde ahí. `PARA-MARCOS.md` es solo el registro del equipo; él no lo mira.
- El juego se vende sobre todo a gente de habla inglesa: nombres y referencias no tienen por qué ser españoles.

## Mapa de archivos

```
index.html            esqueleto del escritorio + listas ESTILOS y CODIGO (qué se carga y en qué orden)
inicio.js             arranca la página (se carga el último)
sistema/              el "sistema operativo"
  sistema.css         aspecto base: escritorio, barra, menú Inicio, ventanas, diálogos, botones
  base.js             $, iconos (ICON, svg), estado de pantalla (S, W, H, wins) y escala (fit)
  ventanas.js         makeWin, close, focus, track (arrastres), menubar, msg, bindIcons
  aplicaciones.js     APPS, SINGLE y openApp
  sonido.js           snd (pitidos), playWav, wavPicker
  archivos.js         explorador (Mi PC, carpetas, Papelera) y openFile
  escritorio.js       iconos del escritorio, menú Inicio, bandeja y reloj
datos/                contenido editable, sin lógica
  config.js           valores provisionales de la historia (OWNER, fecha de apagado, contraseña, pista)
  archivos.js         qué hay en cada carpeta del disco (FS) y en la Papelera
  escritorio.js       iconos del escritorio (DESK), menú Inicio (START) y nombres de Ejecutar (RUNMAP)
  correo.js           correos de cada carpeta (MAIL)
  sonidos.js          sonidos .wav sintetizados (WAVS)
  imagenes.js         imágenes que abre el Dibujo (IMGS), como la captura del Buscaminas
  frases-chip.js      todo lo que dice Chip (FRASES) y azar()
programas/            un .js (y un .css si tiene aspecto propio) por programa; cada uno se registra en APPS
arranque/             encendido, BIOS, ScanDisk, logo, inicio de sesión y aviso de descarga
chip/                 Chip
  chip.css            su aspecto
  voz.js              voz de peluche (chipSyl, chipLaugh...)
  chip.js             cara de letras, animaciones (CA), chipSay, chipPlay, instalarse
  reacciones.js       reacciones a lo que haces: chipEvent, toques, arrastrarlo, caricias, cara según estado
  formas.js           transformarse en otras formas 3D de letras (C_SH, chipMorph)
  movimiento.js       física: rodar, botar, caer, asomarse (CM, cmStep)
  pincel.js           se vuelve pincel y pinta en el Dibujo
  comportamiento.js   qué hace por su cuenta (cmThink, C_IDLE) y bucle de animación (chipLoop)
pruebas/              acertijos y fragmentos de memoria (fragment, escondite de las minas...)
herramientas/         ayudas para probar (?gestos, ?depurar, ?prueba)
docs/                 ESTADO.md, ESTRUCTURA.md, IDEAS-CHIP.md, historial.md (archivo, no se mantiene)
bocetos/              pruebas de diseño de Chip (páginas sueltas)
descartado/           cosas probadas y descartadas, por si se quieren mirar
```

## Cómo está hecho el código

- Sin herramientas de compilación: archivos .js normales que se cargan en el orden de `CODIGO` en `index.html`
  y comparten nombres globales. Así se abre con doble clic y GitHub Pages lo publica tal cual. No uses `import`/módulos.
- Un archivo solo puede **usar al cargar** lo que definen los anteriores en la lista; dentro de funciones (que se
  ejecutan más tarde) puede usar cualquier cosa. Los nombres de nivel superior no se pueden repetir entre archivos.
- Cada carga pide los archivos con `?v=hora`, así nunca se mezclan versiones viejas y nuevas en el navegador.
- Pantalla lógica de 760 de alto que se escala (`S`); `W`×`H` es su tamaño. En el móvil todo se ve igual, más pequeño.
- Los textos y el contenido van en `datos/`; la lógica no lleva frases sueltas. Las frases de Chip, en `FRASES`.

### Añadir un programa

1. `programas/nombre.js`: la función que pinta la ventana y su registro
   `APPS.id=(a)=>makeWin({title,icon,w,h,resize,menu,body});` (y `SINGLE.id=1;` si solo admite una ventana).
2. Si tiene aspecto propio, `programas/nombre.css`.
3. Añadir los dos archivos a `ESTILOS` y `CODIGO` en `index.html` (con los demás programas).
4. Icono en `ICON` (`sistema/base.js`); accesos en `datos/escritorio.js` (START, DESK, RUNMAP) y `datos/archivos.js`.

## Probar

- Al final de la dirección: el arranque (encendido, BIOS, inicio de sesión) está apagado y se abre directo en el
  escritorio; `?arranque` lo enciende (`ARRANQUE` en `datos/config.js`); `?prueba` expone `window.__prueba`; `?gestos` muestra el
  panel de gestos de Chip; `?depurar` muestra los últimos toques (para cazar bloqueos en el móvil).
- No hay batería de pruebas guardada (decisión de Marcos mientras el juego es pequeño): para cada cambio, escribe una
  prueba temporal con Playwright en el directorio temporal (Chromium ya está instalado), en ordenador (1100×700) y en
  móvil apaisado (844×390, `hasTouch`), y mira las capturas.

## Publicar

Al cerrar cada jornada, commit y subida a `main` (ver `.claude/skills/jornada/SKILL.md`). Comprueba que la publicación termina bien:
`gh api "repos/markini7/aurora-99/actions/runs?per_page=1"`. Si sale `startup_failure`, sube un commit nuevo.
