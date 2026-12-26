/* Original procedural floral sculpture. Uses Three.js r128 shared with the venue preview. */
window.createMaheerBloom=function createMaheerBloom(canvas,options={}){
 const T=window.THREE;if(!T)throw new Error('Three.js unavailable');
 const renderer=new T.WebGLRenderer({canvas,antialias:true,alpha:true,powerPreference:'high-performance'});
 const small=canvas.clientWidth<600;
 renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,small?1.35:1.65));
 renderer.outputEncoding=T.sRGBEncoding;renderer.toneMapping=T.ACESFilmicToneMapping;renderer.toneMappingExposure=.92;renderer.setClearColor(0x000000,0);renderer.shadowMap.enabled=!small;renderer.shadowMap.type=T.PCFSoftShadowMap;
 const scene=new T.Scene(), cam=new T.PerspectiveCamera(34,1,.1,50);
 const hemi=new T.HemisphereLight(0xffe9d2,0x65414b,.55);scene.add(hemi);
 const key=new T.DirectionalLight(0xffe5cc,1.25);key.position.set(-3,5,6);key.castShadow=!small;key.shadow.mapSize.set(1024,1024);key.shadow.camera.left=-3;key.shadow.camera.right=3;key.shadow.camera.top=3;key.shadow.camera.bottom=-3;key.shadow.camera.near=.5;key.shadow.camera.far=17;key.shadow.normalBias=.025;key.shadow.bias=-.00012;key.shadow.radius=2;scene.add(key);
 const rim=new T.DirectionalLight(0xffd5a2,1.45);rim.position.set(4,3,-5);scene.add(rim);
 const fill=new T.DirectionalLight(0xfaf3ff,.3);fill.position.set(2,-2,3);scene.add(fill);
 const world=new T.Group();scene.add(world);
 const arch=new T.Group();world.add(arch);arch.position.z=-.92;
 const sand=new T.MeshStandardMaterial({color:0xa68a6e,metalness:.5,roughness:.36,emissive:0x44301e,emissiveIntensity:.08});
 function archCurve(r,spring,bottom){const pts=[new T.Vector3(-r,bottom,0),new T.Vector3(-r,spring,0)];for(let i=1;i<=70;i++){const a=Math.PI-i/70*Math.PI;pts.push(new T.Vector3(Math.cos(a)*r,spring+Math.sin(a)*r,0))}pts.push(new T.Vector3(r,bottom,0));const curve=new T.CurvePath();for(let i=1;i<pts.length;i++)curve.add(new T.LineCurve3(pts[i-1],pts[i]));return curve}
 for(const [r,rad] of [[2.28,.013],[2.16,.008]])arch.add(new T.Mesh(new T.TubeGeometry(archCurve(r,.12,-2.2),220,rad,8),sand));
 const line=new T.Mesh(new T.BoxGeometry(4.9,.025,.04),sand);line.position.y=-2.2;arch.add(line);
 // A tilted flower on its own turntable. Geometry is not a flat image.
 const tilt=new T.Group();world.add(tilt);tilt.rotation.x=.77;tilt.position.y=.15;
 const turntable=new T.Group();tilt.add(turntable);
 const petalMaterial=new T.MeshPhysicalMaterial({vertexColors:true,side:T.DoubleSide,roughness:.69,metalness:0,clearcoat:.045,clearcoatRoughness:.65});
 const petals=[];
 // Rounded, cupped petal surfaces with ruffled edges and a warm ivory-to-burgundy color gradient.
 function petalGeometry(width,length,ring,variation){
   const nx=16,ny=24,positions=[],colors=[],indices=[];
   const base=new T.Color(ring<2?'#5e242c':'#784b48'),mid=new T.Color(ring<2?'#a95761':ring<4?'#bc8c85':'#d2a39b'),edge=new T.Color(ring<2?'#e3a9a9':ring<4?'#f0cfc3':'#f5eadf');
   for(let j=0;j<=ny;j++){
     const v=j/ny;
     // Broad shoulders, tapered base, subtly scalloped rounded outer edge.
     const profile=(v===0||v===1)?0:Math.pow(Math.max(0,Math.sin(Math.PI*Math.pow(v,.81))),.48);
     for(let i=0;i<=nx;i++){
       const u=i/nx*2-1, ripple=Math.sin(u*8.5+variation+v*9)*.025*v*v;
       const xx=u*width*profile*(1+ripple);
       const yy=length*v+length*.018*Math.sin(u*5.7+variation)*Math.pow(v,3)*profile;
       const zz=-Math.pow(Math.abs(u),1.75)*(.16+.22*v)*profile+Math.pow(v,3)*(.14+ring*.042)+Math.sin(u*4.5+variation)*.022*v*profile;
       positions.push(xx,yy,zz);
       const blend=Math.min(1,v*1.7),c=base.clone().lerp(mid,blend).lerp(edge,Math.max(0,(v-.40)*1.66));
       c.lerp(mid,Math.pow(Math.abs(u),4)*.14*(.5+.5*Math.sin(variation)));
       colors.push(c.r,c.g,c.b);
     }
   }
   for(let j=0;j<ny;j++)for(let i=0;i<nx;i++){const a=j*(nx+1)+i,b=a+1,c=a+nx+1,d=c+1;indices.push(a,b,c,b,d,c)}
   const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(positions,3));g.setAttribute('color',new T.Float32BufferAttribute(colors,3));g.setIndex(indices);g.computeVertexNormals();return g;
 }
 const rings=[
  {n:5,len:.55,w:.24,base:.04,lat:.23,closed:.12,open:.48},
  {n:6,len:.79,w:.32,base:.08,lat:.12,closed:.15,open:.73},
  {n:8,len:1.04,w:.43,base:.13,lat:.01,closed:.12,open:1.00},
  {n:10,len:1.26,w:.51,base:.18,lat:-.12,closed:.08,open:1.26},
  {n:12,len:1.48,w:.61,base:.25,lat:-.25,closed:.04,open:1.45},
  {n:13,len:1.62,w:.68,base:.31,lat:-.39,closed:.02,open:1.63}
 ];
 rings.forEach((r,ri)=>{
  for(let i=0;i<r.n;i++){
   const angle=i/r.n*Math.PI*2+ri*.71,noise=Math.sin(i*7.3+ri*2.2),pivot=new T.Group();
   pivot.rotation.y=angle;turntable.add(pivot);
   const mesh=new T.Mesh(petalGeometry(r.w*(1+noise*.06),r.len*(1+noise*.055),ri,angle),petalMaterial);
   mesh.position.set(0,r.lat,r.base);mesh.rotation.z=noise*.095;mesh.castShadow=!small;mesh.receiveShadow=!small;pivot.add(mesh);
   petals.push({mesh,r,ri,noise});
  }
 });
 // Small loose petals in the foreground true 3D space, rendered as cupped meshes rather than sprite layers.
 const floats=[];
 for(let i=0;i<5;i++){
   const m=new T.Mesh(petalGeometry(.13,.32,4,i*1.7),petalMaterial);
   const a=i/5*6.283+.3,base=new T.Vector3(Math.cos(a)*2.15,Math.sin(a)*1.95, .26+Math.sin(i*1.2)*.4);
   m.position.copy(base);m.rotation.set(i*.63,.4+i*.77,i*.57);world.add(m);floats.push({m,base,a});
 }
 let amount=options.reduced?1:.04,target=amount,rotate=0,rotTarget=0,pitch=.77,ptTarget=.77,replayStart=null,paused=!!options.reduced,visible=false,raf=0,last=0,drag=null,dirty=true;
 const clamp=(a,min,max)=>Math.max(min,Math.min(max,a));
 const ease=x=>x<.5?4*x*x*x:1-Math.pow(-2*x+2,3)/2;
 function apply(now){
   const elapsed=now/1000;
   if(replayStart!==null){
    const p=clamp((now-replayStart)/3100,0,1);target=.04+.96*ease(p);
    if(p>=1){target=1;replayStart=null}
   }
   amount=replayStart!==null?target:amount+(target-amount)*(paused?.65:.28);rotate+=(rotTarget-rotate)*.24;pitch+=(ptTarget-pitch)*.24;if(Math.abs(target-amount)<.001)amount=target;
   for(const {mesh,r,ri,noise} of petals){
    // Centre petals open first; a staggered sequence travels toward the outer layers.
    const stagger=clamp((amount-ri*.055)/(1-ri*.055),0,1);
    const b=ease(stagger);mesh.rotation.x=r.closed+(r.open-r.closed)*b+noise*.028;
    mesh.scale.setScalar(.82+.18*b);
   }
   turntable.rotation.y=rotate;tilt.rotation.x=pitch;
   for(const f of floats){f.m.position.copy(f.base);if(!paused&&replayStart!==null){f.m.position.y+=.24*Math.sin(elapsed*.85+f.a);f.m.rotation.y=f.a+elapsed*.19}}
   renderer.render(scene,cam);
   options.onBloom?.(Math.round(amount*100));
   dirty=false;
 }
 function draw(now){
   raf=0;if(!visible)return;
   apply(now);
   if(replayStart!==null||Math.abs(target-amount)>.001||Math.abs(rotTarget-rotate)>.001||Math.abs(ptTarget-pitch)>.001||dirty)request();
 }
 function request(){if(visible&&!raf)raf=requestAnimationFrame(draw)}
 function size(){const w=canvas.clientWidth,h=canvas.clientHeight;if(!w||!h)return;renderer.setSize(w,h,false);cam.aspect=w/h;cam.fov=cam.aspect<1?42:34;cam.updateProjectionMatrix();const distance=cam.aspect<1?10.1:8.3;cam.position.set(0,1.5,distance);cam.lookAt(0,0,0);dirty=true;request()}
 const ro=new ResizeObserver(size);ro.observe(canvas);
 const io=new IntersectionObserver(es=>{const v=es[0].isIntersecting;if(v&&!visible){visible=true;size();if(!paused&&!options.manual&&!replayStart&&target<.9){replayStart=performance.now();target=.04}request()}else if(!v){visible=false;if(raf){cancelAnimationFrame(raf);raf=0}if(replayStart!==null){replayStart=null;target=1}}},{threshold:.05});io.observe(canvas);
 function setAmount(p){replayStart=null;target=clamp(p,0,1);amount=target;dirty=true;request()}
 function turn(d){rotTarget+=d;dirty=true;request()}
 canvas.addEventListener('pointerdown',e=>{if(e.pointerType==='touch')return;drag={x:e.clientX,y:e.clientY,rot:rotTarget,pitch:ptTarget};try{canvas.setPointerCapture(e.pointerId)}catch{}});
 canvas.addEventListener('pointermove',e=>{if(!drag)return;rotTarget=drag.rot+(e.clientX-drag.x)*.009;ptTarget=clamp(drag.pitch+(e.clientY-drag.y)*.004,.2,1.38);dirty=true;request()});
 canvas.addEventListener('pointerup',()=>drag=null);canvas.addEventListener('pointercancel',()=>drag=null);
 canvas.addEventListener('keydown',e=>{if(!['ArrowLeft','ArrowRight','ArrowUp','ArrowDown'].includes(e.key))return;e.preventDefault();if(e.key==='ArrowLeft')turn(-.24);if(e.key==='ArrowRight')turn(.24);if(e.key==='ArrowUp')ptTarget=clamp(ptTarget+.14,.2,1.38);if(e.key==='ArrowDown')ptTarget=clamp(ptTarget-.14,.2,1.38);request()});
 return {setAmount,turn,replay(){if(paused){target=1;amount=1;request();return}amount=.04;target=.04;replayStart=performance.now();request()},pause(on){paused=on;if(on){replayStart=null;target=amount;request()}},dispose(){ro.disconnect();io.disconnect();if(raf)cancelAnimationFrame(raf);scene.traverse(o=>{o.geometry?.dispose();if(o.material)o.material.dispose()});renderer.dispose()}};
};
