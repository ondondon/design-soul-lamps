// Compare the shipped WASM engine with the offline reference geometry.
import {readFileSync} from 'node:fs';
import assert from 'node:assert/strict';
import {generate} from '../docs/andon-cad.mjs';
const read=path=>readFileSync(new URL('../docs/'+path,import.meta.url));
const wasm=read('sculta/wasm/sculta.wasm');
const code=read('index.html').toString().split('<script id="geometry">')[1].split('</script>')[0];
const {assembly,defaults,joint,bores,mesh,cadMesh,validate,readSolid,exportParts,export3mf,encodeStl,sampleZip}=
  Function(code+';return {assembly,defaults,joint,bores,mesh,cadMesh,validate,readSolid,exportParts,export3mf,encodeStl,sampleZip}')();
const near=(a,b,eps=.00003)=>assert.ok(Math.abs(a-b)<eps,a+' != '+b);
function measure({vertices:v,faces}){
  const edges=new Set();
  let volume=0;
  for(const f of faces){
    const [a,b,c]=f.map(i=>v[i]);
    for(let i=0;i<3;i++){
      const k=f[i]+','+f[(i+1)%3];
      assert.ok(!edges.has(k),'duplicate oriented edge '+k);
      edges.add(k);
      const j=(i+1)%3,l=(i+2)%3;
      volume+=a[i]*(b[j]*c[l]-b[l]*c[j])/6;
    }
  }
  for(const e of edges)assert.ok(edges.has(e.split(',').reverse().join(',')));
  assert.ok(volume>0);
  return {volume,bounds:[0,1,2].flatMap(i=>[Math.min(...v.map(p=>p[i])),Math.max(...v.map(p=>p[i]))])};
}
assert.equal(defaults().fit,.1);
let cases=0;
for(const dims of [{},{w:210,d:108,h:145,gap:25},{w:90,d:105,h:95,s:16,gap:4,t:2},
  {w:300,d:300,h:450,s:7,gap:4,fit:.05},{w:101,d:292,h:310,gap:70,s:10,fit:.4},
  {w:150,d:150,h:166,gap:32,s:10,fit:.25},{w:300,d:90,h:450,s:7,gap:412,fit:.15}]){
  for(const [mount,bore] of Object.entries(bores)){
    const p={...defaults(),grain:false,reach:0,...dims,mount,bore,front:{style:'corner',spacing:1,tone:0}};
    if(validate(p))continue;
    const parts=assembly(p),job={parts,j:joint,asset:parts.at(-1).corners?encodeStl(mesh(parts.at(-1))):null};
    const files=await generate({...job,mode:'mesh'},wasm);
    const [base,crown,post]=parts,shade=parts[6];
    near(crown.z-shade.z-shade.h,p.fit);
    const c=post.channels;
    near(post.x-p.s/2+c.stop+shade.w/2,-p.fit);
    for(const a of parts.filter(a=>a.wall||a.rects)){
      const [lo,hi]=c.tracks[a.wall?1:0];
      const side=a.axis==='front'?p.d:p.w;
      const inner=side/2-joint.setback-Math.hypot(a.x,a.y);
      near(hi-inner,p.fit);
      near(inner-a.depth-lo,p.fit);
      near(((a.axis==='front'?p.w:p.d)-a.w)/2-joint.setback-c.stop,p.fit);
    }
    if(bore)near((p.w-parts.at(-1).w)/2-joint.setback-c.width,p.fit);
    for(const a of parts.filter(x=>!x.rects&&!x.wall)){
      for(const flat of [false,true]){
        const m=cadMesh(files,a,flat);
        const result=measure(readSolid(encodeStl(m))),ref=measure(mesh(a,flat));
        near(result.volume,ref.volume,Math.max(.01,ref.volume*.00002));
        result.bounds.forEach((x,i)=>near(x,ref.bounds[i]));
      }
    }
    const cad=await generate({...job,mode:'cad'},wasm);
    near(JSON.parse(cad['checks.json']).socketSideGap,p.fit);
    assert.match(new TextDecoder().decode(cad['frame.step']),/^ISO-10303-21;[\s\S]+END-ISO-10303-21;/);
    assert.match(cad['frame.svg'],/<svg/);
    if(!bore){
      const coupon=await generate({...job,mode:'coupon'},wasm);
      const block=readSolid(coupon.socket);
      const pocket=block.vertices.filter(v=>v[0]>.001&&v[0]<p.s+3.999).map(v=>v[0]);
      near(Math.max(...pocket)-Math.min(...pocket),p.s+2*p.fit);
      near(measure(readSolid(coupon.stub)).bounds[3],p.s);
      const kit=new TextDecoder('latin1').decode(await sampleZip(p,coupon).arrayBuffer());
      for(const file of ['socket','short-post','dual-track-post','shade-strip','grille-strip'])assert.ok(kit.includes(file+'.stl'));
    }
    if(!Object.keys(dims).length){
      assert.ok(exportParts(p,a=>encodeStl(cadMesh(files,a,true))).size>1000);
      assert.ok(export3mf(p,a=>cadMesh(files,a)).size>1000);
    }
    cases++;
  }
}
console.log('Sculta cases passed:',cases);
