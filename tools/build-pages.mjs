// SPDX-License-Identifier: MIT
import {cp,mkdir,readFile,rm,writeFile} from 'node:fs/promises';
import {execFileSync} from 'node:child_process';
const root=new URL('../',import.meta.url),out=new URL('site/',root);
const load=p=>readFile(new URL(p,root),'utf8');
const {version}=JSON.parse(await load('package.json')), {components}=JSON.parse(await load('component-index.json'));
await rm(out,{recursive:true,force:true});await mkdir(out,{recursive:true});
for(const f of ['index.html','gallery.css','kiln-atlas-ui.js','shared','assets','.nojekyll','README.md','LICENSE','docs','component-index.json','custom-elements.json','llms.txt','llm.txt',...components.map(x=>x.slug)])await cp(new URL(f,root),new URL(f,out),{recursive:true});
const legacy=new URL('src/',out);await mkdir(legacy);
const wrappers={
 'index.js':'export * from "../kiln-atlas-ui.js";',
 'thermal-core.js':'export * from "../shared/thermal-core.js";',
 'draft-gate.js':'export * from "../draft-gate/index.js";',
 'studio-scenes.js':'export {registerStudio} from "../kiln-atlas-ui.js";\nexport {clamp,settle} from "../shared/studio-core.js";'
};
for(const [file,contents] of Object.entries(wrappers))await writeFile(new URL(file,legacy),contents+'\n');
let commit=process.env.GITHUB_SHA;
if(!commit)try{commit=execFileSync('git',['rev-parse','HEAD'],{cwd:root,encoding:'utf8',stdio:['ignore','pipe','ignore']}).trim();}catch{commit='local';}
await writeFile(new URL('version.json',out),JSON.stringify({version,commit})+'\n');
