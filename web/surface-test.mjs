import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const source=readFileSync(new URL('../docs/index.html',import.meta.url),'utf8');
const engine=source.split('<script id="geometry">')[1].split('</script>')[0];
const {defaults,assembly,mesh,cadMesh,designCode,readDesign,storyDesign,exportParts,export3mf,grainProfile,faceUpMesh,faceUpZip,upNote,jointGrain}=
  Function(engine+';return {defaults,assembly,mesh,cadMesh,designCode,readDesign,storyDesign,exportParts,export3mf,grainProfile,faceUpMesh,faceUpZip,upNote,jointGrain}')();
assert.equal(defaults().grain,true);
assert.equal(readDesign('JcJVRUsKUeAhaM1lA').grain,true);
for(const width of [5,7,9.6,11,16,19.6,20]){
  for(const seed of [-.4,.4,.6,1.4,1.6,2.4]){
    for(const row of grainProfile(450,width,seed)){
      row.forEach(([,y,d],i)=>{
        assert.ok(d>=0&&d<=.4);
        if(i)assert.ok(y>row[i-1][1]);
      });
    }
  }
}
function measure({vertices,faces}){
  let vol=0;
  const edges=new Set(),n=vertices.length;
  for(const f of faces){
    const [a,b,c]=f.map(k=>vertices[k]);
    for(let i=0;i<3;i++){
      const j=(i+1)%3,k=(i+2)%3;
      vol+=a[i]*(b[j]*c[k]-b[k]*c[j])/6;
      const key=f[i]*n+f[j];
      assert.ok(!edges.has(key));edges.add(key);
    }
  }
  for(const e of edges)assert.ok(edges.has((e%n)*n+Math.floor(e/n)));
  return {vol,bounds:[0,1,2].flatMap(i=>[Math.min(...vertices.map(p=>p[i])),Math.max(...vertices.map(p=>p[i]))])};
}
// A knot has a blind centre between two bent grooves, closing at both ends.
for(const [length,width] of [[7,98.6],[215,11],[16,7],[6,300]]){
  const rows=grainProfile(length,width,.6);
  const dimples=rows[0].filter((_,i)=>i%3===2&&rows.some(r=>r[i][2]===.4)&&
    rows.some(r=>r[i][2]===0&&r[i-3]?.[2]>0&&r[i+3]?.[2]>0));
  assert.ok(dimples.length);
  for(const row of rows)for(let k=1;k<row.length;k++)assert.ok(row[k][1]>row[k-1][1]);
}
const story=defaults();storyDesign(story);
for(const p of [defaults(),{...defaults(),reach:0},{...defaults(),h:612,bed:250},story,{...defaults(),mode:'vase',fit:.5}]){
  const smooth={...p,grain:false};
  const code=designCode(smooth);
  assert.deepEqual(readDesign(code),smooth);
  assert.throws(()=>readDesign(code.slice(0,-1)));
  const frame=assembly(p),plain=assembly(smooth),seen=new Set();
  for(const [i,a] of frame.entries()){
    if(seen.has(a.name))continue;
    seen.add(a.name);
    const b=plain[i];
    if(!a.grain){
      assert.deepEqual(a,b);
      continue;
    }
    if(a.jointPart){
      const up=a.axes[2];
      for(const [long] of jointGrain(a))assert.equal(long,Math.abs(up)-1);
    }
    const oriented=faceUpMesh(a),{bounds,vol}=measure(oriented);
    const height=bounds[5];
    assert.ok(vol>0&&bounds[4]===0);
    let slopes=0;
    for(const face of oriented.faces){
      const [v,w,t]=face.map(i=>oriented.vertices[i]);
      const nz=(w[0]-v[0])*(t[1]-v[1])-(w[1]-v[1])*(t[0]-v[0]);
      if(!nz||v[2]===w[2]&&v[2]===t[2])continue;
      assert.ok(nz>0&&Math.min(v[2],w[2],t[2])>=height-.40001,a.name);
      slopes++;
    }
    assert.ok(slopes>0,a.name);
    for(const flat of [true,false]){
      const detail=measure(cadMesh({},a,flat)),original=measure(mesh(b,flat));
      assert.deepEqual(detail.bounds,original.bounds);
      assert.ok(detail.vol<original.vol&&detail.vol>original.vol*.85,a.name);
    }
  }
}
const smooth={...defaults(),grain:false};
assert.ok(exportParts(defaults()).size>exportParts(smooth).size);
assert.ok(export3mf(defaults()).size>export3mf(smooth).size);
console.log('Timber surface profiles, share links, closed meshes, unchanged bounds and printable exports passed');
const kit=await faceUpZip(defaults()).text();
assert.ok(kit.includes(upNote)&&kit.includes('guide-post-print-4.stl')&&!kit.includes('shade-front.stl'));
console.log('Vertical knot profiles and face-up frame STL passed');
