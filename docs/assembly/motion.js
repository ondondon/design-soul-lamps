// Times in seconds, offsets in mm above each part's final position.
const duration=45, ledChapters=[0,2,3.86,6.6,9.25,12.1,15.25,18.82,22,25,28.14,31.54,34.54,38.34,40.04];
const clamp=x=>Math.max(0,Math.min(1,x));
function ease(a,b,t){
  const x=clamp((t-a)/(b-a));
  return clamp(x*x*x*(10+x*(-15+6*x)));
}
function ledSequence(){
const travel=[];
for(let i=0;i<4;i++){
  const b=12+7*i;
  travel[b]=[1.6,1.95,55];
  travel[b+4]=[2.45,3.72,68];
  travel[b+2]=[6.6,7.96,384];
  travel[b+5]=[8.05,9.17,367];
  travel[b+3]=[12.24+.13*i,14.65+.13*i,405];
  travel[b+6]=[28.5,29.85,88];
  travel[b+1]=[32.30,33.58,195];
  const side=[2,3,1,0][i];
  travel[40+side]=[15.25+.88*i,17.47+.88*i,390];
  travel[44+side]=[23.62+.82*i,25.91+.82*i,396];
}
for(let j of [0,2]){
  travel[j]=[3.86,5.17,108];
  travel[j+1]=[5.15,6.36,108];
  travel[4+j]=[9.25,10.62,342];
  travel[5+j]=[10.66,11.97,338];
  travel[8+j]=[29.88,31.1,109];
  travel[9+j]=[31.06,32.14,109];
}
travel[48]=[21.02,22.38,286];
travel[49]=[22.47,23.47,276];

function pose(clock){
  let t=clock+1e-9; // Keep exact chapter boundaries after decimal offsets.
  // Slow the two groove insertions down, keeping the same trajectories.
  function detail(mark){
    if(t<mark)return false;
    if(t>=mark+1.8){ t-=1.52; return false; }
    t=mark+(t-mark)*.28/1.8;
    return true;
  }
  const inner=detail(18.82),disc=clock>=22&&clock<25;
  if(clock>=25)t-=3;
  const outer=detail(27.02);
  const lit=t<2?1:ease(34.36,35.75,t);
  const z=travel.map(([a,b,h])=>t<2?0:t<a?null:h*(1-ease(a,b,t)));
  const cam=(x,y,h,az,el,w,focus,ratio=1.62)=>({z,lit,target:[x,y,h],az,el,w,focus,ratio});
  const fraction=(a,b)=>clamp((t-a)/(b-a));
  if(inner||outer){
    const k=fraction(inner?18.82:27.02,inner?19.1:27.3);
    return cam(51,-51,263,inner?-38+14*k:-40+13*k,inner?38:35,44+3*k,8,1.1);
  }
  if(disc){
    const u=clock-22;
    z.fill(null,0,48);
    z[48]=-45;
    z[49]=-45+140*(1-ease(.32,2.1,u))+7*(1-ease(2,2.6,u));
    return cam(0,0,15,26+u*10,31-3*u,149-u*4,6,1.17);
  }
  if(t<2)return cam(0,0,141,26+6*t,12,258-6*t,6,1.46);
  if(t<6.6){
    const k=fraction(2,6.6);
    return cam(54.7,-54.7,22,32+k*28,42+k*4,55+5*k,6,1.23);
  }
  if(t<12.1){
    const k=fraction(6.6,12.1);
    return cam(0,0,34+11*k,48-k*25,49-14*k,232-9*k,7,1.16);
  }
  if(t<15.25){
    const k=ease(12.1,15.2,t);
    return cam(0,0,156-14*k,24+11*k,17-5*k,252-15*k,7);
  }
  if(t<20.48){
    const k=fraction(15.25,20.48);
    return cam(0,0,168-15*k,44-27*k,20-8*k,234-5*k,8);
  }
  if(t<23.62){
    const k=ease(20.48,23.39,t);
    z[48]=z[49]=282*(1-ease(21.03,23.35,t));
    return cam(0,0,274-206*k,28-24*k,22+66*k,205-34*k,6,1.32);
  }
  if(t<28.5){
    const k=fraction(23.62,28.5);
    return cam(0,0,163-17*k,13+k*30,16-5*k,233-6*k,8);
  }
  if(t<32.30){
    const k=fraction(28.5,32.3);
    return cam(54.7,-54.7,265,54-30*k,34+5*k,65-7*k,6,1.23);
  }
  if(t<34){
    const k=fraction(32.3,34);
    return cam(0,0,224-36*k,27+k*12,30-10*k,230+10*k,6,1.4);
  }
  const k=fraction(34,39);
  return cam(0,0,139,53-36*k,15-6*k,241+12*k,6,1.53);
}

const names=['','feet','railx','short','railx','posts','shade','shade','led','tray','grille','grille','pins','cap',''];
return {pose,chapters:ledChapters,stage:t=>names[ledChapters.findLastIndex(start=>t>=start)]};
}
// Schedule by function and tier, never by a fixed part count. The original
// LED close-ups remain available only for their exact reference geometry.
function sequence(scene){
  if(scene.code==='JcJVRUsKUeAhaM1lA')return ledSequence();
  const {p,parts,W,D,H,B,x,y,tray,lift}=scene;
  const plan=Andon.levelsFor(p),shots=[],used=new Set();
  const span=Math.hypot(W,D),middle=p.reach+p.gap-7.2;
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
    frame(0,0,p.reach-4);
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
  if(lift)insert();
  for(let i=0;i<plan.count;i++){
    const tier=a=>(a.tier||0)===i,z=p.reach+p.s+p.gap+i*plan.stride;
    const height=plan.unit.h-2*p.s-p.gap;
    const view=['tier',z,height];
    take('posts',a=>tier(a)&&['guide-post','post'].includes(a.name),2.45,Math.max(42,height*.47),view,.29);
    take('shade',a=>tier(a)&&(a.wall||a.vase),3.9,height+B+15,view,.56);
    if(!lift&&!i)insert();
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
    if(type==='tray'){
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
