import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const source=readFileSync(new URL('../docs/index.html',import.meta.url),'utf8');
const engine=source.split('<script id="geometry">')[1].split('</script>')[0];
const {defaults,assembly,mesh,cadMesh,designCode,readDesign,storyDesign,exportParts,export3mf,grainProfile,faceUpMesh,faceUpZip,upNote,jointGrain,timberBoxes,joint}=
  Function(engine+';return {defaults,assembly,mesh,cadMesh,designCode,readDesign,storyDesign,exportParts,export3mf,grainProfile,faceUpMesh,faceUpZip,upNote,jointGrain,timberBoxes,joint}')();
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
      const worldAxis=a.name==='beam-x'?1:a.name==='beam-y'?2:3;
      for(const faceUp of [false,true]){
        const patches=jointGrain({...a,faceUp});
        assert.ok(patches.length);
        for(const [long] of patches)assert.equal(Math.abs(a.axes[worldAxis-1]),long+1,a.name);
      }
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
console.log('Lengthwise knot profiles and face-up frame STL passed');

// Rail, cap and short-post stock follow the slotted body (not its tray shelf).
for(const opts of [{},{s:16,reach:6,gap:30},{s:9,h:612,bed:250,lid:true},
                   {mode:'vase',fit:.5,reach:6},{mode:'vase',fit:.05,line:.42,lid:true}]){
  const p={...defaults(),...opts},parts=assembly(p);
  const by=name=>parts.filter(a=>a.name===name);
  const width=by('guide-post')[0].boxes[1][4];
  const near=(a,b)=>assert(Math.abs(a-b)<1e-5,a+' vs '+b);
  for(const a of [...by('beam-x'),...by('beam-y'),...by('short-post')]){
    near(a.sizes[1],width);near(a.sizes[2],width);
  }
  for(const a of by('end-block')){
    near(a.sizes[0],width);near(a.sizes[1],width);
    assert(a.boxes[1][2]>=.79);
  }
  const rails=by('beam-x');
  const bottom=rails[0],top=rails.at(-1);
  near(bottom.origin[2],by('end-block')[0].sizes[2]);
  near(top.origin[2]+width+bottom.origin[2],p.h+2*p.reach);
  const key=by('square-key')[0],depth=(key.sizes[0]-width)/2;
  assert(depth>=1-1e-6&&depth<=4.00001);
  for(const a of by('guide-post')){
    const [x,y,z]=a.origin;
    const above=rails.find(r=>Math.abs(r.origin[2]-z-a.sizes[0])<1e-5);
    assert(above);
    const b=a.boxes[2],offset=(b[1]+b[4])/2;
    near(offset,width/2);
    near(Math.abs(x)-offset,(p.w-width)/2-joint.setback);
    const body=timberBoxes(a)[1],outer=(b,i)=>Math.max(Math.abs(b[i]),Math.abs(b[i+3]));
    const same=b=>[0,1].every(i=>Math.sign(b[i])===Math.sign(body[i]));
    const corner=['short-post','end-block','square-key'].flatMap(n=>by(n).map(o=>timberBoxes(o)[0]).filter(same));
    assert(corner.length>=6);
    for(const b of corner)for(const i of [0,1]){
      near(b[i]+b[i+3],body[i]+body[i+3]);
      if(b[i+3]-b[i]>width-.01)near(outer(b,i),outer(body,i));
    }
    for(const [i,n] of ['beam-y','beam-x'].entries())for(const beam of by(n)){
      const [stock,,pin1,,pin2]=timberBoxes(beam);
      near(outer(stock,i),outer(body,i));
      for(const hole of [pin1,pin2])for(const j of [0,1])
        near(Math.abs(hole[j]+hole[j+3]),Math.abs(body[j]+body[j+3]));
    }
    near(Math.abs(y)-offset,(p.d-width)/2-joint.setback);
    near(b[4]-b[1],key.sizes[1]+2*p.fit);
    near(b[3],depth+.2);
  }
  if(p.lid){
    const lid=by('shade-lid')[0];
    near(lid.w/2-lid.rim,p.w/2-joint.setback-width);
    near(lid.d/2-lid.rim,p.d/2-joint.setback-width);
  }
  if(p.lid)near(by('shade-lid')[0].z+1.6,top.origin[2]+width);
}
console.log('Matched timber, shared tiers, cap seating, pin centres and lid datums passed');

// Read the slopes on all four sides of the flush rings. A longitudinal
// groove changes depth faster across the strip than along its length.
for(const a of assembly({...defaults(),reach:0,w:150,d:110}).slice(0,2)){
  const {vertices,faces}=mesh(a);
  for(const axis of [0,1])for(const sign of [-1,1]){
    const plane=sign*(axis?a.d:a.w)/2;
    let across=0,along=0;
    for(const f of faces){
      const [v,b,c]=f.map(i=>vertices[i]);
      if([v,b,c].some(q=>Math.abs(q[axis]-plane)>.40001))continue;
      const d=b.map((x,i)=>x-v[i]),e=c.map((x,i)=>x-v[i]);
      const n=d.map((_,i)=>d[(i+1)%3]*e[(i+2)%3]-d[(i+2)%3]*e[(i+1)%3]);
      if(Math.abs(n[axis])<1e-9)continue;
      across+=Math.abs(n[2]);along+=Math.abs(n[1-axis]);
    }
    assert.ok(across>3*along,a.name+' axis '+axis+' sign '+sign);
  }
}
console.log('Lengthwise grooves on all four sides of both flush rings passed');

// Inspect real slopes, including the two tails and both assembly rotations.
// No groove may run under a crossing or face the bed on the pre-oriented STL.
for(const overrides of [{},{s:16,gap:38,w:192,d:150,reach:6,fit:.5},
  {mode:'vase',line:.42,fit:.05},{h:612,bed:250,fit:-.1}]){
  const seen=new Set();
  for(const a of assembly({...defaults(),...overrides})){
    const rail=a.name.startsWith('beam'),cap=a.name==='end-block'&&a.level===2;
    if(!rail&&!cap||seen.has(a.name))continue;
    seen.add(a.name);
    for(const [m,world] of [[mesh(a),true],[mesh(a,true),false],[faceUpMesh(a),false]]){
      const {vertices:v,faces}=m;
      const axis=world&&a.name==='beam-y'?1:0;
      const min=k=>Math.min(...v.map(q=>q[k])),max=k=>Math.max(...v.map(q=>q[k]));
      const z=max(2),start=min(axis),hits=new Set(),lower=[min(0),min(1)],upper=[max(0),max(1)];
      let depth=0;
      for(const f of faces){
        const [p,q,r]=f.map(i=>v[i]);
        const nz=(q[0]-p[0])*(r[1]-p[1])-(r[0]-p[0])*(q[1]-p[1]);
        if(Math.abs(nz)<1e-8||p[2]===q[2]&&p[2]===r[2])continue;
        // Side grooves stay within the outer 0.4 mm. Top grooves start
        // 0.5 mm in, so these sets never overlap.
        if([0,1].some(k=>[p,q,r].every(v=>v[k]<=lower[k]+.40001)||
                            [p,q,r].every(v=>v[k]>=upper[k]-.40001)))continue;
        assert.ok(nz>0&&Math.min(p[2],q[2],r[2])>=z-.40001,a.name);
        depth=Math.max(depth,z-p[2],z-q[2],z-r[2]);
        if(rail){
          const u=(p[axis]+q[axis]+r[axis])/3-start;
          const [,l,,h]=a.boxes;
          const i=u<l[0]?0:u>=l[3]&&u<h[0]?1:u>=h[3]?2:-1;
          assert.notEqual(i,-1);hits.add(i);
        }
      }
      assert.ok(Math.abs(depth-(cap?.24:.4))<1e-5);
      if(rail)assert.equal(hits.size,3);
    }
  }
  assert.equal(seen.size,3);
}
console.log('Exposed rail tops, flat undersides, clear lap seats and cap end grain passed');
