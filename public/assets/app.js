'use strict';
const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
const data=JSON.parse($('#siteData').textContent), t=data.t, lang=data.lang;
const lookup=(arr,id)=>arr.find(x=>x.id===id)||arr[0];
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const local=(en,nl,de)=>({en,nl,de})[lang];
const menu=$('.menu-toggle'), nav=$('#nav');
function closeMenu(){nav.classList.remove('open');menu.setAttribute('aria-expanded','false')}
menu.addEventListener('click',()=>{const on=nav.classList.toggle('open');menu.setAttribute('aria-expanded',String(on))});
nav.addEventListener('click',e=>{if(e.target.closest('a'))closeMenu()});
document.addEventListener('keydown',e=>{if(e.key==='Escape')closeMenu()});
let activeEvent=null;
const tiers={
 wedding:['≤60','60–150','150+'],engagement:[local('For two','Voor twee','Für zwei'),'≤50','50+'],birthday:['≤30','30–80','80+'],mehndi:['≤60','60–200','200+'],shower:['≤20','20–50','50+'],corporate:['≤50','50–200','200+']
};
const tierNames=['Essential','Signature','Grand'];
const tierDescriptions=[local('Core floral styling, key focal point and setup.','Basisbloemstyling, centraal decor en opbouw.','Grundlegendes Blumenstyling, zentraler Blickfang und Aufbau.'),local('Expanded floral styling, table details, signage and atmosphere.','Uitgebreide bloemstyling, tafeldetails, bewegwijzering en sfeer.','Erweitertes Blumenstyling, Tischdetails, Beschilderung und Atmosphäre.'),local('Full venue concept, statement installations and additional styling zones.','Volledig locatieconcept, opvallende installaties en extra stylingzones.','Ganzheitliches Raumkonzept, eindrucksvolle Installationen und weitere Stylingbereiche.')];
const addons=[local('Welcome sign','Welkomstbord','Willkommensschild'),local('Floral installation','Bloeminstallatie','Blumeninstallation'),local('Lounge area','Loungehoek','Loungebereich'),local('Photo backdrop','Fotoachtergrond','Fotokulisse'),local('Extra lighting','Extra verlichting','Zusatzbeleuchtung')];
function scopeHTML(ev){return `<fieldset class="tier-field"><legend>${local('Choose a scope','Kies een omvang','Umfang wählen')}</legend><div class="tier-grid">${tierNames.map((name,i)=>`<label class="tier"><input type="radio" name="tier" value="${i}" ${i===1?'checked':''}><strong>${name}</strong><span>${tiers[ev.id][i]} ${ev.id==='engagement'&&i===0?'':t.guests.toLowerCase()}</span><small>${tierDescriptions[i]}</small></label>`).join('')}</div></fieldset><fieldset class="addons"><legend>${local('Optional add-ons','Optionele extra’s','Optionale Extras')}</legend>${addons.map((a,i)=>`<label><input type="checkbox" value="${i}">${a}</label>`).join('')}</fieldset>`}
function detailBrief(){const tier=Number(dialog.querySelector('[name=tier]:checked')?.value||1);const extras=[...dialog.querySelectorAll('.addons input:checked')].map(el=>addons[Number(el.value)]);return [t.packages+': '+tierNames[tier],tierDescriptions[tier],extras.length?local('Add-ons','Extra’s','Extras')+': '+extras.join(', '):''].filter(Boolean).join('\n')}

const dialog=$('#eventDialog'), imageDialog=$('#imageDialog');
$$('[data-event]').forEach(btn=>btn.addEventListener('click',()=>{activeEvent=lookup(data.events,btn.dataset.event);const ev=activeEvent;$('#eventContent').innerHTML=
 `<img class="event-detail-image ${ev.image.endsWith('.webp')?'render':''}" src="${esc(ev.image)}" alt=""><p class="eyebrow">${t.reference}</p><h2>${esc(ev.name)}</h2><p>${esc(ev.desc)}</p><h3>${t.included}</h3><ul>${ev.features.map(f=>'<li>'+esc(f)+'</li>').join('')}</ul><h3>${t.packages}</h3><p>${t.packageText}</p>${scopeHTML(ev)}<div class="dialog-actions"><button class="button" type="button" id="detailPlan">${t.planEvent} →</button><button class="textlink" type="button" id="detailEnquire">${t.contact} →</button></div>`;
 dialog.showModal();$('#detailPlan').onclick=()=>{const b=detailBrief();dialog.close();$('#eventChoice').value=ev.id;$('#brief').value=ev.name+' — '+b;$('#studio').scrollIntoView();$('#eventChoice').focus({preventScroll:true})};$('#detailEnquire').onclick=()=>{const b=detailBrief();dialog.close();$('#enquiry [name=type]').value=ev.id;$('#enquiry [name=message]').value=b;$('#contact').scrollIntoView();$('#enquiry [name=name]').focus({preventScroll:true})}
}));
$$('[data-image]').forEach(btn=>btn.addEventListener('click',()=>{$('#lightboxImage').src=btn.dataset.image;$('#lightboxImage').alt=btn.dataset.caption;$('#lightboxCaption').textContent=btn.dataset.caption;imageDialog.showModal()}));
$$('dialog').forEach(d=>{d.querySelector('[data-close]').addEventListener('click',()=>d.close());d.addEventListener('click',e=>{if(e.target===d){const b=d.getBoundingClientRect();if(e.clientX<b.left||e.clientX>b.right||e.clientY<b.top||e.clientY>b.bottom)d.close()}})});
