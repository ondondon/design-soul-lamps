// Test the actual single-file designer, including share codes and export meshes.
import {readFileSync,writeFileSync} from 'node:fs';
import assert from 'node:assert/strict';
const source=readFileSync(new URL('../docs/index.html',import.meta.url),'utf8').split('<script id="geometry">')[1].split('</script>')[0];
const {defaults,grillePart,wabori,sizeWabori,levelsFor,readDesign,designCode,validate,mesh,stl,exportParts,export3mf}=
  Function(source+';return {defaults,grillePart,wabori,sizeWabori,levelsFor,readDesign,designCode,validate,mesh,stl,exportParts,export3mf}')();
assert.deepEqual(wabori,['koi','ryu','tora','hannya','houou','shirohebi','kitsune']);
const holes=[140,218,106,104,122,296,91];
for(const [i,id] of wabori.entries()){
  const p=defaults();
  p.front.style=p.side.style=id;
  sizeWabori(p);
  assert.equal(validate(p),'');
  assert.equal(p.w,120);
  const panel=grillePart(p,0),g=panel.kumiko;
  assert.equal(g.holes.length,holes[i]);
  if(id==='kitsune'){
    // The open sclera is one continuous cut with the pupil joined at the lid.
    const eye=g.holes.find(loop=>loop.every(([x,y])=>x>35&&x<42&&y>140&&y<146));
    assert.ok(eye);
    const area=eye.reduce((a,[x,y],j)=>{const [u,v]=eye[(j+1)%eye.length];return a+(x*v-u*y)/2},0);
    assert.ok(Math.abs(Math.abs(area)-16.243)<.01);
  }
  const {vertices,faces}=mesh(panel,true),edges=new Set(),parent=vertices.map((_,j)=>j);
  function root(a){while(a!==parent[a])a=parent[a]=parent[parent[a]];return a}
  for(const [a,b,c] of faces){
    for(const [x,y] of [[a,b],[b,c],[c,a]]){
      const k=x*vertices.length+y;
      assert.ok(!edges.has(k));
      edges.add(k);parent[root(x)]=root(y);
    }
  }
  for(const k of edges)assert.ok(edges.has((k%vertices.length)*vertices.length+Math.floor(k/vertices.length)));
  assert.equal(new Set(parent.map((_,j)=>root(j))).size,1);
  assert.equal(vertices.length-edges.size/2+faces.length,2-2*holes[i]);
  if(process.env.WABORI_OUT)writeFileSync(process.env.WABORI_OUT+'/'+id+'.stl',stl(panel));
  const wrong={...p,w:135};
  assert.ok(validate(wrong));
  assert.throws(()=>grillePart(wrong,0));
  assert.throws(()=>exportParts(wrong));
  assert.throws(()=>export3mf(wrong));
  for(const other of [...wabori,'none','corner','seigaiha','asanoha']){
    for(const opts of [{},{h:315,gap:33,s:9,fit:.25},{h:104,gap:25,mode:'vase',line:.6},{bed:250,h:620},{bed:160,h:960}]){
      const q={...p,...opts,side:{...p.side,style:other}};
      sizeWabori(q);
      const code=designCode(q);
      assert.deepEqual(readDesign(code),q);
      assert.throws(()=>readDesign(code.slice(0,-1)));
      const {unit}=levelsFor(q);
      for(const axis of wabori.includes(other)?[0,1]:[0]){
        const a=grillePart(unit,axis);
        assert.ok(Math.abs(a.w/a.h-97.4/215.9)<1e-9);
      }
      if(!wabori.includes(other))assert.equal(q.d,120);
    }
  }
  console.log(id,designCode(p));
}
const p=defaults();
p.front.style='koi';p.side.style='kitsune';
assert.ok((await exportParts(p)).size>3000000);
assert.ok((await export3mf(p)).size>3000000);
p.front.style='corner';p.h=295;sizeWabori(p);
assert.equal(p.w,120);assert.notEqual(p.d,120);
assert.deepEqual(readDesign(designCode(p)),p);
p.side.style='sakura';sizeWabori(p);
assert.ok(Number.isInteger(p.d));
assert.deepEqual(readDesign(designCode(p)),p);
console.log('7 Wabori panels, balanced edges, 385 aspect-locked designs and mixed exports passed');
