// Design Soul Lamps • MIT. Sculta 0.4.6 is GPL-3.0-or-later (see sculta/README.md).
import {loadSculta} from './sculta/lib/edge.mjs';

// Mechanical solids in the same Z-up mm coordinates used by the designer.
// Round before emitting Sculta-Pipe so coplanar features have identical coordinates.
const n=v=>{
  if(!Number.isFinite(v))throw Error('Invalid dimension');
  return Number(v.toFixed(6));
};
const tuple=(...v)=>'('+v.map(n).join(',')+')';
const box=(w,d,h,x=0,y=0,z=0)=>'box('+[w,d,h].map(n).join(',')+',at='+tuple(x,y,z+h/2)+')';
const move=(...v)=>' | move'+tuple(...v);
const cut=b=>' | cut('+b+')';
const add=b=>' | add('+b+')';

function frame(a,j){
  const {w,d,h:s,fit}=a, crown=a.name==='crown';
  const rail=s+j.skirt+(crown?1.5:0), side=s+2*fit;
  const x=(w-s)/2-j.setback,y=(d-s)/2-j.setback;
  const holes=[[-x,-y],[x,-y],[x,y],[-x,y]].map(([u,v])=>tuple(u,v,s-j.seat/2+.5));
  return box(w,d,s)+cut(box(w-2*rail,d-2*rail,s+2,0,0,-1))+
    ' | cut(box('+[side,side,j.seat+1].map(n).join(',')+'),at=['+holes.join(',')+'])'+
    (crown?' | rot(180,0,0)'+move(0,0,a.z+s):'');
}
function post(a,j){
  const s=a.w, k=j.seat+a.gap, end=a.h+j.seat;
  const {width,stop,tracks}=a.channels;
  const profile=[[0,0],[width,0]];
  for(const [lo,hi] of tracks)profile.push([width,lo],[stop,lo],[stop,hi],[width,hi]);
  profile.push([width,width]);
  for(const [lo,hi] of tracks.slice().reverse())profile.push([hi,width],[hi,stop],[lo,stop],[lo,width]);
  profile.push([0,width]);
  const rail='extrude2d(['+profile.map(v=>tuple(...v)).join(',')+'],'+n(k-1)+','+n(end)+')';
  return box(s,s,end+j.seat,s/2,s/2)+add(box(s+7,s+7,j.ledge,(s+7)/2,(s+7)/2,k-j.ledge))+
    add(rail)+move(-s/2,-s/2,0)+
    ' | rot(0,0,'+n(a.turn*90)+')'+move(a.x,a.y,a.z-j.seat);
}
function tray(a){
  const {w,d,h}=a;
  const floor=-1;
  if(a.corners)return 'load("tray.stl")';
  return box(w,d,h)+cut('cyl('+n(a.bore/2)+','+n(h-floor+1)+',segs=128,z0='+n(floor)+')')+move(0,0,a.z);
}
export function program(parts,j,coupon){
  if(coupon){
    const {h:s,fit}=parts[0],b=s+4,side=s+2*fit;
    return {socket:box(b,b,s)+cut(box(side,side,j.seat+1,0,0,s-j.seat))+move(b/2,b/2,0),
      stub:box(22,s,s,11,s/2)};
  }
  const solids={};
  if(parts[0].jointPart){
    for(const a of parts.filter(a=>a.jointPart)){
      if(a.asset60){solids[a.cadId]='load("'+a.cadId+'.stl")';continue}
      let shape='';
      for(const [x,y,z,u,v,w,remove] of a.boxes){
        const block=box(u-x,v-y,w-z,(x+u)/2,(y+v)/2,z);
        shape+=!shape?block:remove?cut(block):add(block);
      }
      const rotation={'1,2,3':[0,0,0],'2,1,-3':[180,0,90],'1,-2,-3':[180,0,0],
        '2,3,1':[0,-90,-90],'-3,2,1':[0,-90,0],'-2,-3,1':[0,-90,90],'3,-2,1':[0,-90,180]};
      const r=rotation[a.axes.join(',')];
      solids[a.cadId]=shape+' | rot('+r.join(',')+')'+move(...a.origin);
    }
  }else{
    solids.base=frame(parts[0],j);
    solids.crown=frame(parts[1],j);
    for(const a of parts.slice(2,6))solids['post'+a.turn]=post(a,j);
  }
  const last=parts.at(-1);
  for(const a of parts.filter(a=>a.asset60&&!a.jointPart))solids[a.cadId]='load("'+a.cadId+'.stl")';
  if(last.bore&&!last.asset60)solids.tray=tray(last);
  return solids;
}
export async function generate({parts,j,mode,asset,extras={}},wasm){
  const engine=await loadSculta(wasm), session=engine.createSession();
  try{
    const solids=program(parts,j,mode==='coupon');
    const source='units("mm")\n'+Object.entries(solids).map(([name,expr])=>name+' = '+expr).join('\n')+'\n';
    for(const [name,bytes] of Object.entries(extras))session.insertAsset(name,bytes);
    if(asset)session.insertAsset("tray.stl",asset);
    const obs=session.eval(source,{strict:true});
    if(!obs.ok)throw Error(obs.text);
    const files={};
    for(const name of Object.keys(solids)){
      const info=obs.parts[name];
      if(!info?.watertight||!info.consistent_winding||info.components!==1||!(info.signed_volume>0)||info.degenerate_faces)
        throw Error('Invalid solid '+name);
      if(mode!=='cad')files[name]=session.exportBytes('stl',{part:name});
    }
    if(mode==='cad'){
      files['frame.step']=session.exportSceneBytes('step');
      files['frame.svg']=session.exportSceneSvg();
      files['frame.pipe']=source;
      Object.assign(files,extras);
      if(asset)files['tray.stl']=asset;
      if(parts[0].jointPart){
        files['checks.json']=JSON.stringify({units:'mm',engine:'sculta-3d@0.4.6',
          designedSideGap:parts[0].fit,parts:parts.filter(a=>a.jointPart||a.asset60).map(a=>[a.cadId,a.name]),solids:obs.parts},null,2);
        return files;
      }
      // A short post end floats 1 mm above the socket floor. This isolates
      // lateral clearance from the intentional seated contact in the assembly.
      const {w:s,x,y,z,fit}=parts[2];
      // A smaller gauge measures interference without requesting an unsigned
      // clearance between overlapping solids. Remove the gauge offset below.
      const inset=fit<=0?.5:0;
      const query='gauge = '+box(s-2*inset,s-2*inset,j.seat-1,x,y,z-j.seat+1)+'\nclearance(base,gauge)';
      const result=session.eval(query,{strict:true});
      const distance=result.text.match(/min_dist=([0-9.]+)/);
      if(!result.ok||!distance||Math.abs(+distance[1]-inset-fit)>.001)throw Error('Socket gap check failed: '+result.text);
      files['checks.json']=JSON.stringify({units:'mm',engine:'sculta-3d@0.4.6',
        gaugeInset:inset,socketSideGap:n(+distance[1]-inset),test:query,solids:obs.parts},null,2);
    }
    return files;
  }finally{session.free()}
}
if(typeof WorkerGlobalScope!=='undefined' && self instanceof WorkerGlobalScope){
  self.onmessage=async ({data})=>{
    try{self.postMessage({files:await generate(data)})}
    catch(err){self.postMessage({error:String(err)})}
  };
}
