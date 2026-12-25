// Comportamento de cada board, em jsdom: o que é comum a todos e o que cada um traz em boards/<slug>/teste.js.
// Uso: node fonte/teste-boards.js [slug...]
const {JSDOM, VirtualConsole} = require('jsdom'), fs = require('fs');
const P = __dirname + '/../pagina/', err = [], vc = new VirtualConsole();
vc.on('jsdomError', e => { if (!/Not implemented/.test(e.message)) err.push(e.message); });
const html = fs.readFileSync(P + 'index.html', 'utf8').replace(/<script src="[^"]+"><\/script>/g, '');
const w = new JSDOM(html, {url: 'https://x.test/a', runScripts: 'outside-only', virtualConsole: vc, pretendToBeVisual: true}).window;
w.matchMedia = () => ({matches: false, addEventListener() {}});
w.scrollTo = () => {}; w.Element.prototype.scrollTo = () => {};
w.document.fonts = {load: async () => [], ready: Promise.resolve()};
w.fetch = async u => ({ok: true, text: async () => fs.readFileSync(P + u, 'utf8')});
for (const f of ['board.js', 'app.js']) w.eval(fs.readFileSync(P + f, 'utf8'));
const $ = s => w.document.querySelector(s), $$ = s => [...w.document.querySelectorAll(s)], z = t => new Promise(r => setTimeout(r, t));
const ev = (e, t) => e.dispatchEvent(new w.Event(t, {bubbles: true, cancelable: true}));
let ruins = 0;
(async () => {
  for (const x of JSON.parse($('#dados').textContent).estilos.filter(x => x.board && (process.argv.length < 3 || process.argv.includes(x.slug)))) {
    w.location.hash = x.slug; await z(60);
    const s = $('#estacao .casa').shadowRoot, q = k => s.querySelector(k), falhas = [], ok = (n, v) => { if (!v) falhas.push(n); };
    ok('cinco peças', s.querySelectorAll('.peca').length === 5);
    s.querySelectorAll('img').forEach(i => ok('img ' + i.getAttribute('src'), fs.existsSync(P + i.getAttribute('src'))));
    [...s.innerHTML.matchAll(/url\((boards\/[^)]+)\)/g)].forEach(m => ok('url ' + m[1], fs.existsSync(P + m[1])));
    $$('#estacao .janela img').forEach(i => ok('passo ' + i.getAttribute('src'), fs.existsSync(P + i.getAttribute('src'))));
    s.querySelectorAll('.campo input,.campo select,.campo textarea').forEach(c => ok('rótulo ' + c.id, c.labels && c.labels.length === 1));
    s.querySelectorAll('button').forEach(b => ok('botão sem nome', b.textContent.trim() || b.getAttribute('aria-label')));
    q('[data-tocar]').click(); ok('pausa', q('[data-player]').classList.contains('pausado')); q('[data-tocar]').click();
    const t = q('[data-tempo]') || q('[data-sint]'); t.value = t.max; ev(t, 'input'); ok('valor falado ' + t.getAttribute('aria-valuetext'), /^1h|^108,0/.test(t.getAttribute('aria-valuetext')));
    q('[data-serie=mes]').click(); await z(450); ok('troca de período', q('[data-num]').textContent === '8.745' && q('[data-rot]').textContent === 'Média do mês');
    ev(q('form[data-form=contato]'), 'submit'); ok('erro no e-mail vazio', !q('#ct-email-e').hidden && q('.ct .aviso').hidden);
    q('#ct-email').value = 'a@b.com'; ev(q('#ct-email'), 'input'); ok('erro some ao corrigir', q('#ct-email-e').hidden);
    ev(q('form[data-form=contato]'), 'submit'); ok('mensagem enviada', !q('.ct .aviso').hidden);
    q('#ad-cnpj').value = '12.345.678/0001-96'; ev(q('form[data-form=cliente]'), 'submit'); ok('CNPJ errado', /não confere/.test(q('#ad-cnpj-e').textContent) && !q('#ad-mail-e').hidden);
    const p = q('[value="Noite inteira"]'); p.checked = true; ev(p, 'change'); ok('resumo do plano', q('[data-r-valor]').textContent === 'R$ 5.400');
    q('[data-limpar]').click(); ok('descartar', q('#ad-cnpj-e').hidden && q('[data-r-plano]').textContent === 'Faixa' && q('#ad-cnpj').value === '12.345.678/0001-95');
    q('#ct-nome').dispatchEvent(new w.KeyboardEvent('keydown', {key: 'ArrowRight', bubbles: true, composed: true})); await z(40); ok('seta dentro do campo não troca de estilo', w.location.hash === '#' + x.slug);
    const c = $('#estacao .controle'); if (c) { c.click(); ok('controle', $('#estacao .casa').classList.contains(x.board.classe)); }
    $('#estacao [data-passo="0"]').click(); ok('passos', $$('#estacao .janela img.on').length === 1);
    const T = __dirname + '/../boards/' + x.slug + '/teste.js';
    if (fs.existsSync(T)) {
      const casa = w.document.createElement('div'), raiz = casa.attachShadow({mode: 'open'}); w.document.body.append(casa);
      raiz.innerHTML = fs.readFileSync(P + 'boards/' + x.slug + '.txt', 'utf8'); w.vivo(raiz, false);
      for (const u of x.board.script || []) w.eval(fs.readFileSync(P + 'boards/' + x.slug + '/' + u, 'utf8')); if (x.board.script) w.reage(raiz, false, casa);
      await require(T)({q: k => raiz.querySelector(k), qq: k => [...raiz.querySelectorAll(k)], ev, z, ok}); casa.remove();
    }
    ruins += falhas.length; console.log('board', x.slug, falhas.length ? falhas : 'ok');
  }
  console.log('ERROS', err.slice(0, 3)); process.exit(ruins || err.length ? 1 : 0);
})();
