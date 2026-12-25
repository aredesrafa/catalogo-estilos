module.exports=async({q,qq,ev,z,ok})=>{
 const d=q('[data-axis-base]').getAttribute('d');q('[data-angle-mode="24"]').click();ok('inclinação',q('[data-axis]').dataset.angle==='24'&&q('[data-axis-base]').getAttribute('d')!==d&&q('[data-angle-label]').textContent==='24');q('[data-angle-mode="12"]').click();ok('retorna',q('[data-axis-base]').getAttribute('d')===d);
 const t=q('[data-tempo]');t.value=60;ev(t,'input');ok('posição no eixo',q('[data-axis-point]').getAttribute('cx')==='210.00'&&q('[data-axis-point]').getAttribute('cy')==='106.00'&&q('[data-remaining]').textContent==='60'&&q('[data-axis]').dataset.position==='60');
 const i=q('[data-inspect]');i.value=5;ev(i,'input');ok('amostra',q('[data-sample]').textContent==='29 / 90');q('[data-serie="mes"]').click();await z(350);ok('mês',q('[data-sample]').textContent==='53 / 90');q('[data-tocar]').click();q('[data-listen]').click();ok('CTA retoma',q('[data-state]').textContent==='No ar');
};
