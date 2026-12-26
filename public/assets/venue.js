window.createVenue=()=>{ const $=s=>document.querySelector(s);
 if(!window.THREE)return null;const T=THREE;const cv=$('#vc');let rd;
 try{rd=new T.WebGLRenderer({canvas:cv,antialias:true,powerPreference:'high-performance'})}catch(e){return null}
 const mob=innerWidth<820;
 rd.setPixelRatio(Math.min(devicePixelRatio,mob?1.25:1.5));rd.outputEncoding=T.sRGBEncoding;rd.toneMapping=T.ACESFilmicToneMapping;rd.toneMappingExposure=1.05;
 rd.shadowMap.enabled=true;rd.shadowMap.type=T.PCFSoftShadowMap;
 const scene=new T.Scene();const cam=new T.PerspectiveCamera(42,1,.1,120);
 let root=null,theta=.35,phi=.32,rad=15,target=new T.Vector3(0,1.3,-1),spin=false,drag=null,vis=false,t0=performance.now(),flames=[],viewIdx=0,anim=0,live=null,nightK=0,nightTo=0,tour=null,raf=0,last=performance.now();
 const C=h=>new T.Color(h).convertSRGBToLinear();
 /* Seeded, so restyling one element never reshuffles the others and shared links look identical. */
 let seed=48271;const rnd=()=>(seed=seed*16807%2147483647)/2147483647;
 const html=document.documentElement,mq=matchMedia('(prefers-reduced-motion: reduce)');
 const still=()=>html.classList.contains('motion-paused')||(mq.matches&&!html.classList.contains('motion-opt-in'));
 /* Which studio control a tapped mesh belongs to. */
 let part=null;
 const grow={value:1};
 const blooming=m=>{m.onBeforeCompile=sh=>{sh.uniforms.grow=grow;sh.vertexShader='uniform float grow;\n'+sh.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\n transformed*=smoothstep(0.,1.,grow*2.-clamp(instanceMatrix[3].y/5.,0.,1.));')};return m};
 function tex(kind,base){const c=document.createElement('canvas');c.width=c.height=512;const g=c.getContext('2d');
  if(kind==='wood'){g.fillStyle='#8a6146';g.fillRect(0,0,512,512);for(let y=0;y<512;y+=32){const l=50+rnd()*30;g.fillStyle=`hsl(25,35%,${l*.55}%)`;g.fillRect(0,y,512,30);for(let k=0;k<30;k++){g.strokeStyle=`rgba(40,20,10,${rnd()*.15})`;g.beginPath();const yy=y+rnd()*30;g.moveTo(0,yy);g.bezierCurveTo(170,yy+rnd()*4,340,yy-rnd()*4,512,yy);g.stroke()}g.fillStyle='rgba(0,0,0,.25)';g.fillRect(0,y+30,512,2);const x=rnd()*512;g.fillRect(x,y,2,30)}}
  else if(kind==='marble'){g.fillStyle='#efe8e0';g.fillRect(0,0,512,512);for(let k=0;k<26;k++){g.strokeStyle=`rgba(150,130,115,${.08+rnd()*.18})`;g.lineWidth=.5+rnd()*1.8;g.beginPath();let x=rnd()*512,y=rnd()*512;g.moveTo(x,y);for(let s=0;s<8;s++){x+=(rnd()-.3)*90;y+=(rnd()-.5)*90;g.lineTo(x,y)}g.stroke()}g.strokeStyle='rgba(200,185,170,.5)';g.lineWidth=2;for(let i=0;i<=512;i+=256){g.beginPath();g.moveTo(i,0);g.lineTo(i,512);g.moveTo(0,i);g.lineTo(512,i);g.stroke()}}
  else if(kind==='grass'){g.fillStyle='#5f7a45';g.fillRect(0,0,512,512);for(let k=0;k<9000;k++){g.fillStyle=`hsl(${85+rnd()*25},${30+rnd()*25}%,${25+rnd()*25}%)`;g.fillRect(rnd()*512,rnd()*512,1.5,3+rnd()*4)}}
  else if(kind==='rug'){g.fillStyle=base;g.fillRect(0,0,512,512);g.strokeStyle='rgba(255,230,180,.55)';g.lineWidth=10;g.strokeRect(30,30,452,452);g.lineWidth=3;g.strokeRect(60,60,392,392);for(let i=0;i<6;i++){g.beginPath();g.arc(256,256,40+i*28,0,7);g.stroke()}}
  const t=new T.CanvasTexture(c);t.wrapS=t.wrapT=T.RepeatWrapping;t.encoding=T.sRGBEncoding;t.anisotropy=4;return t}
 function neon(text,col){const c=document.createElement('canvas');c.width=1024;c.height=320;const g=c.getContext('2d');g.font='italic 500 210px "Cormorant Garamond", Georgia, serif';g.textAlign='center';g.textBaseline='middle';
  for(const [b,a] of [[40,.6],[18,.9],[4,1]]){g.shadowColor=col;g.shadowBlur=b;g.fillStyle=a<1?col:'#fffaf2';g.globalAlpha=a;g.fillText(text,512,170)}
  const t=new T.CanvasTexture(c);t.encoding=T.sRGBEncoding;return t}
 /* bloom geometry: ruffled sphere */
 const bloomG=(()=>{const g=new T.IcosahedronGeometry(1,2),p=g.attributes.position,v=new T.Vector3();for(let i=0;i<p.count;i++){v.fromBufferAttribute(p,i);const n=1+.12*Math.sin(v.x*9)*Math.cos(v.y*9)+.08*Math.sin(v.z*13);v.multiplyScalar(n);if(v.y<-.3)v.y*=.6;p.setXYZ(i,v.x,v.y,v.z)}g.computeVertexNormals();return g})();
 const leafG=new T.SphereGeometry(1,8,6);leafG.scale(1,.18,.45);
 function build(s){
  if(root){scene.remove(root);root.traverse(o=>{if(o.geometry&&o.geometry!==bloomG&&o.geometry!==leafG)o.geometry.dispose();if(o.material){[].concat(o.material).forEach(m=>{m.map&&m.map.dispose();m.dispose()})}})}
  root=new T.Group();scene.add(root);flames=[];seed=48271;part=null;
  const blooms=[],leaves=[],bulbs=[],candleB=[];
  const fl=(s.flowers&&s.flowers.length?s.flowers:['#F7F1E8']).map(C);
  const cluster=(x,y,z,r,n,flat=1,sc=1)=>{for(let i=0;i<n;i++){const a=rnd()*6.283,u=rnd()*2-1,rr=r*Math.cbrt(rnd());const px=x+Math.cos(a)*Math.sqrt(1-u*u)*rr,py=y+Math.abs(u)*rr*.6*flat,pz=z+Math.sin(a)*Math.sqrt(1-u*u)*rr;blooms.push([px,py,pz,(.07+rnd()*.07)*sc,fl[i%fl.length]]);if(s.greenery!==false&&i%3===0)leaves.push([px+(rnd()-.5)*.2,py-.04,pz+(rnd()-.5)*.2,(.12+rnd()*.1)*sc,rnd()*6.28])}};
  const std=(c,o={})=>new T.MeshStandardMaterial(Object.assign({color:C(c),roughness:.7},o));
  const add=(geo,mat,x,y,z,sh=true)=>{const m=new T.Mesh(geo,mat);m.position.set(x,y,z);m.castShadow=sh;m.receiveShadow=true;m.userData.part=part;root.add(m);return m};
  const garden=s.venue==='garden';
  /* environment */
  const bg=garden?'#c9d2c3':'#3a2421';/* background and fog are written after output encoding, so they stay sRGB */scene.background=new T.Color(bg);scene.fog=new T.Fog(new T.Color(bg),garden?34:28,garden?85:60);
  const ft=tex(s.floor==='grass'||garden?'grass':s.floor==='marble'?'marble':'wood');ft.repeat.set(garden?10:6,garden?10:6);
  const floor=add(new T.PlaneGeometry(garden?80:20,garden?80:18),new T.MeshStandardMaterial({map:ft,roughness:s.floor==='marble'?.35:.8}),0,0,0,false);floor.rotation.x=-Math.PI/2;
  if(!garden){const wm=std(s.wall||'#EADFD3',{roughness:.95});const back=add(new T.PlaneGeometry(20,7),wm,0,3.5,-7,false);
   const l=add(new T.PlaneGeometry(18,7),wm,-10,3.5,2,false);l.rotation.y=Math.PI/2;const r=add(new T.PlaneGeometry(18,7),wm,10,3.5,2,false);r.rotation.y=-Math.PI/2;
   /* draped back wall */
   const dg=new T.PlaneGeometry(16,6.6,120,1);const dp=dg.attributes.position;for(let i=0;i<dp.count;i++)dp.setZ(i,Math.sin(dp.getX(i)*5)*.12);dg.computeVertexNormals();
   const dr=add(dg,std(s.linen||'#F2E6D6',{side:T.DoubleSide,roughness:.9}),0,3.3,-6.8,false);
   /* ceiling beams hint */
   for(let i=-2;i<=2;i++){add(new T.BoxGeometry(20,.25,.3),std('#5a3a2c'),0,6.9,i*3.5,false)}
  }else{
   const trunk=std('#5b4636'),leafM=std('#4f6b3e',{roughness:.9});
   for(let i=0;i<16;i++){const a=i/16*6.283,R=13+rnd()*4,x=Math.cos(a)*R,z=Math.sin(a)*R-2;if(z>8)continue;add(new T.CylinderGeometry(.15,.22,2.4,8),trunk,x,1.2,z);const c=add(new T.SphereGeometry(1.6+rnd(),12,10),leafM,x,3.3,z);c.scale.y=1.2}
   const hedge=add(new T.BoxGeometry(18,2.2,1),leafM,0,1.1,-8);
  }
  /* backdrop */
  part='backdrop';
  const BZ=-5.6,gold=new T.MeshStandardMaterial({color:C('#d3b17d'),metalness:.8,roughness:.3});
  const bd=s.backdrop||'arch';
  if(bd==='arch'||bd==='swing'){
   const pts=[];const R=1.9,H=1.9;pts.push(new T.Vector3(-R,0,0));for(let k=0;k<=40;k++){const a=Math.PI-k/40*Math.PI;pts.push(new T.Vector3(Math.cos(a)*R,H+Math.sin(a)*R,0))}pts.push(new T.Vector3(R,0,0));
   const cp=new T.CurvePath();for(let i=0;i<pts.length-1;i++)cp.add(new T.LineCurve3(pts[i],pts[i+1]));
   const arch=add(new T.TubeGeometry(cp,200,.05,8),gold,0,0,BZ);
   /* asymmetric florals along arch */
   for(let k=0;k<=40;k++){const a=Math.PI-k/40*Math.PI;if(k>8&&k<30)continue;const x=Math.cos(a)*R,y=H+Math.sin(a)*R;cluster(x,y,BZ,.38,16)}
   cluster(-R,.3,BZ,.55,30,1.4);cluster(R,.2,BZ,.4,18,1.2);
   if(bd==='swing'){const seat=add(new T.BoxGeometry(1.6,.12,.7),std(s.linen||'#F2E6D6'),0,.75,BZ+.2);const rope=std('#d3b17d',{metalness:.6});[-0.75,.75].forEach(x=>add(new T.CylinderGeometry(.015,.015,3.1,6),rope,x,2.3,BZ+.2));cluster(0,.9,BZ+.2,.4,14)}
  }else if(bd==='flowerwall'){
   const wall=add(new T.BoxGeometry(4.6,3.6,.2),std('#3f5a36'),0,1.9,BZ);
   for(let x=-2.15;x<=2.15;x+=.2)for(let y=.2;y<=3.6;y+=.2){blooms.push([x+(rnd()-.5)*.06,y+(rnd()-.5)*.06,BZ+.14,.11+rnd()*.03,fl[Math.floor(rnd()*fl.length)]])}
  }else{ /* drape */
   const g=new T.PlaneGeometry(5,4.4,90,30),p=g.attributes.position;for(let i=0;i<p.count;i++){const x=p.getX(i),y=p.getY(i);p.setZ(i,Math.sin(x*6)*.14*(1-(y+2.2)/6)+Math.cos(x*2)*.1)}g.computeVertexNormals();
   add(g,std(s.linen||'#F2E6D6',{side:T.DoubleSide,roughness:.9}),0,2.2,BZ,false);cluster(-2.3,3.9,BZ+.1,.6,30);cluster(2.3,3.9,BZ+.1,.5,22);cluster(-2.4,.2,BZ+.2,.6,26,1.3);
  }
  /* invisible tap target, so the open centre of an arch or swing is easy to hit */
  add(new T.PlaneGeometry(4.6,4),new T.MeshBasicMaterial({visible:false}),0,2,BZ-.1,false);
  part=null;
  /* stage platform */
  add(new T.CylinderGeometry(3.2,3.3,.18,48,1,false,0,Math.PI),std(s.floor==='grass'||garden?'#efe7dc':'#f3ede6',{roughness:.5}),0,.09,BZ-.3).rotation.y=Math.PI/2;
  if(s.sign){const sg=new T.Mesh(new T.PlaneGeometry(2.6,.82),new T.MeshBasicMaterial({map:neon(String(s.sign).slice(0,14),'#ffb38a'),transparent:true,depthWrite:false,blending:T.AdditiveBlending}));sg.position.set(0,bd==='flowerwall'?2.3:2.35,BZ+.25);root.add(sg);
   const nl=new T.PointLight(0xffb38a,.9,5,2);nl.position.set(0,2.3,BZ+1);root.add(nl)}
  if(s.balloons){const bm=fl.map(c=>new T.MeshStandardMaterial({color:c,roughness:.25,metalness:.1}));for(let i=0;i<26;i++){const side=i<14?-1:1;add(new T.SphereGeometry(.22+rnd()*.12,16,12),bm[i%bm.length],side*(2.4+rnd()*.6),rnd()*3.2+.3,BZ+.2+rnd()*.4)}}
  /* cake table */
  if(s.cake){const cx=3.6,cz=BZ+1.2;const tm=std(s.linen||'#F2E6D6',{roughness:.9});add(new T.CylinderGeometry(.6,.66,.78,32),tm,cx,.39,cz);const ck=std('#fbf5ec',{roughness:.5});[[.32,.3,.95],[.24,.26,1.23],[.17,.22,1.47]].forEach(([r,h,y])=>add(new T.CylinderGeometry(r,r,h,32),ck,cx,y,cz));cluster(cx+.1,1.62,cz,.12,6,1,.7);cluster(cx-.2,1.1,cz+.2,.12,5,1,.7)}
  /* lounge or mehndi seating */
  if(s.lounge){const rug=add(new T.PlaneGeometry(4,3),new T.MeshStandardMaterial({map:tex('rug',s.flowers?.[2]||'#8b3a3a'),roughness:.95}),-4.2,.01,BZ+1.8,false);rug.rotation.x=-Math.PI/2;
   const cm=(s.flowers||['#E9A23B']).map(c=>std(c,{roughness:.8}));for(let i=0;i<6;i++)add(new T.BoxGeometry(.7,.28,.7),cm[i%cm.length],-5.4+(i%3)*1.1,.14,BZ+1+Math.floor(i/3)*1.6)}
  /* tables */
  part='tables';
  const n=Math.max(1,Math.min(8,s.tableCount||6)),lin=std(s.linen||'#F2E6D6',{roughness:.92}),chairM=std(s.chairs||'#C9A45C',{roughness:.5,metalness:.3}),seatM=std('#f4ede4');
  const chair=(x,z,ry)=>{const g=new T.Group();const seat=new T.Mesh(new T.BoxGeometry(.42,.05,.42),seatM);seat.position.y=.46;g.add(seat);const back=new T.Mesh(new T.BoxGeometry(.42,.5,.04),chairM);back.position.set(0,.74,-.2);g.add(back);
   for(const [lx,lz] of [[-.18,-.18],[.18,-.18],[-.18,.18],[.18,.18]]){const l=new T.Mesh(new T.CylinderGeometry(.02,.02,.46,6),chairM);l.position.set(lx,.23,lz);g.add(l)}g.position.set(x,0,z);g.rotation.y=ry;g.traverse(o=>{o.castShadow=true;o.userData.part='tables'});root.add(g)};
  const candles=(x,z,k)=>{for(let i=0;i<k;i++){const a=i/k*6.283,cx=x+Math.cos(a)*.28,cz=z+Math.sin(a)*.28,h=.12+((i*37)%5)*.04;candleB.push([cx,.8+h/2,cz,h]);flames.push([cx,.8+h+.03,cz])}};
  const nc=s.candles==='many'?5:s.candles==='none'?0:3;
  if(s.tables==='long'){const rows=Math.min(3,Math.ceil(n/2)),len=6.5;for(let r=0;r<rows;r++){const x=(r-(rows-1)/2)*3.2,z=-.6;
    add(new T.BoxGeometry(1.1,.06,len),std('#c9b49a'),x,.76,z);add(new T.BoxGeometry(1.22,.7,len+.12),lin,x,.42,z);
    for(let k=0;k<7;k++){const zz=z-len/2+.5+k*(len-1)/6;cluster(x,.82,zz,.22,7,.6);chair(x-.85,zz,Math.PI/2);chair(x+.85,zz,-Math.PI/2);if(nc)candles(x,zz+.45,2)}}}
  else{const cols=n<=3?n:Math.ceil(n/2),rows=n<=3?1:2;let c=0;for(let r=0;r<rows;r++)for(let q=0;q<cols&&c<n;q++,c++){const x=(q-(cols-1)/2)*3.3,z=-1.6+r*3.4;
    add(new T.CylinderGeometry(.9,.9,.05,40),std('#c9b49a'),x,.77,z);const cl=add(new T.CylinderGeometry(.95,1.12,.76,48,1,true),lin,x,.39,z);cl.material.side=T.DoubleSide;
    add(new T.CylinderGeometry(.95,.95,.02,48),lin,x,.79,z);
    const vase=add(new T.CylinderGeometry(.08,.11,.22,16),new T.MeshStandardMaterial({color:C('#e9e2d8'),metalness:.2,roughness:.15,transparent:true,opacity:.6}),x,.91,z);
    cluster(x,1.08,z,.26,16,.7);if(s.centerpiece==='tall'){add(new T.CylinderGeometry(.02,.02,1,8),gold,x,1.4,z);cluster(x,1.95,z,.35,22)}
    if(nc)candles(x,z,nc);for(let k=0;k<8;k++){const a=k/8*6.283+.2;chair(x+Math.cos(a)*1.35,z+Math.sin(a)*1.35,-a-Math.PI/2)}}}
  /* overhead lights */
  part='lights';
  if(s.lights==='fairy'||garden){for(let st=0;st<6;st++){const z=-5+st*2.2;for(let k=0;k<=34;k++){const x=-8+k/34*16,y=(garden?4.2:5.6)-Math.sin(k/34*Math.PI)*.9;bulbs.push([x,y,z+Math.sin(k)*.05])}}}
  if(s.lights==='chandelier'||s.ceilingFlorals){const pos=s.tables==='long'?[[-1.6,0],[1.6,0]]:[[-3.3,-1.6],[0,-1.6],[3.3,-1.6],[-1.6,1.8],[1.6,1.8]];for(const [x,z] of pos){add(new T.CylinderGeometry(.01,.01,1.4,4),gold,x,6.2,z,false);const ring=add(new T.TorusGeometry(.6,.03,8,40),gold,x,5.5,z);ring.rotation.x=Math.PI/2;
    for(let k=0;k<18;k++){const a=k/18*6.283;cluster(x+Math.cos(a)*.6,5.45,z+Math.sin(a)*.6,.16,3);for(let d=1;d<5;d++)blooms.push([x+Math.cos(a)*.6,5.4-d*.16-rnd()*.1,z+Math.sin(a)*.6,.05,fl[(k+d)%fl.length]])}
    if(s.lights==='chandelier'){const pl=new T.PointLight(0xffd7a0,.5,7,2);pl.position.set(x,5.1,z);root.add(pl);for(let k=0;k<8;k++){const a=k/8*6.283;flames.push([x+Math.cos(a)*.6,5.6,z+Math.sin(a)*.6])}}}}
  if(s.lights==='lanterns'){const lm=new T.MeshStandardMaterial({color:C('#c8742a'),emissive:C('#e8822a'),emissiveIntensity:.75,roughness:.5});for(let i=0;i<34;i++){const x=(rnd()-.5)*15,z=-5+rnd()*9,y=4.4+rnd()*1.4;add(new T.CylinderGeometry(.16,.2,.36,10),lm,x,y,z,false);add(new T.CylinderGeometry(.005,.005,6.8-y,4),gold,x,y+(6.8-y)/2,z,false)}}
  /* instanced blooms/leaves/bulbs/candles */
  const dummy=new T.Object3D();
  if(blooms.length){const im=new T.InstancedMesh(bloomG,blooming(new T.MeshStandardMaterial({roughness:.65,vertexColors:false})),blooms.length);im.userData.partAt=i=>blooms[i][2]<BZ+.5?'backdrop':blooms[i][1]>4?'lights':'flowers';blooms.forEach((b,i)=>{dummy.position.set(b[0],b[1],b[2]);dummy.rotation.set(rnd()*.6,rnd()*6.28,rnd()*.6);dummy.scale.setScalar(b[3]);dummy.updateMatrix();im.setMatrixAt(i,dummy.matrix);im.setColorAt(i,b[4])});im.castShadow=true;im.receiveShadow=true;root.add(im)}
  if(leaves.length){const im=new T.InstancedMesh(leafG,blooming(std('#6f8160',{roughness:.8})),leaves.length);im.userData.partAt=i=>leaves[i][2]<BZ+.5?'backdrop':leaves[i][1]>4?'lights':'flowers';leaves.forEach((b,i)=>{dummy.position.set(b[0],b[1],b[2]);dummy.rotation.set((rnd()-.5)*.8,b[4],(rnd()-.5)*.8);dummy.scale.setScalar(b[3]);dummy.updateMatrix();im.setMatrixAt(i,dummy.matrix)});root.add(im)}
  if(candleB.length){const im=new T.InstancedMesh(new T.CylinderGeometry(.035,.035,1,10),std('#fbf6ee',{roughness:.5}),candleB.length);im.userData.part='lights';candleB.forEach((b,i)=>{dummy.position.set(b[0],b[1],b[2]);dummy.rotation.set(0,0,0);dummy.scale.set(1,b[3],1);dummy.updateMatrix();im.setMatrixAt(i,dummy.matrix)});im.castShadow=true;root.add(im)}
  const glowTex=(()=>{const c=document.createElement('canvas');c.width=c.height=64;const g=c.getContext('2d');const gr=g.createRadialGradient(32,32,0,32,32,32);gr.addColorStop(0,'rgba(255,240,210,1)');gr.addColorStop(.25,'rgba(255,190,110,.8)');gr.addColorStop(1,'rgba(255,150,60,0)');g.fillStyle=gr;g.fillRect(0,0,64,64);return new T.CanvasTexture(c)})();
  const pts=(arr,size)=>{if(!arr.length)return null;const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(arr.flat(),3));const p=new T.Points(g,new T.PointsMaterial({map:glowTex,size,transparent:true,depthWrite:false,blending:T.AdditiveBlending,sizeAttenuation:true}));p.userData.part='lights';root.add(p);return p};
  const bp=pts(bulbs,.32),fp=pts(flames,.26);
  /* lights */
  const amb=new T.HemisphereLight(garden?0xf3f1e6:0xffeedd,garden?0x5f7a45:0x3a2421,garden?.65:.55);root.add(amb);
  const key=new T.DirectionalLight(garden?0xfff2dc:0xffe2c4,garden?.95:.9);key.position.set(6,12,8);key.castShadow=true;key.shadow.mapSize.set(1024,1024);const sc=key.shadow.camera;sc.left=-12;sc.right=12;sc.top=12;sc.bottom=-12;sc.far=40;key.shadow.bias=-.0004;key.shadow.radius=4;root.add(key);
  const warm=new T.PointLight(0xffb070,garden?.5:1.1,16,2);warm.position.set(0,2.2,0);root.add(warm);
  const front=new T.SpotLight(0xfff0e0,garden?.4:1.1,20,.5,.6,1);front.position.set(0,6,3);front.target.position.set(0,1.6,BZ);root.add(front);root.add(front.target);
  /* evening: extra table glow, stars and moon fade in; light count stays fixed so shaders never recompile */
  const glows=[[-3.6,1.7,.2],[3.6,1.7,.2],[0,3,-3.6]].map(p=>{const l=new T.PointLight(0xffa45c,0,10,2);l.position.set(...p);root.add(l);return l});
  let sky=null;
  if(garden){sky=new T.Group();const sp=[];for(let i=0;i<420;i++){const a=rnd()*6.283,e=.12+rnd()*1.35;sp.push(Math.cos(a)*Math.cos(e)*70,Math.sin(e)*70,Math.sin(a)*Math.cos(e)*70)}
   const sg=new T.BufferGeometry();sg.setAttribute('position',new T.Float32BufferAttribute(sp,3));sky.add(new T.Points(sg,new T.PointsMaterial({color:0xe8edff,size:1.8,sizeAttenuation:false,transparent:true,opacity:0,fog:false,depthWrite:false})));
   const moon=new T.Mesh(new T.SphereGeometry(2.1,24,16),new T.MeshBasicMaterial({color:0xfff3d6,transparent:true,opacity:0,fog:false}));moon.position.set(-20,22,-52);sky.add(moon);root.add(sky)}
  /* falling petals */
  const pg=new T.CircleGeometry(.07,7);pg.scale(1,.62,1);
  const petals=new T.InstancedMesh(pg,new T.MeshStandardMaterial({side:T.DoubleSide,roughness:.8}),mob?45:90);petals.frustumCulled=false;petals.raycast=()=>{};
  const seeds=[];for(let i=0;i<petals.count;i++){seeds.push([(rnd()-.5)*15,rnd()*6,-6+rnd()*13,.25+rnd()*.35,rnd()*6.28]);petals.setColorAt(i,fl[i%fl.length])}
  root.add(petals);
  const base=[amb,key,warm,front].map(l=>l.intensity),dayBg=new T.Color(bg),nightBg=new T.Color(garden?'#101a33':'#170f14'),dayKey=key.color.clone(),nightKey=C(garden?'#8ea6ff':'#ffc58a');
  live={
   night(k){amb.intensity=base[0]*(1-.7*k);key.intensity=base[1]*(1-.78*k);key.color.copy(dayKey).lerp(nightKey,k);warm.intensity=base[2]*(1+(garden?.9:.15)*k);front.intensity=base[3]*(1-(garden?.25:.6)*k);
    glows.forEach(l=>{l.intensity=(garden?1.1:.75)*k});scene.background.copy(dayBg).lerp(nightBg,k);scene.fog.color.copy(scene.background);sky&&sky.children.forEach(o=>{o.material.opacity=k});if(bp)bp.material.size=.32+.16*k},
   flicker(el,k){if(fp)fp.material.size=.24+.12*k+Math.sin(el*9)*.02+Math.sin(el*23)*.015},
   petals(el,on){petals.visible=on;if(!on)return;seeds.forEach((p,i)=>{const y=((p[1]-el*p[3])%6+6)%6;dummy.position.set(p[0]+Math.sin(el*.7+p[4])*.5,y+.02,p[2]+Math.cos(el*.5+p[4])*.4);dummy.rotation.set(el*p[3]*3+p[4],p[4]+el*.6,el*p[3]*2);dummy.scale.setScalar(1);dummy.updateMatrix();petals.setMatrixAt(i,dummy.matrix)});petals.instanceMatrix.needsUpdate=true}
  };
  /* The layout is static between builds, so shadows are rendered once per build. */
  rd.shadowMap.autoUpdate=false;rd.shadowMap.needsUpdate=true;
 }
 function size(){const w=cv.clientWidth,h=cv.clientHeight;if(!w)return;rd.setSize(w,h,false);cam.aspect=w/h;cam.fov=w<600?55:42;cam.updateProjectionMatrix();if(root)frame()}
 new ResizeObserver(size).observe(cv);
 const views=[[.35,.32,15],[0,.08,8.5],[-.7,.55,17],[0,.95,15]];
 const orbit=(th,ph,r)=>new T.Vector3(Math.sin(th)*Math.cos(ph)*r,target.y+Math.sin(ph)*r,target.z+Math.cos(th)*Math.cos(ph)*r);
 /* cinematic tour: entrance, over the tables, up to the stage, then a crane shot back to the overview */
 const TOUR=20,V=(...a)=>new T.Vector3(...a);
 const path=new T.CatmullRomCurve3([V(0,4.2,13.5),V(1.2,2.5,8),V(1.6,2.1,3),V(1.1,1.9,-.6),V(-.7,1.9,-1.6),V(-3.6,2.8,.6),V(-5.2,4.4,6),orbit(...views[0])],false,'centripetal');
 const gaze=new T.CatmullRomCurve3([V(0,1.6,-3),V(0,1.4,-3),V(0,1.3,-4.5),V(0,1.7,-5.6),V(.2,2,-5.6),V(.8,1.2,-3),V(.4,1.2,-1.5),target.clone()],false,'centripetal');
 function endTour(){if(!tour)return;const done=tour.done;tour=null;done&&done()}
 let onPick=null;const ray=new T.Raycaster();ray.params.Points.threshold=.22;
 function pick(e){if(!root||!onPick)return;const b=cv.getBoundingClientRect();ray.setFromCamera(new T.Vector2((e.clientX-b.left)/b.width*2-1,1-(e.clientY-b.top)/b.height*2),cam);
  const hit=ray.intersectObject(root,true)[0];if(!hit)return;
  const u=hit.object.userData,id=u.partAt?u.partAt(hit.instanceId):u.part;if(id)onPick(id)}
 cv.addEventListener('pointerdown',e=>{endTour();drag={x:e.clientX,y:e.clientY,t:theta,p:phi,moved:false};cv.setPointerCapture(e.pointerId)});
 cv.addEventListener('pointermove',e=>{if(!drag)return;if(Math.hypot(e.clientX-drag.x,e.clientY-drag.y)>6)drag.moved=true;if(!drag.moved)return;theta=drag.t-(e.clientX-drag.x)*.006;phi=Math.max(.04,Math.min(1.1,drag.p+(e.clientY-drag.y)*.004))});
 cv.addEventListener('pointerup',e=>{const tap=drag&&!drag.moved;drag=null;if(tap)pick(e)});cv.addEventListener('pointercancel',()=>drag=null);
 cv.addEventListener('keydown',e=>{if(!['ArrowLeft','ArrowRight','ArrowUp','ArrowDown','+','-'].includes(e.key))return;e.preventDefault();endTour();if(e.key==='ArrowLeft')theta-=.15;if(e.key==='ArrowRight')theta+=.15;if(e.key==='ArrowUp')phi=Math.min(1.1,phi+.12);if(e.key==='ArrowDown')phi=Math.max(.04,phi-.12);if(e.key==='+')rad=Math.max(6,rad-1);if(e.key==='-')rad=Math.min(25,rad+1);frame()});
 new IntersectionObserver(es=>{vis=es[es.length-1].isIntersecting;if(vis&&!raf){last=performance.now();loop()}}).observe(cv);
 const showPetals=()=>!still()&&(nightTo===1||!!tour);
 function frame(){if(!root)return;const now=performance.now(),dt=Math.min(.05,(now-last)/1000),el=(now-t0)/1000;last=now;
  if(spin&&!drag&&!still())theta+=dt*.1;
  anim=still()?1:Math.min(1,anim+dt*1.6);grow.value=still()?1:Math.min(1,grow.value+dt*.8);
  if(nightK!==nightTo)nightK=still()?nightTo:nightTo>nightK?Math.min(nightTo,nightK+dt*.7):Math.max(nightTo,nightK-dt*.7);
  live.night(nightK*nightK*(3-2*nightK));live.flicker(el,nightK);live.petals(el,showPetals());
  if(tour){tour.t=Math.min(1,tour.t+dt/TOUR);const u=tour.t*tour.t*(3-2*tour.t);cam.position.copy(path.getPoint(u));cam.lookAt(gaze.getPoint(u));if(tour.t===1){[theta,phi,rad]=views[0];viewIdx=0;endTour()}}
  else{const e=1-Math.pow(1-anim,3);cam.position.copy(orbit(theta,phi,rad+(1-e)*6));cam.lookAt(target)}
  rd.render(scene,cam)}
 function loop(){raf=0;if(!vis)return;if(spin||drag||tour||anim<1||grow.value<1||nightK!==nightTo||showPetals())frame();else last=performance.now();raf=requestAnimationFrame(loop)}
 const engine={
  build:(s,restyle=false)=>{build(s);anim=restyle?1:0;grow.value=0;last=performance.now();size();frame()},
  spin:v=>{spin=v},
  view:()=>{endTour();viewIdx=(viewIdx+1)%views.length;[theta,phi,rad]=views[viewIdx];anim=.6;frame()},
  zoom:d=>{endTour();rad=Math.max(6,Math.min(25,rad+d));frame()},
  night:on=>{nightTo=on?1:0;frame()},
  /* Returns false when motion is reduced: the caller then gets a still camera change instead. */
  tour:done=>{if(tour){endTour();frame();return false}if(still()){engine.view();return false}tour={t:0,done};return true},
  onPick:f=>{onPick=f},
  /* Renders one 1600x1000 frame and returns it as a canvas. */
  snapshot:()=>{const pr=rd.getPixelRatio();rd.setPixelRatio(1);rd.setSize(1600,1000,false);cam.aspect=1.6;cam.fov=42;cam.updateProjectionMatrix();grow.value=1;anim=1;rd.render(scene,cam);const c=document.createElement('canvas');c.width=1600;c.height=1000;c.getContext('2d').drawImage(cv,0,0);rd.setPixelRatio(pr);size();return c}
 };
 return engine;
};
