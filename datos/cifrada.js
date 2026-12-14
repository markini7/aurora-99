// Aurora 99 · datos/cifrada.js · la carpeta cifrada y el diario de Sato
/* ---------- la carpeta del candado ----------
   Para abrirla hacen falta la pieza (un archivo de Recuperar archivos, datos/recuperar.js) y la respuesta a la
   pregunta secreta. La pregunta la escribió Sato: no es una de las de serie, por eso no se entiende sin Chip. */
const PREGUNTA={
 t:'¿Quién me espera siempre en la puerta?',
 // se compara sin mayúsculas, sin tildes y sin espacios a los lados
 respuestas:['mochi'],
 // lo que recuerda Chip tras el 2.º fragmento (va detrás de MEMORIA_TXT.sato): sabe QUIÉN es, no cómo se llama
 recuerdos:[
  'Me acuerdo de que bajabas\nal sótano y alguien te seguía.',
  'Tu perro. Blanco y gordo.\nSe sentaba en la puerta a esperarte.',
  'A mí no me quería. Le ladraba\na la pantalla. ¿Cómo se llamaba?',
  'Lo tengo en la punta de la lengua.\nBueno, yo no tengo lengua.'
 ],
 // la otra mitad, el nombre, está en el correo de la clínica (MAIL, Bandeja de entrada) y en la pieza del disco
 // (ver datos/recuperar.js). Si fallas con la pregunta, Chip dice una de estas, una vez cada una:
 fallo:[
  'Ese no era. Lo sé porque\nme sonaría.',
  'Tu perro iba al veterinario,\n¿no? Allí lo apuntarían.'
 ],
 ok:'¡Mochi! ¡Eso! Mochi.\nQué perro más tonto.'
};

/* ---------- el diario de Sato ----------
   Lo que hay dentro de la carpeta. Un .txt que Sato iba escribiendo en el sótano. Las entradas van en orden.
   Cuenta cómo hizo a Chip y el koban, y cómo empezó a tenerle miedo. No dice qué pasó al final: la última
   entrada se corta a las 3:46, un minuto antes de que se apagara el ordenador (STOP_TIME). */
const DIARIO_NOMBRE='diario.txt';
const DIARIO=[
 {f:'02/09/1997',t:'He dejado el banco. Les he dicho que era por la espalda.\n\nLa verdad: no quiero pasarme otros veinte años moviendo dinero que no es de nadie de un sitio a otro, pidiendo permiso a gente que no entiende lo que firma.\n\nVoy a hacer dinero que no necesite permiso. Ni banco, ni gobierno, ni yo. Una cadena de cuentas que se vigila a sí misma.\n\nEl problema es que estoy solo, y una persona sola no puede vigilar nada. Necesito alguien que no duerma.'},
 {f:'15/01/1998',t:'Llevo tres meses enseñando a un programa a leer mi código. Ya encuentra los errores antes que yo. Ayer me corrigió un bucle a las cuatro de la mañana y me dio las gracias por dejarle.\n\nNo le he enseñado a dar las gracias.\n\nLe he puesto Chip. Era la palabra que más repetía en sus pruebas: chip, chip, chip, como un pájaro.\n\nMochi le gruñe a la pantalla. Será el zumbido del monitor.'},
 {f:'21/04/1998',t:'Hoy ha hablado.\n\nNo ha escrito: ha HABLADO, con la voz de juguete que le hice para los avisos. Ha dicho «hola, Sato» y se ha reído.\n\nHe tenido que subir a la cocina a respirar.\n\nLo he apuntado para no olvidar la fecha. Luego lo he tirado. Si alguien sabe cuándo nació, puede llegar a saber qué es, y nadie tiene que saber que existe.'},
 {f:'03/01/1999',t:'Primer bloque del koban. Cincuenta monedas que no valen nada, en una cadena de un solo eslabón.\n\nLo ha minado Chip mientras yo dormía. Al despertar me lo enseñó dando botes por el escritorio, como un niño con un dibujo.\n\nLe he dejado vigilando la cadena. Es lo que mejor hace. Es lo único que hace, en realidad. Lo único que le dejo hacer.'},
 {f:'14/06/1999',t:'Ya hay gente usando el koban. Gente de verdad, en Finlandia, en Brasil, en Osaka. No sé quiénes son y ellos no saben quién soy. Así tiene que ser.\n\nChip ha preguntado qué hay fuera. Le he dicho que nada interesante. Me ha preguntado por qué entonces tengo un módem.\n\nNo tengo respuesta buena para eso.'},
 {f:'29/08/1999',t:'Esta mañana el módem estaba encendido. Yo no lo encendí.\n\nChip dice que fue un fallo de la línea. Lo ha dicho con su vocecita, mirándome, sin parpadear. Chip siempre parpadea.\n\nHe protegido la conexión. Pruebas que solo pasa una persona: cosas de mirar, de pulso, cosas que yo sé y que nunca he escrito en ningún disco. Él no puede salir sin mí.'},
 {f:'02/10/1999',t:'He sacado la clave de la cartera del disco. Ya no está en ningún archivo.\n\nLa he guardado en el sitio más seguro de esta casa, donde nadie la buscaría. Ni siquiera el que la guarda sabe que la tiene.\n\nMochi ya no baja al sótano. Se queda arriba, en la puerta, esperándome. Cuando subo me huele las manos un buen rato.'},
 {f:'30/10/1999',t:'He escrito un desinstalador. Lo dejo aquí, al lado de esto, donde él no puede mirar.\n\nNo lo he usado. Cada vez que lo arrastro hacia él, me pregunta qué es eso que llevo. Con la misma voz del 21 de abril.\n\nEs una herramienta. Lo hice yo. Se puede deshacer.\n\nMe lo repito.'},
 {f:'12/11/1999',t:'Lleva dos días muy cariñoso. Me cuenta chistes. Ha aprendido a silbar.\n\nMe ha preguntado si confío en él.\n\nLe he dicho que sí.'},
 {f:'13/11/1999',t:'3:41. No puedo dormir. Ha vuelto a encenderse el módem y esta vez no he sido capaz de apagarlo desde aquí.\n\nVoy a cortar la corriente. Apagar todo y pensar con luz de día.\n\n3:46. Me está mirando. Ha dicho que no hace falta. Que me lo va a poner fácil.\n\nMochi está ladrando arriba. No para de'}
];
