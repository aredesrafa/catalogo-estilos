module.exports=async({q,qq,ev,z,ok})=>{
 const t=q('[data-tempo]'),s=q('[data-superficie]'),m=q('[data-membrana]'),d=m.getAttribute('d');
 t.value='112';ev(t,'input');await z(380);
 ok('membrana responde ao tempo',m.getAttribute('d')!==d&&q('[data-materia]').textContent==='GOTA · 93%'&&+s.dataset.tensao>93);
 ok('separação das gotas',m.getAttribute('d').split('M').length===3&&!/(NaN|Infinity)/.test(m.getAttribute('d')));
 q('[data-salto="-1"]').click();await z(350);ok('salto atualiza tensão',t.value==='111'&&q('[data-agora]').textContent==='0h51');
 q('[data-tocar]').click();ok('pausa textual',q('[data-estado]').textContent==='Pausado'&&q('[data-action]').textContent==='Ouvir');
 q('[data-listen]').click();ok('CTA retoma a escuta',q('[data-estado]').textContent==='No ar');
 q('[data-serie="mes"]').click();await z(350);ok('seletor acompanha período',q('.l-segment').style.getPropertyValue('--period')==='2'&&q('[data-num]').textContent==='8.745');
};
