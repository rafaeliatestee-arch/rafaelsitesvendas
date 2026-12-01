import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
const root=path.resolve('dist');
const types={'.html':'text/html; charset=utf-8','.css':'text/css; charset=utf-8','.js':'text/javascript; charset=utf-8','.svg':'image/svg+xml','.xml':'application/xml','.txt':'text/plain; charset=utf-8'};
http.createServer((req,res)=>{let p;try{p=decodeURIComponent(new URL(req.url,'http://localhost').pathname)}catch{res.writeHead(400);return res.end('Bad request')};let f=path.resolve(root,'.'+p);if(f!==root&&!f.startsWith(root+path.sep)){res.writeHead(403);return res.end()};if(fs.existsSync(f)&&fs.statSync(f).isDirectory()){if(!p.endsWith('/')){res.writeHead(308,{Location:p+'/'});return res.end()};f=path.join(f,'index.html')};let status=200;if(!fs.existsSync(f)||!fs.statSync(f).isFile()){f=path.join(root,'404.html');status=404}res.writeHead(status,{'Content-Type':types[path.extname(f)]||'application/octet-stream'});fs.createReadStream(f).on('error',()=>res.end()).pipe(res)}).listen(Number(process.env.PORT)||4173,()=>console.log('Preview: http://localhost:'+(process.env.PORT||4173)));
