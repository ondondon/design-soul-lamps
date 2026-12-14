// Run with Node 20+. Test the actual embedded model and optionally write sample files.
import {readFileSync,writeFileSync,mkdirSync} from 'node:fs';
import assert from 'node:assert/strict';
import {join} from 'node:path';
const src=readFileSync(new URL('../docs/index.html',import.meta.url),'utf8');
const engine=src.split('<script id="geometry">')[1].split('</script>')[0];
const {defaults,presets,bores,patterns,densities,assembly,validate,mesh,exportParts,export3mf}=
  Function(engine+';return {defaults,presets,bores,patterns,densities,assembly,validate,mesh,exportParts,export3mf}')();
const out=process.argv[2];
if(out)mkdirSync(out,{recursive:true});
assert.ok(validate({...defaults(),mount:'custom',bore:110}));
assert.ok(validate({...defaults(),gap:230}));
let count=0;
const dimensions=[...presets,[90,90,95,0,16,2],[300,90,450,412,7,.8],[90,300,200,70,9,1.1],[300,300,450,0,7,1.2]];
for(const [i,[w,d,h,gap,s,t]] of dimensions.entries()){
  for(const [mount,diameter] of Object.entries(bores)){
    const bore=mount==='custom'?Math.min(200,w-2*s,d-2*s):diameter;
    const p={w,d,h,gap,s,t,mount,bore};
    if(validate(p)){assert.ok(bore>Math.min(w,d)-2*s);continue}
    const parts=assembly(p);
    assert.equal(parts.length,7);
    for(const a of parts){
      const {vertices:v,faces:f}=mesh(a);
      const edges=new Set();
      let sixVolume=0;
      for(const face of f){
        for(let j=0;j<3;j++){
          const key=face[j]+'-'+face[(j+1)%3];
          assert.ok(!edges.has(key));edges.add(key);
        }
        const [A,B,C]=face.map(k=>v[k]);
        const cross=[0,1,2].map(k=>B[(k+1)%3]*C[(k+2)%3]-B[(k+2)%3]*C[(k+1)%3]);
        sixVolume+=A.reduce((sum,x,k)=>sum+x*cross[k],0);
      }
      for(const edge of edges)assert.ok(edges.has(edge.split('-').reverse().join('-')));
      const voidArea=a.bore?16*a.bore*a.bore*Math.sin(Math.PI/64):
        a.inner.length?4*a.inner[0][0]*a.inner[0][1]:0;
      const volume=(a.w*a.d-voidArea)*a.h;
      assert.ok(volume>0 && Math.abs(sixVolume/6-volume)<1e-5);
    }
    for(const [ext,blob] of [['3mf',export3mf(p)],['zip',exportParts(p)]]){
      const bytes=new Uint8Array(await blob.arrayBuffer());
      assert.equal(bytes[0],80);assert.equal(bytes[1],75);
      if(out)writeFileSync(join(out,i+'-'+mount+'.'+ext),bytes);
    }
    count++;
  }
}
// Check the exported relief in print and assembly coordinates, including short panels.
let textures=0;
for(const pattern of Object.keys(patterns)){
  const seen=new Set();
  for(const density of Object.keys(densities)){
    if(pattern==='plain'&&density!=='normal')continue;
    for(const [i,dims] of [[0,{}],[1,{w:90,d:138,h:95,s:16,gap:39,t:.8}]]){
      const p={...defaults(),...dims,pattern,density};
      const a=assembly(p)[2], {vertices,faces}=mesh(a,true), assembled=mesh(a);
      assert.deepEqual(faces,assembled.faces);
      const edges=new Set(),points=new Set();
      let min=Infinity,max=0;
      for(const [j,[x,y,z]] of vertices.entries()){
        assert.ok(Math.abs(assembled.vertices[j][0]-x+a.w/2)<1e-6);
        assert.ok(Math.abs(assembled.vertices[j][1]-y+a.d/2)<1e-6);
        assert.ok(Math.abs(assembled.vertices[j][2]-z-a.z)<1e-6);
        const depth=Math.min(x,y,a.w-x,a.d-y);
        assert.ok(depth>=-1e-6&&depth<=a.inset+1e-6&&z>=0&&z<=a.h);
        if(depth<a.inset-1e-6){
          min=Math.min(min,a.inset-depth);
          max=Math.max(max,a.inset-depth);
        }
        points.add([x,y,z].map(Math.fround).join(','));
      }
      assert.equal(points.size,vertices.length);
      assert.ok(Math.abs(min-p.t)<1e-5);
      assert.ok(Math.abs(max-p.t-(pattern==='plain'?0:.4))<1e-5);
      for(const tri of faces){
        for(let j=0;j<3;j++){
          const from=tri[j],to=tri[(j+1)%3];
          assert.notEqual(from,to);
          if(!edges.delete(to+':'+from))edges.add(from+':'+to);
        }
      }
      assert.equal(edges.size,0);
      if(!i){
        seen.add(vertices.length);
        for(const [ext,blob] of [['3mf',export3mf(p)],['zip',exportParts(p)]]){
          const bytes=new Uint8Array(await blob.arrayBuffer());
          assert.ok(bytes.length>faces.length*40);
          if(out)writeFileSync(join(out,pattern+'-'+density+'.'+ext),bytes);
        }
      }
      textures++;
    }
  }
  if(pattern!=='plain')assert.equal(seen.size,3);
}
console.log(count+' dimension/mount cases and '+textures+' shade cases passed');
