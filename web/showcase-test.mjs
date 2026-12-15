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
const fixed=source.replace(/^const patterns=.*;$/m,'const patterns='+JSON.stringify(data)+';')
 .replace(/atob\('[A-Za-z0-9+/=]{100000,}'\)/,"atob('"+audio.toString('base64')+"')");
if(process.argv.includes('--refresh'))writeFileSync(page,fixed);
else assert.ok(source===fixed,'Run node web/showcase-test.mjs --refresh');
assert.ok(main.includes('href="./showcase/?v=15"'));
const js=fixed.split('<script>')[1].split('</script>')[0];
Function(js);
const {timeline,story,num,stops}=Function(js.slice(js.indexOf('const timeline='),js.indexOf('function type('))+';return {timeline,story,num,stops}')();
assert.deepEqual(timeline,[0,3.5,14,20,23.5,28,32]);
assert.deepEqual(story.map(i=>all[i]),m.chapters);
assert.equal(stops.length,all.length);
for(const [i,t] of stops.entries()){
 if(i===11)continue;
 assert.equal(num(t),i===0?0:i<8?1:i<11?2:4);
}
assert.equal(new Set(all.slice(0,11)).size,11);
assert.equal(timeline[5]-timeline[4],4.5);
console.log('Showcase passed · 11 wood patterns, 48 combinations, four V8 faces and embedded score');
