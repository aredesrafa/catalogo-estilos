// A página inteira em jsdom: índice, os 54 estilos, comparação, busca e teclado. Uso: node fonte/teste.js <largura>
const {JSDOM, VirtualConsole} = require('jsdom'), fs = require('fs');
const P = __dirname + '/../pagina/';
const vc = new VirtualConsole(); const err = [];
vc.on('jsdomError', e => { if (!/Not implemented/.test(e.message)) err.push(e.message + (e.detail && e.detail.stack || '')); });
const html = fs.readFileSync(P + 'index.html', 'utf8').replace(/<script src="[^"]+"><\/script>/g, '');
const dom = new JSDOM(html, {url: 'https://x.test/a', runScripts: 'outside-only', virtualConsole: vc, pretendToBeVisual: true});
const w = dom.window;
w.matchMedia = q => ({matches: /900/.test(q) && +process.argv[2] > 900, addEventListener() {}});
w.scrollTo = () => {}; w.Element.prototype.scrollTo = () => {};
w.document.fonts = {load: async () => [], ready: Promise.resolve()};
w.fetch = async u => ({ok: true, text: async () => fs.readFileSync(P + u, 'utf8')});
for (const f of ['board.js', 'app.js']) w.eval(fs.readFileSync(P + f, 'utf8'));
const $ = s => w.document.querySelector(s), $$ = s => [...w.document.querySelectorAll(s)], z = t => new Promise(r => setTimeout(r, t));
(async () => {
  const go = async h => { w.location.hash = h; await z(40); };
  const faltam = $$('#parede img').filter(i => !fs.existsSync(P + i.getAttribute('src'))).length;
  console.log('imagens que faltam', $$('#parede img').filter(i => !fs.existsSync(P + i.getAttribute('src'))).length, 'menções', (html.match(/aurora ui|bento ui|aurora-ui|bento-ui/gi) || []).length);
  console.log('parede', $$('#parede img').length, $$('#parede .faixa').length);
  const ruins = [];
  const estilos = JSON.parse($('#dados').textContent).estilos;
  if (estilos.length !== 54 || estilos.some(x => ['neo-skeuomorphism','data-driven-aesthetic'].includes(x.slug)) || !estilos.some(x => x.slug === 'skeuomorphism') || /neo-skeuomorphism|data-driven-aesthetic/i.test(html)) ruins.push('catálogo: remoção de Neo-Skeuomorphism e Data-driven Aesthetic');
  for (const x of JSON.parse($('#dados').textContent).estilos) {
    await go(x.slug);
    const ok = $('#estacao h1').textContent === x.n && (x.board ? $('#estacao .casa').shadowRoot && $$('#estacao .passos li').length : $('#estacao .prancha svg')) && $$('#estacao .vizinhos li').length && $$('#estacao .fontes a').length && !$('#estacao').hidden;
    if (!ok) ruins.push(x.slug);
  }
  console.log('ruins', ruins, 'visor', $('#visor').textContent);
  await go('comparar'); console.log($('#cA').value, $('#cB').value, $('#dif').textContent.slice(0, 40), $$('.sobre svg').length, $$('#tab>div').length);
  $('#troca').click(); await z(40); console.log(w.location.hash, $$('#pares [aria-current]').length);
  $('#cA').value = 'bauhaus'; $('#cA').dispatchEvent(new w.Event('change')); await z(40); console.log(w.location.hash, $('#dif').textContent.slice(0, 50));
  $('#cB').value = 'bauhaus'; $('#cB').dispatchEvent(new w.Event('change')); await z(40); console.log(w.location.hash);
  await go(''); console.log('capa', !$('#capa').hidden, $('#retomar').textContent);
  for (const q of ['sottsass', 'gradiente', 'brasil', 'São Paulo', '1919', 'zzz', 'ui', 'kinfolk']) {
    $('#q').value = q; $('#q').dispatchEvent(new w.Event('input'));
    console.log(q, $$('#parede li').length, $$('#parede li span').slice(0, 4).map(e => e.textContent).join(', '));
  }
  $('#q').value = ''; $('#ordem').value = 'data'; $('#ordem').dispatchEvent(new w.Event('change'));
  console.log($$('#parede h2').map(h => h.textContent + ':' + h.closest('header').querySelector('.faixa-total').textContent).join(' | '), $$('#parede li').length);
  $('#origem').value = 'doc'; $('#origem').dispatchEvent(new w.Event('change')); console.log('doc', $$('#parede li').length);
  $('#limpar').click();
  $('[data-categoria="0"]').click();
  if ($$('#parede li').length !== estilos.filter(x=>x.c===0).length || $$('#parede .faixa').length!==1) ruins.push('filtro de categoria');
  $('[data-vista="lista"]').click();
  if (!$('#parede').classList.contains('modo-lista')) ruins.push('modo lista');
  $('#limpar').click();
  if ($$('#parede li').length !== 54) ruins.push('limpar filtros');
  $('[data-vista="grade"]').click();
  $('#fita').dispatchEvent(new w.KeyboardEvent('keydown', {key: 'Home', bubbles: true})); await z(40); console.log('home', w.location.hash);
  console.log('ERROS', err.slice(0, 3)); process.exit(faltam || ruins.length || err.length ? 1 : 0);
})();
