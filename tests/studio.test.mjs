import test from 'node:test'
import assert from 'node:assert/strict'
import fs from 'node:fs'
import '../public/assets/share.js'
const {encode,decode}=globalThis.maheerShare
const allowed={events:['wedding'],venues:['garden','ballroom'],styles:['royal','festive'],backdrops:['arch'],lights:['fairy'],tables:['long']}
const design={brief:'',event:'wedding',venue:'ballroom',style:'royal',florals:'festive',backdrop:'arch',tables:'long',lights:'fairy',count:120,palette:['#E9A23B','#A83360'],floor:'marble',sign:'A & B = ♥'}
test('a shared design survives the link',()=>{
 assert.deepEqual(decode('#'+encode(design,true),allowed),{evening:true,design})
})
test('tampered links are rejected',()=>{
 const good=encode(design,false)
 for(const [a,b] of [['e=wedding','e=__proto__'],['g=120','g=99999'],['g=120','g=x'],['E9A23B','url(x)'],['design=1','design=2'],['b=arch','b=']]){assert.ok(good.includes(a));assert.equal(decode('#'+good.replace(a,b),allowed),null)}
 assert.equal(decode('#studio',allowed),null)
 assert.equal(decode('#'+good+'&n='+'x'.repeat(50),{...allowed}).design.sign.length<=14,true)
})
test('studio page exists in every language with search-sized metadata',()=>{
 const {routes,slugs}=JSON.parse(fs.readFileSync(new URL('../content/routes.json',import.meta.url)))
 for(const l of ['en','de','nl']){const r=routes[`/${l}/${slugs.studio[l]}`];assert.ok(r.title.length<=60,r.title);assert.ok(r.description.length<=160,r.description)}
})
