// Frozen link format: check defaults, old links and both visible and inactive
// settings so switching shade modes after opening a link preserves the design.
import {readFileSync} from 'node:fs';
import assert from 'node:assert/strict';
const engine=readFileSync(new URL('../docs/index.html',import.meta.url),'utf8').split('<script id="geometry">')[1].split('</script>')[0];
const {defaults,bores,readDesign,designCode,designURL,shareChecksum,assembly,validate,shareLines,shareLattice,patterns}=
  Function(engine+';return {defaults,bores,readDesign,designCode,designURL,shareChecksum,assembly,validate,shareLines,shareLattice,patterns}')();
const legacy={...defaults(),pattern:'bamboo',reach:0,h:240,gap:66,s:9,t:1,wood:0,mount:'none',bore:0,
  front:{style:'none',tone:-1,spacing:1},side:{style:'none',tone:-1,spacing:1}};
const sample={...legacy,mode:'vase',lid:true,mount:'bambu',bore:bores.bambu,front:{...legacy.front,style:'corner'},side:{...legacy.side,style:'corner'}};
assert.equal(defaults().reach,12);
assert.equal(defaults().pattern,'plain');
assert.equal(designCode(defaults()),'JcJVRUsKUeAhaM1lA');
assert.deepEqual(readDesign('J8A1EI'),{...legacy,pattern:'plain',reach:8});
assert.deepEqual(readDesign('J8YJ'),{...legacy,reach:8});
assert.deepEqual(readDesign('AKc'),legacy);
assert.equal(designCode(legacy),'AKc');
const current=designURL(designCode(defaults()));
const edited=designURL(designCode(defaults()),'https://ondondon.github.io/design-soul-lamps/?lang=yue-HK&mode=vase&lid=1&v=old#AKc');
assert.ok(current.searchParams.has('v'));
assert.equal(current.searchParams.has('lang'),false);
assert.equal(edited.searchParams.get('v'),current.searchParams.get('v'));
assert.equal(edited.searchParams.get('lang'),'yue-HK');
assert.equal(edited.searchParams.has('mode')||edited.searchParams.has('lid'),false);
assert.deepEqual(readDesign(edited.hash.slice(1)),defaults());
assert.deepEqual(readDesign("AEk1uO"),sample);
for(const p of [defaults(),sample,{...defaults(),reach:0,mount:'e14',bore:29.5,bulb:44},
  {...sample,mode:'panels',h:235,gap:45,wood:2,t:1.3,bar:3.2,pattern:'diamond',fit:.25,side:{style:'twin',spacing:2,tone:3}}]){
  const code=designCode(p),copy=readDesign(code);
  assert.deepEqual(copy,p);
  assert.deepEqual(assembly(copy),assembly(p));
  console.log('Shared design #'+code);
}
let seed=20261214;
const roll=max=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return Math.floor(seed/2**32*max)};
const pick=options=>options[roll(options.length)];
const grille=()=>({style:pick(shareLattice),spacing:roll(3),tone:roll(6)-1});
let longest=0;
for(let i=0;i<5000;i++){
  const s=7+roll(10),h=95+roll(356),gap=4+roll(h-2*s-27),mount=pick(Object.keys(bores));
  const ledD=(570+roll(41))/10,ledH=(70+roll(131))/10;
  const bore=mount==='bambu'?ledD:mount==='none'?0:(80+roll(1921))/10;
  const maxBar=Math.min(4.8,Math.floor((h-2*s-gap)*5/9)/5);
  const p={...defaults(),reach:0,s,h,gap,mount,ledD,ledH,bore,w:90+roll(211),d:90+roll(211),
    t:(8+roll(13))/10,fit:(1+roll(8))/20,bar:(12+roll(Math.round(maxBar*10)-11))/10,
    wood:roll(5),lid:!!roll(2),mode:pick(['panels','vase']),line:pick(shareLines),
    vaseStyle:pick(['plain','flute']),front:grille(),side:grille(),
    pattern:pick(Object.keys(patterns)),density:pick(['open','normal','fine'])};
  if(mount==='e27'||mount==='e14')p.bulb=25+roll(116);
  const code=designCode(p),restored=readDesign(code);
  assert.deepEqual(restored,p);
  assert.equal(validate(restored),validate(p));
  assert.equal(designCode(restored),code);
  assert.match(code,/^A[0-9a-zA-Z_-]+$/);
  longest=Math.max(longest,code.length);
}
console.log('5000 link round trips passed. Longest code '+longest+' characters.');
const token=designCode(sample);
for(let i=0;i<token.length;i++)assert.throws(()=>readDesign(token.slice(0,i)+(token[i]==='g'?'h':'g')+token.slice(i+1)));
for(const bad of ['','A','A%','A'+('9'.repeat(30)),token.slice(0,-1),'#bambu','A0'+shareChecksum('A0'),'A'+'Z'.repeat(21)+shareChecksum('A'+'Z'.repeat(21))])assert.throws(()=>readDesign(bad));
