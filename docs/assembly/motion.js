// Times in seconds, offsets in mm above each part's final position.
const duration=45, chapters=[0,2,3.86,6.6,9.25,12.1,15.25,18.82,22,25,28.14,31.54,34.54,38.34,40.04];
const clamp=x=>Math.max(0,Math.min(1,x));
function ease(a,b,t){
  const x=clamp((t-a)/(b-a));
  return x*x*x*(10+x*(-15+6*x));
}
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
