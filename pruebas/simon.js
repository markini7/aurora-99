// Aurora 98 · pruebas/simon.js · rama del Dibujo: en la fecha escondida, el calendario se vuelve un Simón dice
/* ---------- Simón dice con los días del calendario ---------- */
// se ilumina un día; lo pulsas; luego ese y uno más; y así hasta SIMON_RONDAS. Un fallo vuelve a empezar.
const SIMON={done:false};
// sube: semitonos de más (la entrada sube la nota en cada parpadeo)
function simonTone(d,dur,sube=0){
 const ac=getAC();if(!ac)return;const t=ac.currentTime,o=ac.createOscillator(),g=ac.createGain();
 o.type='square';o.frequency.value=262*Math.pow(2,((d-1)%15)/12*1.6+sube/12);
 g.gain.setValueAtTime(.045,t);g.gain.exponentialRampToValueAtTime(.001,t+dur);o.connect(g).connect(ac.destination);o.start(t);o.stop(t+dur);
}
// cal: la rejilla del calendario; nd: días del mes; end(): se llama al terminar (ganar)
// la entrada: el día elegido parpadea tres veces subiendo la nota, los demás se apagan un momento, y aparece el marco
const SIMON_ENTRADA={on:120,off:100,veces:3,sube:2,pausa:400};
function simonStart(cal,nd,end){
 let seq=[],pos=0,busy=true,live=true;const tms=[];
 const later=(f,ms)=>tms.push(setTimeout(()=>{if(live)f()},ms));
 const day=d=>cal.querySelector(`[data-d="${d}"]`);
 const lit=(d,ms)=>{const c=day(d);if(!c)return;c.classList.add('sl');simonTone(d,ms/1000);later(()=>c.classList.remove('sl'),ms)};
 cal.classList.add('simon');
 // lead: ms hasta que se ilumina el primer día de la ronda
 function round(lead=500){
  seq.push(1+(Math.random()*nd|0));pos=0;busy=true;
  seq.forEach((d,i)=>later(()=>lit(d,420),lead+i*620));
  later(()=>{busy=false},lead+(seq.length-1)*620+420); // en cuanto se apaga el último día ya se puede pulsar
 }
 // entrada: mientras dura, busy sigue a true y los toques no cuentan
 function entrada(d){
  const E=SIMON_ENTRADA,c=day(d),paso=E.on+E.off;cal.classList.add('sintro');
  const parpadeo=i=>{if(!c)return;c.classList.add('sl');simonTone(d,E.on/1000,i*E.sube);later(()=>c.classList.remove('sl'),E.on)};
  parpadeo(0);for(let i=1;i<E.veces;i++)later(()=>parpadeo(i),i*paso); // el primero, al instante
  later(()=>cal.classList.remove('sintro'),E.veces*paso);
  later(()=>round(E.pausa),E.veces*paso);
  // Chip, si está libre, gira la cara hacia el calendario (sin moverse ni hablar)
  if(typeof chipOn!=='undefined'&&chipOn&&!CM.scr&&(!cAct||cAct.soft)){cLook=cal;chipPlay('lookAt')}
 }
 function fail(){
  busy=true;snd('err');cal.classList.add('sfail');if(typeof memFallo==='function')memFallo('simon');
  later(()=>{cal.classList.remove('sfail');seq=[];round()},1100);
 }
 function win(){
  busy=true;later(()=>{snd('chime');cal.classList.add('swin')},400);
  later(()=>{stop();SIMON.done=true;end();fragment('Calendario')},1600);
 }
 function press(d){
  if(busy)return;lit(d,220);
  if(d!==seq[pos]){fail();return}
  if(++pos<seq.length)return;
  busy=true;if(seq.length>=SIMON_RONDAS)win();else later(round,700);
 }
 function stop(){live=false;tms.forEach(clearTimeout);cal.classList.remove('simon','sintro','sfail','swin');cal.querySelectorAll('.sl').forEach(c=>c.classList.remove('sl'))}
 entrada(+FECHA_SIMON.split('/')[0]); // el día elegido (21 de FECHA_SIMON)
 return {press,stop};
}
