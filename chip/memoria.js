// Aurora 98 · chip/memoria.js · la memoria de Chip: fragmentos, fallos y logros
// Otros archivos avisan con memFallo('que'), memLogro('que') y fragment(src) (pruebas/fragmentos.js).
// Con lo primero que pase (2 fallos, 1 logro o 1 fragmento) Chip saca el tema de su memoria.
// Los fragmentos cuentan por orden de llegada: 1.º memoria del ordenador (aparece Recuperar archivos),
// 2.º memoria de Sato, 3.º (el diario) memoria total. Los textos están en MEMORIA_TXT (datos/memoria.js).
const MEMORIA={
 frag:[],        // de dónde salió cada fragmento, en orden ('Buscaminas', 'Calendario', 'Diario'...)
 fallos:0,       // fallos sumados (minas que explotan, Simón fallado, contraseña mal...)
 logros:0,       // logros sumados
 tema:false,     // si Chip ya ha sacado el tema de su memoria
 recuperar:false,// si ya se ve el programa Recuperar archivos
 cola:[],        // lo que Chip tiene pendiente de decir: {lineas, luego}
 hablando:false,pasar:null,tm:0, // globo siguiente y su temporizador (para saltar con un toque)
 dudas:0,dudaT:-1e9 // dudas ya dichas y cuándo la última
};
const MEM_FALLOS=2; // fallos que hacen falta para que saque el tema

// qué cuenta (ficha E de diseño): fallos = perder al Buscaminas, fallar el Simón, contraseña mal, clave o respuesta
// mal en la carpeta cifrada; logros = media fecha del dibujo, patrón del Buscaminas, ganar Buscaminas o cartas.
// Si pasa antes de instalar a Chip (la contraseña), lo dice en cuanto aparece.
function memFallo(que){MEMORIA.fallos++;memTema('fallo');if(que==='respuesta'||que==='clave')memDuda()}
function memLogro(que){MEMORIA.logros++;memTema('logro')}
// las dudas de Chip: solo entre el 2.º y el 3.º fragmento, al fallar en la carpeta cifrada (algo que Sato sabría);
// una cada vez, como mucho una por minuto, y se acaban
function memDuda(){
 const D=MEMORIA_TXT.dudas,t=performance.now();
 if(MEMORIA.frag.length!==2||MEMORIA.dudas>=D.length||t-MEMORIA.dudaT<60000||MEMORIA.cola.length)return;
 MEMORIA.dudaT=t;memDecir(D[MEMORIA.dudas++]);
}
// lo llama fragment(src); devuelve cuántos fragmentos lleva (0 si ese ya estaba)
function memFragmento(src){
 if(MEMORIA.frag.includes(src))return 0;
 MEMORIA.frag.push(src);const n=MEMORIA.frag.length,T=MEMORIA_TXT;
 // el aviso de fragmento siempre; si es lo primero que pasa, ya hace de «sacar el tema»
 const lineas=[FRASES.fragmento];if(!MEMORIA.tema){MEMORIA.tema=true;lineas.push(...T.temaFragmento)}
 if(n===1)memDecir([...lineas,...T.ordenador],mostrarRecuperar);
 else if(n===2)memDecir([...lineas,...T.sato]);
 else if(n===3)memDecir([...lineas,...T.total],()=>{if(typeof memoriaTotal==='function')memoriaTotal()});
 return n;
}
// fallo o logro: la primera vez que se llega al umbral, Chip saca el tema
function memTema(por){
 if(MEMORIA.tema)return;
 if(por==='fallo'&&MEMORIA.fallos<MEM_FALLOS)return;
 MEMORIA.tema=true;memDecir(por==='fallo'?MEMORIA_TXT.temaFallos:MEMORIA_TXT.temaLogro);
}

/* ---------- Chip dice las cosas en orden, cuando está libre ---------- */
// luego: lo que pasa al terminar de hablar (si Chip no está, pasa enseguida igualmente)
function memDecir(lineas,luego){MEMORIA.cola.push({lineas,luego});memSiguiente()}
const memLibre=()=>chipOn&&!CM.scr&&!cbal.classList.contains('show')&&(!cAct||cAct.soft||cAct.name==='lookAt');
function memSiguiente(){
 if(MEMORIA.hablando||!MEMORIA.cola.length)return;
 if(!chipOn){const it=MEMORIA.cola[0];if(it.luego){it.luego();it.luego=null}return} // lo dirá cuando aparezca
 if(!memLibre()){setTimeout(memSiguiente,1200);return}
 const it=MEMORIA.cola.shift();MEMORIA.hablando=true;let i=0;
 const una=()=>{
  if(i>=it.lineas.length||!chipOn){MEMORIA.hablando=false;if(it.luego)it.luego();setTimeout(memSiguiente,600);return}
  const t=it.lineas[i++];chipSay(t);MEMORIA.pasar=una;clearTimeout(MEMORIA.tm);MEMORIA.tm=setTimeout(una,Math.max(3000,t.length*35+2200)+250);
 };
 una();
}
// si Chip aparece más tarde, dice lo que tenía pendiente
setInterval(()=>{if(chipOn&&!MEMORIA.hablando&&MEMORIA.cola.length)memSiguiente()},2000);

// un toque en Chip mientras cuenta su memoria pasa al globo siguiente (chip/reacciones.js)
function memPasar(){if(!MEMORIA.hablando||!MEMORIA.pasar)return false;clearTimeout(MEMORIA.tm);MEMORIA.pasar();return true}

/* ---------- Recuperar archivos aparece en el escritorio y en el menú Inicio ---------- */
// RECUPERAR_ACCESO (datos) = {a:'programa', t:'nombre', i:'icono'}; lo pone Producción
function mostrarRecuperar(){
 if(MEMORIA.recuperar)return;MEMORIA.recuperar=true;
 const R=RECUPERAR_ACCESO,ic=ICON[R.i]?R.i:'scan';
 // escritorio: un botón más (bindIcons escucha en el escritorio entero, no hay que engancharlo)
 desk.insertAdjacentHTML('beforeend',`<button class="ic memnuevo" data-k="${R.a}">${svg(ic)}<span>${R.t}</span></button>`);
 // menú Inicio: al final de Herramientas del sistema (el submenú donde están Comprobar disco y Desfragmentador)
 const ul=[...smenu.querySelectorAll('li.sub')].find(li=>li.querySelector(':scope>span').textContent===R.menu);
 const sub=ul&&ul.querySelector(':scope>.menu');
 if(sub)sub.insertAdjacentHTML('beforeend',`<li data-a="${ACT.push({t:R.t,i:ic,a:R.a})-1}">${svg(ic,16)}<span>${R.t}</span></li>`);
}
