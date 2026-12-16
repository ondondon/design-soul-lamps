// Run with Node 20+. Test the actual embedded model and optionally write sample files.
import {readFileSync,writeFileSync,mkdirSync} from 'node:fs';
import assert from 'node:assert/strict';
import {join} from 'node:path';
const src=readFileSync(new URL('../docs/index.html',import.meta.url),'utf8');
const engine=src.split('<script id="geometry">')[1].split('</script>')[0];
const {defaults,readDesign,presets,bores,joint,plateLimit,headroom,patterns,densities,assembly,validate,mesh,exportParts,export3mf}=
  Function(engine+';return {defaults,readDesign,presets,bores,joint,plateLimit,headroom,patterns,densities,assembly,validate,mesh,exportParts,export3mf}')();
const out=process.argv[2];
if(out)mkdirSync(out,{recursive:true});
assert.ok(validate({...defaults(),reach:0,mount:'custom',bore:110}));
assert.ok(validate({...defaults(),reach:0,gap:230}));
let count=0;
const dimensions=[...presets,[90,90,95,4,16,2],[300,90,450,412,7,.8],[90,300,200,70,9,1.1],[300,300,450,4,7,1.2]];
for(const [i,[w,d,h,gap,s,t]] of dimensions.entries()){
  for(const [mount,diameter] of Object.entries(bores)){
    const bore=mount==='custom'?Math.min(200,plateLimit({w,d,s,t})):diameter;
    const p={w,d,h,gap,s,t,mount,bore};
    if(validate(p)){assert.ok((mount==='bambu'&&plateLimit(p)<62)||headroom(p)<2||bore>plateLimit(p)||(mount==='e27'&&plateLimit(p)<57)||(mount==='e14'&&plateLimit(p)<45));continue}
    const parts=assembly(p);
    assert.equal(parts.length,mount==='none'?10:11);
    if(mount!=='none'){
      assert.equal(parts.at(-1).name,'adapter-'+mount);
      assert.equal(Boolean(parts.at(-1).clip),mount==='bambu');
      const tray=parts.at(-1),shade=parts[6];
      assert.equal(tray.z,shade.z);
      assert.ok(tray.w<shade.w&&tray.d<parts[7].w);
      assert.ok(tray.w>w-2*(s+joint.setback+7));
      assert.ok(headroom(p)>=2);
    }
    assert.ok(parts[6].z+parts[6].h<h-s);
    {
      const [first,...others]=parts.slice(2,6).map(post=>mesh(post,true));
      for(const next of others)assert.deepEqual(next,first);
    }
    for(const a of parts){
      const {vertices:v,faces:f}=mesh(a);
      const edges=new Set();
      let sixVolume=0;
      for(const face of f){
        for(let j=0;j<3;j++){
          const key=face[j]+'-'+face[(j+1)%3];
          assert.ok(!edges.has(key));edges.add(key);
        }
        const [A,B,C]=face.map(k=>v[k]);
        const cross=[0,1,2].map(k=>B[(k+1)%3]*C[(k+2)%3]-B[(k+2)%3]*C[(k+1)%3]);
        sixVolume+=A.reduce((sum,x,k)=>sum+x*cross[k],0);
      }
      for(const edge of edges)assert.ok(edges.has(edge.split('-').reverse().join('-')));
      const voidArea=a.bore?16*a.bore*a.bore*Math.sin(Math.PI/64):
        a.inner?.length?4*a.inner[0][0]*a.inner[0][1]:0;
      const volume=a.wall?a.w*a.depth*a.h:(a.w*a.d-voidArea)*a.h;
      assert.ok(sixVolume>0);
      if(a.wall||(a.bore&&!a.clip&&!a.raised))assert.ok(volume>0 && Math.abs(sixVolume/6-volume)<1e-5);
      const flat=mesh(a,true);
      for(const axis of [0,1,2])assert.ok(Math.abs(Math.min(...flat.vertices.map(v=>v[axis])))<1e-5);
      if(a.name==='post')assert.equal(Math.max(...flat.vertices.map(v=>v[0])),h-2*s+2*joint.seat);
    }
    for(const [ext,blob] of [['3mf',export3mf(p)],['zip',exportParts(p)]]){
      const bytes=new Uint8Array(await blob.arrayBuffer());
      assert.equal(bytes[0],80);assert.equal(bytes[1],75);
      if(out)writeFileSync(join(out,i+'-'+mount+'.'+ext),bytes);
    }
    count++;
  }
}
// Check the exported relief in print and assembly coordinates, including short panels.
let textures=0;
for(const pattern of Object.keys(patterns)){
  const seen=new Set();
  for(const density of Object.keys(densities)){
    if(pattern==='plain'&&density!=='normal')continue;
    for(const [i,dims] of [[0,{}],[1,{w:90,d:138,h:95,s:16,gap:39,t:.8}]]){
      const p={...defaults(),reach:0,...dims,pattern,density};
      const walls=assembly(p).filter(a=>a.wall);
      assert.deepEqual(walls.map(a=>a.name),['shade-front','shade-right','shade-back','shade-left']);
      for(const a of walls){
      const {vertices,faces}=mesh(a,true), assembled=mesh(a);
      assert.deepEqual(faces,assembled.faces);
      const edges=new Set(),points=new Set();
      let min=Infinity,max=0;
      for(const [j,[u,v,t]] of vertices.entries()){
        const [x,y,z]=assembled.vertices[j];
        assert.ok(Math.abs(x-a.x-a.ux*(u-a.w/2)-a.uy*t)<1e-6);
        assert.ok(Math.abs(y-a.y-a.uy*(u-a.w/2)+a.ux*t)<1e-6);
        assert.ok(Math.abs(z-a.z-v)<1e-6);
        assert.ok(u>=0&&u<=a.w+.00001&&v>=0&&v<=a.h+.00001);
        if(t>0){min=Math.min(min,t);max=Math.max(max,t)}
        points.add([u,v,t].map(Math.fround).join(','));
      }
      assert.equal(points.size,vertices.length);
      assert.ok(Math.abs(min-p.t)<1e-5);
      assert.ok(Math.abs(max-p.t-(pattern==='plain'?0:.4))<1e-5);
      for(const tri of faces){
        for(let j=0;j<3;j++){
          const from=tri[j],to=tri[(j+1)%3];
          assert.notEqual(from,to);
          if(!edges.delete(to+':'+from))edges.add(from+':'+to);
        }
      }
      assert.equal(edges.size,0);
      if(!i&&a===walls[0]){
        seen.add(vertices.length);
        for(const [ext,blob] of [['3mf',export3mf(p)],['zip',exportParts(p)]]){
          const bytes=new Uint8Array(await blob.arrayBuffer());
          assert.ok(bytes.length>faces.length*40);
          const data=new TextDecoder('latin1').decode(bytes);
          for(const wall of walls)assert.ok(data.includes(ext==='zip'?wall.name+'.stl':'name="'+wall.name+'"'));
          assert.ok(!data.includes('shade.stl'));
          if(out)writeFileSync(join(out,pattern+'-'+density+'.'+ext),bytes);
        }
      }
      textures++;
      }
    }
  }
  if(pattern!=='plain')assert.equal(seen.size,3);
}
console.log(count+' dimension/mount cases and '+textures+' shade cases passed');

// Each opposing pair shares one flat STL. Both panels are separate 3MF components.
const {latticeStyles,wabori,chapters,sizeWabori}=Function(engine+';return {latticeStyles,wabori,chapters,sizeWabori}')();
let panels=0;
for(const style of Object.keys(latticeStyles)){
  if(style==='none')continue;
  for(const spacing of [...wabori,...chapters].includes(style)?[0]:[0,1,2])for(const [caseId,dims] of [
    ['sample',{w:120,d:103,h:230,gap:18,bar:2.4}],
    ['short',{w:90,d:97,h:95,gap:39,s:16,bar:2.6}],
    ['long',{w:300,d:90,h:450,gap:4,s:7,bar:4.8}],
    ['thin',{w:91,d:135,h:120,gap:10,s:8,bar:1.2}]
  ]){
    const settings={...readDesign('AA1uN'),...dims,pattern:'plain',
      front:{style,spacing,tone:2},side:{style,spacing,tone:1}};
    if([...wabori,...chapters].includes(style))sizeWabori(settings);
    const parts=assembly(settings);
    assert.equal(parts.length,14);
    for(const a of parts.slice(10)){
      const m=mesh(a,true),placed=mesh(a);
      assert.deepEqual(m.faces,placed.faces);
      assert.equal(a.tone,a.axis==='front'?2:1);
      const points=new Set(),edges=new Set();
      for(const [i,[u,v,t]] of m.vertices.entries()){
        points.add([u,v,t].map(Math.fround).join(','));
        assert.ok(u>=0&&u<=a.w+.0001&&v>=0&&v<=a.h+.0001&&(t===0||t===2));
        const [x,y,z]=placed.vertices[i];
        assert.ok(Math.abs(x)<=settings.w/2&&Math.abs(y)<=settings.d/2);
        assert.equal(z,a.z+v);
        const distance=a.axis==='front'?Math.abs(y-a.y):Math.abs(x-a.x);
        assert.ok(Math.abs(distance-t)<1e-5);
      }
      assert.equal(points.size,m.vertices.length);
      for(const tri of m.faces)for(let j=0;j<3;j++){
        const i=tri[j],k=tri[(j+1)%3];
        assert.notEqual(i,k);
        assert.ok(!edges.has(i+':'+k));
        edges.add(i+':'+k);
      }
      for(const edge of edges)assert.ok(edges.has(edge.split(':').reverse().join(':')));
      panels++;
    }
    if(out&&caseId==='sample')for(const [ext,fn] of [['3mf',export3mf],['zip',exportParts]]){
      writeFileSync(join(out,'grille-'+style+'-'+spacing+'.'+ext),new Uint8Array(await fn(settings).arrayBuffer()));
    }
  }
}
const mixed={...readDesign('AA1uN'),front:{style:'corner',tone:-1,spacing:1},wood:3};
assert.equal(assembly(mixed).length,12);
assert.equal(assembly(mixed)[10].tone,3);
if(out)for(const [ext,fn] of [['3mf',export3mf],['zip',exportParts]]){
  writeFileSync(join(out,'grille-mixed.'+ext),new Uint8Array(await fn(mixed).arrayBuffer()));
}
console.log(panels+' grille parts passed');

for(const mount of ['bambu','e27','e14']){
  for(const gap of [4,28,66,93]){
    const p={...readDesign('AA1uN'),h:260,mount,bore:bores[mount],gap};
    assert.equal(validate(p),'');
    const parts=assembly(p),tray=parts.at(-1);
    assert.equal(tray.z,parts[6].z);
    assert.equal(tray.z,p.s+gap);
    assert.ok(headroom(p)>=2);
    assert.equal(printableCount(parts),11);
    function printableCount(parts){return parts.filter(a=>!a.name.includes('bulb')&&!a.name.includes('socket')).length}
  }
}
assert.ok(validate({...readDesign('AA1uN'),mount:'e27',bore:40.5,bulb:100,gap:90}));

await import('./sculta-test.mjs');
await import('./vase-test.mjs');
await import('./locale-test.mjs');
await import('./claw-test.mjs');
await import('./share-test.mjs');
await import('./joinery-test.mjs');
await import('./curves-test.mjs');
await import('./assembly-test.mjs');

await import('./wabori-test.mjs');
await import('./scene-test.mjs');
await import('./surface-test.mjs');
await import('./showcase-test.mjs');
await import('./a60-test.mjs');
await import('./print-time-test.mjs');
