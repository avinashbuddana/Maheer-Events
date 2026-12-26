/* Design <-> link hash. Links come from strangers: decode accepts only known ids, hex colours and bounded values. */
globalThis.maheerShare={
 encode(d,evening){
  const q=new URLSearchParams({design:'1',e:d.event,v:d.venue,s:d.style,f:d.florals,g:d.count,b:d.backdrop,t:d.tables,l:d.lights,c:d.palette.map(x=>x.slice(1)).join('-')});
  if(d.floor==='marble')q.set('m','1');if(d.sign)q.set('n',d.sign);if(evening)q.set('d','1');
  return q.toString();
 },
 decode(hash,allowed){
  const q=new URLSearchParams(String(hash).replace(/^#/,''));if(q.get('design')!=='1')return null;
  const pick=(k,list)=>list.includes(q.get(k))?q.get(k):null;
  const event=pick('e',allowed.events),venue=pick('v',allowed.venues),style=pick('s',allowed.styles),florals=pick('f',allowed.styles),backdrop=pick('b',allowed.backdrops),tables=pick('t',allowed.tables),lights=pick('l',allowed.lights);
  const count=Number(q.get('g')),palette=(q.get('c')||'').split('-');
  if(![event,venue,style,florals,backdrop,tables,lights].every(Boolean)||!Number.isInteger(count)||count<1||count>2000)return null;
  if(palette.length>4||!palette.every(x=>/^[0-9a-f]{6}$/i.test(x)))return null;
  return {evening:q.get('d')==='1',design:{brief:'',event,venue,style,florals,backdrop,tables,lights,count,palette:palette.map(x=>'#'+x.toUpperCase()),floor:venue==='garden'?'grass':q.get('m')==='1'?'marble':'wood',sign:(q.get('n')||'').slice(0,14)}};
 }
};
