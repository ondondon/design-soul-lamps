// Hardware is illustrative and is never added to the print model.
function turned(name,rings,base){
  const vertices=[],faces=[],n=64;
  for(const [radius,h] of rings){
    const k=vertices.length;
    for(let i=0;i<n;i++){
      const a=i*2*Math.PI/n;
      vertices.push([radius*Math.cos(a),radius*Math.sin(a),base+h]);
      const j=k+i,l=k+(i+1)%n;
      if(k)faces.push([j-n,l-n,l],[j-n,l,j]);
    }
  }
  const last=vertices.length-n;
  for(let i=1;i<n-1;i++)faces.push([0,i+1,i],[last,last+i,last+i+1]);
  return {name,preview:{vertices,faces}};
}
function hardware(p,seat){
  if(!seat)return [];
  const z=seat.z+seat.h;
  if(seat.clip){
    const r=p.bore/2,h=p.ledH;
    return [turned('led',[[r-.5,0],[r,.5],[r,h-.6],[r-.6,h-.1],[r-2,h-.1],[r-2.4,h-.4],
      [r-2.8,h-.4],[r-3.2,h]],seat.z+Andon.joint.plate)];
  }
  if(!seat.raised)return [];
  const small=p.mount==='e14',r=small?14:20,R=small?22:28,plate=seat.asset60?2.4:3;
  const h=p.bulb??(small?44:60),b=small?17.5:25;
  const profile=[[r*.48,-28.55],[r*.55,-26.55],[r-1,-20],[r-1,-13],[r,-12],
    [r,-plate-4.55],[R-.8,-plate-4.55],[R,-plate-3.75],[R,-plate-.5],[R-.6,-plate],
    [r,-plate],[r,0],[R-.6,0],[R,.6],[R,4],[R-.8,4.55],[r-.7,4.55]];
  for(let i=6;i<23;i+=2)profile.push([r-.7,i],[r,i+.5],[r-.7,i+1.2]);
  profile.push([r-.7,25],[r-1.2,25.45]);
  const bulb=[[b*.4,0],[b*.43,h*.13],[b*.54,h*.24],[b*.8,h*.4]];
  for(let i=-4;i<=12;i++){
    const a=i*Math.PI/25;
    bulb.push([b*Math.cos(a),h*(.65+.35*Math.sin(a))]);
  }
  bulb.push([.5,h]);
  return [turned('socket',profile,z),turned('bulb',bulb,z+25.45)];
}
function makeScene(p){
  const error=Andon.validate(p);
  if(error)throw Error(error);
  const parts=Andon.assembly(p),count=parts.length;
  const tray=parts.find(a=>a.bore);
  parts.push(...hardware(p,tray));
  const B=Andon.channels(p).width;
  const W=p.w+2*p.reach,D=p.d+2*p.reach,H=Andon.overallHeight(p);
  const x=(p.w-B)/2-Andon.joint.setback,y=(p.d-B)/2-Andon.joint.setback;
  return {p,parts,count,tray,B,W,D,H,x,y,code:Andon.designCode(p),lift:Andon.a60(p)};
}
// Material IDs are independent of array indices, even for taller or bare frames.
function material(a){
  if(a.wall||a.vase||a.lid)return a.uy?41:40;
  if(a.bore)return 48;
  if(a.name==='a60-shoe')return 50;
  if(a.name==='square-key')return 16;
  if(a.name==='led')return 49;
  if(a.name==='socket')return 51;
  if(a.name==='bulb')return 52;
  if(a.rects)return a.uy?45:44;
  if(a.name.startsWith('beam'))return a.name==='beam-y'?1:0;
  return 12;
}
function tint(a,p){
  const hex=Andon.woods[a.tone??p.wood][1];
  return [1,3,5].map(k=>parseInt(hex.slice(k,k+2),16)/255);
}
// Stream one piece at a time. No 16-bit coordinates, global triangle arrays
// or rounding of thin features. Grille outlines stay identical to the STL.
function triangles(a){
  const {vertices,faces}=a.preview||Andon.mesh(a);
  const data=new Float32Array(faces.length*18);
  let at=0;
  for(const f of faces){
    const A=vertices[f[0]],B=vertices[f[1]],C=vertices[f[2]];
    const x=B[0]-A[0],y=B[1]-A[1],z=B[2]-A[2],u=C[0]-A[0],v=C[1]-A[1],w=C[2]-A[2];
    const i=y*w-z*v,j=z*u-x*w,k=x*v-y*u,len=Math.hypot(i,j,k);
    if(!len)continue;
    for(const q of [A,B,C]){
      data[at++]=q[0];data[at++]=q[1];data[at++]=q[2];
      data[at++]=i/len;data[at++]=j/len;data[at++]=k/len;
    }
  }
  return data.subarray(0,at);
}
