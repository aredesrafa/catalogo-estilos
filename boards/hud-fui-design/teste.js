module.exports=async({q,qq,ev,z,ok})=>{
 q('[data-layer="signal"]').click();ok('sinal desligado',q('[data-hud-layer="signal"]').dataset.off==='1'&&q('[data-layer="signal"]').getAttribute('aria-pressed')==='false');q('[data-layer="signal"]').click();ok('sinal ligado',q('[data-hud-layer="signal"]').dataset.off==='0');
 q('[data-layer="time"]').click();ok('camada tempo independente',qq('[data-hud-layer="time"]').every(x=>x.dataset.off==='1')&&q('[data-hud-layer="signal"]').dataset.off==='0');q('[data-layer="time"]').click();
 const t=q('[data-tempo]');t.value=30;ev(t,'input');ok('marcador e código',q('[data-time-marker]').getAttribute('d')==='M110.00 0V200'&&q('[data-timecode]').textContent==='030'&&q('[data-remaining]').textContent==='90');
 q('[data-overlay]').click();ok('hero limpo',q('[data-hero-overlay]').hidden);q('[data-overlay]').click();ok('hero com camada',!q('[data-hero-overlay]').hidden);
 const i=q('[data-inspect]');i.value=5;ev(i,'input');ok('amostra',q('[data-sample]').textContent==='29 / 90');q('[data-serie="mes"]').click();await z(350);ok('mês',q('[data-sample]').textContent==='53 / 90');
 q('[data-tocar]').click();q('[data-listen]').click();ok('CTA retoma',q('[data-state]').textContent==='No ar');
};
