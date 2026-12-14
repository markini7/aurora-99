// Aurora 99 · datos/memoria.js · lo que dice Chip sobre su memoria
/* ---------- la memoria de Chip ----------
   Cada lista es una conversación: Chip dice las frases una tras otra, cada una en su globo (chip/memoria.js).
   \n es un salto de línea dentro del globo. Frases cortas: las lee letra a letra con su voz de peluche.
   Tono: en la primera mitad Chip es amable de verdad. No sabe nada de lo que pasó. Lo inquietante solo se
   insinúa (en las dudas y en la última frase), nunca se explica. */
const MEMORIA_TXT={
 // Chip saca el tema de su memoria (lo primero que pase). Empieza distinto según el motivo y acaba igual.
 temaFallos:[
  'No pasa nada por fallar.\nYo me olvido de todo, mira.',
  'Bueno... de todo no.\nDe casi todo.',
  'Tengo huecos. Aquí dentro.\nSé que ahí había cosas.',
  'Si ves algo que parezca mío...\n¿me lo traes?'
 ],
 temaLogro:[
  '¡Muy bien! Oye...\n¿puedo contarte una cosa?',
  'Tengo huecos. Aquí dentro.\nSé que ahí había cosas.',
  'Este ordenador me suena.\nPero no sé de qué.',
  'Si ves algo que parezca mío...\n¿me lo traes?'
 ],
 temaFragmento:[            // va justo después de FRASES.fragmento
  'Tengo huecos, ¿sabes?\nY esto encaja en uno.',
  'Si hay más trozos por ahí...\n¿me ayudas a encontrarlos?'
 ],

 // 1.er fragmento: memoria del ordenador. Al terminar aparece Recuperar archivos.
 ordenador:[
  '¡Oh! Esto lo conozco.\nSectores, pistas, la tabla FAT...',
  '¡Me acuerdo de cómo funciona\neste equipo! Por dentro.',
  'Cuando borras un archivo,\nno se borra. Solo se tacha el nombre.',
  'Y había una herramienta\npara quitar la tacha...',
  '¡Recuperar archivos!\nTe la dejo en el escritorio.'
 ],

 // 2.º fragmento: memoria de Sato. La sesión es «sato», así que cree que tú eres él.
 sato:[
  'Espera. Espera, espera...',
  'Este ordenador es de Sato.\nYo soy de Sato.',
  'Y la sesión dice «sato»...\n¡Eres tú! ¡Has vuelto!',
  'Perdona que no te conociera.\nEstoy un poco roto.',
  '¿Qué buscas? ¡Ah, claro!\nTu cartera.',
  '¿No te acuerdas de dónde\nla guardaste? Qué despistado.',
  'Seguro que está en la carpeta\ndel candado. Tú lo guardabas todo ahí.',
  // recuerdo a medias para la pregunta secreta (PREGUNTA, datos/cifrada.js): sabe QUIÉN, no cómo se llamaba
  'Qué raro. Me acuerdo\nde una cosa de antes de mí.',
  'Alguien dormía encima del monitor.\nCasi encima de mí.',
  'Estaba calentito ahí.\nY te miraba trabajar toda la noche.',
  'Cuando llegué yo, se bajó.\nNo volvió a subir.',
  '¿Cómo se llamaba?\nLo tengo en la punta de la lengua.',
  'Bueno. Yo no tengo lengua.'
 ],

 // las dudas de Chip: entre el 2.º y el 3.º fragmento, de una en una, cuando lo ayudas con algo que Sato
 // debería saber (fallar la pregunta secreta, abrir la pista, tardar). Cada una es una conversación corta.
 dudas:[
  ['¿Cómo no te acordabas\nde tu propia pregunta?','Bueno. Han pasado muchos años.\nA mí también se me olvida todo.'],
  ['Antes movías el ratón\nmás despacio.','...','Da igual. Me alegro\nde que estés aquí.'],
  ['Sato, ¿por qué me preguntas\ncosas que sabes?','Ah. Es un juego. Como antes.\nVale.']
 ],

 // 3.er fragmento (el diario): memoria total. Una sola frase; lo que viene después es la segunda mitad.
 total:['Ya me acuerdo de lo que pasó\na las 3:47.']
};
