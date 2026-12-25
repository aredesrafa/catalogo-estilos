// Interações próprias deste board. q e qq buscam no board; ev dispara evento; z espera; ok(nome, condição) anota a falha.
module.exports=async({q,qq,ev,z,ok})=>{
 const pl=q('[data-player]');
 ok('mostrador e colunas acesas no início',q('.pont')&&qq('.torre .on').length>0);
 q('[data-est-f="95.8"]').click();await z(200);ok('porta fecha ao trocar de estação',pl.classList.contains('chiado'));
 await z(1700);ok('porta abre na estação certa',!pl.classList.contains('chiado')&&q('[data-est]').textContent==='Norte FM'&&q('[data-ler-sint]').textContent==='95,8');
 q('[data-serie=mes]').click();await z(1200);ok('varetas do leque sem NaN',qq('.raio').length&&qq('.raio').every(e=>!/NaN/.test(e.getAttribute('d'))));
 const antes=q('[data-preco] svg').innerHTML;q('[value=Vinheta]').checked=true;ev(q('[value=Vinheta]'),'change');await z(60);ok('letreiro do preço muda com o plano',q('[data-preco] svg').innerHTML!==antes);
 q('#ct-email').value='a@b.com';ev(q('form[data-form=contato]'),'submit');await z(30);ok('portas do contato fecham no envio',q('form[data-form=contato]').classList.contains('fecha'));
};
