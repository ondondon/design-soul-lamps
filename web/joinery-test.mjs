import {readFileSync,writeFileSync,mkdirSync} from 'node:fs';
import assert from 'node:assert/strict';
import {generate} from '../docs/andon-cad.mjs';
const read=path=>readFileSync(new URL('../docs/'+path,import.meta.url));
const code=read('index.html').toString().split('<script id="geometry">')[1].split('</script>')[0];
const {assembly,defaults,joint,mesh,cadMesh,designCode,readDesign,validate,printList,exportParts,export3mf,encodeStl,sampleZip,levelsFor,setTile,zip}=
  Function('location',code+';return {assembly,defaults,joint,mesh,cadMesh,designCode,readDesign,validate,printList,exportParts,export3mf,encodeStl,sampleZip,levelsFor,setTile,zip}')({search:'?lang=yue-HK'});
const output=process.argv[2]?.endsWith('/rails')?process.argv[2]:null;
const initial=defaults();
assert.deepEqual(initial,readDesign('JcJVRUsKUeAhaM1lA'));
assert.equal(initial.reach,12);
assert.equal(initial.h+2*initial.reach,280);
assert.notEqual(initial.front,initial.side);
assert.equal(assembly(initial).at(-1).name,'adapter-bambu');
assert.equal(initial.fit,.1);
assert.equal(assembly(initial).length,49);
assert.equal(assembly(initial)[0].sizes[0],144);
const kit=await sampleZip(initial).text();
for(const f of ['cross-rail-x','cross-rail-y','foot','top-cap','square-key'])assert.ok(kit.includes(f+'.stl'));
assert.ok((await sampleZip({...initial,grain:false}).text()).includes('cross-rail-print-2.stl'));
const example=readDesign('K87B1EQ');
const tall={...example,bed:250,h:600,w:185,d:185,s:12,gap:100,lid:true};
const edited=structuredClone(tall);
setTile(edited.front,4,true);setTile(edited.side,35,true);
assert.equal(validate({...tall,w:235}).length>0,true);
const bounds=({vertices:v})=>[Math.min,Math.max].flatMap(f=>[0,1,2].map(i=>v.reduce((a,b)=>f(a,b[i]),v[0][i])));
for(const [n,p] of Object.entries({example,tall,edited,
  offset:{...edited,reach:16,w:140,d:111,h:710,bed:180,s:10,fit:.35,mode:'vase'},
  high:{...example,h:960,w:128,d:125,bed:160,s:7,fit:.4,reach:16,mode:'vase'},
  low:{...example,mount:'none',bore:0,h:95,w:90,d:90,gap:30,s:16,reach:6},
  plain:defaults(),leaf:{...example,reach:0}})){
  const link=designCode(p),parts=assembly(p),rows=printList(parts),{count}=levelsFor(p);
  assert.equal(validate(p),'');
  assert.deepEqual(readDesign(link),p);
  assert.throws(()=>readDesign(link+'a'));
  assert.equal(parts.length,rows.reduce((n,row)=>n+row.count,0));
  assert.equal(parts.filter(a=>a.jointPart).length,p.reach?40+12*(count-1):0);
  for(const a of parts){
    const box=bounds(mesh(a,true));
    const row=rows.find(r=>a.rects?r.a.rects&&r.a.axis===a.axis:r.a.name===a.name&&r.a.middle60===a.middle60);
    for(let i=0;i<3;i++){
      assert.ok(Math.abs(box[i])<.0001,a.name+' offset '+box);
      assert.ok(Math.abs(box[i+3]-row.sizes[i])<.0001,a.name+' size '+box+' vs '+row.sizes);
      if(p.bed)assert.ok(box[i+3]<=p.bed+.0001);
    }
  }
  console.log(n,link,parts.length,'parts',count,'level(s)');
  if(!['example','tall','offset','low','plain'].includes(n))continue;
  const args={parts,j:joint,mode:'stl',asset:p.bore?encodeStl(mesh(parts.at(-1))):null};
  const files=await generate(args,read('sculta/wasm/sculta.wasm'));
  for(const a of parts.filter(a=>a.jointPart)){
    const actual=bounds(mesh(a)),cad=bounds(cadMesh(files,a));
    assert.ok(actual.every((v,i)=>Math.abs(v-cad[i])<.0001),a.name+' '+actual+' '+cad);
  }
  if(output){
    const dir=output+'/'+n;
    mkdirSync(dir,{recursive:true});
    for(const [i,a] of parts.entries()){
      writeFileSync(dir+'/'+i+'-'+a.name+'.stl',encodeStl(cadMesh(files,a)));
    }
    const cad=await generate({...args,mode:'cad'},read('sculta/wasm/sculta.wasm'));
    for(const [name,blob] of Object.entries({'cad.zip':zip(cad),'fit.zip':sampleZip(p),'parts.zip':exportParts(p),'assembly.3mf':export3mf(p,a=>cadMesh(files,a))}))
      writeFileSync(dir+'/'+name,new Uint8Array(await blob.arrayBuffer()));
  }
}
