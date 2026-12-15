// Check the same strings used by the interface and the downloaded instructions.
import {readFileSync} from 'node:fs';
import assert from 'node:assert/strict';
const src=readFileSync(new URL('../docs/index.html',import.meta.url),'utf8');
const [geo,ui]=Array.from(src.matchAll(/<script[^>]*>([\s\S]*?)<\/script>/g),m=>m[1]);
Function(ui);
const get=Function('location','localStorage',geo+';return {LANGS,LANG,defaults,assembly,printList,assemblySteps,vaseNote,validate,exportParts,sampleZip,printGuideURL,guideZip,readDesign,designCode}');
const model=(lang,saved)=>get({search:lang?'?lang='+lang:''},{getItem:()=>saved});
const {LANGS}=model();
const options=src.split('<select id="lang"')[1].split('</select>')[0];
assert.deepEqual([...options.matchAll(/value="([^"]+)"/g)].map(m=>m[1]).sort(),[...LANGS].sort());
assert.equal(model().LANG,0);
assert.equal(model('unknown').LANG,0);
assert.equal(model('yue').LANG,LANGS.indexOf('yue-HK'));
// A previous visit in any language must not override the default of a new link.
for(const saved of LANGS){
  assert.equal(model(null,saved).LANG,0);
  assert.equal(model('en',saved).LANG,0);
  assert.equal(model('yue-HK',saved).LANG,LANGS.indexOf('yue-HK'));
}
const labels=JSON.parse(ui.split('const I18N=')[1].split(';\ndocument.documentElement.lang')[0]);
for(const [name,row] of Object.entries(labels)){
  assert.equal(row.length,LANGS.length-1,name);
  assert.ok(row.every(s=>s.trim()),name);
}
const notes=new Set();
const guideBase='https://github.com/ondondon/design-soul-lamps/blob/main/web/';
const read=name=>readFileSync(new URL(name,import.meta.url),'utf8');
const guideName=lang=>lang==='en'?'README.md':'README.'+lang+'.md';
assert.equal(model().printGuideURL,guideBase+'README.md');
assert.equal(model('unknown').printGuideURL,model().printGuideURL);
assert.equal(model('yue').printGuideURL,model('yue-HK').printGuideURL);
assert.ok(ui.includes("$('#printGuide').href=printGuideURL"));

for(const [i,lang] of LANGS.entries()){
  const m=model(lang,'de');
  assert.equal(m.LANG,i);
  const file=guideName(lang),guide=read(file);
  assert.equal(m.printGuideURL,guideBase+file);
  assert.ok(read('../'+file).includes('](web/'+file+')'));
  assert.ok(guide.includes('](../'+file+')'));
  for(const alt of LANGS)if(alt!==lang)assert.ok(guide.includes(']('+guideName(alt)+')'));
  assert.doesNotMatch(guide,/undefined|NaN|@\d/);
  const links=[...guide.matchAll(/\]\((https:\/\/ondondon\.github\.io\/design-soul-lamps\/[^)]+)\)/g)];
  assert.ok(links.length>=10);
  for(const [,href] of links){
    const url=new URL(href),code=url.hash.slice(1);
    assert.equal(url.searchParams.get('lang'),lang);
    if(/^[FAJKMSWP]/.test(code))assert.equal(m.designCode(m.readDesign(code)),code);
  }
  for(const row of m.printList(m.assembly(m.defaults()))){
    assert.ok(guide.includes('| '+row.label+' | `'+row.filename+'` | '+row.count+' |'),row.filename);
  }
  const checkGuide=zip=>{
    assert.equal(zip.split(guideBase).length,2);
    assert.ok(zip.includes(m.printGuideURL+'\n'));
  };
  checkGuide(await m.guideZip({'README.txt':'CAD'}).text());
  const p={...m.defaults(),mount:'e27',bore:40.5,lid:true,mode:'vase'};
  const note=m.vaseNote(p);
  assert.match(note,/0\.45 mm/);
  notes.add(note);
  assert.ok(m.validate({...p,h:180,bulb:140}).includes('mm'));
  for(const reach of [0,p.reach])for(const mode of ['vase','panels']){
    const design={...p,mode,reach};
    const parts=m.printList(m.assembly(design));
    assert.ok(parts.every(a=>a.label));
    const steps=m.assemblySteps(design);
    const text=[...steps,note,...parts.map(a=>a.label)].join(' ');
    assert.doesNotMatch(text,/undefined|NaN|@\d/);
    const zip=await m.exportParts(design,()=>new Uint8Array(0)).text();
    assert.ok(zip.includes(steps[0])&&zip.includes(steps.at(-1)));
    if(mode==='vase')assert.ok(zip.includes(note));
    const sample=await m.sampleZip(design).text();
    checkGuide(zip);checkGuide(sample);
    if(reach)assert.ok(sample.includes('square-key.stl'));
    if(mode==='vase')assert.ok(sample.includes(note));
  }
}
assert.equal(notes.size,LANGS.length);
console.log('Language and export checks passed for '+LANGS.join(', '));
