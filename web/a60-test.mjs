// The same geometry must feed the print plate, the inventory and CAD.
import {readFileSync} from 'node:fs';
import assert from 'node:assert/strict';
import {generate} from '../docs/andon-cad.mjs';
const read=path=>readFileSync(new URL('../docs/'+path,import.meta.url));
const engine=read('index.html').toString().split('<script id="geometry">')[1].split('</script>')[0];
const {defaults,assembly,mesh,designCode,readDesign,validate,a60,stock60,liftKit60,a60Assets,printList,exportParts,export3mf,joint,assemblySteps}=
  Function(engine+';return {defaults,assembly,mesh,designCode,readDesign,validate,a60,stock60,liftKit60,a60Assets,printList,exportParts,export3mf,joint,assemblySteps}')();
for(const [mount,bore,bulb] of [['e27',40.2,60],['e14',28.2,44]]){
  const p={...defaults(),mount,bore,bulb};
  assert.equal(validate(p),'');
  assert.ok(a60(readDesign(designCode(p))));
  for(const change of [{reach:0},{mode:'vase'},{bore:mount==='e27'?40.5:29.5}])
    assert.ok(!a60({...p,...change}));
  assert.ok(assemblySteps(p).join(' ').includes('21.4 mm'));
  for(const grain of [true,false]){
    const design={...p,grain},parts=assembly(design),rows=printList(parts);
    assert.equal(parts.length,53);
    assert.equal(rows.reduce((sum,r)=>sum+r.count,0),53);
    assert.ok(rows.every(r=>r.label));
    for(const filename of ['a60-shoe-print-4.stl','middle-pin-21.4-print-4.stl','square-key-print-8.stl','adapter-'+mount+'.stl'])
      assert.ok(rows.some(row=>row.filename===filename));
    for(const a of parts.filter(a=>a.asset60||a.middle60)){
      const v=mesh(a).vertices;
      const [low,high]=a.bore?[28.8,90.8]:a.middle60?[24.4,45.8]:a.jointPart?[19,28.4]:[28.4,36.4];
      assert.ok(Math.abs(Math.min(...v.map(t=>t[2]))-low)<.0001);
      assert.ok(Math.abs(Math.max(...v.map(t=>t[2]))-high)<.0001);
      const tip=mesh(a,true).vertices;
      assert.ok(Math.abs(Math.min(...tip.map(t=>t[2])))<.0001);
      if(a.bore){
        const r=Math.min(...v.map(([x,y])=>Math.hypot(x,y)));
        assert.ok(Math.abs(2*r*Math.cos(Math.PI/192)-bore)<.0001);
      }
    }
    if(grain)continue;
    assert.ok((await exportParts(design).text()).includes('a60-shoe-print-4.stl'));
    assert.equal((await export3mf(design).text()).match(/name="a60-shoe"/g).length,4);
    const files=await generate({parts,j:joint,mode:'cad',extras:a60Assets(parts)},read('sculta/wasm/sculta.wasm'));
    assert.ok(files['frame.step'].length);
    assert.equal(Object.keys(JSON.parse(files['checks.json']).solids).length,45);
    for(const f of ['shoe0.stl','shoe3.stl','tray.stl'])assert.ok(files[f].length);
  }
}
console.log('A60 · checked both socket sizes, four shoes, pins, assembly, print and CAD exports');

// Check the assembled pin and peg centres independently of the layout code.
for(const [mount,bore] of [['e27',40.2],['e14',28.2]]){
  const base={...defaults(),mount,bore,grain:false};
  assert.ok(stock60(base));
  for(const edits of [{w:150},{gap:27},{fit:.2},{w:160,d:130,s:10,gap:26},
    {w:108,d:215,reach:8,s:12,gap:31},{w:300,d:300},{w:140,d:120,fit:.5,s:16,gap:30},
    {w:140,d:120,bed:180,h:600,s:9,gap:23}]){
    const p=readDesign(designCode({...base,...edits}));
    assert.ok(a60(p)&&!stock60(p));
    assert.equal(validate(p),'');
    const parts=assembly(p),tray=parts.at(-1),rows=printList(parts);
    const B=p.s+4,z=p.reach+p.gap-7.2;
    const shoes=parts.filter(a=>a.asset60==='shoe');
    assert.equal(shoes.length,4);
    const near=(x,y)=>assert.ok(Math.abs(x-y)<.0001,x+' vs '+y);
    const {vertices}=mesh(tray);
    near(Math.max(...vertices.map(v=>v[2])),z+60);
    near(Math.min(...vertices.map(([x,y])=>Math.hypot(x,y)))*2*Math.cos(Math.PI/192),bore);
    const top=mesh(tray,true).vertices;
    for(const [k,v] of [tray.w,tray.d,62].entries()){
      near(Math.min(...top.map(t=>t[k])),0);
      near(Math.max(...top.map(t=>t[k])),v);
    }
    const post=parts.find(a=>a.name==='short-post');
    near(Math.max(...mesh(post).vertices.map(v=>v[2])),z-2.4);
    for(const a of shoes){
      near(a.z,z-2.4);
      const peg=vertices.filter(([x,y,h])=>Math.abs(h-(z-2))<.001&&x*a.x>0&&y*a.y>0);
      assert.ok(peg.length>=4);
      for(const [k,v] of [a.x,a.y].entries()){
        near((Math.min(...peg.map(t=>t[k]))+Math.max(...peg.map(t=>t[k])))/2,v);
        near(Math.abs(v)+47.2-53*Math.SQRT1_2+B+1.8,(k?p.d:p.w)/2);
      }
    }
    const pin=rows.find(r=>r.a.middle60);
    assert.equal(pin.count,4);
    assert.ok(assemblySteps(p).join(' ').includes(pin.sizes[0]+' mm'));
    const kit=await liftKit60(p).text();
    for(const name of [pin.filename,'adapter-'+mount+'.stl','a60-shoe-print-4.stl','short-post-print-4.stl'])assert.ok(kit.includes(name));
    if(p.w===160||p.bed){
      const files=await generate({parts,j:joint,mode:'cad',extras:a60Assets(parts)},read('sculta/wasm/sculta.wasm'));
      assert.ok(files['frame.step'].length&&files['tray.stl'].length);
      assert.equal(Object.keys(JSON.parse(files['checks.json']).solids).length,parts.filter(a=>a.jointPart).length+5);
      assert.equal((await export3mf(p).text()).match(/name="a60-shoe"/g).length,4);
    }
  }
}
console.log('A60 · custom frame dimensions, peg positions, lift kits, stacked frames, 3MF and CAD');
