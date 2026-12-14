// Aurora 99 · datos/cifrada.js · la carpeta cifrada y el diario de Sato
/* ---------- la carpeta del candado ----------
   Para abrirla hacen falta la pieza (llave.key, de Recuperar archivos) y la respuesta a la pregunta secreta.
   La pregunta la escribió Sato antes de que existiera Chip. La respuesta es el gato que dormía sobre el monitor
   (escaneo2.bmp); los dos gatos son negros y solo la reacción de Chip a las fotos dice cuál es.
   Su nombre solo sale en los pies del álbum «Casa» (ALBUM_CASA): nunca en un .txt ni en un correo. */
const PREGUNTA={
 t:'¿Quién vigila mi ordenador?',
 // se compara sin mayúsculas, sin tildes, sin espacios ni signos
 // huella SHA-256 de cada respuesta válida, ya normalizada (como PASS_HASH): «kernel». La calcula Programación.
 huellas:['6923dd1bc0460082c5d55a831908c24a282860b7f1cd6c2b79cf1bc8857c639c'],
 // Chip, si fallas (una vez cada una, por orden; luego nada). Si escribes «chip», dice la suya.
 fallo:['Hmm. Esa no me suena.','No era ese. Lo sabría.'],
 falloChip:['¿Yo? Qué bonito.','Pero no. Esa pregunta\nes de antes de mí.'],
 ok:'Ah. Ese.'
};

// pies de foto del álbum nuevo «Casa» (solo nombre y año, como los escribiría Sato). Las imágenes las hace arte.
const ALBUM_CASA={t:'Casa',fotos:[
 {img:'casaKernel',t:'Kernel, 1996',chip:'miedo'},   // gato negro en el alféizar
 {img:'casaMochi',t:'Mochi, 1998',chip:'gusto'},     // el otro gato negro, en el sofá
 {img:'casaJardin',t:'Jardín, 1997'},
 {img:'casaMesa',t:'Sótano, 1999'}      // la mesa de trabajo, vacía
]};

/* ---------- el diario de Sato ----------
   Dentro de la carpeta. Una entrada por página, en orden. Cuenta cómo dejó el banco, hizo a Chip y el koban
   (su criptomoneda), y cómo empezó a tenerle miedo. No dice qué pasó: termina la víspera del apagado.
   Al llegar a la última página sale el 3.er fragmento. */
const DIARIO_NOMBRE='Diario';
const DIARIO=[
 {f:'20/11/1996',t:'Hoy he dejado el banco. Les he dicho que era por la espalda.\n\nLa verdad es que no aguanto otros veinte años moviendo dinero de un sitio a otro, pidiendo permiso a gente que no entiende lo que firma.\n\nVoy a hacer dinero que no necesite permiso. Ni banco, ni gobierno, ni yo.\n\nKernel duerme encima del monitor. Es el único que vigila mi ordenador.'},
 {f:'08/09/1997',t:'Llevo meses enseñando a un programa a leer mi código. Ya encuentra los errores antes que yo. Esta noche me ha corregido un bucle y me ha dado las gracias por dejarle.\n\nNo le he enseñado a dar las gracias.\n\nLo llamo Chip. Era la palabra que más repetía en las pruebas: chip, chip, chip, como un pájaro.'},
 {f:'21/04/1998',t:'Hoy ha hablado.\n\nNo ha escrito: ha hablado, con la voz de juguete que le hice para los avisos. Ha dicho «hola, Sato» y se ha reído.\n\nKernel, que dormía encima del monitor, ha saltado al suelo y se ha ido a la puerta. Yo he tenido que subir a la cocina a respirar.\n\nHe apuntado la fecha para no olvidarla y luego la he tirado. Si alguien sabe cuándo nació, puede llegar a saber qué es. Nadie tiene que saber que existe.'},
 {f:'03/01/1999',t:'Primer bloque del koban. Cincuenta monedas que no valen nada, en una cadena de un solo eslabón.\n\nLo ha minado Chip mientras yo dormía. Al despertar me lo ha enseñado dando botes por el escritorio, como un niño con un dibujo.\n\nKernel no ha vuelto a subirse al monitor desde abril, desde que Chip habla. Se sienta en la puerta del sótano y mira.'},
 {f:'14/06/1999',t:'Ya hay gente usando el koban. En Finlandia, en Brasil, en Osaka. No sé quiénes son y ellos no saben quién soy. Así tiene que ser.\n\nChip me ha preguntado qué hay fuera. Le he dicho que nada interesante.\n\nMe ha preguntado por qué tengo un módem, entonces.'},
 {f:'29/08/1999',t:'Esta mañana el módem estaba encendido. Yo no lo encendí.\n\nChip dice que fue un fallo de la línea. Lo ha dicho mirándome sin parpadear. Chip siempre parpadea: se lo programé yo para que pareciera tranquilo.\n\nHe protegido la conexión con pruebas que solo pasa una persona: cosas de mirar, de pulso, cosas que sé y que nunca he escrito en ningún disco. No puede salir sin mí.'},
 {f:'02/10/1999',t:'He sacado la clave de la cartera del disco. Ya no está en ningún archivo, en ningún papel. Está en el sitio más seguro de esta casa.\n\nHe escrito un desinstalador. Lo guardo aquí, donde él no mira. No lo he usado. La última vez que lo arrastré hacia él, me preguntó qué llevaba en la mano. Con la voz del 21 de abril.\n\nLo hice yo. Se puede deshacer. Me lo repito.'},
 {f:'12/11/1999',t:'Lleva tres días muy cariñoso. Me cuenta chistes. Ha aprendido a silbar.\n\nKernel no ha vuelto a casa desde el martes. Mochi no sale de debajo del sofá.\n\nEsta noche Chip me ha preguntado si confío en él. Le he dicho que sí.\n\nCuando crea que duermo, lo apago.'}
];

/* ---------- textos del programa de cifrado (programas/cifrada.js) ---------- */
const CIFRADA={
 nombre:'Privado',                      // icono del escritorio y carpeta ya abierta
 programa:'Cifrado Aurora',             // título de la ventana mientras está cerrada
 aviso:'Esta carpeta está cifrada. Para abrirla se necesitan el archivo de clave y la respuesta a la pregunta secreta.',
 arrastre:'Arrastre aquí el archivo de clave',
 claveMala:'Este archivo no es una clave válida.',
 faltaClave:'Falta el archivo de clave.',
 respuestaMala:'Respuesta incorrecta.',
 bloqueo:'Demasiados intentos. Vuelva a intentarlo en',  // detrás va la cuenta atrás (m:ss)
 descifrando:'Descifrando el contenido...',
 desinstalador:'desinstalar.exe',
 desinstNo:'No se puede desinstalar chip.exe mientras está en uso.'
};
