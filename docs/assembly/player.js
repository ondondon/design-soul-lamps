'use strict';
const ui={
  en:['3D assembly · drag to orbit, pinch to zoom','Previous step','Play','Pause','Replay','Next step','Timeline','Reset view','This viewer needs WebGL.','Print guide'],
  'zh-HK':['3D 組裝 · 拖曳旋轉，雙指縮放','上一步','播放','暫停','重播','下一步','時間軸','重設視角','此動畫需要 WebGL。','試印指南'],
  'zh-CN':['3D 组装 · 拖动旋转，双指缩放','上一步','播放','暂停','重播','下一步','时间轴','重置视角','此动画需要 WebGL。','试印指南'],
  'yue-HK':['3D 組裝 · 拖住轉，兩隻手指放大縮細','上一步','播放','暫停','重播','下一步','時間軸','重設視角','要用支援 WebGL 嘅瀏覽器先睇到。','點樣試印'],
  ja:['3D 組み立て · ドラッグで回転、ピンチで拡大縮小','前の手順','再生','一時停止','もう一度再生','次の手順','タイムライン','視点を戻す','表示には WebGL が必要です。','印刷ガイド'],
  ko:['3D 조립 · 드래그로 회전, 두 손가락으로 확대 및 축소','이전 단계','재생','일시 정지','다시 재생','다음 단계','타임라인','시점 초기화','WebGL을 지원하는 브라우저가 필요합니다.','출력 가이드'],
  es:['Montaje 3D · arrastra para girar y pellizca para acercar','Paso anterior','Reproducir','Pausa','Repetir','Paso siguiente','Línea de tiempo','Restablecer vista','Se necesita WebGL.','Guía de impresión'],
  fr:['Montage 3D · glisser pour tourner, pincer pour zoomer','Étape précédente','Lecture','Pause','Revoir','Étape suivante','Chronologie','Réinitialiser la vue','WebGL est nécessaire.','Guide d’impression'],
  de:['3D-Aufbau · Ziehen zum Drehen, zwei Finger zum Zoomen','Voriger Schritt','Abspielen','Pause','Wiederholen','Nächster Schritt','Zeitleiste','Ansicht zurücksetzen','WebGL wird benötigt.','Druckanleitung']
};
const param=new URLSearchParams(location.search).get('lang');
const lang=Object.hasOwn(ui,param)?param:'en',labels=ui[lang];
document.documentElement.lang=lang;
const $=s=>document.querySelector(s);
const canvas=$('#view'),slider=$('#time'),play=$('#play');
function label(el,n){el.setAttribute('aria-label',labels[n]);}
label(canvas,0);label($('#prev'),1);label($('#next'),5);label(slider,6);label($('#reset'),7);

const names=Andon.L(
  'Overview|Feet|Pins|X rails|Y rails|Lower posts|Four shoes|One-piece seat|Socket preview|Bulb preview|Guide posts|Shade|Grilles|Caps|Lid|Tray|LED|Seat|Edit',
  '全景|底腳|方榫|X 橫木|Y 橫木|短柱|四個腳座|一體四臂托|燈座示意|燈膽示意|滑槽柱|燈罩|格柵|柱頭|頂片|托板|燈盤|燈托|設計',
  '全景|底脚|方榫|X 横木|Y 横木|短柱|四个脚座|一体四臂托|灯座示意|灯泡示意|滑槽柱|灯罩|格栅|柱头|顶片|托板|灯盘|灯托|设计',
  '全体|脚|角ピン|横木 X|横木 Y|短柱|受け 4 個|一体型の腕|ソケット例|電球例|溝付き柱|シェード|格子|柱頭|天板|受け板|LED|受け|設計',
  '전체|발|핀|가로대 X|가로대 Y|짧은 기둥|받침 4개|일체형 팔|소켓 예시|전구 예시|홈 기둥|갓|격자|마개|덮개|받침판|LED|받침|설계',
  '全景|底腳|方榫|X 橫木|Y 橫木|短柱|四個腳座|一體四臂托|燈座示意|燈膽示意|滑槽長柱|燈罩|格柵|柱頭|頂片|托板|燈盤|睇燈托|設計',
  'Vista|Pies|Pasadores|Listones X|Listones Y|Postes bajos|Cuatro bases|Aro y brazos|Casquillo|Bombilla|Guías|Pantalla|Celosías|Tapas|Cubierta|Placa|LED|Soporte|Editar',
  'Vue|Pieds|Chevilles|Traverses X|Traverses Y|Montants bas|Quatre pieds|Anneau et bras|Douille|Ampoule|Glissières|Abat-jour|Grilles|Embouts|Couvercle|Plateau|LED|Support|Modifier',
  'Ansicht|Füße|Stifte|Leisten X|Leisten Y|Kurzpfosten|Vier Aufnahmen|Ring und Arme|Fassung|Birne|Nutpfosten|Schirm|Gitter|Kappen|Deckel|Platte|LED|Halter|Entwurf'
).split('|');
const labelsByStage=Object.fromEntries(['','feet','pins','railx','raily','short','shoes','arms','socket','bulb','posts','shade','grille','cap','lid','tray','led'].map((v,i)=>[v,names[i]]));
let scene,pose,chapters,stage,software=false;
function setup(){
  const code=location.hash.slice(1),p=code?Andon.readDesign(code):Andon.defaults();
  scene=makeScene(p);
  if(scene.tray?.under)labelsByStage.tray=Andon.lowLabel;
  const motion=sequence(scene);
  ({pose,chapters,stage}=motion);
  const entry=motion.shots?.find(s=>['shoes','tray'].includes(s.key))?.start??22;
  const jumpToSeat=new URLSearchParams(location.search).get('step')==='seat';
  if(jumpToSeat)t=entry;
  $('#detail').hidden=!scene.tray;
  $('#detail').textContent='↦ '+names[17];
  $('#detail').onclick=()=>{t=entry;playing=true;last=0;reset();icon()};
  $('#design').href=(location.protocol==='file:'?'https://ondondon.github.io/design-soul-lamps/':'../')+'?v=23&lang='+lang+'&view=build#'+scene.code;
  $('#design').textContent='‹ '+names[18];
  $('#size').textContent=p.w+' × '+p.d+' mm';
  document.title='Andon · '+(p.mount==='bambu'?'LED':p.mount.toUpperCase())+' · '+$('#size').textContent+' · Design Soul';
  for(const mount of ['bambu','e27','e14']){
    const link=$('#'+mount),lift=p.mode==='panels'&&p.reach;
    const bore=mount==='bambu'?p.ledD:mount==='e27'?(lift?40.2:40.5):(lift?28.2:29.5);
    const next=mount===p.mount?p:{...p,mount,bore,bulb:mount==='e14'?44:60};
    const error=Andon.validate(next);
    link.setAttribute('aria-current',String(mount===p.mount));
    link.setAttribute('aria-disabled',String(!!error));
    if(error)link.title=error;
    else if(mount===p.mount)link.href=location.href;
    else link.href='?v=23&lang='+lang+(jumpToSeat?'&step=seat':'')+'#'+Andon.designCode(next);
  }
  $('header').hidden=$('section').hidden=false;
}
window.addEventListener('hashchange',()=>location.reload());
let t=0,playing=!matchMedia('(prefers-reduced-motion: reduce)').matches;
let draw,frame=0,last=0,yaw=0,pitch=0,zoom=1;
function queue(){
  if(!frame&&draw&&!document.hidden)frame=requestAnimationFrame(update);
}
function icon(){
  const state=playing?3:t>=duration?4:2;
  label(play,state);
  $('#play path').setAttribute('d',{
    2:'M7 4v16l13-8z',3:'M6 5h4v14H6zm8 0h4v14h-4z',
    4:'M5 5v-3L0 7l5 5V8a7 7 0 1 1 0 8l-2 1a9.2 9.2 0 1 0 2-12'
  }[state]);
}
function update(now){
  frame=0;
  if(playing&&last)t=Math.min(duration,t+(now-last)/1000);
  last=now;
  if(t>=duration&&playing){playing=false;icon();}
  slider.value=t;
  const label=labelsByStage[stage(t)]||'';
  if($('#stage').textContent!==label)$('#stage').textContent=label;
  const stamp=String(Math.floor(t)).padStart(2,'0')+' / '+duration+' s';
  if($('#stamp').textContent!==stamp)$('#stamp').textContent=stamp;
  $('#seek').style.setProperty('--at',100*t/duration+'%');
  draw(pose(t),yaw,pitch,zoom);
  if(playing)queue();
}
function reset(){yaw=pitch=0;zoom=1;queue();}
function seek(time){
  playing=false;t=Math.max(0,Math.min(duration,time));last=0;icon();queue();
}
function toggle(){
  if(t>=duration){t=0;reset();}
  playing=!playing;last=0;icon();queue();
}
function jump(dir){
  seek(dir>0?chapters.find(s=>s>t+.04)??duration:[...chapters].reverse().find(s=>s<t-.25)??0);
  reset();
}
play.onclick=toggle;
$('#prev').onclick=()=>jump(-1);
$('#next').onclick=()=>jump(1);
$('#reset').onclick=reset;
slider.oninput=()=>seek(+slider.value);
slider.onkeydown=e=>{
  if(['ArrowRight','ArrowLeft'].includes(e.key)){
    e.preventDefault();seek(t+(e.key==='ArrowRight'?1:-1));
  }
};
document.addEventListener('keydown',e=>{
  if(e.defaultPrevented||e.ctrlKey||e.metaKey||e.altKey)return;
  if(e.key===' '&&e.target.tagName!=='BUTTON'){e.preventDefault();toggle();}
  if(e.key==='ArrowLeft'||e.key==='ArrowRight')jump(e.key==='ArrowRight'?1:-1);
  if(e.key==='Escape')reset();
});
function magnify(f){zoom=Math.min(4,Math.max(.55,zoom*f));queue();}
const pointers=new Map();
function distance(){
  const [a,b]=pointers.values();
  return Math.max(1,Math.hypot(a.x-b.x,a.y-b.y));
}
canvas.onpointerdown=e=>{
  if(e.button!==0)return;
  canvas.setPointerCapture(e.pointerId);
  pointers.set(e.pointerId,e);
};
canvas.onpointermove=e=>{
  const old=pointers.get(e.pointerId);
  if(!old)return;
  const d=pointers.size>1?distance():0;
  pointers.set(e.pointerId,e);
  if(d){magnify(distance()/d);return;}
  const el=pose(t).el;
  yaw-=(e.x-old.x)*.42;
  pitch=Math.max(2-el,Math.min(89.9-el,pitch+(e.y-old.y)*.34));
  queue();
};
canvas.onpointerup=canvas.onpointercancel=canvas.onlostpointercapture=e=>pointers.delete(e.pointerId);
canvas.addEventListener('wheel',e=>{
  e.preventDefault();
  magnify(Math.exp(-e.deltaY*(e.deltaMode ? .045 : .0015)));
},{passive:false});
canvas.ondblclick=reset;
document.addEventListener('visibilitychange',()=>{
  last=0;
  if(document.hidden){cancelAnimationFrame(frame);frame=0;}else queue();
});
function resize(){
  const w=canvas.clientWidth,h=canvas.clientHeight;
  const scale=Math.min(2,devicePixelRatio,Math.sqrt((software?600000:2200000)/(w*h)));
  canvas.width=Math.max(1,Math.round(w*scale));
  canvas.height=Math.max(1,Math.round(h*scale));
  queue();
}
function init(){
  try{
    if(!scene)setup();
    const gl=canvas.getContext('webgl',{alpha:false,antialias:true});
    software=!gl;
    draw=gl?renderer(gl,scene):raster(canvas,scene);
    canvas.dataset.renderer=gl?'webgl':'cpu';
    $('aside').hidden=true;$('nav').hidden=false;
    icon();resize();
  }catch(err){
    console.error(err);
    $('nav').hidden=true;$('aside').hidden=false;
    $('aside span').textContent=scene?labels[8]:String(err.message);$('aside a').textContent=labels[9];
    $('aside a').href=Andon.printGuideURL;
  }
}
window.addEventListener('resize',resize);
canvas.addEventListener('webglcontextlost',e=>{e.preventDefault();cancelAnimationFrame(frame);frame=last=0;draw=null;});
canvas.addEventListener('webglcontextrestored',init);
init();
