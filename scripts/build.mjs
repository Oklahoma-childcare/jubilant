import { cpSync, copyFileSync, existsSync, mkdirSync, rmSync } from 'node:fs';
import { join } from 'node:path';
const root=process.cwd(),out=join(root,'dist');
rmSync(out,{recursive:true,force:true}); mkdirSync(out,{recursive:true});
for(const file of ['index.html','site.css','site.js','robots.txt','sitemap.xml','vercel.json'])if(existsSync(join(root,file)))copyFileSync(join(root,file),join(out,file));
for(const folder of ['assets','programs','about','faq','contact'])if(existsSync(join(root,folder)))cpSync(join(root,folder),join(out,folder),{recursive:true});
console.log('Built five-page static site to dist/');
