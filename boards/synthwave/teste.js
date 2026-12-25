module.exports=async({q,qq,ev,z,ok})=>{
 const stage=q('[data-light-stage]');q('[data-light="3"]').click();ok('luz intensa',stage.dataset.level==='3'&&q('[data-light="3"]').getAttribute('aria-pressed')==='true');q('[data-light="1"]').click();ok('luz suave',stage.dataset.level==='1');q('[data-light="2"]').click();
 const scan=q('[data-scanpath]'),before=scan.getAttribute('d');const t=q('[data-tempo]');t.value=30;ev(t,'input');ok('percurso e seis segmentos',before!==scan.getAttribute('d')&&qq('[data-seg]').filter(b=>b.style.getPropertyValue('--fill')==='100%').length===6&&q('[data-remaining]').textContent==='90');
 const i=q('[data-inspect]');i.value=5;ev(i,'input');ok('amostra real',q('[data-sample]').textContent==='29 / 90');q('[data-serie="mes"]').click();await z(350);ok('mês',q('[data-sample]').textContent==='53 / 90');
 q('[data-tocar]').click();ok('pausa',q('[data-state]').textContent==='Pausado');q('[data-listen]').click();ok('CTA retoma',q('[data-state]').textContent==='No ar');
};
