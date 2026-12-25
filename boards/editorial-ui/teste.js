module.exports=async({q,qq,ev,z,ok})=>{
 const t=q('[data-tempo]');q('[data-chapter="90"]').click();ok('índice pula para capítulo',t.value==='90'&&q('[data-agora]').textContent==='0h30');t.value=33;ev(t,'input');ok('índice acompanha posição',q('[data-chapter="30"]').getAttribute('aria-pressed')==='true');
 ok('avanço real hoje',q('[data-headline]').textContent.includes('+13')&&q('[data-pin]').dataset.index==='10');q('[data-serie="semana"]').click();await z(350);ok('avanço real semana',q('[data-headline]').textContent.includes('+16')&&q('[data-pin]').dataset.index==='12');q('[data-note="peak"]').click();ok('pico real semana',q('[data-headline]').textContent.includes('84')&&q('[data-pin]').dataset.index==='13');
 q('[data-tocar]').click();ok('pausa',q('[data-state]').textContent==='Pausado');q('[data-listen]').click();ok('CTA retoma',q('[data-state]').textContent==='No ar');
};
