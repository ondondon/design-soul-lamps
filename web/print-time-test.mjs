// Run the embedded estimator and the summary renderer without a browser.
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const src=readFileSync(new URL('../docs/index.html',import.meta.url),'utf8');
const [geo,ui]=Array.from(src.matchAll(/<script[^>]*>([\s\S]*?)<\/script>/g),m=>m[1]);
const js=ui.slice(ui.indexOf('function grilleSeconds('),ui.indexOf('function buildInfo('));
const element=()=>({children:[],style:{setProperty(k,v){assert.ok(!v.includes('NaN'))}},setAttribute(){},
  append(...nodes){this.children.push(...nodes)},replaceChildren(){this.children=[]}});
const dom=Object.fromEntries(['#printTime','#timeGroups','#timeTitle','#timeTotal','#timeNote'].map(id=>[id,element()]));
const api=Function('location','document','$',geo+'\nlet p=defaults();\n'+js+
  ';return {p,LANGS,assembly,printList,validate,readDesign,printEstimate,showPrintTime,printDuration,storyDesign,latticeStyles}');
const model=lang=>api({search:'?lang='+lang},{createElement:element},id=>dom[id]);
const m=model('yue-HK'),base=m.p;
const calc=p=>{
  assert.equal(m.validate(p),'');
  const rows=m.printList(m.assembly(p)),e=m.printEstimate(p,rows);
  assert.equal(rows.length,e.seconds.length);
  assert.ok(e.seconds.every(v=>Number.isFinite(v)&&v>0));
  assert.ok(Math.abs(e.seconds.reduce((s,n)=>s+n,0)-e.total)<1e-5);
  return e;
};
const ref=calc(base),near=(x,y)=>assert.ok(Math.abs(x/y-1)<.05,x+' vs '+y);
near(ref.total,26403+14855+2*4840+2*3585);
near(ref.groups[0]+ref.groups[3],26403+14855);
for(const [density,seconds] of Object.entries({open:4881,normal:6674,fine:8165})){
  near(calc({...base,pattern:'weave',density}).groups[1],4*seconds);
}
near(ref.groups[1],9680);near(ref.groups[2],7170);
const none={style:'none',tone:-1,spacing:0};
const bare=calc({...base,front:none,side:none});
assert.equal(bare.groups[2],0);
assert.equal(bare.total+ref.groups[2],ref.total);
assert.equal(calc({...base,mount:'none',bore:0}).groups[3],0);
assert.ok(calc({...base,w:195,d:170}).total>ref.total);
assert.ok(calc({...base,h:860,bed:220}).total>2*ref.total);
assert.ok(calc({...base,t:1.4}).groups[1]>ref.groups[1]);
assert.ok(calc({...base,lid:true}).total>ref.total);
assert.ok(calc({...base,grain:false}).total<ref.total);
assert.ok(calc({...base,pattern:'diamond'}).groups[1]>ref.groups[1]);
assert.equal(calc({...base,wood:4}).total,ref.total);
near(calc({...base,mode:'vase'}).groups[1],5466);
near(calc({...base,mode:'vase',vaseStyle:'flute',h:155}).groups[1],2923);
for(const [mount,bore] of [['e27',40.2],['e14',28.2]]){
  near(calc({...base,mount,bore}).groups[3],6400);
}
for(const code of ['AA1uN','K8759mz','JcJFfaNkI2uhaM1Ct','M37VK87nTVvHoBK2tU','P14JclBQAy-M9F1.j0.k0.l0.m06N'])calc(m.readDesign(code));
for(const style of Object.keys(m.latticeStyles))calc({...base,front:{...base.front,style}});
for(const edits of [{mount:'custom',bore:35},{mount:'e14',bore:29.5},{mount:'e27',bore:40.5},{mode:'vase',lid:true}]){
  calc({...base,...edits,reach:0});
}
const names=new Set();
for(const lang of m.LANGS){
  const g=model(lang);
  g.showPrintTime(g.printList(g.assembly(g.p)));
  assert.equal(dom['#timeGroups'].children.length,4);
  assert.equal(dom['#printTime'].hidden,false);
  assert.ok(dom['#timeTotal'].textContent.includes('16'));
  assert.ok(dom['#timeNote'].textContent.includes('PLA'));
  names.add(dom['#timeTitle'].textContent);
  assert.doesNotMatch(g.printDuration(60),/ 0 /);
  g.showPrintTime([]);
  assert.equal(dom['#printTime'].hidden,true);
  assert.equal(dom['#timeTotal'].textContent,'');
  assert.equal(dom['#timeGroups'].children.length,0);
}
assert.ok(names.has('預計打印時間')&&names.size>=8);
console.log('Print time passed · grouped plate references, frame and shade variants, all grilles, 9 locales');
