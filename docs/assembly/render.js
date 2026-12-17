// One GPU buffer per printable part. Share the same material assignments
// in the Z-buffer fallback for phones without WebGL.
function renderer(gl,assembly){
  const {parts,p,x,y,W,D,H,tray}=assembly;
  const buffers=parts.map(a=>{
    const buffer=gl.createBuffer(),data=triangles(a);
    gl.bindBuffer(gl.ARRAY_BUFFER,buffer);
    gl.bufferData(gl.ARRAY_BUFFER,data,gl.STATIC_DRAW);
    return {buffer,count:data.length/6,id:material(a),tone:tint(a,p)};
  });
  const extent=Math.max(512,(H+Math.max(W,D))*1.6);
  const pivot=tray?.z??0,light=tray?pivot+tray.h+(tray.raised?50:27):H/2;
  const disc=parts.findIndex(a=>a.name==='led'),holder=parts.indexOf(tray);
  const quad=gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER,quad);
  gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);
  const common=`
    precision highp float;
    uniform vec3 right,up,eye,target,tone;
    uniform vec2 scale;
    uniform float focal,lift,part,lit,flex,shift;
    vec2 sun(vec3 p){return (p.xy+p.z*vec2(.74,.39)+vec2(${(extent*.31).toFixed(3)},${(extent*.36).toFixed(3)}))/${extent.toFixed(3)};}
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
    for(const key of ['right','up','eye','target','scale','focal','part','lift','lit','flex','shift','tone'])
      p[key]=gl.getUniformLocation(id,key);
    return p;
  }
  const model=`
    attribute vec3 vertex,normal;
    varying vec3 world,local,N;
    void main(){
      local=vertex;
      if(part==48. && flex>0. && local.z>${(pivot+3).toFixed(3)}){
        float h=(local.z-${(pivot+3).toFixed(3)})/8.55;
        local.xy+=normalize(local.xy)*flex*h*h;
      }
      world=local+vec3(0.,0.,lift);
      N=normal;
  `;
  // Record the highest surface along the key light using two colour channels.
  const cast=program(model+`
      gl_Position=vec4(sun(world)*2.-1.,1.-world.z/1100.,1.);
    }`,`
    varying vec3 world;
    void main(){
      float h=world.z*.12;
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
        float h=dot(texture2D(atlas,st).rg,vec2(2125.,8.33333));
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
        vec2 foot=abs(p.xy)-vec2(${x.toFixed(4)},${y.toFixed(4)});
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
        vec2 dist=vec2(center,local.z-${light.toFixed(3)});
        float warm=1./(1.+.00009*dot(dist,dist));
        vec3 paper=vec3(1.,.966,.89)*(.77+.24*key+.04*rim)*(.90+.1*smoothstep(${pivot.toFixed(3)},${H.toFixed(3)},local.z))*(1.-.09*s);
        vec3 light=mix(vec3(.87,.44,.17),vec3(1.09,.989,.762),warm)*(.96+.08*key);
        c=mix(paper,light,lit)*(1.-.09*a)+.029*grain(floor(vec2(center,local.z)*5.));
        ${p.pattern==='weave'&&p.mode==='panels'?'c*=1.+.44*n.z+.27*n.x*n.y;':''}
      }else if(part==49.){
        c=vec3(1.,.97,.90)*(.67+.33*key+.09*rim-.14*s);
        if(local.z>${(pivot+3+p.ledH-.25).toFixed(3)}&&length(local.xy)<${(p.bore/2-2.8).toFixed(3)})
          c=mix(vec3(.99,.98,.94)*(1.-.10*dot(local.xy,local.xy)/729.),vec3(1.,.95,.65),lit);
      }else if(part==50.||part==48.||part==51.||part==52.){
        vec3 base=part==50.?vec3(.29,.52,.47):part==48.?vec3(.86,.55,.26):vec3(.94,.906,.821);
        c=base*(.63+.37*key+.21*rim-.18*s)+vec3(.07)*pow(1.-abs(dot(n,eye)),3.);
        if(part==52.)c=mix(c,vec3(1.,.94,.68),lit);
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
        vec3 albedo=tone;
        if(part>=12.&&part<40.&&mod(part-12.,7.)>=4.)albedo=vec3(.65,.41,.215);
        c=albedo*(.57+key+.43*rim+.04*n.z)*(1.-.34*s)+vec3(1.,.84,.65)*(wood+.094*glint);
        c+=lit*vec3(.22,.11,.043)*max(0.,dot(n,normalize(vec3(0.,0.,${light.toFixed(3)})-world)));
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
    const shift=Math.min(.08,32/gl.canvas.clientHeight);
    const width=c.w*Math.max(1,W/H*c.ratio)*Math.min(1.65,H/Math.max(1,H-144*H/gl.canvas.clientHeight))/zoom;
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
      const h=disc>=0?c.z[disc]-c.z[holder]:0;
      gl.uniform1f(p.flex,.42*ease(10,8.3,h)*ease(0,.7,h));
      buffers.forEach(({buffer,count,id,tone},i)=>{
        if(c.z[i]===null)return;
        gl.bindBuffer(gl.ARRAY_BUFFER,buffer);
        gl.vertexAttribPointer(0,3,gl.FLOAT,false,24,0);
        gl.vertexAttribPointer(1,3,gl.FLOAT,false,24,12);
        gl.uniform3fv(p.tone,tone);
        gl.uniform1f(p.lift,c.z[i]);
        gl.uniform1f(p.part,id);
        gl.drawArrays(gl.TRIANGLES,0,count);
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

// Orthographic CPU path for browsers where WebGL is unavailable. The depth
// buffer keeps the pins occluded as they enter the actual model's apertures.
function raster(canvas,scene){
  const ctx=canvas.getContext('2d',{alpha:false});
  const parts=scene.parts.map(a=>{
    const id=material(a);
    // Substitute smooth timber in software mode only. Retain all sockets,
    // channels and visible shade and grille geometry.
    const {vertices,faces}=a.preview||Andon.mesh(a.grain?{...a,grain:false}:a);
    const points=new Float32Array(vertices.flat()),screen=new Float32Array(points.length);
    const indices=new Uint32Array(faces.flat()),light=new Float32Array(faces.length);
    for(const [i,f] of faces.entries()){
      const A=vertices[f[0]],B=vertices[f[1]],C=vertices[f[2]];
      const x=B[0]-A[0],y=B[1]-A[1],z=B[2]-A[2],u=C[0]-A[0],v=C[1]-A[1],w=C[2]-A[2];
      const a=y*w-z*v,b=z*u-x*w,c=x*v-y*u;
      light[i]=.79+(.43*c-.18*a-.26*b)/Math.max(1e-10,Math.hypot(a,b,c));
    }
    const color=({16:[187,117,56],40:[249,237,206],41:[249,237,206],48:[223,143,68],
      50:[78,134,112],49:[251,248,230],51:[235,225,203],52:[255,249,224]})[id]||tint(a,scene.p).map(x=>x*255);
    return {id,points,screen,indices,light,color,woven:a.wall&&a.pattern==='weave'};
  });
  let pixels,depth;
  return function draw(c,yaw,pitch,zoom){
    const w=canvas.width,h=canvas.height;
    if(!pixels||w!==pixels.width||h!==pixels.height){
      pixels=ctx.createImageData(w,h);depth=new Float32Array(w*h);
    }
    const rgb=pixels.data;
    depth.fill(-Infinity);
    const a=(c.az+yaw)*Math.PI/180,e=Math.max(2,Math.min(89.9,c.el+pitch))*Math.PI/180;
    const ca=Math.cos(a),sa=Math.sin(a),ce=Math.cos(e),se=Math.sin(e);
    const s=zoom*Math.min(w,h/c.ratio)/c.w*Math.max(.57,1-144/canvas.clientHeight);
    const [tx,ty,tz]=c.target;
    for(let y=0;y<h;y++)for(let x=0;x<w;x++){
      const dx=(x/w-.5),dy=(y/h-.5),k=1-.31*(dx*dx+dy*dy)+.04*dy;
      const n=(y*w+x)*4;
      rgb[n]=k*(236-c.lit*140);rgb[n+1]=k*(225-c.lit*159);rgb[n+2]=k*(203-c.lit*159);rgb[n+3]=255;
    }
    for(let j=0;j<parts.length;j++){
      if(c.z[j]===null)continue;
      const {points,screen:q,indices,light,id,color,woven}=parts[j];
      const mask=id===40||id===41||id===52||id===49;
      for(let k=0;k<points.length;k+=3){
        const x=points[k]-tx,y=points[k+1]-ty,z=points[k+2]+c.z[j]-tz;
        const d=x*sa-y*ca;
        q[k]=w*.5+(x*ca+y*sa)*s;q[k+1]=h*.47+(d*se-z*ce)*s;q[k+2]=d*ce+z*se;
      }
      for(let i=0;i<indices.length;i+=3){
        const u=indices[i]*3,v=indices[i+1]*3,m=indices[i+2]*3;
        const x=q[u],y=q[u+1],ax=q[v]-x,ay=q[v+1]-y,bx=q[m]-x,by=q[m+1]-y;
        const det=ax*by-ay*bx;
        if(det>=-1e-7)continue;
        const l=Math.max(0,Math.ceil(x+Math.min(0,ax,bx))),r=Math.min(w-1,Math.floor(x+Math.max(0,ax,bx)));
        const top=Math.max(0,Math.ceil(y+Math.min(0,ay,by))),bottom=Math.min(h-1,Math.floor(y+Math.max(0,ay,by)));
        const f=light[i/3],lit=mask?c.lit:0,g=woven?f:f*(1-lit)+lit;
        const R=color[0]*g,G=color[1]*g*(1-.14*lit),B=color[2]*g*(1-.36*lit);
        for(let t=top;t<=bottom;t++)for(let b=l;b<=r;b++){
          const A=((b-x)*by-(t-y)*bx)/det,C=((t-y)*ax-(b-x)*ay)/det;
          if(A<0||C<0||A+C>1)continue;
          const z=q[u+2]*(1-A-C)+A*q[v+2]+C*q[m+2],o=t*w+b;
          if(z<=depth[o])continue;
          depth[o]=z;rgb[o*4]=R;rgb[o*4+1]=G;rgb[o*4+2]=B;
        }
      }
    }
    ctx.putImageData(pixels,0,0);
  };
}
