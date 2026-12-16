import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const src=readFileSync(new URL('../docs/index.html',import.meta.url),'utf8').split('<script id="geometry">')[1].split('</script>')[0];
const {assembly,defaults,bores,testRing,mesh,sampleZip,exportParts,validate,printList,clipName,sourceTop}=Function(src+';return {assembly,defaults,bores,testRing,mesh,sampleZip,exportParts,validate,printList,clipName,sourceTop}')();
const model=defaults();
assert.equal(model.mount,'bambu');
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-6,a+' vs '+b);
near(model.bore,59.6);
near(sourceTop(model),11);
assert.ok(validate({...model,s:9,ledH:20,h:108,gap:66}));
assert.ok(validate({...model,s:9,w:90,d:90}));
assert.ok(validate({...model,bore:62}));
assert.ok(validate({...model,ledH:6.9}));
function inspect(a){
  const {vertices,faces}=mesh(a,true);
  const edges=new Set();
  for(const f of faces)for(let k=0;k<3;k++){
    const pair=[f[k],f[(k+1)%3]].join(',');
    assert.ok(!edges.has(pair));
    edges.add(pair);
  }
  for(const pair of edges)assert.ok(edges.has(pair.split(',').reverse().join(',')));
  assert.equal(vertices.length-edges.size/2+faces.length,0); // One through hole
  const v=vertices.map(([x,y,z])=>[x-a.w/2,y-a.d/2,z]);
  near(Math.min(...v.map(([x,y])=>Math.hypot(x,y))),a.bore/2-4);
  const high=v.filter(p=>p[2]>3);
  near(Math.max(...high.map(p=>p[2])),a.h);
  const {height,gap}=a.clip;
  const radii=high.map(([x,y])=>Math.hypot(x,y)*Math.cos(Math.PI/128));
  assert.ok(Math.min(...radii)<a.bore/2);
  for(const dir of [0,1,2,3]){
    const region=high.filter(([x,y])=>Math.round(Math.atan2(y,x)*2/Math.PI+4)%4===dir);
    assert.equal(region.length,40);
    const atRim=region.filter(v=>Math.abs(v[2]-3-height-gap)<1e-6);
    near(Math.min(...atRim.map(([x,y])=>Math.hypot(x,y)))*Math.cos(Math.PI/128),a.bore/2+gap);
  }
  return high.flat();
}
let count=0;
for(const bore of [57,59.6,61])for(const ledH of [7,8,11.9,12,18,20])for(const fit of [.05,.1,.4]){
  const p={...model,bore,ledD:bore,ledH,fit,w:300,d:102};
  assert.equal(validate(p),'');
  const parts=assembly(p);
  const full=inspect(parts.at(-1)),sample=inspect(testRing(p));
  full.forEach((v,i)=>near(v,sample[i]));
  assert.ok(printList(parts).some(x=>x.label===clipName));
  count++;
}
const kit=await sampleZip(model).text();
assert.ok(kit.includes('bambu-4claw-test-only.stl')&&kit.includes('59.80 mm'));
assert.ok(!(await sampleZip({...defaults(),mount:'none',bore:0}).text()).includes('bambu-4claw'));
assert.ok((await exportParts(model).text()).includes('adapter-bambu.stl'));
console.log(count+' matched LED ring and four-claw tray cases passed');

// The thumbnail is drawn before any controls are activated. Exercise its
// gradient and profile code even on Node runners without a browser canvas.
const ui=readFileSync(new URL('../docs/index.html',import.meta.url),'utf8').split('<script>')[1];
const drawHolder=Function(ui.slice(ui.indexOf('function drawHolder('),ui.indexOf('function saveFile('))+';return drawHolder')();
const gradient={addColorStop(t){assert.ok(Number.isFinite(t)&&t>=0&&t<=1)}};
const ctx=new Proxy({}, {get:()=>()=>gradient});
for(const height of [7,8,20])drawHolder(ctx,'bambu',0,0,2,.52,.4,true,{diameter:59.6,height,ring:0});

// The fastener-free retrofit is deliberately separate from the standard tray.
// Reject incompatible frame, shade, light and pin clearances before linking.
const gate=ui.slice(ui.indexOf('function acceptsSlideKeys('),ui.indexOf('function frameUI('));
const eligible=Function(src+';'+gate+';return acceptsSlideKeys')();
assert.ok(eligible(defaults()));
for(const change of [{w:130},{d:110},{h:260},{reach:0},{gap:30},{t:1},{fit:.2},{mode:'vase'},
  {mount:'e14'},{bore:58},{s:9},{grain:false},{pattern:'bamboo'},{bed:256}])
  assert.ok(!eligible({...defaults(),...change}));
const guide=readFileSync(new URL('../docs/lock/index.html',import.meta.url),'utf8');
Function(guide.split('<script>')[1].split('</script>')[0]);
assert.ok(guide.includes('andon-lock-120.zip'));
const upgrade=readFileSync(new URL('../docs/samples/andon-lock-120.zip',import.meta.url));
for(const file of ['A-rail-X-x2.stl','B-tray-x1.stl','C-slide-key-x2.stl','test.stl','retrofit.stl','Andon-51.3mf'])
 assert.ok(upgrade.includes(file));
console.log('Default-only dual-key retrofit, guide and bundled parts passed');
