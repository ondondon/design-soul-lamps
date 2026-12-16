// Times in seconds, offsets in mm above each part's final position.
const duration=45;
const clamp=x=>Math.max(0,Math.min(1,x));
function ease(a,b,t){
  const x=clamp((t-a)/(b-a));
  return clamp(x*x*x*(10+x*(-15+6*x)));
}
function sequence(scene){
  const {p,parts,W,D,H,B,x,y,tray,lift}=scene;
  const plan=Andon.levelsFor(p),shots=[],used=new Set();
  const span=Math.hypot(W,D),middle=p.reach+p.gap-Andon.joint.ledge+p.s-B;
  const intro=2.3,outro=4.5;
  function take(key,test,seconds,travel,view,stagger=0){
    const ids=[];
    parts.forEach((a,i)=>{
      if(!used.has(i)&&test(a)){used.add(i);ids.push(i)}
    });
    if(ids.length)shots.push({key,ids,seconds,travel,view,stagger});
  }
  function frame(level,tier,z){
    const at=a=>a.level===level&&(a.tier||0)===tier;
    take('pins',a=>at(a)&&a.name==='square-key',1.3,Math.max(32,B*2.6),['detail',z]);
    if(tray?.under&&tier===0&&level===1){
      take('tray',a=>!!a.under,3.85,48,['under',tray.z]);
    }
    if(lift&&tier===0&&level===1){
      take('shoes',a=>a.asset60==='shoe',2.65,42,['shoe',z],.42);
      // Front-right socket last, so the close-up shows the full insertion.
      const ids=shots.at(-1).ids;
      ids.sort((i,j)=>parts[i].turn-parts[j].turn);
    }
    for(const axis of ['x','y'])take('rail'+axis,a=>at(a)&&a.name==='beam-'+axis,
      level===1?2.05:1.7,B+48,['base',z],.52);
  }
  if(p.reach){
    take('feet',a=>a.name==='end-block'&&a.level===0,1,32,['base',8]);
    frame(0,0,p.reach+p.s-B);
    take('short',a=>a.name==='short-post',1.65,52,['base',middle/2+10]);
    frame(1,0,middle);
  }else take('feet',a=>a.name==='base',1,30,['base',0]);
  function insert(){
    if(!tray)return;
    const z=tray.z+tray.h;
    take(lift?'arms':'tray',a=>!!a.bore,lift?3.6:2.2,lift?67:plan.unit.h-p.gap+24,['tray',z]);
    if(tray.raised){
      // The socket is a pre-fitted scale reference, never a wiring step.
      take('socket',a=>a.name==='socket',1.4,0,['tray',z]);
      take('bulb',a=>a.name==='bulb',1.8,32,['bulb',z]);
    }
    if(tray.clip)take('led',a=>a.name==='led',2.3,26,['tray',z]);
  }
  if(lift||tray?.under)insert();
  for(let i=0;i<plan.count;i++){
    const tier=a=>(a.tier||0)===i,z=p.reach+p.s+p.gap+i*plan.stride;
    const height=plan.unit.h-2*p.s-p.gap;
    const view=['tier',z,height];
    take('posts',a=>tier(a)&&['guide-post','post'].includes(a.name),2.45,Math.max(42,height*.47),view,.29);
    take('shade',a=>tier(a)&&(a.wall||a.vase),3.9,height+B+15,view,.56);
    if(!lift&&!tray?.under&&!i)insert();
    take('grille',a=>tier(a)&&a.rects,3.6,height+B+15,view,.56);
    // Slide the rear and side panels first to leave a clear front view.
    for(const s of shots)if(['shade','grille'].includes(s.key)){
      const order=a=>a.ux===-1?0:a.uy===-1?1:a.uy===1?2:3;
      s.ids.sort((a,b)=>order(parts[a])-order(parts[b]));
    }
    if(p.reach){
      if(i+1<plan.count)frame(1,i+1,z+height);
      else frame(2,i,z+height);
    }
  }
  take('cap',a=>a.name==='end-block'||a.name==='crown',1.4,36,['base',H-B]);
  take('lid',a=>a.lid,1.7,42,['base',H]);
  if(used.size!==parts.length)throw Error('Unscheduled assembly part');
  const total=shots.reduce((n,s)=>n+s.seconds,0);
  const factor=(duration-intro-outro)/total;
  let clock=intro;
  const chapters=[0];
  for(const s of shots){
    chapters.push(clock);s.start=clock;clock+=s.seconds*factor;s.stop=clock;
  }
  chapters.push(clock);
  function current(t){return shots.find(s=>s.start<=t&&t<s.stop)}
  function pose(time){
    const s=current(time),z=Array(parts.length).fill(null);
    const lit=time<intro?1:ease(clock,clock+1.6,time);
    function cam(target,az,el,width,height){
      const w=Math.max(35,width)*1.1;
      return {target,az,el,w,focus:7,ratio:Math.max(.6,height*1.15/w),z,lit};
    }
    if(!s){
      z.fill(0);
      const k=time<intro?time/intro:(time-clock)/outro;
      return cam([0,0,H*.5],time<intro?28+13*k:52-33*k,14-5*k,span,H+span*.3);
    }
    const progress=(time-s.start)/(s.stop-s.start),k=ease(0,1,progress);
    for(const shot of shots){
      if(shot.start>time)break;
      shot.ids.forEach((id,n)=>{
        const start=shot.stagger*n/Math.max(1,shot.ids.length-1);
        z[id]=shot!==s?0:progress<start?null:shot.travel*(1-ease(start,start+.88-shot.stagger,progress));
      });
    }
    const [type,h,height]=s.view;
    if(type==='detail')return cam([x,-y,h+B*.9],43-14*k,39,Math.max(70,B*5),75);
    if(type==='shoe'){
      const u=ease(.05,.44,progress);
      return cam([(x-8)*u,(-y+8)*u,h+10],37-9*k,55-14*k,span*(1-u)+76*u,span*(1-u)+73*u);
    }
    if(type==='under'){
      const u=ease(.17,.57,progress),rise=z[s.ids[0]];
      return cam([x*u,-y*u,h+rise+4],35-12*k,56-19*k,
        span*(1-u)+Math.max(56,B*3.5)*u,span*(1-u)+56*u);
    }
    if(type==='tray'){
      if(tray.under)return cam([0,0,h+5],32-20*k,58-22*k,110,100);
      if(s.key==='arms'){
        const u=ease(.36,.72,progress),corner=parts.find(a=>a.turn===3&&a.asset60==='shoe');
        return cam([corner.x*u,corner.y*u,(h+24)*(1-u)+(corner.z+10)*u],35-22*k,35+16*k,
          span*(1-u)+66*u,Math.max(162,span*.67)*(1-u)+62*u);
      }
      if(!lift){
        const moving=s.key==='tray'?z[s.ids[0]]:0;
        return cam([0,0,h+moving],27-10*k,76+11*k,span,span);
      }
      return cam([0,0,h+4],32-18*k,34,Math.max(128,span*.69),132);
    }
    if(type==='bulb')return cam([0,0,h+30],15+26*k,lift?18:85,span,Math.max(136+(p.bulb??60),span*.85));
    if(type==='tier'){
      const u=ease(.06,.92,progress);
      return cam([0,0,h+height*(.78-.28*u)],38-15*k,18-6*k,span,height*1.36+span*.32);
    }
    return cam([0,0,h+15],s.key==='raily'?35-10*k:29+6*k,43,span,Math.max(114,span*.78,Math.min(h,middle)+60));
  }
  return {pose,chapters,shots,stage:t=>current(t)?.key||''};
}
