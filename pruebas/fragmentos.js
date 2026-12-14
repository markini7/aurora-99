// Aurora 98 · pruebas/fragmentos.js · aviso de fragmento de memoria encontrado
// src: de dónde sale ('Buscaminas', 'Calendario', 'diario'...). Lo que dice Chip lo lleva chip/memoria.js.
// Si llegan dos seguidos, el segundo aviso espera a que se cierre el primero (con Aceptar o con la X).
const FRAG={cola:[],aviso:null};
function fragment(src){FRAG.cola.push(src);fragSiguiente()}
function fragSiguiente(){
 if(!FRAG.cola.length)return;
 if(FRAG.aviso&&wins.includes(FRAG.aviso)){setTimeout(fragSiguiente,400);return}
 const src=FRAG.cola.shift();
 if(chipOn)chipPlay('surprised');
 FRAG.aviso=msg(src,'Has encontrado un fragmento de memoria.','info');
 setTimeout(()=>memFragmento(src),900);
}
