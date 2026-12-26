"""One-time reproducible migration of the approved HTML into native React JSX."""
import sys,json,re
from pathlib import Path
from lxml import html,etree
source=Path(sys.argv[1] if len(sys.argv)>1 else '../original').resolve()
sys.path.insert(0,str(source))
from seo_content import SLUGS,HOME,LANGS
routes={filename:f'/{locale}' for filename,locale in zip(HOME,LANGS)}
for slugs in SLUGS.values():
 for slug,locale in zip(slugs,LANGS): routes[slug+'.html']=f'/{locale}/{slug}'
def url(v):
 if v.startswith(('assets/','img/','r/','fonts/')):return '/'+v
 m=re.match(r'^([^?#]+\.html)(.*)$',v)
 return routes[m[1]]+m[2] if m and m[1] in routes else v
def js(v):return json.dumps(v,ensure_ascii=False).replace('</','<\\/')
def jsx(el):
 if not isinstance(el.tag,str) or el.tag=='script':return ''
 if el.tag=='picture':return '<picture>'+''.join(jsx(x) for x in el.xpath('.//source|.//img'))+'</picture>'
 if el.tag=='form' and el.get('id')=='enquiry':return '<ContactForm locale={locale} />'
 if el.tag=='footer':return '<Footer locale={locale} />'
 if el.tag=='header':return '<Header locale={locale} event={event} />'
 if el.tag=='section' and el.get('id')=='contact':
  left=el.xpath('.//div[contains(@class,"contact-grid")]/div')[0]
  left.append(html.fragment_fromstring('<div class="contact-direct"><a href="tel:+491631759541">+49 163 1759541</a><a href="mailto:komal@maheerevents.com">komal@maheerevents.com</a></div>'))
 if el.tag=='section' and el.get('class')=='contact-section': pass
 attrs=[]
 mapped={'class':'className','for':'htmlFor','hreflang':'hrefLang','tabindex':'tabIndex','autocomplete':'autoComplete','maxlength':'maxLength','readonly':'readOnly','fetchpriority':'fetchPriority','srcset':'srcSet'}
 for k,v in el.attrib.items():
  if k in ('href','src','srcset','data-image'):v=url(v)
  if k=='style':
   v={re.sub(r'-([a-z])',lambda m:m[1].upper(),key.strip()):val.strip() for pair in v.split(';') if ':' in pair for key,val in [pair.split(':',1)]}
  elif k in ('hidden','required','readonly','defer','checked','selected'):v=True
  if k=='value' and el.tag=='input':k='defaultValue'
  if k=='selected' and el.tag=='option':continue
  attrs.append(' '+mapped.get(k,k)+'={'+js(v)+'}')
 tag=el.tag
 if tag in ('area','base','br','col','embed','hr','img','input','link','meta','param','source','track','wbr'):return '<'+tag+''.join(attrs)+' />'
 items=[]
 if el.text:items.append('{'+js(el.text)+'}')
 for c in el:
  items.append(jsx(c))
  if c.tail:items.append('{'+js(c.tail)+'}')
 return '<'+tag+''.join(attrs)+'>'+''.join(items)+'</'+tag+'>'
meta={}; imports=[]; maps=[]
for file,path in routes.items():
 locale=path.split('/')[1]; slug=path.split('/')[-1] if path.count('/')==2 else 'home';event=next((e for e,s in SLUGS.items() if slug in s),None)
 root=html.parse(str(source/file))
 title=root.xpath('//title/text()')[0]
 desc=root.xpath('//meta[@name="description"]/@content')[0]
 img=root.xpath('//figure[contains(@class,"detail-photo")]//img/@src')
 info={'locale':locale,'slug':slug,'event':event,'title':title,'description':desc,'image':url(img[0]) if img else '/img/hero-editorial.jpg','path':path}
 meta[path]=info
 name=f'{locale}_{slug.replace("-","_")}'; component='Page_'+name
 if slug=='home':
  data=json.loads(root.xpath('//script[@id="siteData"]/text()')[0])
  for e in data['events']:e['url']=url(e['url']);e['image']=url(e['image'])
  (Path('content')/f'{locale}.json').write_text(json.dumps(data,ensure_ascii=False,indent=2))
 body=root.xpath('//body')[0]
 parts=[jsx(el) for el in body if isinstance(el.tag,str) and el.tag!='script']
 if slug=='home':parts.insert(-3,'<HomeFAQ locale={locale} />') if False else None
 # insert FAQ before contact inside main, no change to rest of design
 body_js='\n'.join(parts)
 if slug=='home':body_js=body_js.replace('<section id={"contact"}', '<HomeFAQ locale={locale} /><section id={"contact"}',1)
 (Path('content')/f'{name}.jsx').write_text('import {Header,Footer,HomeFAQ} from "../components/Shell.jsx";\nimport ContactForm from "../components/ContactForm.jsx";\nexport default function '+component+'(){const locale='+js(locale)+', event='+js(event)+';return <>\n'+body_js+'\n</>}\n')
 imports.append('import '+component+' from "./'+name+'.jsx";')
 maps.append(js(path)+':'+component)
Path('content/pages.jsx').write_text('\n'.join(imports)+'\nexport const pages={'+','.join(maps)+'};\n')
Path('content/routes.json').write_text(json.dumps({'routes':meta,'legacy':routes,'slugs':{k:dict(zip(LANGS,v)) for k,v in SLUGS.items()}},ensure_ascii=False,indent=2))
