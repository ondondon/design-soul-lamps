import {readFileSync} from 'node:fs';
import assert from 'node:assert/strict';
import {execFileSync} from 'node:child_process';
import {fileURLToPath} from 'node:url';

execFileSync(process.execPath,[fileURLToPath(new URL('assembly-model.mjs',import.meta.url)),'--check']);
const read=file=>readFileSync(new URL('../docs/assembly/'+file,import.meta.url),'utf8');
const scripts=['model.js','motion.js','render.js','player.js'];
for(const name of scripts)assert.ok(read('index.html').includes('src="'+name+'?v=18"'));
Function(scripts.map(read).join('\n'));
const {pose,chapters,duration,vertices,parts}=Function(scripts.slice(0,3).map(read).join('\n')+
  ';return {pose,chapters,duration,...unpack(meshData)}')();
assert.equal(parts.length,50);
assert.ok(vertices.every(Number.isFinite));
for(const time of [0,duration])assert.ok(pose(time).lit===1&&pose(time).z.every(x=>x===0));
for(const time of chapters)assert.ok(pose(time).z.some(x=>x!==null));
assert.equal(pose(2).z.filter(x=>x!==null).length,4);
assert.equal(pose(15.25).z.filter(x=>x===0).length,28);
assert.equal(pose(22).z.filter(x=>x!==null).length,2);
assert.equal(pose(24.8).z[49],pose(24.8).z[48]);
assert.equal(pose(25).z[49],282);
assert.equal(pose(28).z[49],0);
assert.equal(pose(34.54).z.filter(x=>x===0).length,38);
for(let frame=0;frame<=duration*30;frame++){
  const {z,lit,target,az,el,w,focus,ratio}=pose(frame/30);
  assert.equal(z.length,parts.length);
  assert.ok([lit,...target,az,el,w,focus,ratio].every(Number.isFinite));
  assert.ok(z.every(x=>x===null||Number.isFinite(x)));
  assert.ok(lit>=0&&lit<=1&&w>0);
}
console.log('3D assembly passed · 49 printable parts + LED · 45 seconds');
