// Builds the static site into dist/ (English). Add "ne" to languages in config.json to bring back Nepali in dist/ne/.
//   node build.mjs          build once
//   node build.mjs --serve  build, then preview at http://localhost:4173
import fs from 'node:fs';import path from 'node:path';import http from 'node:http';
import {fileURLToPath} from 'node:url';
import {pages} from './pages.mjs';
const root=path.dirname(fileURLToPath(import.meta.url)),dist=path.join(root,'dist');
const cfg=JSON.parse(fs.readFileSync(path.join(root,'config.json'),'utf8'));
fs.rmSync(dist,{recursive:true,force:true});
for(const d of [...cfg.languages.filter(l=>l!=='en'),'assets'])fs.mkdirSync(path.join(dist,d),{recursive:true});
fs.cpSync(path.join(root,'assets'),path.join(dist,'assets'),{recursive:true});
let n=0;
for(const lang of cfg.languages)for(const [file,html] of pages(lang,cfg)){fs.writeFileSync(path.join(dist,lang==='ne'?'ne':'',file),html);n++}
if(cfg.siteUrl){
  const base=cfg.siteUrl.replace(/\/$/,''),urls=fs.readdirSync(dist).filter(f=>f.endsWith('.html')&&f!=='404.html'&&!fs.readFileSync(path.join(dist,f),'utf8').includes('content="noindex"'));
  fs.writeFileSync(path.join(dist,'sitemap.xml'),'<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">'+urls.map(f=>'<url><loc>'+base+'/'+(f==='index.html'?'':f)+'</loc></url>').join('')+'</urlset>');
  fs.writeFileSync(path.join(dist,'robots.txt'),'User-agent: *\nAllow: /\nSitemap: '+base+'/sitemap.xml\n');
}
console.log(`Built ${n} pages into dist/`);
if(process.argv.includes('--serve')){
  const type={'.html':'text/html; charset=utf-8','.css':'text/css','.js':'text/javascript','.svg':'image/svg+xml'};
  http.createServer((q,s)=>{
    let p=path.join(dist,decodeURIComponent(new URL(q.url,'http://x').pathname));
    if(p!==dist&&!p.startsWith(dist+path.sep)){s.writeHead(403).end();return}
    if(fs.existsSync(p)&&fs.statSync(p).isDirectory())p=path.join(p,'index.html');
    if(!fs.existsSync(p)){s.writeHead(404).end('Not found');return}
    s.writeHead(200,{'Content-Type':type[path.extname(p)]||'application/octet-stream','Cache-Control':'no-store'}).end(fs.readFileSync(p));
  }).listen(4173,'127.0.0.1',()=>console.log('http://localhost:4173'));
}
