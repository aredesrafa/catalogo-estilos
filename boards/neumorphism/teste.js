module.exports=async({q,qq,ev,z,ok})=>{
 const t=q('[data-tempo]');t.value=60;ev(t,'input');ok('anel corresponde a minuto',q('[data-ring]').getAttribute('stroke-dasharray')==='60 120'&&q('[data-clock]').textContent==='00:00'&&q('[data-restante]').textContent==='60');
 const l=q('[data-light]');l.value=225;ev(l,'input');const b=q('.neumorphic');ok('luz de todo o board inverte',parseFloat(b.style.getPropertyValue('--dx'))<0&&parseFloat(b.style.getPropertyValue('--dy'))<0&&parseFloat(b.style.getPropertyValue('--lx'))>0&&q('[data-light-value]').textContent==='225°');q('[data-reset-light]').click();ok('luz retorna',l.value==='45'&&parseFloat(b.style.getPropertyValue('--dx'))>0);
 const i=q('[data-inspect]');i.value=5;ev(i,'input');ok('índice da curva',q('[data-sample]').textContent==='29 / 90');q('[data-serie="mes"]').click();await z(350);ok('troca mantém índice',q('[data-sample]').textContent==='53 / 90');
 q('[data-tocar]').click();ok('pausa',q('[data-estado]').textContent==='Pausado');q('[data-listen]').click();ok('CTA retoma',q('[data-estado]').textContent==='No ar');
};
