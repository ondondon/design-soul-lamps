import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {generate} from '../docs/andon-cad.mjs';
const read=f=>readFileSync(new URL('../docs/'+f,import.meta.url));
// The preview fills its stage. In-flow panel thumbnails and the coupon must
// never overlay the editor navigation or intercept adjacent controls.
const css=read('index.html').toString().split('<style>')[1].split('</style>')[0];
assert.match(css,/\.stage > canvas\{[^}]*position:absolute/);
assert.doesNotMatch(css,/(?:^|})\s*canvas\{[^}]*position:absolute/m);
assert.match(css,/#spread canvas\{[^}]*pointer-events:none/);
const wasm=read('sculta/wasm/sculta.wasm');
const engine=read('index.html').toString().split('<script id="geometry">')[1].split('</script>')[0];
const {defaults,chapters,storyDesign,sizeWabori,grillePart,wallPart,designCode,readDesign,printList,
  assembly,validate,widthCheck,localCoupon,sampleBox,moonCoupon,fujiField,mesh,joint,clearanceSteps,exportParts,export3mf}=
  Function(engine+';return {defaults,chapters,storyDesign,sizeWabori,grillePart,wallPart,designCode,readDesign,printList,assembly,validate,widthCheck,localCoupon,sampleBox,moonCoupon,fujiField,mesh,joint,clearanceSteps,exportParts,export3mf}')();
function solid({vertices,faces}){
  const edge=new Set(),n=vertices.length;
  for(const f of faces)for(let i=0;i<3;i++){
    const a=f[i],b=f[(i+1)%3];
    assert.notEqual(a,b);
    assert.ok(!edge.has(a*n+b));edge.add(a*n+b);
  }
  for(const key of edge)assert.ok(edge.has(key%n*n+Math.floor(key/n)));
}
function roundtrip(p){
  const code=designCode(p);
  assert.deepEqual(readDesign(code),p);assert.throws(()=>readDesign(code.slice(0,-1)));
}
assert.equal(defaults().fit,.1);
assert.equal(designCode(defaults()),'JcJVRUsKUeAhaM1lA');
assert.equal(designCode(readDesign('W_JclBQUsKUeAhaM1uB')),'W_JclBQUsKUeAhaM1uB');
assert.deepEqual(clearanceSteps,[-.1,-.05,0,.05,.1,.15,.2,.25,.3,.35,.4,.45,.5]);
for(const fit of clearanceSteps){
  const p={...defaults(),fit};
  roundtrip(p);
  storyDesign(p);roundtrip(p);
  p.front={style:'asanoha',spacing:0,tone:1,tiles:'1'};p.left.style='none';p.side.style='corner';
  p.d=146;p.moon=true;sizeWabori(p);roundtrip(p);
  assert.equal(p.d,146);
  assert.equal(validate(p),'');
  const a=grillePart(p,2);assert.ok(Math.abs(a.w/a.h-97.4/215.9)<1e-9);
  const frame={...defaults(),mount:'none',bore:0,fit,reach:0};
  const files=await generate({parts:assembly(frame),mode:'cad',j:joint},wasm);
  assert.equal(JSON.parse(files['checks.json']).socketSideGap,fit);
}
for(const bad of [-.15,.51,NaN])assert.ok(validate({...defaults(),fit:bad}));
const story=defaults();storyDesign(story);
assert.equal(designCode(story),'P14JclBQAy-M9F1.j0.k0.l0.m06N');
for(const [i,key] of ['front','side','back','left'].entries()){
  const a=grillePart(story,i);
  assert.equal(story[key].style,chapters[i]);
  assert.equal(widthCheck(a).loose,0);
  solid(mesh(a,true));solid(localCoupon(a,sampleBox(a,49,110,30)));
}
for(const opts of [{},{reach:0},{h:635,bed:250}]){
  const p={...story,...opts};sizeWabori(p);roundtrip(p);
  const rows=printList(assembly(p)).filter(r=>r.a.rects);
  assert.deepEqual(rows.map(r=>r.id),['grille-front','grille-right','grille-back','grille-left']);
  assert.ok(rows.every(r=>r.count===(p.bed?3:1)));
  if(!p.bed){
    const data=new TextDecoder('latin1').decode(await exportParts(p).arrayBuffer());
    for(const r of rows)assert.ok(data.includes(r.filename));
  }
}
const fake={w:20,h:20,rects:[[0,0,1,20],[6,4,8,8],[12,0,12.5,20]]};
const check=widthCheck(fake);assert.equal(check.loose,2);
const moon={...defaults(),moon:true};
assert.equal(designCode(moon),'P24JclBQAy-M9F1.10.10Zc');
roundtrip(moon);
const a=wallPart(moon,0,1),field=fujiField(a.w,a.h);
const at=(x,y)=>field.ink[Math.round(y*field.ny)*(field.nx+1)+Math.round(x*field.nx)];
assert.equal(at(.335,.725),0);assert.ok(at(.335,.14)>0);
for(const piece of [a,moonCoupon(a)]){
  const geo=mesh(piece,true);solid(geo);
  assert.equal(geo.vertices.reduce((max,v)=>Math.max(max,v[2]),0),moon.t+.4);
}
assert.ok((await export3mf(moon)).size>100000);
console.log('Four-face story, framed coupons, moon relief, 13 clearances and signed CAD checks passed');

// Match the visible cut ends across the fourth-to-first seam, excluding the rim.
function edgeOpenings(i,x) {
  const {kumiko:{holes}}=grillePart(story,i);
  const ys=[];
  for(const loop of holes)for(let j=0;j<loop.length;j++){
    const [u,v]=loop[j],[r,s]=loop[(j+1)%loop.length];
    if((u<x)!==(r<x))ys.push(v+(s-v)*(x-u)/(r-u));
  }
  return ys.sort((a,b)=>a-b);
}
const lastEdge=edgeOpenings(3,94.999),firstEdge=edgeOpenings(0,2.401);
// The two rims enclose 30 openings separated by 29 continuous strokes.
assert.equal(lastEdge.length,2*(29+1));
assert.equal(firstEdge.length,lastEdge.length);
lastEdge.forEach((y,i)=>assert.ok(Math.abs(y-firstEdge[i])<.01));
// Sample solid material and adjacent negative space at the three V7 repairs.
// Coordinates are measured in mm from the top left of the dragon grille.
function dragonSolid(x,y){
  return edgeOpenings(3,x).filter(v=>v<215.9-y).length%2===0;
}
for(const [part,x,y,openX,openY] of [
  ['neck fin',91.82,71,89.10,65.41],
  ['belly plate',63.34,148.42,64.96,147.99],
  ['lower fin',86.14,151.87,83.95,149.71]
]){
  assert.ok(dragonSolid(x,y),part+' has a gap');
  assert.ok(!dragonSolid(openX,openY),part+' lost its opening');
}
// Keep the sky clear above Fuji and both ends of the gate roof inside panel III.
function emptyRect(i,x,y,w,h){
  const {kumiko:{holes}}=grillePart(story,i);
  const inBox=([u,v])=>u>x && u<x+w && v>215.9-y-h && v<215.9-y;
  assert.ok(!holes.some(loop=>loop.some(inBox)));
}
emptyRect(1,82,104,12.9,17);
emptyRect(2,2.5,104,3,7);
emptyRect(2,92,104,2.9,7);
