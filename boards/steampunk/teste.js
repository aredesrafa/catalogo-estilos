module.exports=async({q,qq,ev,z,ok})=>{
 const t=q('[data-tempo]');t.value=60;ev(t,'input');ok('uma volta / duas voltas opostas',q('[data-gear="drive"]').getAttribute('transform')==='rotate(360)'&&q('[data-gear="driven"]').getAttribute('transform')==='rotate(-705)'&&q('[data-revolutions]').textContent==='1,00');
 t.value=0;ev(t,'input');ok('zero da engrenagem',q('[data-gear="driven"]').getAttribute('transform')==='rotate(15)'&&q('[data-agora]').textContent==='23h');
 const i=q('[data-inspect]');i.value=5;ev(i,'input');ok('mostrador lê valor 29',q('[data-sample]').textContent==='29 / 90'&&q('[data-needle]').getAttribute('transform')==='rotate(-32 90 102)');q('[data-serie="mes"]').click();await z(350);ok('mostrador lê valor 53',q('[data-sample]').textContent==='53 / 90'&&q('[data-needle]').getAttribute('transform')==='rotate(16 90 102)');
 q('[data-tocar]').click();ok('pausa',q('[data-state]').textContent==='Pausado');q('[data-listen]').click();ok('CTA retoma',q('[data-state]').textContent==='No ar');
};
