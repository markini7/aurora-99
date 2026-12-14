// Aurora 99 · datos/recuperar.js · archivos borrados que encuentra Recuperar archivos
/* ---------- lo que Sato borró ----------
   Cada uno: n = nombre, dir = carpeta original, tam = tamaño, fecha = fecha de borrado,
   estado = 'bueno', 'dañado' o 'sobrescrito' (no se puede recuperar), k = icono,
   y lo que necesite para abrirse (como en FS): t = texto, app, img, aviso. pieza:1 = la pieza de la carpeta cifrada.
   En los dañados, ▒ marca lo que se ha perdido. El nombre del gato no sale aquí (sale solo en el álbum «Casa»). */
const RECUPERABLES=[
 {n:'llave.key',dir:'C:\\Mis documentos',tam:'1 KB',fecha:'02/10/1999',estado:'bueno',k:'llave',pieza:1,
  aviso:'Archivo de clave de Cifrado Aurora.\nÚselo desde la carpeta cifrada.'},
 {n:'lista compra.txt',dir:'C:\\Mis documentos',tam:'1 KB',fecha:'11/11/1999',estado:'bueno',k:'note',
  t:'arroz (el bueno)\nsalsa de soja\ncafé, mucho\nlatas gato (las de pescado; las de pollo no se las comen)\narena del gato x2\ndisquetes, caja de 10\ncinta aislante\nfusibles 10 A\nlinterna\npilas\n\nNO comprar otro módem'},
 {n:'escaneo2.bmp',dir:'C:\\Mis documentos',tam:'412 KB',fecha:'22/04/1998',estado:'dañado',k:'paint',app:'paint',img:'escaneo2',chip:'miedo'},   // la fecha es la del borrado; la foto es de antes de abril de 1998
 {n:'carta banco.doc',dir:'C:\\Mis documentos',tam:'19 KB',fecha:'08/11/1999',estado:'dañado',k:'wordpad',app:'wordpad',
  t:'BANCO ▒▒▒▒▒▒▒ · Departamento de Seguridad\n\n5 de noviembre de 1999\n\nSr. D. Sato Nakamura\n\nEstimado señor Nakamura:\n\nLe escribimos en relación con la llamada recibida en nuestro servicio telefónico el pasado 3 de noviembre, a las 3:12 de la madrugada, desde el número asociado a su cuenta.\n\nLa persona que llamó se identificó como usted y solicitó información sobre ▒▒▒▒▒▒▒▒▒▒▒▒ y sobre la posibilidad de abrir una línea de conexión a nombre de ▒▒▒▒▒▒▒.\n\nNuestro operador indica que la voz era «muy aguda, como de juguete», y que la persona se reía al final de cada frase. Al no superar las preguntas de seguridad, la llamada se ▒▒▒▒▒▒▒▒▒.\n\nSi no fue usted quien llamó, le rogamos que se ponga en contacto con nosotros. Por su seguridad, hemos bloqueado ▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒ hasta recibir su confirmación ▒▒▒▒▒▒▒▒.\n\nAtentamente,\n\n▒▒▒▒▒▒▒▒▒▒▒▒\nDepartamento de Seguridad'},
 {n:'~WRL0412.tmp',dir:'C:\\Windows\\Temp',tam:'64 KB',fecha:'13/11/1999',estado:'sobrescrito',k:'note'}
];
