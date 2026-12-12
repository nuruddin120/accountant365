import {cp,mkdir,rm,readFile} from 'node:fs/promises';
const modules=JSON.parse(await readFile('modules.json','utf8'));
const data=modules.map(m=>`${m.id}.json`);
const templates=(await Promise.all(data.map(async f=>JSON.parse(await readFile(f,'utf8'))))).flat();
if(new Set(templates.map(x=>x.id)).size!==templates.length) throw Error('Duplicate template IDs');
await rm('dist',{recursive:true,force:true}); await mkdir('dist');
for(const file of ['index.html','app.js','core.js','cloud.js','cloud-config.js','cloud-model.js','style.css','modules.json','regulatory-references.json','icon.svg','manifest.webmanifest','sw.js',...data]) await cp(file,`dist/${file}`);
console.log(`Build complete: ${templates.length} checklist items across ${modules.length} modules.`);
