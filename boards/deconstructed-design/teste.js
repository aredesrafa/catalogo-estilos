module.exports=async({q,qq,ev,z,ok})=>{
 const s=q('[data-shift]');s.value=100;ev(s,'input');ok('cortes reais',q('[data-band="1"]').getAttribute('transform')==='translate(-20 0)'&&q('[data-band="2"]').getAttribute('transform')==='translate(29 0)');q('[data-guides]').click();ok('guias',q('[data-guide]').getAttribute('visibility')==='hidden');q('[data-recompose]').click();ok('recompor',qq('[data-band]').every(e=>e.getAttribute('transform')==='translate(0 0)')&&q('[data-shift-value]').textContent==='0%');
 const t=q('[data-tempo]');t.value=35;ev(t,'input');ok('tempo independente',q('[data-remaining]').textContent==='85'&&q('[data-shift-value]').textContent==='0%');
 const i=q('[data-inspect]');i.value=5;ev(i,'input');ok('amostra',q('[data-sample]').textContent==='29 / 90');q('[data-serie="mes"]').click();await z(350);ok('mês',q('[data-sample]').textContent==='53 / 90');q('[data-tocar]').click();q('[data-listen]').click();ok('CTA retoma',q('[data-state]').textContent==='No ar');
};
