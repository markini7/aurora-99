// Aurora 98 · pruebas/fragmentos.js · aviso de fragmento de memoria encontrado
// src: de dónde sale ('Buscaminas', 'Calendario', 'Diario'...). Lo que dice Chip lo lleva chip/memoria.js.
function fragment(src){
 if(chipOn)chipPlay('surprised');
 msg(src,'Has encontrado un fragmento de memoria.','info');
 setTimeout(()=>memFragmento(src),900);
}
