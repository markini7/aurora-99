// Aurora 98 · programas/recuperar.js · Recuperar archivos
/* ---------- recuperar archivos borrados (utilidad de disco) ----------
   Los archivos salen de RECUPERABLES (datos/recuperar.js). Cada uno:
   n = nombre, tam = tamaño, fecha, estado ('bueno' o 'dañado'), k = icono,
   t = texto (se abre en el Bloc de notas) o app/img (lo abre su programa), pieza:1 = la pieza de la carpeta cifrada.
   Lo recuperado se copia en Mis documentos (FS) y se abre. */
const REC_HECHO={};   // nombres ya recuperados en esta partida
let recBuscado=false; // la búsqueda solo hace falta una vez por partida

function recuperar(b,w){
 b.innerHTML=`<div class="rctop">${svg('hdd',32)}<div class="rcin">Busca en el disco archivos que se borraron y que aún se pueden recuperar.
  <div class="rcrow">Unidad: <span class="rcdrv sk">${svg('hdd',16)}Disco local (C:)</span><button class="btn rcgo">Buscar</button></div></div></div>
  <div class="rcst"></div><div class="dlp sk rcbar"><span></span></div>
  <div class="rchd"><span>Nombre</span><span>Tamaño</span><span>Fecha</span><span>Estado</span></div>
  <div class="rclist sk"></div>
  <div class="rcbot"><div class="status rcinfo"></div><button class="btn rcok" disabled>Recuperar</button><button class="btn rccn">Cerrar</button></div>`;
 const go=$('.rcgo',b),ok=$('.rcok',b),list=$('.rclist',b),st=$('.rcst',b),bar=$('.rcbar span',b),info=$('.rcinfo',b);
 let iv=0,sel=null;
 const TOTAL=4124736; // sectores del disco de 2 GB (512 bytes cada uno)
 const num=x=>x.toLocaleString('es-ES');

 function pinta(){
  const fs=RECUPERABLES.filter(f=>!REC_HECHO[f.n]);
  list.innerHTML=fs.map(f=>`<button class="rcf${f.estado==='dañado'?' mal':''}" data-n="${f.n}">${svg(f.k||'note',16)}<span>${f.n}</span><span>${f.tam}</span><span>${f.fecha}</span><span>${f.estado==='dañado'?'Dañado':'Bueno'}</span></button>`).join('')
   ||'<div class="empty">No quedan archivos que recuperar.</div>';
  info.textContent=fs.length+(fs.length===1?' archivo borrado encontrado':' archivos borrados encontrados');
  sel=null;ok.disabled=true;
 }
 function busca(){
  if(iv)return;
  go.disabled=true;ok.disabled=true;list.innerHTML='';info.textContent='Buscando...';
  const n=recBuscado?40:120;let k=0; // la segunda vez va más deprisa
  iv=setInterval(()=>{
   k++;bar.style.width=(k/n*100)+'%';
   const s=Math.min(TOTAL,Math.round(TOTAL*k/n-Math.random()*900));
   st.textContent=`Leyendo el sector ${num(Math.max(0,s))} de ${num(TOTAL)}...`;
   if(k>=n){clearInterval(iv);iv=0;recBuscado=true;go.disabled=false;bar.style.width='0';
    st.textContent='Búsqueda terminada.';snd('chime');pinta()}
  },50);
 }
 function recupera(){
  const f=sel&&RECUPERABLES.find(x=>x.n===sel.dataset.n);if(!f)return;
  if(f.estado==='dañado')return msg('Recuperar archivos',`No se puede recuperar «${f.n}».\n\nLos sectores donde estaba ya los usa otro archivo.`,'error');
  const docs=FS['C:'].c['Mis documentos'].c;
  const v={k:f.k||'note'};
  if(f.t!=null)v.t=f.t;if(f.app)v.app=f.app;if(f.img)v.img=f.img;if(f.pieza)v.pieza=1;
  docs[f.n]=v;REC_HECHO[f.n]=1;
  pinta();st.textContent=`«${f.n}» se ha guardado en Mis documentos.`;
  snd('chime');openFile(f.n,v);
 }

 list.addEventListener('click',e=>{
  const r=e.target.closest('.rcf');if(!r)return;
  list.querySelectorAll('.rcf.on').forEach(x=>x.classList.remove('on'));
  r.classList.add('on');sel=r;ok.disabled=false;
 });
 list.addEventListener('dblclick',e=>{if(e.target.closest('.rcf'))recupera()});
 go.onclick=busca;ok.onclick=recupera;$('.rccn',b).onclick=()=>close(w);
 w.onclose=()=>clearInterval(iv);
 if(recBuscado){st.textContent='Búsqueda terminada.';pinta()}
 else{list.innerHTML='<div class="empty">Pulse Buscar para examinar el disco.</div>';info.textContent='Listo'}
}


// registro: así se abre este programa (openApp('recuperar'))
APPS.recuperar=()=>makeWin({title:'Recuperar archivos',icon:ICON.recuperar?'recuperar':'scan',w:500,h:TACTIL?330:360,body:recuperar});SINGLE.recuperar=1;
