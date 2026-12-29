/* Local Three.js hero renderer. Uses the site's bundled Three.js r128. */
window.createMaheerHeroScene = function createMaheerHeroScene(canvas, options) {
  const T = window.THREE;
  if (!T) throw new Error("Three.js unavailable");
  const renderer = new T.WebGLRenderer({ canvas, alpha: true, antialias: true, powerPreference: "high-performance" });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
  renderer.outputEncoding = T.sRGBEncoding;
  renderer.toneMapping = T.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.12;
  renderer.setClearColor(0, 0);
  const scene = new T.Scene();
  const camera = new T.PerspectiveCamera(38, 1, .1, 60);
  camera.position.set(2.3, 1.6, 6.8);
  camera.lookAt(0, -.36, 0);
  scene.add(new T.HemisphereLight(0xffebd9, 0x946d82, 1.1));
  function light(color, intensity, x, y, z) {
    const l = new T.DirectionalLight(color, intensity);
    l.position.set(x,y,z); scene.add(l);
  }
  light(0xffe9d3, 2.1, 3,5,4);
  light(0xf6b6b3, 1.7, -3,2,-3);
  light(0xffffff, .65, -2,1,3);

  // Small locally generated studio environment for metallic highlights.
  const faces = Array.from({ length: 6 }, (_, i) => {
    const face = document.createElement("canvas");
    face.width = face.height = 128;
    const ctx = face.getContext("2d");
    const gradient = ctx.createLinearGradient(0, 0, 128, 128);
    gradient.addColorStop(0, "#fff3e1");
    gradient.addColorStop(.24, i % 2 ? "#e4bcb4" : "#fffaf0");
    gradient.addColorStop(.4, "#9f807c");
    gradient.addColorStop(.7, "#f9dec5");
    gradient.addColorStop(1, "#a58f89");
    ctx.fillStyle = gradient; ctx.fillRect(0,0,128,128);
    ctx.fillStyle = "#fff9ed"; ctx.fillRect(20+i*4, 15, 17, 80);
    return face;
  });
  const environment = new T.CubeTexture(faces);
  environment.encoding = T.sRGBEncoding; environment.needsUpdate = true;
  scene.environment = environment;
  const cluster = new T.Group(); scene.add(cluster);
  const material = (color, props = {}) => new T.MeshStandardMaterial({ color, roughness: .45, ...props });
  const metal = color => new T.MeshPhysicalMaterial({ color, metalness: .82, roughness: .2, clearcoat: .6, envMapIntensity: 1.3 });
  function mesh(parent, geometry, mat, x=0, y=0, z=0) {
    const m = new T.Mesh(geometry, mat);
    m.position.set(x,y,z); parent.add(m); return m;
  }
  function group(parent, x=0, y=0, z=0) {
    const g = new T.Group(); g.position.set(x,y,z); parent.add(g); return g;
  }
  const gold = metal(0xc99b62), rose = metal(0xd49a87);
  mesh(cluster, new T.CylinderGeometry(2.04,2.12,.22,80), gold, 0,-1.64,0);
  mesh(cluster, new T.CylinderGeometry(2.02,2.02,.09,80), material(0xf1ded0), 0,-1.49,0);
  const rim = mesh(cluster, new T.RingGeometry(1.88,1.90,80), gold, 0,-1.437,0);
  rim.rotation.x = -Math.PI/2;

  const wedding = group(cluster), birthday = group(cluster), corporate = group(cluster);
  const arch = group(wedding, 0,-.12,-.35);
  mesh(arch, new T.TorusGeometry(1.05,.055,16,80,Math.PI), rose, 0,.66,0);
  for (const side of [-1,1]) {
    mesh(arch, new T.CylinderGeometry(.055,.055,2.04,16), rose, side*1.05,-.36,0);
    const cloth = new T.PlaneGeometry(.48,2.45,16,32);
    const pos = cloth.attributes.position;
    for (let i=0; i<pos.count; i++) {
      const x=pos.getX(i), y=pos.getY(i);
      pos.setZ(i,.07*Math.cos(x*32)+.11*Math.sin(y*2.5));
      pos.setX(i,x+.09*Math.sin(y*2));
    }
    cloth.computeVertexNormals();
    mesh(arch, cloth, material(0xf3c1bb,{roughness:.85, side:T.DoubleSide}), side*.85,-.22,.06);
    const ring = mesh(wedding,new T.TorusGeometry(.46,.095,20,64),rose,side*.35,-.68,.55);
    ring.rotation.set(.8,side*.4,side*.5);
  }
  const pearl = new T.MeshPhysicalMaterial({color:0xffecd9,metalness:.18,roughness:.19,clearcoat:1});
  for (let i=0;i<15;i++) {
    const a=i/14*Math.PI*1.12+.1, r=.085+(i%4)*.028;
    mesh(wedding,new T.SphereGeometry(r,20,14),pearl,Math.cos(a)*1.45,-1.34+r*.55,.45+Math.sin(a)*.78);
  }

  const balloons = [
    [-.95,.53,-.28,0xf29ba7],[-.35,1.05,-.5,0xeab850],
    [.38,.81,-.45,0x9caf88],[.96,.42,-.24,0xd985a7],
  ];
  balloons.forEach(([x,y,z,color]) => {
    const b=group(birthday,x,y,z);
    const satin=new T.MeshPhysicalMaterial({color,roughness:.23,clearcoat:.85});
    const ball=mesh(b,new T.SphereGeometry(1,28,20),satin);
    ball.scale.set(.38,.49,.38);
    mesh(b,new T.ConeGeometry(.075,.12,12),satin,0,-.49,0).rotation.x=Math.PI;
    mesh(b,new T.CylinderGeometry(.008,.008,.88,8),gold,0,-.96,0);
  });
  const gift=group(birthday,-.56,-1.03,.44); gift.rotation.y=.22;
  mesh(gift,new T.BoxGeometry(.88,.65,.76),material(0xd58995));
  mesh(gift,new T.BoxGeometry(.15,.68,.78),gold);
  mesh(gift,new T.BoxGeometry(.9,.68,.13),gold);
  for (const side of [-1,1]) {
    const bow=mesh(gift,new T.TorusGeometry(.22,.053,12,32),gold,side*.2,.43,0);
    bow.scale.set(1,.68,.55); bow.rotation.z=side*-.4;
  }
  const cake=group(birthday,.61,-1.17,.28);
  mesh(cake,new T.CylinderGeometry(.46,.46,.49,40),material(0xf3c2bd));
  mesh(cake,new T.CylinderGeometry(.47,.47,.09,40),material(0xfff0dc),0,.25,0);
  const topper=group(cake,0,.49,0);
  mesh(topper,new T.CylinderGeometry(.022,.022,.34,12),gold);
  mesh(topper,new T.OctahedronGeometry(.15),gold,0,.22,0);

  mesh(corporate,new T.CylinderGeometry(1.02,1.12,.38,64),material(0x59634e,{metalness:.4}),0,-.67,0);
  const cube=group(corporate,0,.22,0);
  mesh(cube,new T.BoxGeometry(1.18,1.18,1.18),
    new T.MeshPhysicalMaterial({color:0xb8d0bd,metalness:.1,roughness:.12,transparent:true,opacity:.68,clearcoat:1}));
  mesh(cube,new T.BoxGeometry(1.19,1.19,1.19),
    new T.MeshBasicMaterial({color:0xd4ae71,wireframe:true,transparent:true,opacity:.35}));
  for (const side of [-1,1]) {
    const shape=mesh(corporate,side<0?new T.IcosahedronGeometry(.3):new T.OctahedronGeometry(.31),
      metal(side<0?0x9caf88:0xbd9870),side*1.38,-.63,.15);
    shape.rotation.set(.25,.4,.3);
  }
  const beam=mesh(corporate,new T.ConeGeometry(.7,1.8,48,1,true),
    new T.MeshBasicMaterial({color:0xfff1c9,transparent:true,opacity:.09,depthWrite:false,side:T.DoubleSide}),0,1.5,0);
  beam.rotation.x=Math.PI;
  const grid=new T.GridHelper(3.6,12,0xbc9e75,0xbc9e75);
  grid.position.y=-1.435; corporate.add(grid);

  const groups={wedding,birthday,corporate};
  const weights={wedding:0,birthday:0,corporate:0};
  let theme=options.theme, active=options.active, disposed=false, frame=0, last=0, elapsed=0;
  weights[theme]=1;
  // Each group has its own materials. Preserve original opacity for crossfading.
  const fades={};
  for (const name of Object.keys(groups)) {
    const mats=new Map();
    groups[name].traverse(object => {
      if (!object.material) return;
      for (const mat of Array.isArray(object.material)?object.material:[object.material]) {
        // Shared stage-independent gold materials must be cloned per theme.
        if (!mats.has(mat)) mats.set(mat,mat.opacity);
      }
    });
    fades[name]=mats;
  }
  // Clone shared materials within each theme so one fade cannot affect another.
  for (const name of Object.keys(groups)) {
    const clones=new Map(), originals=new Map();
    groups[name].traverse(object => {
      if (!object.material) return;
      const clone=mat => {
        if (!clones.has(mat)) {
          const copy=mat.clone(); clones.set(mat,copy); originals.set(copy,mat.opacity);
        }
        return clones.get(mat);
      };
      object.material=Array.isArray(object.material)?object.material.map(clone):clone(object.material);
    });
    fades[name]=originals;
  }

  const particleGroups=[];
  function particles(parent,count,color,petals) {
    const obj=new T.InstancedMesh(new T.SphereGeometry(1,8,6),material(color),count);
    obj.frustumCulled=false; parent.add(obj);
    particleGroups.push({obj,count,petals});
  }
  const small=canvas.clientWidth<500;
  particles(wedding,small?12:30,0xef9e9f,true);
  particles(birthday,small?18:42,0xd7a73d,false);
  // Particle meshes were added after the fade map.
  for (const name of ["wedding","birthday"]) {
    groups[name].traverse(object => {
      if (object.material && !fades[name].has(object.material)) fades[name].set(object.material,object.material.opacity);
    });
  }
  const dummy=new T.Object3D();
  let down=false, px=0, pt=0, rotation=0, velocity=0, mx=0, my=0, spring=0, speed=0;
  function resize() {
    if (disposed) return;
    const w=Math.max(1,canvas.clientWidth), h=Math.max(1,canvas.clientHeight);
    renderer.setSize(w,h,false); camera.aspect=w/h;
    // Narrow canvases widen the view so the podium is never cropped at the sides.
    camera.fov=2*Math.atan(Math.tan(19*Math.PI/180)/Math.min(1,w/h))*180/Math.PI;
    camera.updateProjectionMatrix();
    if (!active) renderer.render(scene,camera);
  }
  function draw(now) {
    if (disposed || !active) return;
    const dt=last?Math.min((now-last)/1000,.04):.016;
    last=now; elapsed+=dt;
    speed+=((1-spring)*100-speed*15)*dt; spring+=speed*dt;
    cluster.scale.setScalar(Math.max(.001,spring));
    if (!down) { rotation+=velocity*dt; velocity*=Math.exp(-4*dt); }
    const damp=1-Math.exp(-5*dt);
    cluster.rotation.y+=(rotation+Math.sin(elapsed*.36)*.12+mx*.16-cluster.rotation.y)*damp;
    cluster.rotation.x+=(.05-my*.11-cluster.rotation.x)*damp;
    for (const name of Object.keys(groups)) {
      const target=name===theme?1:0;
      weights[name]+=(target-weights[name])*(1-Math.exp(-6*dt));
      if (Math.abs(weights[name]-target)<.001) weights[name]=target;
      const w=weights[name], g=groups[name];
      g.visible=w>.005; g.scale.setScalar(.94+.06*w);
      for (const [mat,opacity] of fades[name]) {
        mat.transparent=true; mat.opacity=opacity*w; mat.depthWrite=w>.96&&opacity>.9;
      }
    }
    cube.rotation.y=elapsed*.22;
    topper.position.y=.49+Math.sin(elapsed*2)*.045;
    for (const {obj,count,petals} of particleGroups) {
      if (!obj.parent.visible) continue;
      for (let i=0;i<count;i++) {
        const phase=i*2.399, size=.035+((i*17)%11)*.003;
        dummy.position.set(Math.sin(i*71.73)*1.85+Math.sin(elapsed*.6+phase)*.14,
          2.1-((i*.6180339%1*4+elapsed*.13)%4),Math.cos(i*13.7)*1.05);
        dummy.rotation.set(elapsed*.4+phase,elapsed*.25,phase+elapsed*.35);
        dummy.scale.set(size,petals?size*1.7:size,petals?size*.28:size*.24);
        dummy.updateMatrix(); obj.setMatrixAt(i,dummy.matrix);
      }
      obj.instanceMatrix.needsUpdate=true;
    }
    renderer.render(scene,camera);
    frame=requestAnimationFrame(draw);
  }
  function pointerDown(e) {
    if (e.button!==0) return;
    down=true; px=e.clientX; pt=performance.now(); velocity=0;
    canvas.setPointerCapture(e.pointerId);
  }
  function pointerMove(e) {
    const r=canvas.getBoundingClientRect();
    if (e.pointerType==="mouse") {
      mx=((e.clientX-r.left)/r.width-.5)*2; my=((e.clientY-r.top)/r.height-.5)*2;
    }
    if (down) {
      const now=performance.now(), dx=e.clientX-px;
      rotation+=dx*.009; velocity=Math.max(-4,Math.min(4,dx*.009/Math.max(.016,(now-pt)/1000)));
      px=e.clientX; pt=now;
    }
  }
  function pointerUp() { down=false; }
  function pointerCancel() { down=false; velocity=0; }
  function pointerLeave() { mx=0; my=0; }
  function key(e) {
    if (e.key!=="ArrowLeft"&&e.key!=="ArrowRight") return;
    e.preventDefault(); rotation+=e.key==="ArrowRight"?.35:-.35;
  }
  function lost(e) { e.preventDefault(); options.onFailure(); }
  canvas.addEventListener("pointerdown",pointerDown);
  canvas.addEventListener("pointermove",pointerMove);
  canvas.addEventListener("pointerup",pointerUp);
  canvas.addEventListener("pointercancel",pointerCancel);
  canvas.addEventListener("pointerleave",pointerLeave);
  canvas.addEventListener("keydown",key);
  canvas.addEventListener("webglcontextlost",lost);
  const observer=new ResizeObserver(resize); observer.observe(canvas); resize();
  if (active) frame=requestAnimationFrame(draw);
  return {
    setTheme(value) { if (groups[value]) theme=value; },
    setActive(value) {
      if (active===value||disposed) return;
      active=value; cancelAnimationFrame(frame); last=0;
      if (active) frame=requestAnimationFrame(draw);
    },
    dispose() {
      if (disposed) return;
      disposed=true; cancelAnimationFrame(frame); observer.disconnect();
      canvas.removeEventListener("pointerdown",pointerDown);
      canvas.removeEventListener("pointermove",pointerMove);
      canvas.removeEventListener("pointerup",pointerUp);
      canvas.removeEventListener("pointercancel",pointerCancel);
      canvas.removeEventListener("pointerleave",pointerLeave);
      canvas.removeEventListener("keydown",key);
      canvas.removeEventListener("webglcontextlost",lost);
      const geometries=new Set(), materials=new Set();
      scene.traverse(o => {
        if (o.geometry) geometries.add(o.geometry);
        if (o.material) for (const m of Array.isArray(o.material)?o.material:[o.material]) materials.add(m);
      });
      geometries.forEach(g=>g.dispose()); materials.forEach(m=>m.dispose());
      environment.dispose(); renderer.dispose();
    },
  };
};
