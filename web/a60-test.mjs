// The same geometry must feed the print plate, the inventory and CAD.
import {readFileSync} from 'node:fs';
import assert from 'node:assert/strict';
import {generate} from '../docs/andon-cad.mjs';
const read=path=>readFileSync(new URL('../docs/'+path,import.meta.url));
const engine=read('index.html').toString().split('<script id="geometry">')[1].split('</script>')[0];
const {defaults,assembly,mesh,designCode,readDesign,validate,a60,a60Assets,printList,exportParts,export3mf,joint,assemblySteps}=
  Function(engine+';return {defaults,assembly,mesh,designCode,readDesign,validate,a60,a60Assets,printList,exportParts,export3mf,joint,assemblySteps}')();
for(const [mount,bore,bulb] of [['e27',40.2,60],['e14',28.2,44]]){
  const p={...defaults(),mount,bore,bulb};
  assert.equal(validate(p),'');
  assert.ok(a60(readDesign(designCode(p))));
  for(const change of [{w:150},{gap:27},{fit:.2},{bed:180},{reach:0},{mode:'vase'},{bore:mount==='e27'?40.5:29.5}])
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
