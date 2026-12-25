module.exports=async({q,qq,ev,z,ok})=>{
 const t=q('[data-tempo]'),p=q('[data-dial-point]'),a=p.getAttribute('cx');t.value=30;ev(t,'input');ok('30 traços e posição',qq('[data-tick][data-lit="1"]').length===30&&q('[data-dial]').dataset.position==='30'&&q('[data-remaining]').textContent==='90'&&p.getAttribute('cx')!==a);
 t.value=120;ev(t,'input');ok('arco maior e 120 traços',qq('[data-tick][data-lit="1"]').length===120&&q('[data-dial-arc]').getAttribute('d').includes('0 1 1'));
 t.value=0;ev(t,'input');ok('zero',qq('[data-tick][data-lit="1"]').length===0&&q('[data-dial-arc]').style.opacity==='0');q('[data-salto="1"]').click();ok('incremento',q('[data-dial]').dataset.position==='1');
 const i=q('[data-inspect]');i.value=5;ev(i,'input');ok('amostra real',q('[data-sample]').textContent==='29 / 90');q('[data-serie="mes"]').click();await z(350);ok('mês',q('[data-sample]').textContent==='53 / 90');
 q('[data-tocar]').click();ok('pausa',q('[data-state]').textContent==='Pausado');q('[data-listen]').click();ok('CTA retoma',q('[data-state]').textContent==='No ar');
};
