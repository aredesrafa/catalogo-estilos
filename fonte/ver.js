// Serve pagina/ em http://localhost:4173 para ver no navegador. Uso: npm run ver
const http=require('http'),fs=require('fs'),path=require('path'),O=path.join(__dirname,'../pagina'),porta=+process.env.PORT||4173;
const tipos={html:'text/html;charset=utf-8',css:'text/css;charset=utf-8',js:'text/javascript;charset=utf-8',txt:'text/plain;charset=utf-8',svg:'image/svg+xml',webp:'image/webp',jpg:'image/jpeg',png:'image/png'};
http.createServer((q,r)=>{const f=path.join(O,decodeURIComponent(new URL(q.url,'http://x').pathname).replace(/\/$/,'/index.html'));
 if(!f.startsWith(O+path.sep))return r.writeHead(403).end();
 fs.readFile(f,(e,d)=>{r.writeHead(e?404:200,{'content-type':tipos[path.extname(f).slice(1)]||'application/octet-stream','cache-control':'no-store'});r.end(e?'nada aqui':d)})}).listen(porta,'127.0.0.1',()=>console.log('http://localhost:'+porta));
