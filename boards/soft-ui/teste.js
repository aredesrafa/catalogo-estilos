module.exports=async({q,qq,ev,z,ok})=>{
 const board=q('.soft-tones');let seen=new Set();qq('button[data-theme]').forEach(b=>{b.click();seen.add(board.style.getPropertyValue('--accent'));ok('contraste calculado '+b.dataset.theme,+q('[data-contrast]').dataset.ratio>=4.5&&b.getAttribute('aria-pressed')==='true'&&board.dataset.theme===b.dataset.theme)});ok('três famílias distintas',seen.size===3);
 const i=q('[data-inspect]');i.value=5;ev(i,'input');ok('amostra real',q('[data-sample]').textContent==='29 / 90');q('[data-serie="mes"]').click();await z(350);ok('amostra e curva atualizadas',q('[data-sample]').textContent==='53 / 90'&&q('[data-smooth]').getAttribute('d').match(/ C/g).length===13);
 const t=q('[data-tempo]');t.value=100;ev(t,'input');ok('tempo correto',q('[data-restante]').textContent==='20');q('[data-tocar]').click();ok('pausa',q('[data-estado]').textContent==='Pausado');q('[data-listen]').click();ok('CTA retoma',q('[data-estado]').textContent==='No ar');
};
