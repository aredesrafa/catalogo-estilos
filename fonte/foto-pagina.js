// Página de um estilo sem navegador: jsdom roda o app, Takumi desenha. O board aparece vazio aqui (use foto-board.js).
// Uso: node foto-pagina.js <slug ou -> <largura> saida.png [escuro]
const L = __dirname + '/letras/', LP = __dirname + '/letras-pagina/', fs = require('fs'), P = __dirname + '/../pagina/';
const {JSDOM} = require('jsdom');
const {Renderer} = require('@takumi-rs/core'), {fromHtml} = require('@takumi-rs/helpers/html');
const [, , rota, W, out, escuro] = process.argv, slug = rota === '-' ? '' : rota;
const html = fs.readFileSync(P + 'index.html', 'utf8').replace(/<script src="[^"]+"><\/script>/g, '');
const w = new JSDOM(html, {url: 'https://x.test/a#' + slug, runScripts: 'outside-only', pretendToBeVisual: true}).window;
w.matchMedia = q => ({matches: /900/.test(q) && +W > 900, addEventListener() {}});
w.scrollTo = () => {}; w.Element.prototype.scrollTo = () => {};
w.document.fonts = {load: async () => [], ready: Promise.resolve()};
w.fetch = async () => ({ok: false});
for (const f of ['board.js', 'app.js']) w.eval(fs.readFileSync(P + f, 'utf8'));
setTimeout(async () => {
  const h = w.document.querySelector(slug ? '#estacao' : '#capa').outerHTML.replace(/<details[^>]*>[\s\S]*?<\/details>/g, '<p><b>Fontes</b></p>');
  let css = fs.readFileSync(P + 'estilo.css', 'utf8').replace(/:root/g, '.raiz').replace(/\bbody\{/g, '.raiz{').replace(/min-height:100vh/g, '').replace(/position:sticky/g, 'position:relative').replace(/100vh/g, '900px');
  css += '.espera{min-height:60px}.janela img{display:none}.janela img.on{display:block}.sr{display:none}';
  const doc = `<style>${css}</style><div class="raiz" style="width:${W}px;color-scheme:${escuro ? 'dark' : 'light'};background:${escuro ? '#111114' : '#ffffff'}">${h}</div>`;
  const r = new Renderer();
  for (const x of [400, 500, 600, 700]) await r.registerFont({name: 'Instrument Sans', data: fs.readFileSync(`${LP}is${x}.ttf`), weight: x, style: 'normal'});
  await r.registerFont({name: 'Anybody', data: fs.readFileSync(`${LP}75.ttf`), weight: 900, style: 'normal'});
  const nomes = [...new Set([...doc.matchAll(/src="((?:mini|passos)\/[^"]+)"/g)].map(m => m[1]))];
  const {node, css: c} = fromHtml(doc);
  const png = await r.render(node, {width: +W, stylesheets: [].concat(c), images: nomes.map(s => ({src: s, data: fs.readFileSync(P + s)})), format: 'png'});
  fs.mkdirSync(require('path').dirname(out), {recursive: true}); fs.writeFileSync(out, png); console.log(out, png.length); process.exit();
}, 600);
