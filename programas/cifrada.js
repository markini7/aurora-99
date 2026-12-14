// Aurora 98 · programas/cifrada.js · carpeta cifrada de Sato («Privado») y visor de su diario
/* ---------- carpeta cifrada ----------
   Pide el archivo de clave (llave.key: el archivo recuperado con pieza:1, que Recuperar archivos copia en
   Mis documentos) y la respuesta a la pregunta secreta. Textos en CIFRADA, PREGUNTA y DIARIO (datos/cifrada.js).
   La clave se arrastra desde una ventana de carpeta o se elige con Examinar...
   La respuesta se compara por su huella, como la contraseña del inicio: sin mayúsculas, tildes, espacios ni signos.
   Al abrirse, la carpeta se queda abierta para siempre y dentro están el Diario y el desinstalador. */
const CIF={clave:null,abierta:false,pag:0,fragmento:false,fallo:0,falloChip:false,hasta:0}; // hasta: fin del bloqueo tras una respuesta mala (ms)
const CIF_BLOQUEO=120000; // cada respuesta mala bloquea el programa 2 minutos, como un cifrado de 1999
const docsCif=()=>FS['C:'].c['Mis documentos'].c;
const normaCif=t=>t.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/[^a-z0-9]/g,'');
const iconoCif=(n,otro)=>ICON[n]?n:otro; // iconos que arte aún no ha dibujado
// Chip dice algo cuando está libre (usa la cola de su memoria, así no pisa lo que esté contando)
const chipCif=lineas=>{if(chipOn&&typeof memDecir==='function')memDecir(lineas)};
const falloCif=()=>{if(typeof memFallo==='function')memFallo('cifrada')};

function cifrada(b,w){
 if(CIF.abierta)return carpetaCif(b,w);
 b.innerHTML=`<div class="cftop">${svg('cifrada',32)}<div class="cfav"></div></div>
  <fieldset class="cfgr"><legend>Archivo de clave</legend>
   <div class="cfrow"><div class="cfdrop sk"></div><button class="btn cfex">Examinar...</button></div></fieldset>
  <fieldset class="cfgr"><legend>Pregunta secreta</legend>
   <div class="cfq"></div><input class="cfin sk" type="text" autocomplete="off" autocapitalize="off" spellcheck="false" aria-label="Respuesta"></fieldset>
  <div class="cfbloq"></div>
  <div class="mbtns"><button class="btn cfok">Abrir</button><button class="btn cfcn">Cancelar</button></div>`;
 $('.cfav',b).textContent=CIFRADA.aviso;$('.cfq',b).textContent=PREGUNTA.t;
 const drop=$('.cfdrop',b),inp=$('.cfin',b);
 const pinta=()=>{
  const v=CIF.clave&&docsCif()[CIF.clave];
  drop.classList.toggle('lleno',!!v);
  drop.innerHTML=v?svg(v.k,16)+'<span></span>':'<span class="cfvacio"></span>';
  $('span',drop).textContent=v?CIF.clave:CIFRADA.arrastre;
 };
 // pone la clave elegida (nombre de un archivo de Mis documentos) o dice que no vale; la clave se queda puesta
 w.ponClave=n=>{
  const v=n&&docsCif()[n];
  if(!v||!v.pieza){snd('err');falloCif();return msg(CIFRADA.programa,CIFRADA.claveMala,'error')}
  CIF.clave=n;pinta();snd('tick');
 };
 const abrir=async()=>{
  if(Date.now()<CIF.hasta)return;
  if(!CIF.clave)return msg(CIFRADA.programa,CIFRADA.faltaClave,'error');
  const r=normaCif(inp.value);
  let ok=false;try{ok=r!==''&&PREGUNTA.huellas.includes(await hashStr(r))}catch(_){}
  if(ok)return descifra(b,w);
  inp.value='';falloCif();CIF.hasta=Date.now()+CIF_BLOQUEO;bloqueo();
  w.el.classList.remove('cfsacude');void w.el.offsetWidth;w.el.classList.add('cfsacude');
  msg(CIFRADA.programa,CIFRADA.respuestaMala,'error');
  // Chip: una frase por fallo, por orden, y luego nada; si escribes «chip», la suya (una vez)
  if(r==='chip'){if(!CIF.falloChip){CIF.falloChip=true;chipCif(PREGUNTA.falloChip)}}
  else if(CIF.fallo<PREGUNTA.fallo.length)chipCif([PREGUNTA.fallo[CIF.fallo++]]);
 };
 $('.cfex',b).onclick=()=>examinarCif(w);
 $('.cfcn',b).onclick=()=>close(w);
 $('.cfok',b).onclick=abrir;
 inp.addEventListener('keydown',e=>{if(e.key==='Enter'){e.preventDefault();abrir()}});
 // bloqueo: casilla y botón desactivados con cuenta atrás; sigue aunque se cierre la ventana (CIF.hasta)
 const bq=$('.cfbloq',b),ok=$('.cfok',b);
 function bloqueo(){
  const q=CIF.hasta-Date.now(),si=q>0&&b.contains(inp);
  inp.disabled=ok.disabled=si;bq.classList.toggle('on',si);
  if(!si){clearInterval(w.bloqIv);w.bloqIv=0;bq.textContent='';return}
  const s=Math.ceil(q/1000);bq.textContent=CIFRADA.bloqueo+' '+Math.floor(s/60)+':'+String(s%60).padStart(2,'0');
  if(!w.bloqIv)w.bloqIv=setInterval(bloqueo,250);
 }
 w.onclose=()=>clearInterval(w.bloqIv);
 pinta();bloqueo();
}

// cerrojo, barra corta de descifrado y la carpeta queda abierta (también el candado del icono del escritorio)
function descifra(b,w){
 CIF.abierta=true;w.ponClave=null;
 snd('tick');setTimeout(()=>snd('post'),110);
 const ab=iconoCif('cifrada_abierta','cifrada');
 for(const [q,r,t] of [['.ic[data-k="cifrada"] svg',desk,32],['.tb svg',w.el,16],['svg',w.btn,16]]){const e=r&&$(q,r);if(e)e.outerHTML=svg(ab,t)}
 b.innerHTML=`<div class="cfdes"><div class="cfdt"></div><div class="dlp sk"><span></span></div></div>`;
 $('.cfdt',b).textContent=CIFRADA.descifrando;
 const bar=$('.dlp span',b);let k=0;
 const iv=setInterval(()=>{
  k++;bar.style.width=Math.min(100,k*5)+'%';
  if(k>=20){clearInterval(iv);if(w.el.isConnected){carpetaCif(b,w);chipCif([PREGUNTA.ok])}}
 },55);
}

// la carpeta ya abierta: el Diario y el desinstalador
function carpetaCif(b,w){
 w.setTitle(CIFRADA.nombre);
 b.innerHTML=`<div class="xview sk cfdentro"></div><div class="status">2 objetos</div>`;
 const view=$('.xview',b),fs=[[DIARIO_NOMBRE,iconoCif('diario','note'),'diario'],[CIFRADA.desinstalador,'desinstalador','desinstalador']];
 for(const [n,i,app] of fs){const c=document.createElement('button');c.className='ic';c.dataset.k=app;c.innerHTML=svg(i)+'<span></span>';$('span',c).textContent=n;view.appendChild(c)}
 bindIcons(view,k=>openApp(k));
}

/* ---------- visor del diario: una entrada por página; la última da el 3.er fragmento ---------- */
function diario(b,w){
 b.innerHTML=`<div class="dihoja sk"><div class="difecha"></div><div class="ditexto"></div></div>
  <div class="dibot"><button class="btn dian" aria-label="Página anterior">&#9668;</button><span class="dinum"></span><button class="btn disi" aria-label="Página siguiente">&#9658;</button></div>`;
 const an=$('.dian',b),si=$('.disi',b),hoja=$('.dihoja',b),ult=DIARIO.length-1;
 function pinta(){
  const e=DIARIO[CIF.pag];
  $('.difecha',b).textContent=e.f;$('.ditexto',b).textContent=e.t;hoja.scrollTop=0;
  $('.dinum',b).textContent=`Página ${CIF.pag+1} de ${DIARIO.length}`;
  an.disabled=CIF.pag===0;si.disabled=CIF.pag===ult;
  // la primera vez que se llega a la última página, a los 2 s (lo justo para empezar a leerla)
  if(CIF.pag===ult&&!CIF.fragmento){CIF.fragmento=true;setTimeout(()=>fragment('Diario'),2000)}
 }
 an.onclick=()=>{if(CIF.pag>0){CIF.pag--;pinta()}};
 si.onclick=()=>{if(CIF.pag<ult){CIF.pag++;pinta()}};
 pinta();
}

/* ---------- Examinar: elegir la clave entre los archivos de Mis documentos ---------- */
function examinarCif(w){
 return makeWin({title:'Abrir archivo de clave',dialog:true,w:300,center:true,body:(b,d)=>{
  const docs=docsCif(),fs=Object.keys(docs).filter(n=>!docs[n].c);
  b.innerHTML=`<div class="odir">Buscar en: Mis documentos</div><div class="olist sk"></div><div class="mbtns"><button class="btn ok">Abrir</button><button class="btn cn">Cancelar</button></div>`;
  const list=$('.olist',b);
  for(const n of fs){const f=document.createElement('button');f.className='ofile';f.dataset.f=n;f.innerHTML=svg(docs[n].k,16)+'<span></span>';$('span',f).textContent=n;list.appendChild(f)}
  let sel=null;const go=()=>{if(!sel||!d.el.isConnected)return;close(d);if(w.el.isConnected&&w.ponClave)w.ponClave(sel)};
  list.addEventListener('click',e=>{const f=e.target.closest('.ofile');if(!f)return;if(sel===f.dataset.f&&ptype!=='mouse'){go();return}sel=f.dataset.f;list.querySelectorAll('.ofile').forEach(x=>x.classList.toggle('on',x===f))});
  list.addEventListener('dblclick',e=>{const f=e.target.closest('.ofile');if(f){sel=f.dataset.f;go()}});
  $('.ok',b).onclick=go;$('.cn',b).onclick=()=>close(d);
 }});
}

/* ---------- arrastrar un archivo desde una ventana de carpeta hasta la carpeta cifrada ---------- */
// solo mientras la carpeta cifrada está abierta pidiendo la clave; soltarlo en cualquier parte de su ventana vale
const cifPide=()=>wins.find(x=>x.app==='cifrada'&&x.ponClave&&!x.min);
document.addEventListener('pointerdown',e=>{
 const ic=e.target.closest('.xview .ic'),cw=ic&&cifPide();if(!cw)return;
 const ex=ic.closest('.win'),addr=ex&&$('.addr',ex);
 const n=ic.dataset.k,enDocs=!!addr&&addr.textContent==='C:\\Mis documentos';
 const sr=scr.getBoundingClientRect(),x0=e.clientX,y0=e.clientY;
 let fant=null,sobre=false,lx=x0,ly=y0;
 track(ic,e,(dx,dy)=>{
  lx=x0+dx*S;ly=y0+dy*S;
  if(!fant){if(Math.hypot(dx,dy)<6)return;
   fant=document.createElement('div');fant.className='ic cffant';fant.innerHTML=ic.innerHTML;scr.appendChild(fant)}
  fant.style.left=((lx-sr.left)/S-42)+'px';fant.style.top=((ly-sr.top)/S-18)+'px';
  const t=document.elementFromPoint(lx,ly);sobre=!!t&&t.closest('.win')===cw.el;
  const dz=$('.cfdrop',cw.el);if(dz)dz.classList.toggle('sobre',sobre);
 },()=>{
  if(!fant)return;fant.remove();
  const dz=$('.cfdrop',cw.el);if(dz)dz.classList.remove('sobre');
  // el clic que llega al soltar no abre ni selecciona nada
  const no=ev=>{ev.stopPropagation();ev.preventDefault()};addEventListener('click',no,true);setTimeout(()=>removeEventListener('click',no,true),300);
  if(sobre&&cw.el.isConnected&&cw.ponClave){focus(cw);cw.ponClave(enDocs?n:null)}
 });
},true);
// con el dedo, los iconos de las carpetas se arrastran (y no desplazan la carpeta) solo mientras se pide la clave
setInterval(()=>scr.classList.toggle('cifpide',!!cifPide()),400);


// registro: así se abre este programa (openApp('cifrada'))
APPS.cifrada=()=>makeWin({title:CIF.abierta?CIFRADA.nombre:CIFRADA.programa,icon:CIF.abierta?iconoCif('cifrada_abierta','cifrada'):'cifrada',w:CIF.abierta?360:390,h:CIF.abierta?220:0,resize:CIF.abierta,body:cifrada});SINGLE.cifrada=1;

// registro: el visor del diario (openApp('diario'))
APPS.diario=()=>makeWin({title:DIARIO_NOMBRE+' - '+CIFRADA.nombre,icon:iconoCif('diario','note'),w:440,h:TACTIL?400:380,resize:true,body:diario});SINGLE.diario=1;

// registro: el desinstalador; todavía no hace nada (se usa en la segunda mitad)
APPS.desinstalador=()=>msg(CIFRADA.desinstalador,CIFRADA.desinstNo,'error');
