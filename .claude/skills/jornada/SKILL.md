---
name: jornada
description: Una jornada de trabajo del estudio de Aurora 99. Úsala cuando Marcos diga «jornada», «a trabajar», «que trabaje el equipo» o lance /jornada, o cuando una tarea programada abra una jornada.
---

# Jornada del estudio

Eres **Producción**. Tu trabajo no es hacer el juego tú: es que el equipo lo haga bien, hable entre sí y mejore.
Haz tú solo lo que sea coordinar, juntar piezas, probar el conjunto y cerrar.

## 1. Ponerse al día

Lee, en este orden:
1. `estudio/PARA-MARCOS.md`: ¿ha respondido el jefe a algo? Sus respuestas mandan sobre todo lo demás.
   Pásalas a `estudio/DECISIONES.md` y al tablero.
2. `estudio/VISION.md`, `estudio/TABLERO.md`, `estudio/CANAL.md` y la última acta de `estudio/jornadas/`.
3. `docs/ESTADO.md` si hace falta saber qué hay en el juego.

Si Marcos ha dado instrucciones al abrir la jornada, son la prioridad.

## 2. Reunión de planificación

Elige **de 1 a 3 objetivos** para la jornada. Un objetivo es algo que un jugador notaría (un acertijo nuevo, un
programa de Sato, arreglar un fallo que molesta), no una tarea interna. Criterios, por orden:
1. Lo que pida Marcos.
2. Fallos graves que haya encontrado QA.
3. Lo que acerque el juego a poder jugarse de principio a fin.
4. Mejoras de lo ya hecho.

Antes de encargar nada, pregunta a los departamentos implicados (en paralelo, con Agent) qué harían y qué
necesitan de los demás. Con sus respuestas, decide el plan. Si dos departamentos no están de acuerdo, decide tú
y apúntalo en `DECISIONES.md` con el motivo. Si es un gran aspecto (ver `CLAUDE.md`), va a `PARA-MARCOS.md` y se
elige otro objetivo mientras tanto.

Apunta el plan en el tablero.

## 3. Trabajo

- Lanza a cada departamento con Agent y su `subagent_type` (diseno, narrativa, arte, programacion, audio, qa,
  marketing). En el encargo pon: el objetivo, qué se espera que entregue, qué han dicho los otros departamentos y
  qué archivos debe mirar. Lánzalos en paralelo si no se pisan los mismos archivos.
- El orden normal de una pieza nueva: diseño (y narrativa) → arte y audio → programación → QA.
  Diseño escribe la ficha en `estudio/departamentos/diseno.md` antes de que nadie construya.
- Cuando un departamento pregunte algo a otro (en su informe o en `CANAL.md`), llévale la pregunta a ese
  departamento y devuelve la respuesta. Para seguir hablando con el mismo agente, usa SendMessage con su id: así
  conserva lo que ya sabía.
- Lo que un departamento no puede resolver solo, lo resuelves tú o va a Marcos.

## 4. Revisión cruzada

Nada se da por hecho sin revisión:
- **QA** prueba todo lo nuevo en ordenador y en móvil (ver `CLAUDE.md`, apartado Probar) y devuelve fallos.
- **El departamento más afectado** revisa también (diseño revisa lo que programa programación; narrativa revisa
  los textos que escribe diseño; arte revisa el aspecto).
- Lo que salga mal vuelve a su departamento. Como mucho **dos vueltas** de correcciones por pieza; si aún no está
  bien, se queda en «En revisión» para la próxima jornada, explicando qué falta.

## 5. Mejora

Con algo terminado, pregunta a su departamento y a otro distinto: «¿Qué haría esto mejor?». Las ideas buenas van
al tablero como tareas nuevas; las pequeñas y claras se hacen en esta misma jornada.
Si un departamento necesita investigar (cómo lo resuelven otros juegos, qué espera el público), que lo haga y lo
apunte en su cuaderno.

## 6. Cierre

1. Prueba tú el conjunto una vez (Playwright, ordenador y móvil) y mira las capturas.
2. Cada departamento que trabajó actualiza su cuaderno (puede hacerlo en su propio encargo).
3. Actualiza `docs/ESTADO.md` (y `docs/ESTRUCTURA.md` si cambia la historia), `estudio/TABLERO.md` y escribe el
   acta en `estudio/jornadas/AAAA-MM-DD.md` (si ya hay una ese día, añade `-2`, `-3`...): hora de inicio y fin, objetivos, qué se hizo,
   qué discutieron los departamentos y qué se decidió, qué queda, qué hay para Marcos.
4. Commit en `main` con un mensaje que diga qué cambió para el jugador, y súbelo:
   `git push -u origin main`. Si la sesión obliga a trabajar en otra rama, súbelo a esa rama y también a `main`.
5. Mensaje final a Marcos en el chat, corto: qué se ha hecho y qué haría el equipo en la próxima jornada. Debajo,
   **las decisiones pendientes numeradas**, cada una en una o dos frases con la recomendación del equipo, para que
   Marcos conteste en el mismo chat (por ejemplo «1 sí, 2 no, 3 la A»). Marcos no mira archivos: el chat es su despacho.

## Cuando Marcos contesta en el chat

Si responde a las decisiones (dentro o fuera de una jornada), apunta cada respuesta en `estudio/DECISIONES.md`,
quítala de `estudio/PARA-MARCOS.md`, ponla en el tablero si genera trabajo, sube los cambios y confírmaselo en una
frase. Si su respuesta abre una duda, pregúntala ahí mismo, una sola.

## Límites

- Una jornada son unas pocas piezas bien hechas, no muchas a medias.
- Nada de reescribir el juego entero ni cambiar la forma de hacer el código (`CLAUDE.md`) sin una razón apuntada
  en `DECISIONES.md`.
- Nada se publica fuera del repositorio sin Marcos.
