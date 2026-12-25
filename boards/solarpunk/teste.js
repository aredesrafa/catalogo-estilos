module.exports=async({q,qq,ev,z,ok})=>{
 const v=q('[data-charge]');v.value=50;ev(v,'input');ok('240 Wh a 80 W = 3 h',q('[data-autonomy]').textContent==='3,0 h'&&+q('[data-energy-fill]').getAttribute('width')===46.5);
 q('[data-mode="economy"]').click();ok('economia dobra autonomia',q('[data-autonomy]').textContent==='6,0 h'&&q('[data-power]').textContent==='40 W'&&q('[data-mode="economy"]').getAttribute('aria-pressed')==='true');v.value=0;ev(v,'input');ok('reserva esgotada',q('[data-autonomy]').textContent==='0,0 h'&&q('[data-flow]').getAttribute('opacity')==='0');
 const i=q('[data-inspect]');i.value=5;ev(i,'input');ok('amostra hoje',q('[data-index]').textContent==='29 / 90');q('[data-serie="mes"]').click();await z(350);ok('amostra mês',q('[data-index]').textContent==='53 / 90');
 q('[data-tocar]').click();ok('pausa',q('[data-state]').textContent==='Pausado');q('[data-listen]').click();ok('CTA retoma',q('[data-state]').textContent==='Ao vivo');
};
