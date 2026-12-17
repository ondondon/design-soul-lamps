import {readFileSync} from 'node:fs';
import assert from 'node:assert/strict';
import {execFileSync} from 'node:child_process';
import {fileURLToPath} from 'node:url';
execFileSync(process.execPath,[fileURLToPath(new URL('assembly-model.mjs',import.meta.url)),'--check']);
const read=file=>readFileSync(new URL('../docs/assembly/'+file,import.meta.url),'utf8');
const scripts=['model.js','scene.js','motion.js','render.js','player.js'];
for(const name of scripts)assert.ok(read('index.html').includes('src="'+name+'?v=24"'));
Function(scripts.map(read).join('\n'));
const {Andon,makeScene,sequence,duration,triangles,raster}=Function(scripts.slice(0,-1).map(read).join('\n')+
  ';return {Andon,makeScene,sequence,duration,triangles,raster}')();
const main=read('../index.html'),geo=main.split('<script id="geometry">')[1].split('</script>')[0];
const {assemblyURL,liftKit60,exportParts,export3mf}=Function(geo+';return {assemblyURL,liftKit60,exportParts,export3mf}')();
// The four relief panels in the animation must use the new mesh and matching tracks.
const woven=Andon.readDesign('JcJVRYRiWwp7MC-dz6nOof');
assert.deepEqual(woven,{...Andon.defaults(),pattern:'weave'});
const panels=makeScene(woven).parts.filter(a=>a.wall);
assert.equal(panels.length,4);
assert.ok(panels.every(a=>a.pattern==='weave'&&Math.abs(a.depth-1.2)<1e-8));
const [low,high]=Andon.channels(woven).tracks[1];
assert.ok(Math.abs(high-low-1.4)<1e-8);
const reliefMesh=Andon.mesh(panels[0],true);
const top=reliefMesh.vertices.filter(v=>v[2]>0);
const stride=top.findIndex(v=>v[1]>0);
const at=(x,y)=>top[(1+y)*stride+1+x][2];
assert.ok(at(1,2)>at(2,1)&&at(5,2)<at(6,1)&&at(1,6)<at(2,5));
assert.ok(triangles(panels[0]).every(Number.isFinite));
assert.equal(Andon.defaults().pattern,'plain');
const led=makeScene(Andon.defaults());
assert.equal(led.parts.length,50);
for(const p of [Andon.defaults(),Andon.readDesign('JcJFfaNkI2uhaM1Ct'),
    {...Andon.defaults(),h:614,bed:220},{...Andon.defaults(),mode:'vase'}]){
  const scene=makeScene(p),{shots,pose}=sequence(scene);
  const n=shots.findIndex(s=>s.key==='tray');
  assert.deepEqual(shots.slice(n-2,n+5).map(s=>s.key),['short','pins','tray','railx','raily','led','posts']);
  assert.equal(shots.filter(s=>s.key==='tray').length,1);
  const tray=scene.tray,light=scene.parts.find(a=>a.name==='led');
  assert.ok(tray.under);
  const during=pose(shots[n].start+.5);
  assert.ok(during.z[shots[n].ids[0]]>0);
  for(const i of shots[n-1].ids)assert.equal(during.z[i],0);
  for(const i of shots[n+1].ids)assert.equal(during.z[i],null);
  const base=Math.min(...light.preview.vertices.map(v=>v[2]));
  assert.ok(Math.abs(base-tray.z-2.4)<1e-5);
  assert.ok(Math.abs(base+p.ledH-(p.reach+p.gap+p.s-3.2-scene.B+p.ledH))<1e-5);
  assert.ok((await liftKit60(p).text()).includes(assemblyURL(p)));
  verify(scene);
}
function verify(scene){
  const {parts}=scene,{pose,chapters,shots}=sequence(scene);
  for(const t of [0,duration])assert.ok(pose(t).lit===1&&pose(t).z.every(x=>x===0));
  for(const time of chapters)assert.ok(pose(time).z.some(x=>x!==null));
  for(let frame=0;frame<=duration*30;frame++){
    const {z,lit,target,az,el,w,focus,ratio}=pose(frame/30);
    assert.equal(z.length,parts.length);
    assert.ok([lit,...target,az,el,w,focus,ratio].every(Number.isFinite));
    assert.ok(z.every(x=>x===null||Number.isFinite(x)));
    assert.ok(lit>=0&&lit<=1&&w>0);
  }
  if(!scene.lift)return;
  const keys=shots.map(s=>s.key),shoe=keys.indexOf('shoes');
  assert.deepEqual(keys.slice(shoe-2,shoe+8),['short','pins','shoes','railx','raily','arms','socket','bulb','posts','shade']);
  assert.equal(shots[shoe].ids.length,4);
  assert.equal(shots[shoe+3].ids.length,1);
  for(const n of [1,2]){
    const s=shots[shoe+n];
    assert.equal(s.ids.length,2);
    const state=pose(s.start+.48*(s.stop-s.start));
    assert.equal(state.z[s.ids[0]],0);
    assert.equal(state.z[s.ids[1]],null);
  }
  for(const shot of shots){
    const state=pose(shot.stop-.001);
    for(const i of shot.ids)assert.equal(state.z[i],0);
  }
  const url=assemblyURL(scene.p);
  assert.equal(new URL(url).hash,'#'+scene.code);
  assert.ok(assemblyURL(scene.p,true).includes('&step=seat#'));
}
verify(led);
for(const code of ['JcKVRaXrtC4w2T7alFI','JcLVRQWF_i6Xp7m3lDP','JcKFfsf2hq-v2T7alld','JcLFf6fgP60Xp7m3l5a','JcLhs8fgP60Xp7m3lu0']){
  const p=Andon.readDesign(code),scene=makeScene(p);
  assert.equal(scene.count,53);assert.equal(scene.parts.length,55);
  assert.equal(scene.code,code);
  verify(scene);
  for(const a of scene.parts.filter(a=>a.asset60||a.preview))assert.ok(triangles(a).every(Number.isFinite));
  assert.ok((await liftKit60(p).text()).includes(assemblyURL(p)));
  if(p.w===160){
    const flat={...p,grain:false};
    for(const blob of [export3mf(flat),exportParts(flat)])assert.ok((await blob.text()).replaceAll('&amp;','&').includes(assemblyURL(flat)));
    const stack={...p,bed:220,h:600,lid:true};
    verify(makeScene(stack));
    let drawn=0;
    const draw=raster({width:220,height:180,clientHeight:360,getContext:()=>({
      createImageData:(width,height)=>({width,height,data:new Uint8ClampedArray(width*height*4)}),
      putImageData:img=>{assert.ok(img.data.filter((v,i)=>i%4===0&&v<65).length>10);drawn++}
    })},scene);
    for(const t of [0,13,20,24,39])draw(sequence(scene).pose(t),0,0,1);
    assert.equal(drawn,5);
  }
}
for(const code of ['AA1uN','M37VK87nTVvHoBK2tU','P14JclBQAy-M9F1.j0.k0.l0.m06N','S5JclBQUsKUeAhaM16M'])verify(makeScene(Andon.readDesign(code)));
for(const variant of [{mode:'vase',lid:true},{mount:'none',bore:0},{reach:0,mount:'e14',bore:29.5},{mount:'custom',bore:38}]){
  verify(makeScene({...Andon.defaults(),...variant}));
}
assert.throws(()=>makeScene({...Andon.defaults(),mount:'e27',bore:40.2,h:110}));
console.log('3D assembly passed · 45 s · LED, A60, custom, stacked, vase, flush, grilles and kit links');
