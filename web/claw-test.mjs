import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const src=readFileSync(new URL('../docs/index.html',import.meta.url),'utf8').split('<script id="geometry">')[1].split('</script>')[0];
const {assembly,defaults,bores,testRing,mesh,sampleZip,exportParts,validate,printList,clipName,lowLabel,sourceTop}=Function(src+';return {assembly,defaults,bores,testRing,mesh,sampleZip,exportParts,validate,printList,clipName,lowLabel,sourceTop}')();
const model=defaults();
assert.equal(model.mount,'bambu');
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-6,a+' vs '+b);
near(model.bore,59.6);
near(sourceTop(model),-6.2);
near(sourceTop({...model,reach:0}),11);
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
  assert.equal(vertices.length-edges.size/2+faces.length,a.under?-8:0); // Central opening plus four square through holes
  const v=vertices.map(([x,y,z])=>[x-a.w/2,y-a.d/2,z]);
  near(Math.min(...v.map(([x,y])=>Math.hypot(x,y))),a.bore/2-4);
  const high=v.filter(p=>p[2]>a.clip.deck&&Math.hypot(p[0],p[1])<=a.clip.outer+.001);
  near(Math.max(...high.map(p=>p[2])),a.h);
  const {height,gap}=a.clip;
  const radii=high.map(([x,y])=>Math.hypot(x,y)*Math.cos(Math.PI/128));
  assert.ok(Math.min(...radii)<a.bore/2);
  for(const dir of [0,1,2,3]){
    const region=high.filter(([x,y])=>Math.round(Math.atan2(y,x)*2/Math.PI+4)%4===dir);
    assert.equal(region.length,40);
    const atRim=region.filter(v=>Math.abs(v[2]-a.clip.deck-height-gap)<1e-6);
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
  assert.ok(printList(parts).some(x=>x.label===lowLabel));
  count++;
}
for(const conf of [{},{w:160,d:130,s:10,gap:26},{w:92,d:300},{w:300,d:92},{s:16,gap:30,reach:6,fit:.5},{bed:180,h:603,fit:.2}]){
  const p={...model,...conf},parts=assembly(p),tray=parts.at(-1);
  inspect(tray);
  near(tray.z,p.reach+p.gap-9.6);
  const pins=parts.filter(a=>a.middle60),v=mesh(tray).vertices;
  assert.equal(pins.length,4);
  for(const pin of pins){
    const half=pin.sizes[1]/2;
    const [x,y]=pin.origin.map(t=>t+half);
    for(const sx of [-1,1])for(const sy of [-1,1])for(const h of [0,2.4])
      assert.ok(v.some(([u,w,z])=>Math.abs(u-x-sx*(half+p.fit))<1e-5&&Math.abs(w-y-sy*(half+p.fit))<1e-5&&Math.abs(z-tray.z-h)<1e-5));
  }
  const post=parts.find(a=>a.name==='short-post');
  near(post.origin[2]+post.sizes[0],tray.z);
  near(parts.find(a=>a.level===1&&a.name==='beam-x').origin[2],tray.z+2.4);
}
const flush=assembly({...model,reach:0});
inspect(flush.at(-1));
assert.ok(printList(flush).some(x=>x.label===clipName));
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
assert.ok(!eligible(defaults()));
for(const change of [{w:130},{d:110},{h:260},{reach:0},{gap:30},{t:1},{fit:.2},{mode:'vase'},
  {mount:'e14'},{bore:58},{s:9},{grain:false},{pattern:'bamboo'},{bed:256}])
  assert.ok(!eligible({...defaults(),...change}));
const guide=readFileSync(new URL('../docs/lock/index.html',import.meta.url),'utf8');
Function(guide.split('<script>')[1].split('</script>')[0]);
assert.ok(guide.includes('andon-lock-120.zip'));
const upgrade=readFileSync(new URL('../docs/samples/andon-lock-120.zip',import.meta.url));
for(const file of ['A-rail-X-x2.stl','B-tray-x1.stl','C-slide-key-x2.stl','test.stl','retrofit.stl','Andon-51.3mf'])
 assert.ok(upgrade.includes(file));
console.log('Legacy dual-key retrofit excluded from lower tray, guide and bundled parts passed');
