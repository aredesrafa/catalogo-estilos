module.exports=async({q,qq,ev,z,ok})=>{
 const t=q('[data-tempo]');q('[data-onda="80"]').click();ok('cápsula altera tempo real',t.value==='80'&&q('[data-onda="80"]').getAttribute('aria-pressed')==='true'&&q('[data-restante]').textContent==='40');
 t.value=120;ev(t,'input');ok('última cápsula no extremo',q('[data-onda="120"]').getAttribute('aria-pressed')==='true'&&q('[data-restante]').textContent==='0');
 const i=q('[data-inspect]');i.value=5;ev(i,'input');ok('cápsula de dados tem valor',q('[data-bar="5"]').classList.contains('selected')&&q('[data-sample]').textContent==='29 / 90');q('[data-serie="mes"]').click();await z(350);ok('série atualiza cápsulas',q('[data-sample]').textContent==='53 / 90'&&parseFloat(q('[data-bar="5"]').style.getPropertyValue('--v'))>58);
 q('[data-tocar]').click();ok('pausa',q('[data-estado]').textContent==='Pausado');q('[data-listen]').click();ok('CTA retoma',q('[data-estado]').textContent==='No ar');
};
