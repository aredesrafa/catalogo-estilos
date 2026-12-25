module.exports=async({q,qq,ev,z,ok})=>{
 const t=q('[data-tempo]');t.value=120;ev(t,'input');ok('disco e arco chegam ao fim',q('[data-remain]').textContent==='0'&&q('[data-disc]').style.getPropertyValue('--rotation')==='360deg'&&q('[data-arc]').getAttribute('d').includes('A103 103 0 1 1'));
 t.value=0;ev(t,'input');ok('arco zerado',!q('[data-arc]').getAttribute('d').includes('A103')&&q('[data-agora]').textContent==='23h');
 const i=q('[data-inspect]');i.value=5;ev(i,'input');ok('barras exatas',qq('[data-bar]').length===14&&q('[data-bar="5"]').dataset.value==='29'&&q('[data-sample]').textContent==='29 / 90');q('[data-serie="mes"]').click();await z(350);ok('período mensal',q('[data-bar="5"]').dataset.value==='53'&&q('[data-sample]').textContent==='53 / 90');
 const m=q('#ct-msg');m.value='Olá';ev(m,'input');ok('contagem local',q('[data-message-count]').textContent==='3 caracteres');
 q('[data-tocar]').click();ok('pausa',q('[data-state]').textContent==='Pausado');q('[data-listen]').click();ok('CTA retoma',q('[data-state]').textContent==='Ao vivo');
};
