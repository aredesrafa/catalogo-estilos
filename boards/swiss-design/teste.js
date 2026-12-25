module.exports=async({q,qq,ev,z,ok})=>{
 const b=qq('[data-grid-toggle]');b[0].click();ok('grade nas cinco peças',q('.swiss-oitava').dataset.gridState==='on'&&qq('[data-grid-guide]').length===5&&qq('[data-grid-guide]').every(x=>!x.hidden)&&b.every(x=>x.getAttribute('aria-pressed')==='true'));
 const t=q('[data-tempo]');t.value=35;ev(t,'input');ok('escala parcial operável com grade',qq('[data-scale]').filter(x=>x.style.getPropertyValue('--fill')==='100%').length===3&&q('[data-scale="3"]').style.getPropertyValue('--fill')==='50%'&&q('[data-remaining]').textContent==='85');
 b[1].click();ok('grade sincronizada',qq('[data-grid-guide]').every(x=>x.hidden)&&b.every(x=>x.getAttribute('aria-pressed')==='false'));
 const i=q('[data-inspect]');i.value=5;ev(i,'input');ok('amostra real',q('[data-sample]').textContent==='29 / 90');q('[data-serie="mes"]').click();await z(350);ok('mês',q('[data-sample]').textContent==='53 / 90');
 q('[data-tocar]').click();q('[data-listen]').click();ok('CTA retoma',q('[data-state]').textContent==='No ar');
};
