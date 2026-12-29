/* Maheer motion system. Progressive, respectful of reduced-motion and touch devices. */
(()=>{
 'use strict';
 const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
 const cfg=JSON.parse($('#siteData').textContent),t=cfg.t;
 const hero=$('.hero-editorial, .premium-hero'),toggle=$('#motionToggle'),mq=matchMedia('(prefers-reduced-motion: reduce)'),fine=matchMedia('(hover:hover) and (pointer:fine)');
 const root=document.documentElement;
 let paused=mq.matches,bloom=null,heroVisible=true,raf=0,mx=0,my=0,lastPointer={x:0,y:0},userOverride=false;
 function setPaused(on,explicit=false){
   paused=!!on;if(explicit){userOverride=true;root.classList.toggle('motion-opt-in',!paused)}root.classList.toggle('motion-paused',paused);
   if(toggle){toggle.setAttribute('aria-pressed',String(paused));$('#motionLabel').textContent=paused?t.motionPlay:t.motionPause;toggle.querySelector('.motion-symbol').textContent=paused?'▶':'Ⅱ';}
   if(paused){mx=my=0;hero.style.setProperty('--hero-x','0px');hero.style.setProperty('--hero-y','0px');hero.style.setProperty('--hero-scroll','0px');hero.style.setProperty('--near-x','0px');hero.style.setProperty('--near-y','0px');$$('.depth-card').forEach(el=>{el.style.setProperty('--card-x','0deg');el.style.setProperty('--card-y','0deg')});if($('#rotate')?.getAttribute('aria-pressed')==='true')$('#rotate').click()}
   bloom?.pause(paused);if(!paused)queue();
 }
 function update(){
   raf=0;if(paused||!heroVisible)return;
   // Small, physically layered motion. Text and controls remain anchored.
   const r=hero.getBoundingClientRect(),p=Math.max(0,Math.min(1,(-r.top+70)/(r.height||1)));
   hero.style.setProperty('--hero-x',(-mx*13).toFixed(1)+'px');hero.style.setProperty('--hero-y',(-my*10).toFixed(1)+'px');
   hero.style.setProperty('--hero-scroll',(p*18).toFixed(1)+'px');
   hero.style.setProperty('--near-x',(mx*30).toFixed(1)+'px');hero.style.setProperty('--near-y',(my*23-p*13).toFixed(1)+'px');
 }
 function queue(){if(!raf&&!paused&&heroVisible)raf=requestAnimationFrame(update)}
 hero.addEventListener('pointermove',e=>{if(!fine.matches||paused)return;const b=hero.getBoundingClientRect();mx=(e.clientX-b.left)/b.width*2-1;my=(e.clientY-b.top)/b.height*2-1;lastPointer={x:e.clientX,y:e.clientY};queue()},{passive:true});
 hero.addEventListener('pointerleave',()=>{mx=my=0;queue()},{passive:true});
 addEventListener('scroll',queue,{passive:true});addEventListener('resize',queue,{passive:true});
 new IntersectionObserver(es=>{heroVisible=es[0].isIntersecting;heroVisible&&queue()},{threshold:0}).observe(hero);
 toggle?.addEventListener('click',()=>setPaused(!paused,true));
 mq.addEventListener?.('change',e=>{if(!userOverride)setPaused(e.matches)});
 setPaused(paused);
 // Perspective cards use explicit pointer-only input, never tilt on touch or keyboard.
 for(const el of $$('.service,.gallery-item')){
   el.classList.add('depth-card');
   el.addEventListener('pointermove',e=>{if(paused||!fine.matches)return;const b=el.getBoundingClientRect();el.style.setProperty('--card-x',((.5-(e.clientY-b.top)/b.height)*5).toFixed(2)+'deg');el.style.setProperty('--card-y',(((e.clientX-b.left)/b.width-.5)*6).toFixed(2)+'deg')},{passive:true});
   el.addEventListener('pointerleave',()=>{el.style.setProperty('--card-x','0deg');el.style.setProperty('--card-y','0deg')},{passive:true});
 }
 // No content is hidden for search or without JavaScript.
 const reveal=new IntersectionObserver(entries=>{entries.forEach(e=>{if(e.isIntersecting){reveal.unobserve(e.target);if(!paused)e.target.classList.add('motion-enter')}})},{threshold:.13});
 $$('.section-head,.about-copy,.bloom-copy,.steps,.concept').forEach(el=>reveal.observe(el));
 // Load the 3D atelier once near the viewport. Three.js is shared with the existing planner.
 const art=$('#bloomArt'),canvas=$('#bloomCanvas'),still=$('#bloomStill'),status=$('#bloomStatus'),controls=$('#bloomControls'),range=$('#bloomRange');
 let pending=false,failed=false;
 async function loadBloom(){
  if(pending||bloom||failed)return;pending=true;status.textContent=t.bloomLoading;
  try{
    await window.maheerLoadScript('/assets/three.min.js');
    await window.maheerLoadScript('/assets/bloom.js');
    canvas.hidden=false;
    bloom=window.createMaheerBloom(canvas,{reduced:paused,onBloom:p=>{range.value=String(p)}});
    canvas.addEventListener('webglcontextlost',e=>{e.preventDefault();bloom?.dispose();bloom=null;fallback()},{once:true});
    art.classList.add('is-ready');still.hidden=true;controls.hidden=false;status.textContent='';$('#bloomCaption').textContent=t.bloomView;
    if(paused)bloom.pause(true);
  }catch(err){console.warn('Floral 3D fallback:',err);fallback()}finally{pending=false}
 }
 function fallback(){failed=true;art.classList.remove('is-ready');canvas.hidden=true;still.hidden=false;controls.hidden=true;status.textContent=t.bloomFallback;$('#bloomCaption').textContent=t.bloomStill}
 const bloomObserver=new IntersectionObserver(es=>{if(es.some(e=>e.isIntersecting)){bloomObserver.disconnect();loadBloom()}},{rootMargin:'200px'});
 bloomObserver.observe(art);
 range.addEventListener('input',()=>bloom?.setAmount(Number(range.value)/100));
 $('#bloomLeft').addEventListener('click',()=>bloom?.turn(-.42));
 $('#bloomRight').addEventListener('click',()=>bloom?.turn(.42));
 $('#bloomReplay').addEventListener('click',()=>{if(bloom){bloom.replay();if(!paused)range.value='4'}});
})();
