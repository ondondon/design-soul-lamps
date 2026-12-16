// Compare every animated cutout with the printable shape in the designer.
// Regenerate the inline patterns and soundtrack with --refresh after edits.
import {readFileSync,writeFileSync} from 'node:fs';
import assert from 'node:assert/strict';
const file=path=>new URL('../docs/'+path,import.meta.url);
const main=readFileSync(file('index.html'),'utf8');
const geo=main.split('<script id="geometry">')[1].split('</script>')[0];
const m=Function(geo+';return {defaults,grillePart,chapters}')();
const p=m.defaults();
const all=['asanoha','corner','slats','offset','bands','twin','well','shoji','seigaiha','hanami','sakura','asanoha','kitsune',...m.chapters];
const data=all.map((style,i)=>{
 p.front={style,spacing:[4,7].includes(i)?1:0,motif:i===11?2:0,tone:-1}
 const {w,h,rects,kumiko}=m.grillePart(p,0),words=[];
 if(w!==97.4||h!==215.9)throw Error('size');
 if(rects.length)return rects.map(([a,b,c,d])=>[a,h-d,c-a,d-b]);
 for(const ring of kumiko.holes){
  const pts=ring.map(([x,y])=>[Math.round(x*100),Math.round((h-y)*100)]);
  words.push(pts.length,...pts.flat());
 }
 return Buffer.from(Uint16Array.from(words).buffer).toString('base64')
});
const page=file('showcase/index.html'),source=readFileSync(page,'utf8');
const audio=readFileSync(file('showcase/woodlight.mp3'));
assert.ok(audio.length>400000);
// Keep the standalone film's millimetre profile and stroke rendering in sync.
const profile=geo.slice(geo.indexOf('function grainProfile('),geo.indexOf('// Replace a rectangular group'));
const brush=main.slice(main.indexOf('  function drawGrooves('),main.indexOf('  function paintPart('));
assert.ok(profile.length>1000&&brush.length>300);
const grain=geo.match(/const grainDepth=.*;/)[0]+'\n'+profile+brush.replace('drawGrooves(length','drawGrooves(ctx,length');
const fixed=source.replace(/\/\/ BEGIN GRAIN[\s\S]*?\/\/ END GRAIN/,'// BEGIN GRAIN\n'+grain+'// END GRAIN').replace(/^const patterns=.*;$/m,'const patterns='+JSON.stringify(data)+';')
 .replace(/atob\('[A-Za-z0-9+/=]{100000,}'\)/,"atob('"+audio.toString('base64')+"')");
if(process.argv.includes('--refresh'))writeFileSync(page,fixed);
else assert.ok(source===fixed,'Run node web/showcase-test.mjs --refresh');
assert.ok(main.includes('href="./showcase/?v=18"'));
const js=fixed.split('<script>')[1].split('</script>')[0];
Function(js);
assert.ok(js.includes(grain));
const {timeline,story,num,stops}=Function(js.slice(js.indexOf('const timeline='),js.indexOf('function type('))+';return {timeline,story,num,stops}')();
assert.deepEqual(timeline,[0,8,11.5,22,28,31.5,36,40]);
assert.deepEqual(story.map(i=>all[i]),m.chapters);
assert.equal(stops.length,all.length);
for(const [i,t] of stops.entries()){
 if(i===11)continue;
 assert.equal(num(t),i===0?1:i<8?2:i<11?3:5);
}
assert.equal(new Set(all.slice(0,11)).size,11);
assert.equal(timeline[6]-timeline[5],4.5);
console.log('Showcase passed · 11 wood patterns, 48 combinations, four V8 faces and embedded score');
// Decode the custom view's links with the actual designer, including the tightest tray.
const {transfer,dimensions,sequence,grilleLayout,kumiko}=Function(js.slice(js.indexOf('const PI='),js.indexOf('const $=id'))+';return {transfer,dimensions,sequence,grilleLayout,kumiko}')();
const {readDesign,validate,wallPart,designCode}=Function(geo+';return {readDesign,validate,wallPart,designCode}')();
for(const [t,a] of [[0,[120,120,256]],[2,[150,150,166]],[4,[210,108,145]],[6,[120,120,256]]])assert.deepEqual(sequence(t),a);
let count=0;
for(const style of ['none','asanoha','corner','slats','offset','bands','twin','well','shoji']){
 for(const w of [90,91,120,150,210,300])for(const d of [90,91,108,120,150,300])for(const h of [95,145,166,256,450]){
  const a=[w,d,h],code=transfer(a,style),p=readDesign(code),size=dimensions(a);
  assert.equal(validate(p),'');assert.equal(designCode(p),code);
  assert.equal(p.pattern,'plain');assert.equal(p.fit,.1);assert.equal(p.wood,0);
  assert.equal(p.mount,Math.min(w,d)===90?'none':'bambu');
  assert.deepEqual([p.w,p.d,p.h],a);
  assert.deepEqual([size.W,size.D,size.H],a.map(n=>n+p.reach*2));
  for(const [i,face] of [p.front,p.side].entries()){
   assert.equal(face.style,style);
   const panel=wallPart(p,i,1),x=i?size.pd:size.pw,y=size.ph;
   assert(Math.abs(panel.w-x)<1e-6&&Math.abs(panel.h-y)<1e-6);
   if(w===210&&d===108&&h===145&&style!=='none'){
    const print=m.grillePart(p,i);
    if(style==='asanoha')assert.deepEqual(kumiko(x,y,face,2.4).holes,print.kumiko.holes);
    else assert.deepEqual(grilleLayout(x,y,face,2.4),print.rects);
   }
  }
  count++;
 }
}
console.log('Plain shade, animated sizes and '+count+' design links passed');

// Compare noise, yarn strokes and rotations without loading a browser.
function fabricTrace(script,designer=false){
 const document={createElement(){
  const trace=[],ctx={
   createImageData:(w,h)=>({data:new Uint8ClampedArray(w*h*4)}),
   putImageData(img){trace.push(img.data)},
   translate(...a){trace.push(a)},rotate(a){trace.push(a)},
   fillRect(...a){trace.push([this.fillStyle,...a])},
   beginPath(){},moveTo(){},bezierCurveTo(){},stroke(){}
  };
  return {getContext:()=>ctx,trace};
 }};
 return Function('document',script+(designer?
   "makeTexture('wood');return makeTexture('linen').trace":"return linen.trace"))(document);
}
const actual=fabricTrace(js.slice(js.indexOf('const linen='),js.indexOf('const PI=')));
const expected=fabricTrace(main.slice(main.indexOf('let seed=53;'),main.indexOf('const tex={wood:')),true);
assert.equal(actual.length,805);
assert.deepEqual(actual,expected);
assert.ok(js.includes('ctx.drawImage(linen,0,0,97.4,215.9)'));
assert.ok(js.includes('block(x,y,41.8,11,11,top-41.8)'));
console.log('Aligned posts and matching shade texture passed');
