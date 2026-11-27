import {createServer} from 'node:http';
import {readFile, stat} from 'node:fs/promises';
import {join, extname, resolve, sep} from 'node:path';
const useDist=process.argv.includes('--dist');
const base=resolve(process.cwd(),useDist?'dist':'.');
const mime={'.html':'text/html; charset=utf-8','.css':'text/css; charset=utf-8','.js':'application/javascript; charset=utf-8','.svg':'image/svg+xml','.png':'image/png','.webp':'image/webp','.xml':'application/xml','.txt':'text/plain; charset=utf-8'};
const port=Number(process.env.PORT||5173);
createServer(async(req,res)=>{try{
 const url=new URL(req.url||'/',`http://localhost:${port}`);let path=decodeURIComponent(url.pathname);
 if(path.includes('\0'))throw Error('Bad path');
 let target=resolve(base,'.'+path);if(!(target===base||target.startsWith(base+sep)))throw Error('Bad path');
 const s=await stat(target).catch(()=>null);if(s?.isDirectory())target=join(target,'index.html');
 const bytes=await readFile(target);res.writeHead(200,{'Content-Type':mime[extname(target)]||'application/octet-stream'});res.end(bytes);
}catch(e){res.writeHead(404,{'Content-Type':'text/plain'});res.end('Page not found')}}).listen(port,'0.0.0.0',()=>console.log(`Local website: http://localhost:${port}/ (${useDist?'dist':'source'})`));
