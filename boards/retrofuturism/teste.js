module.exports=async({q,qq,ev,z,ok})=>{
 const t=q('[data-tempo]'),o=q('[data-orbita]'),f=q('[data-sat-frente]'),d=f.getAttribute('transform');
 t.value='90';ev(t,'input');await z(380);
 ok('satélite se desloca para verso',d!==f.getAttribute('transform')&&o.dataset.lado==='atras'&&f.hasAttribute('hidden')&&!q('[data-sat-atras]').hasAttribute('hidden'));
 ok('arco e relógio sincronizados',q('[data-graus]').textContent==='270°'&&q('[data-agora]').textContent==='0h30'&&q('[data-arco-atras]').getAttribute('d').startsWith('M'));
 q('[data-minuto="60"]').click();await z(380);ok('marco seleciona minuto',t.value==='60'&&q('[data-agora]').textContent==='0h'&&q('[data-graus]').textContent==='180°');
 q('[data-salto="1"]').click();await z(350);ok('salto de minuto',t.value==='61');
 q('[data-tocar]').click();ok('pausa textual',q('[data-estado]').textContent==='PAUSADO');
 q('[data-listen]').click();ok('CTA retoma escuta',q('[data-estado]').textContent==='NO AR');
 q('[data-serie="mes"]').click();await z(350);ok('perfuração deriva da última amostra',qq('[data-furo].ac').length===31&&q('[data-perfurado]').textContent==='31 / 40'&&q('[data-num]').textContent==='8.745');
};
