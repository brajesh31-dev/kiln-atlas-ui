// SPDX-License-Identifier: MIT
import {readFile,writeFile} from 'node:fs/promises';
import assert from 'node:assert/strict';
const root=new URL('../',import.meta.url),load=p=>readFile(new URL(p,root),'utf8');
const index=JSON.parse(await load('component-index.json'));
const pkg=JSON.parse(await load('package.json'));
const componentList=index.components;
const seen=new Set();
const modules=[];
const lines=['# Kiln Atlas UI','','> Six MIT-licensed, material-led Web Components by Brajesh Kumar. The examples are illustrative; they are not kiln equipment, temperature readings, or safety controls.','','Source update: '+pkg.version+'. A tagged release, GitHub Packages and npmjs.com are separate distribution channels.','','## Guides','','- [README](./README.md): overview and verified local installation path.','- [API](./docs/API.md): supported attributes, events, keyboard use and reduced motion.','- [Design notes](./docs/DESIGN.md): original ceramic art and motion.','- [Release procedure](./docs/RELEASE.md): verification and registry boundaries.','- [Component index](./component-index.json): machine-readable paths for all six controls.','- [Custom Elements Manifest](./custom-elements.json): public tags, attributes and events.','','## Isolated components',''];
for(const entry of componentList){
 const {slug,tag,title,description,className,module,demo,guide,package:packageName}=entry;
 assert.match(slug,/^[a-z][a-z0-9-]+$/);assert.equal(tag,'kiln-'+slug);assert(!seen.has(tag));seen.add(tag);
 assert.equal(module,slug+'/index.js');assert.equal(demo,slug+'/');assert.equal(guide,slug+'/README.md');
 assert.equal(pkg.exports['./'+slug],'./'+module);
 const cp=JSON.parse(await load(slug+'/package.json'));assert.equal(cp.name,packageName);
 for(const f of [module,slug+'/index.html',guide])await load(f);
 const draft=slug==='draft-gate',event=draft?'kiln:draft':'kiln:change';
 const declaration={kind:'class',name:className,description,tagName:tag,customElement:true,attributes:draft?[{name:'value',description:'Initial aperture percentage, 0–100; defaults to 30.',type:{text:'number'}}]:[],events:[{name:event,description:draft?'Fires for user input. Value: aperture percentage, 0–100.':'Fires for user input. Value: shelf index (0–4) or percentage (0–100).',type:{text:draft?'CustomEvent<{value: number}>':'CustomEvent<{control: string, value: number}>'}}]};
 const exports=[{kind:'custom-element-definition',name:tag,declaration:{name:className,module}}];
 if(draft)exports.push({kind:'js',name:className,declaration:{name:className,module}});
 if(!draft)exports.push({kind:'js',name:'register',declaration:{name:'register',module}});
 modules.push({kind:'javascript-module',path:module,declarations:draft?[declaration]:[declaration,{kind:'function',name:'register',description:'Idempotently registers this component only.'}],exports});
 lines.push('- ['+title+'](./'+demo+'): `<'+tag+'>` · [module](./'+module+') · [guide](./'+guide+'). '+description);
}
assert.equal(componentList.length,6);
lines.push('','## Installation','','Serve the gallery or a standalone component folder over HTTP. Run `npm run pack:components` to create local tarballs, each installed and checked independently. A package name is not a claim of registry availability.');
const llms=lines.join('\n')+'\n';
for(const [name,body] of [['llms.txt',llms],['llm.txt',llms],['custom-elements.json',JSON.stringify({schemaVersion:'1.0.0',readme:'',modules},null,2)+'\n']]){
 if(process.argv.includes('--check'))assert.equal(await load(name),body,name+' is stale; run npm run build:index');
 else await writeFile(new URL(name,root),body);
}
