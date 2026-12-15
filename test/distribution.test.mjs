import test from 'node:test';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {spawnSync} from 'node:child_process';
const root=new URL('../',import.meta.url);
const manifest=JSON.parse(await readFile(new URL('component-index.json',root),'utf8'));
// This program is fixed. Manifest strings travel only as data arguments.
const checkRegistration = `
  import assert from 'node:assert/strict';
  const [entry, expectedJSON, mode] = process.argv.slice(1);
  const tags = new Map();
  globalThis.customElements = {
    get: (tag) => tags.get(tag),
    define: (tag, value) => { assert(!tags.has(tag)); tags.set(tag, value); },
  };
  const module = await import(entry);
  if (mode === 'umbrella') {
    for (const name of ['KilnDraftGate', 'equilibrium', 'stepThermal', 'registerStudio']) {
      assert.equal(typeof module[name], 'function');
    }
    module.registerStudio();
  }
  assert.deepEqual([...tags.keys()].sort(), JSON.parse(expectedJSON));
`;

function runRegistrationCheck(entry, expected, mode) {
  return spawnSync(process.execPath, [
    '--input-type=module', '--eval', checkRegistration, '--',
    entry, JSON.stringify([...expected].sort()), mode,
  ], {encoding:'utf8'});
}

test('isolated component entries resolve and register exactly their own tag',()=>{
  const names = ['biscuit-shelf', 'cooling-rack', 'draft-gate',
    'glaze-reveal', 'slip-mixer', 'throwing-wheel'];
  assert.deepEqual(manifest.components.map(({slug})=>slug).sort(), names);
  for(const c of manifest.components){
    const module = `./${c.slug}/index.js`;
    assert.equal(c.module.replace(/^\.\//, ''), module.slice(2));
    assert.equal(c.tag, `kiln-${c.slug}`);
    const source = new URL(module, root).href;
    const run = runRegistrationCheck(source, [c.tag], 'single');
    assert.equal(run.status, 0, c.slug+' '+run.stderr);
  }
});
test('umbrella remains a six-component entry and preserves its exports',()=>{
  const src = new URL('kiln-atlas-ui.js', root).href;
  const tags = manifest.components.map(({tag})=>tag);
  const run = runRegistrationCheck(src, tags, 'umbrella');
  assert.equal(run.status, 0, run.stderr);
});
test('material spring is finite and settles',async()=>{
  const {settle}=await import('../shared/studio-core.js');
  let value=0,velocity=0;
  for(let i=0;i<180;i++)({value,velocity}=settle(value,velocity,1,1/60));
  assert(Math.abs(value-1)<.002);assert(Math.abs(velocity)<.002);
});
