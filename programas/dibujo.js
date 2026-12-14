// Aurora 98 · programas/dibujo.js · Dibujo y su ventana Abrir
/* ---------- dibujo ---------- */
const COLS=['#000000','#808080','#800000','#808000','#008000','#008080','#000080','#800080','#808040','#004040','#0080ff','#004080','#8000ff','#804000','#ffffff','#c0c0c0','#ff0000','#ffff00','#00ff00','#00ffff','#0000ff','#ff00ff','#ffff80','#00ff80','#80ffff','#8080ff','#ff0080','#ff8040'];
const TOOLS=[['pen','Lápiz'],['brush','Pincel'],['era','Goma'],['fill','Relleno'],['line','Línea'],['rect','Rectángulo']];
function paint(b,w,a={}){
 b.innerHTML=`<div class="pt"><div class="tools">${TOOLS.map(([k,n])=>`<button class="tool rz${k==='pen'?' on':''}" data-t="${k}" aria-label="${n}" title="${n}">${svg('t_'+k,20)}</button>`).join('')}</div><div class="parea sk"><canvas class="pcv"></canvas></div></div><div class="pal"><div class="cur sk"><i class="c2"></i><i class="c1"></i></div><div class="sw">${COLS.map(c=>`<button style="background:${c}" data-c="${c}" aria-label="Color ${c}"></button>`).join('')}</div></div>`;
 let tool='pen',c1='#000000',c2='#ffffff';hmRefresh();
 const cv=$('.pcv',b),x=cv.getContext('2d',{willReadFrequently:true}),area=$('.parea',b);
 const sw1=$('.c1',b),sw2=$('.c2',b);
 const showC=()=>{sw1.style.background=c1;sw2.style.background=c2};showC();
 function size(){
  const nw=Math.max(40,area.clientWidth-8|0),nh=Math.max(40,area.clientHeight-8|0);
  if(nw===cv.width&&nh===cv.height)return;
  const old=cv.dataset.ok?x.getImageData(0,0,cv.width,cv.height):null;cv.dataset.ok=1;
  cv.width=nw;cv.height=nh;x.fillStyle='#fff';x.fillRect(0,0,nw,nh);if(old)x.putImageData(old,0,0);
 }
 const ro=new ResizeObserver(size);ro.observe(area);size();
 w.onclose=()=>ro.disconnect();
 // abre una imagen de IMGS: agranda la ventana para que quepa (si cabe en la pantalla) y la pinta en el lienzo
 function load(k){
  const im=IMGS[k];if(!im)return;
  const gw=im.w+8-area.clientWidth,gh=im.h+8-area.clientHeight;
  if(!w.max&&(gw>0||gh>0)){w.w+=Math.max(0,gw);w.h+=Math.max(0,gh);clampWin(w,true);place(w);size()}
  const p=new Image();p.onload=()=>{if(!wins.includes(w)||w.img!==k)return;x.fillStyle='#fff';x.fillRect(0,0,cv.width,cv.height);x.drawImage(p,0,0)};p.src=im.src;
 }
 // acertijo de la Papelera: una máscara de píxeles que nunca se pintan; al rayar encima aparece la fecha en blanco
 // mk = {w,h: tamaño, m: 1 = píxel de la máscara, x0,y0,x1,y1: caja que la contiene, pts: por cada trazo, sus puntos por el centro}
 let mk=null;
 const fillB=$('[data-t="fill"]',b);
 function marca(on){
  mk=on?mascara():null;w.chipMark=mk?[(mk.x0+mk.x1)/2,(mk.y0+mk.y1)/2]:null; // centro de la fecha, donde duda Chip
 w.relojVisto=false;
  fillB.style.display=mk?'none':''; // con el acertijo no hay bote de relleno
  if(mk&&tool==='fill')$('[data-t="pen"]',b).click();
 }
 // dibuja FECHA_TRAZOS (datos/imagenes.js) en un lienzo aparte: 38 % del ancho, arriba a la izquierda, girada -4°
 function mascara(){
  const F=typeof FECHA_TRAZOS!=='undefined'?FECHA_TRAZOS:null;if(!F)return null;
  const Wc=cv.width,Hc=cv.height,s=.38*Wc/F.w,an=-4*Math.PI/180,co=Math.cos(an),si=Math.sin(an);
  const cx=Wc*.07+F.w*s/2,cy=Hc*.1+F.h*s/2;
  const tr=([px,py])=>{const u=(px-F.w/2)*s,v=(py-F.h/2)*s;return[cx+u*co-v*si,cy+u*si+v*co]};
  const c=document.createElement('canvas');c.width=Wc;c.height=Hc;
  const g=c.getContext('2d',{willReadFrequently:true});g.lineCap=g.lineJoin='round';g.strokeStyle='#000';
  const trazar=(lista,grosor)=>{g.lineWidth=grosor;for(const t of lista||[]){g.beginPath();t.forEach((p,i)=>{const [X,Y]=tr(p);if(i)g.lineTo(X,Y);else{g.moveTo(X,Y);g.lineTo(X,Y)}});g.stroke()}};
  trazar(F.trazos,6);trazar(F.relleno,3);
  const d=g.getImageData(0,0,Wc,Hc).data,m=new Uint8Array(Wc*Hc);let x0=Wc,y0=Hc,x1=-1,y1=-1;
  for(let i=0;i<m.length;i++)if(d[i*4+3]>128){m[i]=1;const px=i%Wc,py=i/Wc|0;if(px<x0)x0=px;if(px>x1)x1=px;if(py<y0)y0=py;if(py>y1)y1=py}
  // cada 3 px por el centro de cada trazo (no del relleno): sirven para saber si la fecha ya se lee
  const pts=F.trazos.map(t=>{const q=[];for(let i=0;i<t.length;i++){const a=tr(t[i]),e=tr(t[Math.min(i+1,t.length-1)]),n=Math.max(1,Math.hypot(e[0]-a[0],e[1]-a[1])/3|0);
   for(let k=0;k<n;k++)q.push([a[0]+(e[0]-a[0])*k/n,a[1]+(e[1]-a[1])*k/n])}return q});
  return{w:Wc,h:Hc,m,x0,y0,x1,y1,pts};
 }
 const enMk=(i,j)=>i>=0&&j>=0&&i<mk.w&&j<mk.h&&mk.m[j*mk.w+i]===1;
 // ¿se lee la fecha? Un punto está destapado si tiene tinta alrededor (a 6 px, fuera de la máscara).
 // Se lee si en cada trazo están destapados al menos el 60 % de sus puntos y la mitad de cada tercio del trazo.
 function visto(){
  const Wc=cv.width,Hc=cv.height,d=x.getImageData(0,0,Wc,Hc).data;
  const tinta=(i,j)=>{if(i<0||j<0||i>=Wc||j>=Hc)return false;const k=(j*Wc+i)*4;return d[k]<250||d[k+1]<250||d[k+2]<250};
  const destapado=([px,py])=>{let fuera=0,con=0;
   for(let a=0;a<8;a++){const i=Math.round(px+6*Math.cos(a*Math.PI/4)),j=Math.round(py+6*Math.sin(a*Math.PI/4));if(enMk(i,j))continue;fuera++;if(tinta(i,j))con++}
   return fuera>0&&con*2>=fuera};
  return mk.pts.every(q=>{const v=q.map(destapado),n=v.length,parte=(a,b)=>{const s=v.slice(a,b);return s.length?s.filter(Boolean).length/s.length:1};
   return parte(0,n)>=.6&&[0,1,2].every(k=>parte(Math.floor(k*n/3),Math.floor((k+1)*n/3))>=.5)});
 }
 w.openFile=(f,k)=>{w.setTitle(f.split('\\').pop()+' - Dibujo');x.fillStyle='#fff';x.fillRect(0,0,cv.width,cv.height);w.img=k;marca(false);if(k)load(k)};
w.newFile=()=>{w.img=null;w.setTitle('Sin título - Dibujo');x.fillStyle='#fff';x.fillRect(0,0,cv.width,cv.height);marca(false)};
 w.clear=()=>{x.fillStyle=mk?'#fff':c2;x.fillRect(0,0,cv.width,cv.height)}; // con la máscara, blanco: no destapa nada
 w.chipCv=cv;w.chipLine=(x0,y0,x1,y1)=>{line(Math.round(x0),Math.round(y0),Math.round(x1),Math.round(y1),3,'#00a000')};w.chipGame=()=>false;
 // un punto cuadrado; si toca la máscara, píxel a píxel saltándose los marcados
 const dot=(px,py,s,col)=>{x.fillStyle=col;const l=px-(s>>1),t=py-(s>>1);
  if(!mk||l+s<=mk.x0||l>mk.x1||t+s<=mk.y0||t>mk.y1){x.fillRect(l,t,s,s);return}
  for(let j=t;j<t+s;j++)for(let i=l;i<l+s;i++)if(!enMk(i,j))x.fillRect(i,j,1,1)};
 const line=(x0,y0,x1,y1,s,col)=>{let dx=Math.abs(x1-x0),dy=-Math.abs(y1-y0),sx=x0<x1?1:-1,sy=y0<y1?1:-1,e=dx+dy,n=0;for(;n<5000;n++){dot(x0,y0,s,col);if(x0===x1&&y0===y1)break;const e2=2*e;if(e2>=dy){e+=dy;x0+=sx}if(e2<=dx){e+=dx;y0+=sy}}};
 const pos=e=>{const r=cv.getBoundingClientRect();return[Math.floor((e.clientX-r.left)*cv.width/r.width),Math.floor((e.clientY-r.top)*cv.height/r.height)]};
 const u32=h=>{const n=parseInt(h.slice(1),16);return((255<<24)|((n&255)<<16)|(n&0xff00)|(n>>16))>>>0};
 function fill(px,py,col){
  const Wc=cv.width,Hc=cv.height;if(px<0||py<0||px>=Wc||py>=Hc)return;
  const im=x.getImageData(0,0,Wc,Hc),d=new Uint32Array(im.data.buffer),t=d[py*Wc+px],nc=u32(col);
  if(t===nc)return;
  const s=[px,py];
  while(s.length){
   const y=s.pop();let X=s.pop(),i=y*Wc+X;
   while(X>=0&&d[i]===t){X--;i--}X++;i++;
   let up=false,dn=false;
   while(X<Wc&&d[i]===t){
    d[i]=nc;
    if(y>0){if(d[i-Wc]===t){if(!up){s.push(X,y-1);up=true}}else up=false}
    if(y<Hc-1){if(d[i+Wc]===t){if(!dn){s.push(X,y+1);dn=true}}else dn=false}
    X++;i++;
   }
  }
  x.putImageData(im,0,0);
 }
 cv.addEventListener('contextmenu',e=>e.preventDefault());
 cv.addEventListener('pointerdown',e=>{
  e.preventDefault();
  const col=e.button===2?c2:c1;let [px,py]=pos(e);
  if(tool==='fill'){fill(px,py,col);return}
  const sz={pen:1,brush:4,era:10}[tool],ink=tool==='era'?(mk?'#fff':c2):col;
  const snap=sz?null:x.getImageData(0,0,cv.width,cv.height),sx0=px,sy0=py;
  if(sz)dot(px,py,sz,ink);
  track(cv,e,()=>{},null);
  const mv=ev=>{
   const [nx,ny]=pos(ev);
   if(sz){line(px,py,nx,ny,sz,ink);px=nx;py=ny}
   else{x.putImageData(snap,0,0);if(tool==='line')line(sx0,sy0,nx,ny,1,col);else{line(sx0,sy0,nx,sy0,1,col);line(nx,sy0,nx,ny,1,col);line(nx,ny,sx0,ny,1,col);line(sx0,ny,sx0,sy0,1,col)}}
  };
  const up=()=>{cv.removeEventListener('pointermove',mv);cv.removeEventListener('pointerup',up);cv.removeEventListener('pointercancel',up);
   // media fecha a la vista: Chip mira de reojo al reloj (una vez por archivo; si está ocupado, al siguiente trazo)
   // y la primera vez que se ve, cuenta como logro para la memoria de Chip
   if(mk&&!(w.relojVisto&&w.memVisto)&&visto()){if(!w.memVisto&&typeof memLogro==='function'){w.memVisto=true;memLogro('fecha')}
    if(!w.relojVisto&&typeof chipEvent==='function'&&chipEvent('fecha',w))w.relojVisto=true}};
  cv.addEventListener('pointermove',mv);cv.addEventListener('pointerup',up);cv.addEventListener('pointercancel',up);
 });
 $('.tools',b).addEventListener('click',e=>{const t=e.target.closest('.tool');if(!t||t.style.display==='none')return;tool=t.dataset.t;b.querySelectorAll('.tool').forEach(x=>x.classList.toggle('on',x===t))});
 const sw=$('.sw',b);
 sw.addEventListener('click',e=>{const c=e.target.closest('[data-c]');if(c){c1=c.dataset.c;showC()}});
 sw.addEventListener('contextmenu',e=>{e.preventDefault();const c=e.target.closest('[data-c]');if(c){c2=c.dataset.c;showC()}});
 if(a.img){w.img=a.img;load(a.img)}
 if(a.marca)marca(true);
}

function openDlg(w){
 // todos los .bmp de Mis documentos y sus carpetas: [ruta, imagen]
 const files=[],walk=(c,pre)=>Object.entries(c).forEach(([k,v])=>{if(v.c)walk(v.c,pre+k+'\\');else if(/\.bmp$/i.test(k))files.push([pre+k,v.img])});
 walk(FS['C:'].c['Mis documentos'].c,'');
 return makeWin({title:'Abrir',dialog:true,w:300,center:true,body:(b,d)=>{
  b.innerHTML=`<div class="odir">Buscar en: Mis documentos</div><div class="olist sk">${files.map(([f],i)=>`<button class="ofile" data-f="${i}">${svg('paint',16)}<span>${f}</span></button>`).join('')}</div><div class="mbtns"><button class="btn ok">Abrir</button><button class="btn cn">Cancelar</button></div>`;
  let sel=null;const go=()=>{if(sel==null)return;close(d);w.openFile(...files[sel])};
  $('.olist',b).addEventListener('click',e=>{const f=e.target.closest('.ofile');if(!f)return;
   if(sel===+f.dataset.f&&ptype!=='mouse'){go();return}
   sel=+f.dataset.f;b.querySelectorAll('.ofile').forEach(x=>x.classList.toggle('on',x===f))});
  $('.olist',b).addEventListener('dblclick',e=>{const f=e.target.closest('.ofile');if(f){sel=+f.dataset.f;go()}});
  $('.ok',b).onclick=go;$('.cn',b).onclick=()=>close(d);
 }});
}


// registro: así se abre este programa (openApp('paint'))
APPS.paint=(a={})=>makeWin({title:(a.name||'Sin título')+' - Dibujo',icon:'paint',w:540,h:380,resize:true,minW:300,minH:220,body:(b,w)=>paint(b,w,a),
  menu:w=>[{t:'Archivo',items:[['Nuevo',()=>w.newFile()],['Abrir...',()=>openDlg(w)],'-',['Salir',()=>close(w)]]},{t:'Imagen',items:[['Borrar imagen',()=>w.clear()]]}]});
