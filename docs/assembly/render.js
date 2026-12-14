// Shared buffer of flat-shaded triangles, one draw range per printable part + LED.
function unpack(data){
  const bytes=Uint8Array.from(atob(data),s=>s.charCodeAt(0));
  const buf=new DataView(bytes.buffer);
  let pos=0;
  function next(){const n=buf.getInt16(pos,true);pos+=2;return n;}
  const vertices=[],parts=[];
  while(pos<bytes.length){
    const n=next(),faces=next();
    const points=Array.from({length:n},()=>[next()/100,next()/100,next()/100]);
    parts.push([vertices.length/6,faces*3]);
    for(let i=0;i<faces;i++){
      const a=points[next()],b=points[next()],c=points[next()];
      const [x,y,z]=b.map((v,k)=>v-a[k]),[u,v,w]=c.map((s,k)=>s-a[k]);
      const normal=[y*w-z*v,z*u-x*w,x*v-y*u],len=Math.hypot(...normal);
      if(!len)throw Error('Degenerate face');
      for(const p of [a,b,c])vertices.push(...p,...normal.map(k=>k/len));
    }
  }
  return {vertices:new Float32Array(vertices),parts};
}

function renderer(gl){
  const {vertices,parts}=unpack(meshData);
  const buffer=gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER,buffer);
  gl.bufferData(gl.ARRAY_BUFFER,vertices,gl.STATIC_DRAW);
  const quad=gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER,quad);
  gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);
  const common=`
    precision highp float;
    uniform vec3 right,up,eye,target;
    uniform vec2 scale;
    uniform float focal,lift,part,lit,flex,shift;
    vec2 sun(vec3 p){return (p.xy+p.z*vec2(.74,.39)+vec2(146.,162.))/512.;}
  `;
  function program(v,f){
    const id=gl.createProgram();
    for(const [type,code] of [[gl.VERTEX_SHADER,v],[gl.FRAGMENT_SHADER,f]]){
      const s=gl.createShader(type);
      gl.shaderSource(s,common+code);
      gl.compileShader(s);
      if(!gl.getShaderParameter(s,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(s));
      gl.attachShader(id,s);
      gl.deleteShader(s);
    }
    gl.bindAttribLocation(id,0,'vertex');
    gl.bindAttribLocation(id,1,'normal');
    gl.linkProgram(id);
    if(!gl.getProgramParameter(id,gl.LINK_STATUS))throw Error(gl.getProgramInfoLog(id));
    const p={id};
    for(const key of ['right','up','eye','target','scale','focal','part','lift','lit','flex','shift'])
      p[key]=gl.getUniformLocation(id,key);
    return p;
  }
  const model=`
    attribute vec3 vertex,normal;
    varying vec3 world,local,N;
    void main(){
      local=vertex;
      if(part==48. && local.z>48.){
        float h=(local.z-48.)/8.55;
        local.xy+=normalize(local.xy)*flex*h*h;
      }
      world=local+vec3(0.,0.,lift);
      N=normal;
  `;
  // Record the highest surface along the key light using two colour channels.
  const cast=program(model+`
      gl_Position=vec4(sun(world)*2.-1.,1.-world.z/400.,1.);
    }`,`
    varying vec3 world;
    void main(){
      float h=world.z*.25;
      gl_FragColor=vec4(floor(h)/255.,fract(h),0.,1.);
    }`);
  const shadow=`
    uniform sampler2D atlas;
    float occlusion(vec3 p,float radius,float bias){
      vec2 uv=sun(p);
      if(min(uv.x,uv.y)<.02||max(uv.x,uv.y)>.98)return 0.;
      float shade=0.;
      for(int j=-1;j<=1;j++)for(int i=-1;i<=1;i++){
        vec2 st=uv+vec2(float(i)+float(j)*.35,float(j)-float(i)*.35)*radius/1024.;
        float h=dot(texture2D(atlas,st).rg,vec2(1020.,4.));
        shade+=smoothstep(bias,bias+1.5,h-p.z);
      }
      return shade/9.;
    }
    float grain(vec2 q){
      vec3 k=fract(vec3(q.xyx)*vec3(.1031,.1030,.0973));
      k+=dot(k,k.yxz+33.33);
      return fract((k.x+k.y)*k.z)-.5;
    }`;
  const ground=program(`
    attribute vec2 vertex;
    varying vec2 uv;
    void main(){uv=vertex;gl_Position=vec4(uv,.999,1.);}
    `,shadow+`
    varying vec2 uv;
    void main(){
      vec3 origin=target+eye*focal;
      vec3 ray=(right*uv.x/scale.x+up*(uv.y-shift)/scale.y)/focal-eye;
      float stripe=uv.y-.46*uv.x;
      float fade=1.-.13*uv.y-.065*uv.x+.083*(1.-smoothstep(.0,.75,abs(stripe-.16)))-.055*dot(uv,uv);
      vec3 c=mix(vec3(.87,.82,.74),vec3(.32,.236,.19),lit)*fade;
      c+=lit*vec3(.3,.182,.064)*exp(-2.4*dot(uv,uv));
      if(ray.z<-.001){
        vec3 p=origin-ray*(origin.z/ray.z);
        float d=dot(p.xy,p.xy);
        c+=lit*vec3(.52,.33,.14)/(1.+.00011*d);
        float base=.29*exp(-d*.00019);
        vec2 foot=abs(p.xy)-vec2(54.7);
        float contact=.50*exp(-dot(foot,foot)*.014);
        float s=occlusion(p,3.,.8)+occlusion(p,8.,1.)+occlusion(p,13.,1.);
        c*=(1.-.105*s)*(1.-base)*(1.-contact);
      }
      gl_FragColor=vec4(c+grain(gl_FragCoord.xy)*.009,1.);
    }`);
  const scene=program(model+`
      vec3 r=world-target;
      float d=focal-dot(r,eye);
      gl_Position=vec4(vec2(dot(r,right),dot(r,up))*scale*focal,1.0002*d-2.,d);
      gl_Position.y+=shift*d;
    }`,shadow+`
    varying vec3 world,local,N;
    void main(){
      vec3 n=normalize(N);
      float key=max(0.,dot(n,normalize(vec3(-.74,-.39,1.))));
      float rim=max(0.,dot(n,normalize(vec3(.83,.66,.4))));
      float s=occlusion(world,1.65,2.4);
      vec3 c;
      if(part>=40.&&part<44.){
        float center=abs(mod(part,2.)<.5?local.x:local.y);
        float a=smoothstep(38.,50.,center);
        vec2 dist=vec2(center,local.z-87.);
        float warm=1./(1.+.00009*dot(dist,dist));
        vec3 paper=vec3(1.,.966,.89)*(.77+.24*key+.04*rim)*(.90+.1*smoothstep(45.,261.,local.z))*(1.-.09*s);
        vec3 light=mix(vec3(.87,.44,.17),vec3(1.09,.989,.762),warm)*(.96+.08*key);
        c=mix(paper,light,lit)*(1.-.09*a)+.029*grain(floor(vec2(center,local.z)*5.));
      }else if(part==49.){
        c=vec3(1.,.97,.90)*(.67+.33*key+.09*rim-.14*s);
        if(local.z>55.75&&length(local.xy)<27.)
          c=mix(vec3(.99,.98,.94)*(1.-.10*dot(local.xy,local.xy)/729.),vec3(1.,.95,.65),lit);
      }else{
        float along=local.z,across=local.x+local.y;
        if(part<12.||part>=44.){
          along=mod(part,2.)<.5?local.x:local.y;
          across=local.z+(mod(part,2.)<.5?local.y:local.x);
        }
        float q=across*4.+part*53.;
        q+=3.*sin(along*.046+q*.04)+1.8*sin(along*.09+q*.06);
        float wood=.017*sin(q*.49)+.041*grain(floor(vec2(q,along*.12)))+.024*grain(floor(vec2(q*2.,along)));
        float glint=pow(max(0.,1.-abs(dot(n,eye))),4.);
        vec3 tone=vec3(.223,.171,.142);
        if(part>=12.&&part<40.&&mod(part-12.,7.)>=4.)tone=vec3(.65,.41,.215);
        c=tone*(.57+key+.43*rim+.04*n.z)*(1.-.34*s)+vec3(1.,.84,.65)*(wood+.094*glint);
        c+=lit*vec3(.22,.11,.043)*max(0.,dot(n,normalize(vec3(0.,0.,80.)-world)));
      }
      gl_FragColor=vec4(c,1.);
    }`);
  const atlas=gl.createTexture(),fb=gl.createFramebuffer(),depth=gl.createRenderbuffer();
  gl.bindFramebuffer(gl.FRAMEBUFFER,fb);
  gl.bindTexture(gl.TEXTURE_2D,atlas);
  gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,1024,1024,0,gl.RGBA,gl.UNSIGNED_BYTE,null);
  for(const k of [gl.TEXTURE_MIN_FILTER,gl.TEXTURE_MAG_FILTER])gl.texParameteri(gl.TEXTURE_2D,k,gl.NEAREST);
  gl.framebufferTexture2D(gl.FRAMEBUFFER,gl.COLOR_ATTACHMENT0,gl.TEXTURE_2D,atlas,0);
  gl.bindRenderbuffer(gl.RENDERBUFFER,depth);
  gl.renderbufferStorage(gl.RENDERBUFFER,gl.DEPTH_COMPONENT16,1024,1024);
  gl.framebufferRenderbuffer(gl.FRAMEBUFFER,gl.DEPTH_ATTACHMENT,gl.RENDERBUFFER,depth);
  if(gl.checkFramebufferStatus(gl.FRAMEBUFFER)!==gl.FRAMEBUFFER_COMPLETE)throw Error('Shadow map');
  gl.enableVertexAttribArray(0);
  gl.disable(gl.DITHER);
  return function draw(c,yaw,pitch,zoom){
    const W=gl.drawingBufferWidth,H=gl.drawingBufferHeight;
    const a=(c.az+yaw)*Math.PI/180,e=Math.max(2,Math.min(89.9,c.el+pitch))*Math.PI/180;
    const ca=Math.cos(a),sa=Math.sin(a),ce=Math.cos(e),se=Math.sin(e);
    const shift=Math.min(.14,66/gl.canvas.clientHeight);
    const width=c.w*Math.max(1,W/H*c.ratio/(1-shift))/zoom;
    function camera(p){
      gl.useProgram(p.id);
      gl.uniform3f(p.right,ca,sa,0);
      gl.uniform3f(p.up,-sa*se,ca*se,ce);
      gl.uniform3f(p.eye,sa*ce,-ca*ce,se);
      gl.uniform3fv(p.target,c.target);
      gl.uniform2f(p.scale,2/width,2*W/H/width);
      gl.uniform1f(p.focal,c.focus*c.w);
      gl.uniform1f(p.lit,c.lit);
      gl.uniform1f(p.shift,shift);
    }
    function solids(p){
      gl.enable(gl.DEPTH_TEST);
      gl.enableVertexAttribArray(1);
      gl.bindBuffer(gl.ARRAY_BUFFER,buffer);
      gl.vertexAttribPointer(0,3,gl.FLOAT,false,24,0);
      gl.vertexAttribPointer(1,3,gl.FLOAT,false,24,12);
      const h=c.z[49]-c.z[48];
      gl.uniform1f(p.flex,.42*ease(10,8.3,h)*ease(0,.7,h));
      parts.forEach(([start,count],i)=>{
        if(c.z[i]===null)return;
        gl.uniform1f(p.lift,c.z[i]);
        gl.uniform1f(p.part,i);
        gl.drawArrays(gl.TRIANGLES,start,count);
      });
    }
    gl.bindFramebuffer(gl.FRAMEBUFFER,fb);
    gl.viewport(0,0,1024,1024);
    gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);
    gl.useProgram(cast.id);
    solids(cast);
    gl.bindFramebuffer(gl.FRAMEBUFFER,null);
    gl.viewport(0,0,W,H);
    gl.clear(gl.DEPTH_BUFFER_BIT);
    gl.disable(gl.DEPTH_TEST);
    gl.disableVertexAttribArray(1);
    gl.bindBuffer(gl.ARRAY_BUFFER,quad);
    gl.vertexAttribPointer(0,2,gl.FLOAT,false,0,0);
    camera(ground);
    gl.drawArrays(gl.TRIANGLES,0,3);
    camera(scene);
    solids(scene);
  };
}
