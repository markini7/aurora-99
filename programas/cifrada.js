// Aurora 98 · programas/cifrada.js · carpeta cifrada de Sato y visor de su diario
/* ---------- carpeta cifrada ----------
   Pide el archivo de clave (la pieza: el archivo recuperado con pieza:1, ver RECUPERABLES en datos/recuperar.js)
   y la respuesta a la pregunta secreta. Los textos están en CIFRADA y DIARIO (datos/cifrada.js).
   La clave se puede arrastrar desde una ventana de carpeta o elegir con Examinar.
   La respuesta se compara por su huella (como la contraseña del inicio): sin mayúsculas, tildes ni espacios de más. */
const CIF={abierta:false,pag:0,fragmento:false};
const docsCif=()=>FS['C:'].c['Mis documentos'].c;
const normaCif=t=>t.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/\s+/g,' ').trim();

function cifrada(b,w){
 if(CIF.abierta)return diario(b,w);
 b.innerHTML=`<div class="cftop">${svg('cifrada',32)}<div class="cfav"></div></div>
  <fieldset class="cfgr"><legend>1. Archivo de clave</legend>
   <div class="cfrow"><div class="cfdrop sk"><span class="cfvacio">Arrastre aquí el archivo de clave</span></div><button class="btn cfex">Examinar...</button></div></fieldset>
  <fieldset class="cfgr"><legend>2. Pregunta secreta</legend>
   <div class="cfq"></div><input class="cfin sk" type="text" autocomplete="off" autocapitalize="off" spellcheck="false" aria-label="Respuesta"></fieldset>
  <div class="mbtns"><button class="btn cfok">Abrir</button><button class="btn cfcn">Cancelar</button></div>`;
 $('.cfav',b).textContent=CIFRADA.aviso;$('.cfq',b).textContent=CIFRADA.pregunta;
 const drop=$('.cfdrop',b),inp=$('.cfin',b);
 w.clave=null;
 // pone la clave elegida (nombre del archivo en Mis documentos), o dice que no vale
 w.ponClave=n=>{
  const v=n&&docsCif()[n];
  if(!v||!v.pieza){msg(CIFRADA.nombre,CIFRADA.claveMala,'error');return}
  w.clave=n;drop.innerHTML=svg(v.k,16)+'<span></span>';drop.querySelector('span').textContent=n;drop.classList.add('lleno');
 };
 $('.cfex',b).onclick=()=>examinarCif(w);
 $('.cfcn',b).onclick=()=>close(w);
 const abrir=async()=>{
  if(!w.clave)return msg(CIFRADA.nombre,CIFRADA.faltaClave,'error');
  let ok=false;try{ok=(await hashStr(normaCif(inp.value)))===CIFRADA.huella}catch(_){}
  if(!ok){inp.value='';return msg(CIFRADA.nombre,CIFRADA.respuestaMala,'error')}
  descifra(b,w);
 };
 $('.cfok',b).onclick=abrir;
 inp.addEventListener('keydown',e=>{if(e.key==='Enter'){e.preventDefault();abrir()}});
}

// barra de progreso corta y se abre el diario
function descifra(b,w){
 b.innerHTML=`<div class="cfdes"><div class="cfdt"></div><div class="dlp sk"><span></span></div></div>`;
 $('.cfdt',b).textContent=CIFRADA.descifrando;
 const bar=$('.dlp span',b);let k=0;
 const iv=setInterval(()=>{
  if(!w.el.isConnected)return clearInterval(iv);
  k++;bar.style.width=Math.min(100,k*5)+'%';
  if(k>=22){clearInterval(iv);CIF.abierta=true;snd('chime');diario(b,w)}
 },60);
}

/* ---------- visor del diario: una entrada por página ---------- */
function diario(b,w){
 w.setTitle(CIFRADA.nombre+' - Diario');
 b.innerHTML=`<div class="dihoja sk"><div class="difecha"></div><div class="ditexto"></div></div>
  <div class="dibot"><button class="btn dian">&lt; Anterior</button><span class="dinum"></span><button class="btn disi">Siguiente &gt;</button></div>
  <div class="status diest"></div>`;
 const an=$('.dian',b),si=$('.disi',b),hoja=$('.dihoja',b);
 function pinta(){
  const e=DIARIO[CIF.pag];
  $('.difecha',b).textContent=e.fecha;$('.ditexto',b).textContent=e.t;hoja.scrollTop=0;
  $('.dinum',b).textContent=`Página ${CIF.pag+1} de ${DIARIO.length}`;
  an.disabled=CIF.pag===0;si.disabled=CIF.pag===DIARIO.length-1;
  if(e.fragmento&&!CIF.fragmento){CIF.fragmento=true;
   docsCif()[CIFRADA.desinstalador]={k:'desinstalador',app:'desinstalador'};
   setTimeout(()=>{$('.diest',b).textContent=CIFRADA.desinstAviso;fragment('diario')},700)}
 }
 an.onclick=()=>{if(CIF.pag>0){CIF.pag--;pinta()}};
 si.onclick=()=>{if(CIF.pag<DIARIO.length-1){CIF.pag++;pinta()}};
 if(CIF.fragmento)$('.diest',b).textContent=CIFRADA.desinstAviso;
 pinta();
}

/* ---------- Examinar: elegir la clave entre los archivos de Mis documentos ---------- */
function examinarCif(w){
 return makeWin({title:'Abrir archivo de clave',dialog:true,w:300,center:true,body:(b,d)=>{
  const fs=Object.keys(docsCif()).filter(n=>!docsCif()[n].c);
  b.innerHTML=`<div class="odir">Buscar en: Mis documentos</div><div class="olist sk">${fs.length?'':'<div class="empty">Esta carpeta está vacía.</div>'}</div><div class="mbtns"><button class="btn ok">Abrir</button><button class="btn cn">Cancelar</button></div>`;
  const list=$('.olist',b);
  for(const n of fs){const f=document.createElement('button');f.className='ofile';f.dataset.f=n;f.innerHTML=svg(docsCif()[n].k,16)+'<span></span>';f.querySelector('span').textContent=n;list.appendChild(f)}
  let sel=null;const go=()=>{if(!sel)return;close(d);if(w.el.isConnected&&w.ponClave)w.ponClave(sel)};
  list.addEventListener('click',e=>{const f=e.target.closest('.ofile');if(!f)return;if(sel===f.dataset.f&&ptype!=='mouse'){go();return}sel=f.dataset.f;list.querySelectorAll('.ofile').forEach(x=>x.classList.toggle('on',x===f))});
  list.addEventListener('dblclick',e=>{const f=e.target.closest('.ofile');if(f){sel=f.dataset.f;go()}});
  $('.ok',b).onclick=go;$('.cn',b).onclick=()=>close(d);
 }});
}

/* ---------- arrastrar un archivo desde una ventana de carpeta hasta la carpeta cifrada ---------- */
// solo mientras la carpeta está abierta y pidiendo la clave; con el dedo, los iconos dejan de desplazar la carpeta
const cifPide=()=>wins.find(x=>x.app==='cifrada'&&x.ponClave&&!CIF.abierta&&!x.min);
document.addEventListener('pointerdown',e=>{
 const ic=e.target.closest('.xview .ic'),cw=ic&&cifPide();if(!cw)return;
 const ex=ic.closest('.win'),addr=ex&&$('.addr',ex);
 const n=ic.dataset.k,enDocs=addr&&addr.textContent==='C:\\Mis documentos';
 const sr=scr.getBoundingClientRect(),x0=e.clientX,y0=e.clientY;
 let fant=null,sobre=false,lx=x0,ly=y0;
 const encima=()=>{const t=document.elementFromPoint(lx,ly);return t&&t.closest('.win')===cw.el};
 track(ic,e,(dx,dy)=>{
  lx=x0+dx*S;ly=y0+dy*S;
  if(!fant){if(Math.hypot(dx,dy)<6)return;
   fant=document.createElement('div');fant.className='ic cffant';fant.innerHTML=ic.innerHTML;scr.appendChild(fant)}
  fant.style.left=((lx-sr.left)/S-42)+'px';fant.style.top=((ly-sr.top)/S-20)+'px';
  sobre=encima();$('.cfdrop',cw.el)&&$('.cfdrop',cw.el).classList.toggle('sobre',sobre);
 },()=>{
  if(!fant)return;fant.remove();
  const dz=$('.cfdrop',cw.el);dz&&dz.classList.remove('sobre');
  // el clic que llega al soltar no abre ni selecciona nada
  const no=ev=>{ev.stopPropagation();ev.preventDefault()};addEventListener('click',no,true);setTimeout(()=>removeEventListener('click',no,true),300);
  if(sobre&&cw.el.isConnected){focus(cw);if(enDocs)cw.ponClave(n);else msg(CIFRADA.nombre,CIFRADA.claveMala,'error')}
 });
},true);
// con el dedo: los iconos de las carpetas se pueden arrastrar mientras la carpeta cifrada pide la clave
setInterval(()=>scr.classList.toggle('cifpide',!!cifPide()),500);


// registro: así se abre este programa (openApp('cifrada'))
APPS.cifrada=()=>makeWin({title:CIFRADA.nombre+' - '+CIFRADA.programa,icon:'cifrada',w:390,h:CIF.abierta?360:(TACTIL?330:320),resize:false,body:cifrada});SINGLE.cifrada=1;

// el desinstalador se guarda en Mis documentos al leer el diario; todavía no hace nada
APPS.desinstalador=()=>msg(CIFRADA.desinstalador,CIFRADA.desinstNo,'error');
