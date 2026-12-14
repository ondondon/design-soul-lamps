// Closed shells alone do not rule out loose petals. Check connectivity,
// triangle orientation, cutouts and links independently of the renderer.
import {readFileSync} from 'node:fs';
import assert from 'node:assert/strict';
const src=readFileSync(new URL('../docs/index.html',import.meta.url),'utf8').split('<script id="geometry">')[1].split('</script>')[0];
const {defaults,grillePart,wavePlan,curves,designCode,readDesign,export3mf,exportParts,setTile,validate}=
  Function(src+';return {defaults,grillePart,wavePlan,curves,designCode,readDesign,export3mf,exportParts,setTile,validate}')();
function connected({vertices,faces,holes}){
  const parent=vertices.map((v,i)=>i);
  function root(i){
    while(i!==parent[i])i=parent[i]=parent[parent[i]];
    return i;
  }
  for(const [i,j,k] of faces){
    const [a,b,c]=[vertices[i],vertices[j],vertices[k]];
    assert.ok((b[0]-a[0])*(c[1]-a[1])>(b[1]-a[1])*(c[0]-a[0]));
    parent[root(i)]=parent[root(j)]=root(k);
  }
  assert.equal(new Set(parent.map((_,i)=>root(i))).size,1);
  assert.ok(holes.length>0);
  // Euler characteristic of one flat sheet with N openings.
  const edges=new Set();
  for(const f of faces)for(let j=0;j<3;j++){
    const a=f[j],b=f[(j+1)%3];
    edges.add(Math.min(a,b)*vertices.length+Math.max(a,b));
  }
  assert.equal(vertices.length-edges.size+faces.length,1-holes.length);
}
// Reflection reverses the winding of every aperture and the outer frame.
function mirrored({w,kumiko:{vertices,border}}){
  const point=(x,y)=>Math.round(x*1e6)+','+Math.round(y*1e6);
  const coords=vertices.map(([x,y])=>point(x,y));
  const reflected=vertices.map(([x,y])=>point(w-x,y));
  const edges=new Set(border.map(([a,b])=>coords[a]+'>'+coords[b]));
  for(const [a,b] of border)
    assert.ok(edges.has(reflected[b]+'>'+reflected[a]),'Asymmetric wave at '+coords[a]);
}
// Measure the four strokes along their normals on a central fan. Avoid
// the T-junctions where adjoining rows intentionally form one solid.
function strokeWidth(p,panel){
  const {w,h,kumiko:{vertices,border}}=panel;
  const {radius,rise,offset}=wavePlan(w,h,p.front,p.bar);
  const cy=2*Math.round(h/(4*rise))*rise-offset;
  const expected=Math.max(1,p.bar*.48);
  for(const degrees of [-30,-15,-3,0,3,15,30]){
    const theta=degrees*Math.PI/180,c=Math.cos(theta),s=Math.sin(theta);
    const local=vertices.map(([u,v])=>{
      const x=u-w/2,y=v-cy;
      return [x*c-y*s,x*s+y*c];
    });
    const hits=[];
    for(const [i,j] of border){
      const [a,b]=local[i],[d,e]=local[j];
      if((a>0)!==(d>0))hits.push(b+(e-b)*a/(a-d));
    }
    for(let n=1;n<=4;n++){
      if(n===4&&Math.abs(degrees)>3)continue;
      const r=n*radius/4;
      const ends=hits.filter(x=>Math.abs(x-r)<expected*.65);
      assert.equal(ends.length,2,'Missing wave boundary');
      const width=Math.abs(ends[1]-ends[0]);
      assert.ok(Math.abs(width-expected)<.03,'Wave thickness '+width+' vs '+expected);
    }
  }
}
let count=0;
for(const style of curves){
  const sample=defaults();
  sample.front.style=sample.side.style=style;
  assert.equal(validate(sample),'');
  assert.deepEqual(readDesign(designCode(sample)),sample);
  const pkg=await exportParts(sample);
  assert.ok(pkg.size>10000);
  assert.ok((await export3mf(sample)).size>10000);
  for(const spacing of [0,1,2])for(const bar of [1.2,2.4,4.8]){
    const p=defaults();
    p.front={style,tone:3,spacing};p.bar=bar;
    for(const w of [90,120,221]){
      p.w=w;
      const panel=grillePart(p,0);
      connected(panel.kumiko);
      if(style==='seigaiha'){
        mirrored(panel);
        strokeWidth(p,panel);
      }
      count++;
    }
    for(const reach of [0,12])for(const other of ['none','asanoha',...curves]){
      p.reach=reach;
      p.side={style:other,tone:-1,spacing:1};
      if(other==='asanoha')setTile(p.side,5,true);
      const q=reach?{...p,bed:250,h:660}:p;
      const code=designCode(q);
      assert.deepEqual(readDesign(code),q);
      assert.throws(()=>readDesign(code.slice(0,-1)));
    }
  }
}
console.log(count+' single-piece wave and blossom panels passed');
