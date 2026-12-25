// Interações próprias deste board. q e qq buscam no board; ev dispara evento; z espera; ok(nome, condição) anota a falha.
module.exports=async({q,qq,ev,z,ok})=>{
 const pl=q('[data-player]'),comp=q('.comp'),n=()=>qq('.c .num .lt').length;
 q('[data-est-f="95.8"]').click();await z(280);ok('cores somem entre estações',pl.classList.contains('chiado'));
 await z(1300);ok('cores voltam na estação certa',!pl.classList.contains('chiado')&&q('[data-est]').textContent==='Norte FM'&&q('[data-ler-sint]').textContent==='95,8'&&n()===4);
 ok('a linha vertical acompanha',Math.abs(comp.style.getPropertyValue('--f')-.39)<.01);
 const vo=q('[data-vol]');vo.value=2;ev(vo,'input');ok('a linha horizontal acompanha',comp.style.getPropertyValue('--vol')==='2');
 q('[data-serie=mes]').click();await z(60);ok('visor do dashboard escreve o novo número',q('[data-visor] .pv').dataset.v==='8.745');
 q('[value=Vinheta]').checked=true;ev(q('[value=Vinheta]'),'change');await z(30);ok('preço em letra própria',q('[data-preco] .pv').dataset.v==='1.200');
 const m=q('#ct-email');m.value='a@b';ev(m,'input');ok('e-mail incompleto não ganha cor',!m.closest('.campo').classList.contains('ok'));m.value='a@b.com';ev(m,'input');ok('e-mail certo ganha cor',m.closest('.campo').classList.contains('ok'));
};
