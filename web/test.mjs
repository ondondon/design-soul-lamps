// Run with Node 20+. Test the actual embedded model and optionally write sample files.
import {readFileSync,writeFileSync,mkdirSync} from 'node:fs';
import assert from 'node:assert/strict';
import {join} from 'node:path';
const src=readFileSync(new URL('../docs/index.html',import.meta.url),'utf8');
const engine=src.split('<script id="geometry">')[1].split('</script>')[0];
const {defaults,presets,bores,assembly,validate,mesh,exportParts,export3mf}=
  Function(engine+';return {defaults,presets,bores,assembly,validate,mesh,exportParts,export3mf}')();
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
console.log(count+' models passed geometry and export checks');
