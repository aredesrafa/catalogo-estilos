module.exports=async({q,qq,ev,z,ok})=>{
 const t=q('[data-tempo]');for(const v of [0,30,60,90,120]){t.value=v;ev(t,'input');ok('área circular '+v,Math.abs(+q('[data-water]').dataset.fraction-v/120)<1e-6&&q('[data-percent]').textContent===Math.round(v/120*100)+'%')}
 t.value=30;ev(t,'input');ok('altura não linear',Math.abs(+q('[data-water]').getAttribute('y')-163.5)>5);
 const i=q('[data-inspect]');i.value=5;ev(i,'input');ok('área da bolha representa índice 29',q('[data-sample]').textContent==='29 / 90'&&Math.abs(Math.pow(+q('[data-bubble="5"] [data-radius]').dataset.radius/17,2)-29/90)<1e-8);q('[data-serie="mes"]').click();await z(350);ok('bolha mês 53',q('[data-bubble="5"]').dataset.value==='53'&&q('[data-sample]').textContent==='53 / 90');
 q('[data-tocar]').click();ok('pausa',q('[data-state]').textContent==='Pausado');q('[data-listen]').click();ok('CTA retoma',q('[data-state]').textContent==='Ao vivo');
};
