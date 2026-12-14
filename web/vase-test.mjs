import {readFileSync} from 'node:fs';
import assert from 'node:assert/strict';
import {generate} from '../docs/andon-cad.mjs';
const src=readFileSync(new URL('../docs/index.html',import.meta.url),'utf8').split('<script id="geometry">')[1].split('</script>')[0];
const wasm=readFileSync(new URL('../docs/sculta/wasm/sculta.wasm',import.meta.url));
const {defaults,assembly,bores,mesh,encodeStl,cadMesh,joint,validate,export3mf,exportParts,sampleZip,printList,overallHeight}=
  Function(src+';return {defaults,assembly,bores,mesh,encodeStl,cadMesh,joint,validate,export3mf,exportParts,sampleZip,printList,overallHeight}')();
function near(a,b){assert.ok(Math.abs(a-b)<.0001,a+' != '+b)}
function check(m,flat){
  const {vertices:v,faces}=m,edges=new Set();
  let volume=0;
  for(const face of faces){
    const [a,b,c]=face.map(i=>v[i]);
    for(let i=0;i<3;i++){
      const j=(i+1)%3,k=(i+2)%3,key=face[i]+','+face[j];
      assert.ok(!edges.has(key));edges.add(key);
      volume+=a[i]*(b[j]*c[k]-b[k]*c[j])/6;
    }
    const area=(b[0]-a[0])*(c[1]-a[1])-(b[1]-a[1])*(c[0]-a[0]);
    if(a[2]===b[2]&&a[2]===c[2])assert.ok(Math.abs(area)>1e-8);
  }
  for(const key of edges)assert.ok(edges.has(key.split(',').reverse().join(',')));
  assert.ok(volume>0);
  if(flat)for(let i=0;i<3;i++)near(Math.min(...v.map(pt=>pt[i])),0);
  return volume;
}
assert.equal(defaults().mode,'panels');assert.equal(defaults().lid,false);
let cases=0;
for(const mode of ['panels','vase'])for(const lid of [false,true])
for(const dims of [{},{w:300,d:92,s:7,h:450,line:.8,fit:.4,vaseStyle:'flute'},
    {w:90,d:300,s:16,line:.4,fit:.05,vaseStyle:'flute'},{w:150,d:175,s:11,line:.6,fit:.15}])
for(const [mount,bore] of Object.entries(bores)){
  const p={...defaults(),reach:0,mode,lid,mount,bore,...dims};
  p.front.style=p.side.style='corner';
  if(validate(p))continue;
  const parts=assembly(p),vase=parts.find(a=>a.vase),top=parts.find(a=>a.lid);
  assert.equal(Boolean(top),lid);assert.equal(Boolean(vase),mode==='vase');
  assert.equal(parts.filter(a=>a.wall).length,vase?0:4);
  assert.equal(parts[2].channels.tracks.length,vase?1:2);
  assert.equal(printList(parts).reduce((n,a)=>n+a.count,0),parts.length);
  if(top){
    near(top.z+top.h,overallHeight(p));
    near((top.w-5)/2,parts[1].inner[0][0]*-1);
    near(check(mesh(top,true),true),check(mesh(top)));
  }
  if(vase){
    const solid=mesh(vase,true),shell=mesh(vase);
    assert.ok(check(solid,true)>check(shell)*5);
    near((p.w-vase.bodyW)/2-joint.setback-parts[2].channels.width,p.fit);
    if(bore)near((vase.bodyW-parts.at(-1).w)/2-vase.line,p.fit+.45);
    // A section between caps must be one closed loop on the slicer input,
    // two on the hollow reference. Count components of cut triangle edges.
    for(const [model,want] of [[solid,1],[shell,2]]){
      const heights=model.vertices.map(q=>q[2]),mid=(Math.min(...heights)+Math.max(...heights))/2;
      const graph=new Map();
      for(const f of model.faces){
        const e=f.map((x,i)=>[x,f[(i+1)%3]]).filter(([x,y])=>(heights[x]>mid)!==(heights[y]>mid)).map(pair=>pair.sort().join('/'));
        if(!e.length)continue;
        assert.equal(e.length,2);
        for(const k of [0,1]){
          if(!graph.has(e[k]))graph.set(e[k],[]);
          graph.get(e[k]).push(e[1-k]);
        }
      }
      let loops=0;
      while(graph.size){
        loops++;const stack=[graph.keys().next().value];
        while(stack.length){
          const key=stack.pop();if(!graph.has(key))continue;
          const adj=graph.get(key);assert.equal(adj.length,2);stack.push(...adj);graph.delete(key);
        }
      }
      assert.equal(loops,want);
    }
  }
  if(parts.at(-1).corners)near(check(mesh(parts.at(-1),true),true),check(mesh(parts.at(-1))));
  if(vase&&lid){
    const tray=parts.at(-1),asset=tray.corners?encodeStl(mesh(tray)):null;
    const files=await generate({parts,j:joint,mode:'mesh',asset},wasm);
    const volume=check(cadMesh(files,parts[2],true),true);
    assert.ok(Math.abs(volume-check(mesh(parts[2])))<.5);
    if(!dims.w){
      const text=async b=>new TextDecoder('latin1').decode(await b.arrayBuffer());
      const zip=await text(exportParts(p,a=>encodeStl(cadMesh(files,a,true))));
      assert.ok(zip.includes('shade-vase-spiral-only.stl')&&zip.includes('shade-lid.stl')&&!zip.includes('shade-front.stl'));
      assert.ok((await text(export3mf(p,a=>cadMesh(files,a)))).includes('name="shade-lid"'));
      assert.ok((await text(sampleZip(p))).includes('shade-vase-test-10mm'));
    }
  }
  cases++;
}
console.log(cases+' print mode, lid and tray combinations passed');
