import test from 'node:test';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {spawnSync} from 'node:child_process';
const root=new URL('../',import.meta.url);
const manifest=JSON.parse(await readFile(new URL('component-index.json',root),'utf8'));
test('isolated component entries resolve and register exactly their own tag',()=>{
  for(const c of manifest.components){
    const source=new URL(c.module,root).href;
    const run=spawnSync(process.execPath,['--input-type=module','--eval',`import assert from 'node:assert/strict';const tags=new Map();globalThis.customElements={get:k=>tags.get(k),define:(k,v)=>{assert(!tags.has(k));tags.set(k,v)}};await import(${JSON.stringify(source)});assert.deepEqual([...tags.keys()],[${JSON.stringify(c.tag)}]);`],{encoding:'utf8'});
    assert.equal(run.status,0,c.slug+' '+run.stderr);
  }
});
test('umbrella remains a six-component entry and preserves its exports',()=>{
  const src=new URL('kiln-atlas-ui.js',root).href;
  const tags=manifest.components.map(c=>c.tag).sort();
  const run=spawnSync(process.execPath,['--input-type=module','--eval',`import assert from 'node:assert/strict';const tags=new Map();globalThis.customElements={get:k=>tags.get(k),define:(k,v)=>{assert(!tags.has(k));tags.set(k,v)}};const m=await import(${JSON.stringify(src)});for(const name of ['KilnDraftGate','equilibrium','stepThermal','registerStudio'])assert.equal(typeof m[name],'function');m.registerStudio();assert.deepEqual([...tags.keys()].sort(),${JSON.stringify(tags)});`],{encoding:'utf8'});
  assert.equal(run.status,0,run.stderr);
});
test('material spring is finite and settles',async()=>{
  const {settle}=await import('../shared/studio-core.js');
  let value=0,velocity=0;
  for(let i=0;i<180;i++)({value,velocity}=settle(value,velocity,1,1/60));
  assert(Math.abs(value-1)<.002);assert(Math.abs(velocity)<.002);
});
