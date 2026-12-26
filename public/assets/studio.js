/* 3D design studio: planner form, tap-to-restyle, tour, evening mode, photo and share link.
   Used by the homepage section and the dedicated studio page. */
(()=>{
'use strict';
const $=s=>document.querySelector(s);
const data=JSON.parse($('#siteData').textContent), t=data.t, lang=data.lang;
const lookup=(arr,id)=>arr.find(x=>x.id===id)||arr[0];
const local=(en,nl,de)=>({en,nl,de})[lang];
const eventWords={wedding:/wedding|bride|ceremony|bruiloft|huwelijk|hochzeit|trauung/i,engagement:/engage|proposal|verloving|aanzoek|verlobung|heiratsantrag/i,birthday:/birthday|jubilee|verjaardag|geboortedag|geburtstag/i,mehndi:/mehndi|nikah|henna|haldi|sangeet|walima/i,shower:/shower|babyfeest|babyfeestje|gender reveal/i,corporate:/brand|corporate|launch|bedrijf|merk|firmenevent|firma|produkteinführung/i};
const styles={romantic:/romantic|romantisch|blush|rosé|zacht|soft|pastel/i,royal:/royal|luxury|luxe|luxuriös|luxus|glamour|maroon|chandelier|kroonluchter|kronleuchter/i,minimal:/minimal|modern|clean|simpel|schlicht/i,garden:/botanical|botanisch|wildflower|wildbloem|wildblumen|greenery|eucalyptus/i,festive:/festive|feestelijk|festlich|mehndi|marigold|tagetes|lantaarn|lantern|laterne/i,champagne:/champagne|champagner|(?<!mari)gold|goud/i};
const venueWords={garden:/garden|outdoor|tuin|garten|buiten|terrace|terrasse|terras|open air/i,ballroom:/ballroom|marble|feestzaal|festsaal|balzaal|ballsaal|marmor/i,home:/at home|private home|thuis|woning|zuhause|privathaus/i,hall:/event hall|evenementenlocatie|eventhalle|hall|saal/i};
const colors=[['#E8C4C0',/blush|rosé/i],['#F7F1E8',/ivory|ivoor|elfenbein/i],['#E6D3B3',/champagne|champagner/i],['#C9A45C',/(?<!mari)gold|goud/i],['#B7C2A6',/sage|salie|salbei/i],['#6C423E',/maroon|burgundy|bordeaux|kastanienbraun/i],['#C7B39C',/sandstone|zandsteen|sandstein|beige/i],['#FBFAF7',/white|\bwit\b|weiß|weiss/i],['#2F6B4F',/emerald|smaragd|\bgreen\b|\bgroen\b|\bgrün\b/i],['#E3A9B4',/pink|roze|\brosa\b/i],['#C8B6D8',/lavender|lavendel|lilac|lila/i],['#C87959',/terracotta|terrakotta|rust/i],['#E9A23B',/marigold|tagetes|afrikaantjes|oranje|orange/i]];
const match=(obj,text,fallback)=>Object.keys(obj).find(k=>obj[k].test(text))||fallback;
const LIGHTS=['fairy','chandelier','candles','lanterns'], BACKDROPS=['arch','flowerwall','drape','swing'], TABLES=['round','long'];
const backdropNames={arch:local('Floral arch','Bloemenboog','Blumenbogen'),flowerwall:local('Flower wall','Bloemenwand','Blumenwand'),drape:local('Draped backdrop','Gedrapeerde achtergrond','Drapierte Kulisse'),swing:local('Floral swing','Bloemenschommel','Blumenschaukel')};
const lightNames={fairy:local('Fairy lights','Lichtslingers','Lichterketten'),chandelier:local('Chandeliers','Kroonluchters','Kronleuchter'),candles:local('Candles','Kaarsen','Kerzen'),lanterns:local('Lanterns','Lantaarns','Laternen')};
const tableNames={round:local('Round tables','Ronde tafels','Runde Tische'),long:local('Long tables','Lange tafels','Lange Tische')};
const allowed={events:data.events.map(x=>x.id),venues:data.venues.map(x=>x.id),styles:data.styles.map(x=>x.id),backdrops:BACKDROPS,lights:LIGHTS,tables:TABLES};
let engine=null, enginePromise=null, current=null, exampleIndex=0, rotateOn=false, evening=false;
/* Form and free text -> a fully resolved design. */
function readForm(){
 const brief=$('#brief').value.trim(), evChoice=$('#eventChoice').value,
 event=evChoice==='auto'?match(eventWords,brief,'wedding'):evChoice,
 styleChoice=$('#styleChoice').value, style=styleChoice==='auto'?match(styles,brief,event==='mehndi'?'festive':event==='birthday'?'champagne':'romantic'):styleChoice,
 venueChoice=$('#venueChoice').value, venue=venueChoice==='auto'?match(venueWords,brief,'ballroom'):venueChoice,
 countMatch=brief.match(/(\d{1,4})\s*(?:guests?|people|persons?|gasten|personen|gäste|gaeste|leute|pax)/i),
 count=Math.min(2000,Math.max(1,Number($('#guestChoice').value)||Number(countMatch?.[1])||80)),
 s=lookup(data.styles,style), paletteChoice=$('#paletteChoice').value,
 specified=colors.filter(x=>x[1].test(brief)).map(x=>x[0]);
 return {brief,event,style,venue,count,
  florals:style,
  palette:paletteChoice==='auto'?[...new Set([...specified,...s.colors])].slice(0,4):lookup(data.styles,paletteChoice).colors.slice(),
  tables:/long table|long banquet|lange tafel|lange tisch|lange tafeln|bankett|banquet/i.test(brief)||event==='corporate'?'long':'round',
  lights:/chandelier|kroonluchter|kronleuchter/i.test(brief)?'chandelier':/lantern|lantaarn|laterne/i.test(brief)?'lanterns':/fairy light|lichtslinger|lichterkette/i.test(brief)?'fairy':s.lights,
  backdrop:/flower wall|bloemenwand|blumenwand/i.test(brief)?'flowerwall':/arch|bloemenboog|bogen|traubogen/i.test(brief)?'arch':/drape|draperie|vorhang/i.test(brief)?'drape':event==='mehndi'?'swing':s.backdrop,
  floor:venue==='garden'?'grass':/marble|marmer|marmor/i.test(brief)?'marble':'wood',
  sign:(brief.match(/(?:says?|sign|schild|bord)\s*["“]([^"”]{1,14})["”]/i)||[])[1]||''};
}
/* Resolved design -> texts and 3D scene. Every restyle and shared link goes through here. */
function makePlan(d){
 const isLong=d.tables==='long', tables=Math.ceil(d.count/(isLong?12:8)), p=d.palette;
 const scene={venue:d.venue,floor:d.floor,wall:'#EADFD3',backdrop:d.backdrop,sign:d.sign,tables:d.tables,tableCount:Math.min(8,tables),linen:p[1]||p[0],chairs:'#C9A45C',flowers:[p[0],p[1]||p[0],p[3]||p[2]||p[0]],greenery:true,candles:'many',lights:d.lights,ceilingFlorals:d.lights==='chandelier',cake:d.event==='birthday'||d.event==='shower',balloons:false,lounge:d.event==='mehndi'};
 const tableText=local(`${d.count} guests · approx. ${tables} ${isLong?'long':'round'} tables`,`${d.count} gasten · ca. ${tables} ${isLong?'lange':'ronde'} tafels`,`${d.count} Gäste · ca. ${tables} ${isLong?'lange':'runde'} Tische`);
 return {design:d,palette:p,scene,
  title:lookup(data.styles,d.style).name+' · '+lookup(data.events,d.event).name,
  layout:lookup(data.venues,d.venue).name+' · '+tableText+(tables>8?local(' (preview shows a representative section)',' (preview toont een representatief deel)',' (Vorschau zeigt einen repräsentativen Ausschnitt)'):''),
  floralText:backdropNames[d.backdrop]+' · '+lookup(data.styles,d.florals).florals,
  lightText:data.lighting[d.lights]};
}
const scriptLoads=new Map();
function loadScript(src){if(scriptLoads.has(src))return scriptLoads.get(src);const promise=new Promise((resolve,reject)=>{const el=document.createElement('script');el.src=src;el.onload=resolve;el.onerror=()=>{scriptLoads.delete(src);reject(new Error('Could not load '+src))};document.head.append(el)});scriptLoads.set(src,promise);return promise}
window.maheerLoadScript=loadScript;
/* Resolves once the engine exists and shows the current design, or the fallback is visible. */
function initEngine(){
 return enginePromise??=(async()=>{try{
   if(!window.THREE)await loadScript('/assets/three.min.js');
   if(!window.createVenue)await loadScript('/assets/venue.js');
   engine=window.createVenue?.()||null;
   if(!engine)throw new Error('WebGL unavailable');
   engine.onPick(restyle);engine.night(evening);engine.build(current.scene);
 }catch(err){showFallback(err)}})();
}
function showFallback(err){console.warn('3D preview unavailable',err);engine=null;$('#fallback').hidden=false;$('#vc').hidden=true;for(const s of ['.viewer-tools','.viewer-foot','#tour','#evening','#savePhoto'])$(s).hidden=true;$('.viewer-note').textContent=t.fallbackPhoto}
function paintPlan(plan,{status=t.ready,restyled=false}={}){
 current=plan;const d=plan.design;
 $('#conceptTitle').textContent=plan.title;$('#layoutResult').textContent=plan.layout;$('#flowerResult').textContent=plan.floralText;$('#lightResult').textContent=plan.lightText;$('#viewStatus').textContent=status;
 $('#swatches').replaceChildren(...plan.palette.map(hex=>{const elem=document.createElement('span');elem.className='swatch';const sw=document.createElement('i');sw.style.background=hex;sw.setAttribute('aria-hidden','true');elem.append(sw,document.createTextNode(data.colors[hex]||hex));return elem}));
 const values={backdrop:backdropNames[d.backdrop],flowers:lookup(data.styles,d.florals).name,tables:tableNames[d.tables],lights:lightNames[d.lights]};
 for(const [k,v] of Object.entries(values))$(`[data-restyle="${k}"] b`).textContent=v;
 if(engine)try{engine.build(plan.scene,restyled)}catch(e){showFallback(e)}
}
const next=(list,v)=>list[(list.indexOf(v)+1)%list.length];
function restyle(part){
 const d={...current.design};
 if(part==='backdrop')d.backdrop=next(BACKDROPS,d.backdrop);
 else if(part==='tables')d.tables=next(TABLES,d.tables);
 else if(part==='lights')d.lights=next(LIGHTS,d.lights);
 else if(part==='flowers'){d.florals=next(allowed.styles,d.florals);d.palette=lookup(data.styles,d.florals).colors.slice()}
 else return;
 paintPlan(makePlan(d),{restyled:true});
}
document.querySelectorAll('[data-restyle]').forEach(b=>b.addEventListener('click',()=>restyle(b.dataset.restyle)));
function setEvening(on){evening=on;$('#evening').setAttribute('aria-pressed',String(on));engine?.night(on)}
$('#evening').addEventListener('click',()=>setEvening(!evening));
$('#tour').addEventListener('click',async()=>{await initEngine();if(!engine)return;const label=$('#tour span'),on=engine.tour(()=>{label.textContent=t.tour});label.textContent=on?t.tourStop:t.tour;if(on)$('#viewer').scrollIntoView({block:'nearest'})});
function download(blob,name){const url=URL.createObjectURL(blob),a=document.createElement('a');a.href=url;a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(url),1000)}
$('#savePhoto').addEventListener('click',async()=>{
 await initEngine();if(!engine)return;
 const shot=engine.snapshot(),c=document.createElement('canvas');c.width=1600;c.height=1130;const g=c.getContext('2d');
 g.drawImage(shot,0,0);g.fillStyle='#F5EADF';g.fillRect(0,1000,1600,130);
 g.textBaseline='middle';g.fillStyle='#6C423E';g.font='46px Cormorant, Georgia, serif';g.fillText(current.title,50,1048);
 g.fillStyle='#785d52';g.font='21px Jost, Arial, sans-serif';g.fillText('Maheer Events · '+t.previewNote,50,1094);
 current.palette.forEach((hex,i,all)=>{g.beginPath();g.arc(1530-(all.length-1-i)*68,1065,27,0,7);g.fillStyle=hex;g.fill();g.strokeStyle='#4a2c2933';g.lineWidth=2;g.stroke()});
 c.toBlob(b=>{if(b)download(b,'Maheer-Events-design-'+lang+'.jpg')},'image/jpeg',.92);
});
const shareUrl=()=>location.origin+data.studioPath+'#'+maheerShare.encode(current.design,evening);
$('#share').addEventListener('click',async()=>{
 const url=shareUrl(),label=$('#share span');
 if(navigator.share&&matchMedia('(pointer:coarse)').matches){try{await navigator.share({title:current.title,url})}catch{}return}
 try{await navigator.clipboard.writeText(url);label.textContent=t.linkCopied;setTimeout(()=>{label.textContent=t.share},2500)}catch{prompt(t.share,url)}
});
/* Reopen a shared design from the link. The design lives in the hash, so it is never sent to the server or indexed. */
function openShared(){
 const shared=maheerShare.decode(location.hash,allowed);if(!shared)return false;
 const d=shared.design;$('#eventChoice').value=d.event;$('#venueChoice').value=d.venue;$('#styleChoice').value=d.style;$('#guestChoice').value=d.count;
 paintPlan(makePlan(d));setEvening(shared.evening);$('#studio').scrollIntoView();return true;
}
addEventListener('hashchange',openShared);
$('#planner').addEventListener('submit',e=>{e.preventDefault();if(!$('#planner').reportValidity())return;const btn=$('#generate');btn.disabled=true;btn.textContent=t.generating;$('#viewStatus').textContent=t.generating;
 setTimeout(async()=>{await initEngine();paintPlan(makePlan(readForm()));if(innerWidth<901)$('#viewer').scrollIntoView({block:'start'});btn.disabled=false;btn.textContent=t.generate+' +'},0)});
$('#example').addEventListener('click',()=>{$('#brief').value=data.samples[exampleIndex++%data.samples.length];for(const id of ['eventChoice','venueChoice','styleChoice','paletteChoice'])$('#'+id).value='auto';$('#guestChoice').value='';$('#brief').focus()});
$('#camera').onclick=()=>engine?.view();$('#zoomIn').onclick=()=>engine?.zoom(-1.5);$('#zoomOut').onclick=()=>engine?.zoom(1.5);$('#rotate').onclick=()=>{rotateOn=!rotateOn;$('#rotate').setAttribute('aria-pressed',String(rotateOn));engine?.spin(rotateOn)};
function conceptText(){return [current.title,current.design.brief,current.layout,t.palette+': '+current.palette.map(c=>(data.colors[c]||c)+' '+c).join(', '),t.flowers+': '+current.floralText,t.lighting+': '+current.lightText,t.viewDesign+': '+shareUrl(),t.disclaimer].filter(Boolean).join('\n')}
$('#saveConcept').onclick=()=>download(new Blob([conceptText()],{type:'text/plain;charset=utf-8'}),'Maheer-Events-concept-'+lang+'.txt');
$('#enquireConcept').onclick=()=>{const f=$('#enquiry');f.elements.type.value=current.design.event;f.elements.guests.value=current.design.count;f.elements.message.value=conceptText();$('#contact').scrollIntoView();f.elements.name.focus({preventScroll:true})};
/* First view: shared link, else the event the visitor came from, else a sample. */
const fromPage=new URLSearchParams(location.search).get('event');
if(allowed.events.includes(fromPage)){$('#eventChoice').value=fromPage;$('#enquiry [name=type]').value=fromPage}
if(!openShared()){
 if(allowed.events.includes(fromPage)&&location.hash==='#studio')paintPlan(makePlan(readForm()),{status:t.sample});
 else{const s=lookup(data.styles,'champagne');paintPlan(makePlan({brief:'',event:'birthday',style:s.id,venue:'ballroom',count:50,florals:s.id,palette:s.colors.slice(),tables:'round',lights:s.lights,backdrop:'arch',floor:'wood',sign:''}),{status:t.sample})}
}
if('IntersectionObserver'in window){const io=new IntersectionObserver(entries=>{if(entries.some(x=>x.isIntersecting)){initEngine();io.disconnect()}},{rootMargin:'300px'});io.observe($('#viewer'))}else initEngine();
})();
