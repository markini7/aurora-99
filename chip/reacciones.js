// Aurora 98 · chip/reacciones.js · Chip: cómo reacciona a lo que haces (programas, toques, arrastres, caricias)
function chipEvent(type,w){
 if(!chipOn)return;
 // con el archivo de la Papelera (w.chipMark) siempre acerca el pincel, pero no pinta
 if(type==='open'&&w.el&&w.app==='paint'&&(w.chipMark||CM.paints===0||Math.random()<.45)){setTimeout(()=>{if(cmPaintShow(w)&&!w.chipMark)CM.paints++},650);return}
 // la fecha del lienzo ya se lee: mira al reloj (solo si no ha ganado el Simón); true = lo ha hecho
 if(type==='fecha'){if(SIMON.done||CM.scr||(cAct&&!cAct.soft&&cAct.name!=='lookAt'))return false;chipPlay('reojo');return true}
 if(type==='open'&&w.el){cLook=w.el;chipPlay('lookAt');
  const t=FRASES.abrir[w.app];
  if(t&&Math.random()<.5)setTimeout(()=>{if(chipOn&&(!cAct||cAct.name==='lookAt'))chipSay(t)},900)}
 if(type==='boom'){
  const t=performance.now(),again=t-(CM.lastBoom||-1e9)<45000;CM.lastBoom=t;
  if(again&&t-(CM.lastRoll||-1e9)>25000){CM.lastRoll=t;chipPlay('eyeroll');setTimeout(()=>chipOn&&chipSay(FRASES.bumOtraVez),2300);return}
  chipPlay('laugh');setTimeout(()=>{if(!chipOn)return;chipSay(FRASES.bum);const d=cAct.dur;setTimeout(()=>chipOn&&!cAct&&chipPlay('wink'),d+200)},1900)}
 // cerrar una ventana nada más abrirla
 if(type==='quickclose'){const t=performance.now();if(t-(CM.lastRoll||-1e9)>25000&&(!cAct||cAct.soft||cAct.name==='lookAt')){CM.lastRoll=t;chipPlay('eyeroll')}}
 // la Papelera tiene polvo: a veces estornuda
 if(type==='open'&&w.app==='bin'&&Math.random()<.35&&performance.now()-(cIdleLast.sneeze||-1e9)>60000){cIdleLast.sneeze=performance.now();setTimeout(()=>chipOn&&chipPlay('sneeze'),700);return}
}
// arrastrar a Chip: al soltarlo cae (o sale lanzado si lo sueltas en marcha); un toque sin arrastrar le hace hablar
cst.addEventListener('mousedown',()=>{}); // así el móvil no desvía a otro sitio los toques que caen sobre Chip
cst.addEventListener('pointerdown',e=>{
 e.preventDefault();const sr=scr.getBoundingClientRect(),px=(e.clientX-sr.left)/S,py=(e.clientY-sr.top)/S,ox=CM.x-px,oy=CM.y-py;let moved=false,lx=px,ly=py;CM.lt=performance.now();
 CM.holdT=performance.now();CM.hold=true;
 track(cst,e,(dx,dy)=>{if(!moved&&Math.hypot(dx,dy)>4){moved=true;CM.hold=false;CM.pet=false;cmGrab()}if(!moved)return;
  const nx=px+dx,ny=py+dy,now=performance.now(),k=Math.max(.008,(now-CM.lt)/1000);
  const ivx=(nx-lx)/k,ivy=(ny-ly)/k;CM.dvx=CM.dvx*.55+ivx*.45;CM.dvy=CM.dvy*.55+ivy*.45;lx=nx;ly=ny;CM.lt=now;
  if(Math.hypot(ivx,ivy)>260){const d=Math.abs(ivx)>Math.abs(ivy)?(ivx>0?1:2):(ivy>0?3:4);if(CM.shDir&&d!==CM.shDir&&((d<3)===(CM.shDir<3)))CM.shk+=1;CM.shDir=d}
  CM.x=cmClamp(nx+ox,CR,W-CR);CM.y=cmClamp(ny+oy,CR,cmGround())},
 ()=>{CM.hold=false;if(moved){cmRelease();chipSoltado();return}
  if(typeof memPasar==='function'&&memPasar()){CM.pet=false;return} // cuenta su memoria: pasa al globo siguiente
  if(CM.pet){CM.pet=false;return}
  if(CM.mode==='peek'){chipPlay('surprised');cmDuck()}
  else if(cAct&&cAct.name==='sleep')chipPlay('wake');
  else if(CM.flip){CM.flip=false;CM.angRest=0;CM.sqv-=3.5;cmS('pop');CM.busy=true}
  else if(CM.lie){CM.sqv+=2}
  else cmTap()});
});
// --- toques: el primero habla, los siguientes son toquecitos y al quinto se enfada y se aparta ---
function cmTap(){
 const now=performance.now();if(now-CM.tapT>2500)CM.taps=0;CM.taps++;CM.tapT=now;const n=CM.taps;
 if(n===1){chipSay(azar(FRASES.charla));return}
 if(n<5){chipPlay('boop');CM.sqv+=3.5;chipSyl(300+n*45,'i',.06,0,.38,1.08);return}
 CM.taps=1;chipPlay('laugh');chipLaugh();CM.sqv+=3; // muchos toques: le hacen cosquillas (ya no se enfada)
}
function cmFlee(){
 if(CM.mode!=='rest'||CM.flip||CM.lie)return;const sr=scr.getBoundingClientRect(),px=(cpx-sr.left)/S,[a,b]=cmRollRange(CM.surf);
 let d=Math.sign(CM.x-px)||1,tx=cmClamp(CM.x+d*230,a,b);if(Math.abs(tx-CM.x)<90){d=-d;tx=cmClamp(CM.x+d*230,a,b)}
 CM.after=null;CM.hops=0;CM.busy=true;CM.vmax=210;CM.target=tx;CM.next=performance.now()+9000;
}
// --- la cara según lo que le pasa (encima de la animación que toque) ---
function cmFace(St,t){
 // acariciar: ratón quieto encima (solo con ratón)
 const sr=scr.getBoundingClientRect(),bx=sr.left+CM.x*S,by=sr.top+CM.y*S,over=Math.hypot(cpx-bx,cpy-by)<CR*S*.85;
 const can=CM.mode==='rest'&&Math.abs(CM.vx)<5&&!CM.flip&&!CM.lie&&!(cAct&&['sleep','angry','talk','dizzy','appear'].includes(cAct.name))
  &&!(typeof MEMORIA!=='undefined'&&MEMORIA.hablando); // mientras cuenta su memoria no hay caricia: el clic pasa el globo
 const want=can&&cMouse&&over&&t-cMouseT>700; // en el móvil no hay caricia: dedo apoyado = cogerlo
 if(want&&!CM.pet){CM.pet=true;CM.petT=t;CM.purrT=t+250;cSpark('♥',58,22,8);if(CM.target!=null)CM.target=null}
 else if(!want&&CM.pet&&!CM.hold)CM.pet=false;
 if(CM.pet){St.eyeMode='happy';St.mouth='smile';St.blink=0;St.look=[.07*Math.sin((t-CM.petT)/480),.04];St.slow=1;if(t>CM.purrT){CM.purrT=t+1500;chipPurr()}}
 if(CM.mode==='drag'&&CM.shk>3){St.eyeMode='spiral';St.mouth='o';St.look=[.25*Math.cos(t/110),.2*Math.sin(t/110)]}
 if(CM.flip||CM.lie||CM.pet||CM.scr||CM.shp)cNextIdle=Math.max(cNextIdle,t+5000);
 if(CM.flip){St.eye=.85;St.mouth='o';St.look=[0,0]}
 if(CM.lie){St.eye=.22;St.blink=0;St.mouth='small';St.look=[0,.1];St.eyeMode='';
  if(t>CM.lie&&CM.mode==='rest'){CM.lie=0;CM.angRest=0;CM.sqv-=3;cmS('pop');setTimeout(()=>chipEl.classList.remove('sick'),400);CM.next=t+4000}}
}

/* ---------- los gatos: soltarlo encima de una imagen marcada (ficha C v2 de diseño) ----------
   Tras el 2.º fragmento, si el jugador arrastra a Chip y lo suelta sobre una ventana que enseña una imagen con
   chip:'miedo' (Kernel) o chip:'gusto' (Mochi), Chip reacciona sin hablar al tocar suelo. Nunca por pasar cerca.
   La marca va en los datos: en la foto del álbum (ALBUM_CASA), en IMGS o en RECUPERABLES (escaneo2.bmp). */
CA.miedo={dur:2600,f(S,p,e){const k=Math.min(1,e/180,(2600-e)/400);
 S.scale=1-.2*k;S.sx=1+.04*k;S.sy=1-.06*k;S.wobble=4*k;S.shake=1.2*k;S.eyeW=1.25;S.mouth=e<1600?'small':'flat';S.blink=0;
 if(this.w&&this.w.isConnected){const r=this.w.getBoundingClientRect();S.target=[r.left+r.width/2,r.top+r.height/2]}}};
CA.gusto={dur:3200,f(S,p,e){S.eyeMode='happy';S.mouth='smile';S.bob=-2*Math.abs(Math.sin(e/160));S.look=[.1*Math.sin(e/420),-.1]}};
// qué marca tiene la imagen que enseña la ventana w ('miedo', 'gusto' o nada)
function chipMarcaImg(w){
 const de=k=>k&&((IMGS[k]&&IMGS[k].chip)||(typeof RECUPERABLES!=='undefined'&&(RECUPERABLES.find(r=>r.img===k)||{}).chip));
 if(w.app==='photos')return w.foto&&(w.foto.chip||de(w.foto.img));
 if(w.app==='paint')return de(w.img);
}
// lo llama el arrastre al soltarlo
function chipSoltado(){
 if(typeof MEMORIA==='undefined'||MEMORIA.frag.length<2)return;
 const x=CM.x,y=CM.y;
 const w=wins.filter(v=>v.el.isConnected&&!v.min&&!v.o.dialog&&x>=v.x&&x<=v.x+v.w&&y>=v.y&&y<=v.y+v.el.offsetHeight).sort((a,b)=>b.z-a.z)[0];
 const m=w&&chipMarcaImg(w);if(!m)return;
 const t0=performance.now();
 (function espera(){ // primero cae: reacciona al tocar suelo
  if(!chipOn||CM.mode==='drag'||performance.now()-t0>4000)return;
  if(CM.mode!=='rest'||CM.lie){setTimeout(espera,80);return}
  chipReacciona(m,w);
 })();
}
function chipReacciona(m,w){
 const s=CM.surf,[a,b]=cmRollRange(s),wx=w.x+w.w/2;
 chipPlay(m);cAct.w=w.el;CM.busy=true;CM.next=performance.now()+6000;cNextIdle=Math.max(cNextIdle,performance.now()+6000);
 if(m==='miedo'){ // se encoge, tiembla y se aparta rodando, deprisa
  setTimeout(()=>{if(!chipOn||CM.mode!=='rest')return;
   const izq=CM.x<wx;
   if(s.k==='win')CM.target=izq?s.x0-CR:s.x1+CR; // encima de la ventana: se cae por el borde
   else CM.target=cmClamp(izq?w.x-CR-24:w.x+w.w+CR+24,a,b);
   if(Math.abs(CM.target-CM.x)<CR)CM.target=izq?b:a; // la ventana tapa ese lado: al otro extremo
   CM.vmax=320;
  },700);
 }else{ // se acerca rodando a la imagen y da dos saltitos
  CM.target=cmClamp(wx+(CM.x<wx?-1:1)*CR*.6,a,b);
  const t1=performance.now();
  (function llega(){if(!chipOn||CM.mode==='drag')return;
   if(CM.target!=null&&performance.now()-t1<4000){setTimeout(llega,100);return}
   if(CM.mode==='rest')cmHop(2)})();
 }
}
