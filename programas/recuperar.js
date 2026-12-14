// Aurora 98 · programas/recuperar.js · Recuperar archivos
/* ---------- recuperar archivos borrados (utilidad de disco de 1999) ----------
   Los archivos salen de RECUPERABLES (datos/recuperar.js). Cada uno:
   n = nombre, dir = carpeta original, tam = tamaño, fecha = fecha de borrado,
   estado = 'bueno', 'dañado' o 'sobrescrito' (este no se puede recuperar), k = icono,
   y lo que necesite para abrirse, igual que en FS: t = texto (Bloc de notas), app, img, aviso...
   pieza:1 marca la pieza de la carpeta cifrada.
   Lo recuperado se copia en Mis documentos (FS) y se abre. */
const REC={hallados:0,fin:false,hecho:{}}; // lo encontrado y lo recuperado en la partida (se recuerda al cerrar)
const REC_SECTORES=98304;

function recuperar(b,w){
 b.innerHTML=`<div class="rctop">${svg('hdd',32)}<div class="rcrow">Unidad: <select class="rcdrv" aria-label="Unidad"><option>Disco local (C:)</option></select><button class="btn rcgo">Buscar</button></div></div>
  <div class="rcst"></div><div class="dlp sk rcbar"><span></span></div>
  <div class="rchd"><span>Nombre</span><span>Carpeta original</span><span>Tamaño</span><span>Borrado</span><span>Estado</span></div>
  <div class="rclist sk"></div>
  <div class="rcbot"><div class="status rcinfo"></div><button class="btn rcok" disabled>Recuperar</button><button class="btn rccn">Cerrar</button></div>`;
 const go=$('.rcgo',b),ok=$('.rcok',b),list=$('.rclist',b),st=$('.rcst',b),bar=$('.rcbar span',b),info=$('.rcinfo',b);
 let iv=0,ocupado=false;
 const num=x=>x.toLocaleString('es-ES');
 const ESTADO={bueno:'Bueno','dañado':'Dañado',sobrescrito:'Sobrescrito'};

 // la tabla: las filas encontradas hasta ahora
 function pinta(){
  const fs=RECUPERABLES.slice(0,REC.hallados);
  list.innerHTML=fs.map(f=>{const hecho=REC.hecho[f.n];
   return `<button class="rcf ${hecho?'hecho':f.estado}" data-n="${f.n}">${svg(ICON[f.k]?f.k:'note',16)}<span>${f.n}</span><span>${f.dir||'C:\\'}</span><span>${f.tam}</span><span>${f.fecha}</span><span>${hecho?'Recuperado':ESTADO[f.estado]}</span></button>`}).join('');
  cuenta();
 }
 function cuenta(){
  const s=list.querySelectorAll('.rcf.on').length;
  ok.disabled=!s||ocupado||!!iv;
  info.textContent=s?s+(s===1?' archivo seleccionado':' archivos seleccionados'):REC.hallados+(REC.hallados===1?' archivo borrado encontrado':' archivos borrados encontrados');
 }

 // buscar: 6 s recorriendo sectores; las filas salen mientras busca (a 1,5 s, 2,5 s... 5,5 s)
 function busca(){
  if(iv){para();st.textContent='Búsqueda detenida.';return}
  REC.hallados=0;REC.fin=false;pinta();go.textContent='Detener';
  const n=RECUPERABLES.length,t0=performance.now(),DUR=6000;
  const cuando=i=>1500+i*(n>1?4000/(n-1):0);
  iv=setInterval(()=>{
   const t=Math.min(DUR,performance.now()-t0);
   bar.style.width=(t/DUR*100)+'%';
   st.textContent=`Leyendo el sector ${num(Math.round(REC_SECTORES*t/DUR))} de ${num(REC_SECTORES)}...`;
   if(Math.random()<.3)snd('tick'); // ruido del disco
   let k=0;while(k<n&&t>=cuando(k))k++;
   if(k>REC.hallados){REC.hallados=k;pinta();if(RECUPERABLES[k-1].pieza&&typeof chipEvent==='function')chipEvent('pieza')}
   if(t>=DUR){para();REC.fin=true;st.textContent='Búsqueda terminada.';snd('chime')}
  },60);
 }
 function para(){clearInterval(iv);iv=0;go.textContent='Buscar';bar.style.width='0';cuenta()}

 // recuperar las filas elegidas, una a una (1 s de barra cada una)
 function recupera(){
  const fs=[...list.querySelectorAll('.rcf.on')].map(r=>RECUPERABLES.find(f=>f.n===r.dataset.n));
  if(!fs.length||ocupado||iv)return;
  const mal=fs.find(f=>f.estado==='sobrescrito');
  if(mal){snd('err');return msg('Recuperar archivos',`No se puede recuperar «${mal.n}».\nEl espacio que ocupaba ya está en uso.`,'error')}
  ocupado=true;go.disabled=true;cuenta();
  const hechos=[];let i=0;
  (function uno(){
   if(i>=fs.length){
    ocupado=false;go.disabled=false;bar.style.width='0';st.textContent='Guardado en C:\\Mis documentos.';pinta();
    const abre=()=>hechos.length===1?openFile(hechos[0].n,hechos[0].v):openApp('docs');
    if(fs.some(f=>f.estado==='dañado'))msg('Recuperar archivos','El archivo se ha recuperado con errores.','info',abre);
    else{snd('chime');abre()}
    return;
   }
   const f=fs[i++],t0=performance.now();
   st.textContent=`Recuperando ${f.n}...`;
   const p=setInterval(()=>{
    const t=Math.min(1,(performance.now()-t0)/1000);bar.style.width=(t*100)+'%';
    if(t<1)return;
    clearInterval(p);
    const v={k:f.k||'note'};
    for(const x of ['t','app','img','file','aviso','marca','pieza'])if(f[x]!=null)v[x]=f[x];
    FS['C:'].c['Mis documentos'].c[f.n]=v;REC.hecho[f.n]=1;hechos.push({n:f.n,v});
    uno();
   },50);
  })();
 }

 // elegir filas: clic elige una (Ctrl o Mayús suman); en el móvil cada toque marca o desmarca
 list.addEventListener('click',e=>{
  const r=e.target.closest('.rcf');if(!r||ocupado||r.classList.contains('hecho'))return;
  if(TACTIL||e.ctrlKey||e.metaKey||e.shiftKey)r.classList.toggle('on');
  else{list.querySelectorAll('.rcf.on').forEach(x=>x.classList.remove('on'));r.classList.add('on')}
  cuenta();
 });
 list.addEventListener('dblclick',e=>{const r=e.target.closest('.rcf');if(r&&!TACTIL&&!r.classList.contains('hecho'))recupera()});
 go.onclick=busca;ok.onclick=recupera;$('.rccn',b).onclick=()=>close(w);
 w.onclose=()=>clearInterval(iv);
 pinta();st.textContent=REC.fin?'Búsqueda terminada.':REC.hallados?'Búsqueda detenida.':'';
}


// registro: así se abre este programa (openApp('recuperar'))
APPS.recuperar=()=>makeWin({title:'Recuperar archivos',icon:'recuperar',w:600,body:recuperar});SINGLE.recuperar=1;
