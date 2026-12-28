import base64,re,glob,json,os
# Run: python3 source/build.py   It joins the source files into index.html
S=os.path.dirname(os.path.abspath(__file__))+'/';R=os.path.dirname(S[:-1])+'/';F=S+'fonts/'
def b(p): return base64.b64encode(open(F+p,'rb').read()).decode()
rng={'tamil':'U+0964-0965,U+0B82-0BFA,U+200C-200D,U+20B9,U+25CC','latin':'U+0000-00FF,U+0131,U+0152-0153,U+02BB-02BC,U+02C6,U+02DA,U+02DC,U+2000-206F,U+20AC,U+2122,U+2191,U+2193,U+2212,U+2215'}
fc=''
for w in (400,600,700):
    for s in ('tamil','latin'): fc+=f'@font-face{{font-family:"Mukta Malar";font-weight:{w};src:url(data:font/woff2;base64,{b(f"mukta-malar-{s}-{w}-normal.woff2")}) format("woff2");unicode-range:{rng[s]}}}\n'
for w in (400,600,700): fc+=f'@font-face{{font-family:"Mukta Malar";font-weight:{w};src:url(data:font/woff2;base64,{base64.b64encode(open(F+f"digits-{w}.woff2","rb").read()).decode()}) format("woff2");unicode-range:U+0030-0039}}\n'
fc+=f'@font-face{{font-family:"Baloo Thambi 2";font-weight:700;src:url(data:font/woff2;base64,{b("baloo-thambi-2-latin-700-normal.woff2")}) format("woff2");unicode-range:{rng["latin"]}}}\n'
js='\n'.join(open(f).read() for f in sorted(glob.glob(S+'0*.js')))
ui=open(S+'05-ui.js').read()
ics=dict(re.findall(r"(\w+):'([^']+)'",ui.split('const IC={')[1].split('};')[0])); logo=ui.split("const LOGO='")[1].split("';")[0]
ic=lambda n:f'<svg class="i" viewBox="0 0 24 24" aria-hidden="true"><path d="{ics[n]}"/></svg>'
nav=''.join(f'<button data-act="tab" data-t="{t}"{" class=desk" if t=="stats" else ""}>{ic(i)}{n}</button>' for t,i,n in [('tree','tree','Tree'),('people','people','People'),('rel','rel','Relation'),('dates','dates','Dates'),('stats','stats','Insights'),('more','more','Settings')])
h=open(S+'index.tpl.html').read()
for k,v in {'/*FONTS*/':fc,'/*CSS*/':open(S+'style.css').read(),'<!--LOGO-->':logo,'<!--DOWN-->':ic('down'),'<!--SEARCH-->':ic('search'),'<!--X-->':ic('x'),'<!--UNDO-->':ic('undo'),'<!--REDO-->':ic('redo'),'<!--OUT-->':ic('out'),'<!--PLUS-->':ic('plus'),'<!--NAV-->':nav}.items(): h=h.replace(k,v)
assert '</script' not in js
h=h.replace('/*JS*/',lambda m:js) if False else h.split('/*JS*/')[0]+js+h.split('/*JS*/')[1]
open(R+'index.html','w').write(h);print(len(h)//1024,'KB')
v=re.search(r"VERSION='([\d.]+)'",js)[1]
json.dump({"name":"Vamsam – family tree","short_name":"Vamsam","description":"A private, offline family tree by BYK","id":"./","start_url":"./","scope":"./","display":"standalone","orientation":"any","background_color":"#EEF3F1","icons":[{"src":"icon-192.png","sizes":"192x192","type":"image/png"},{"src":"icon-512.png","sizes":"512x512","type":"image/png"},{"src":"icon-maskable-512.png","sizes":"512x512","type":"image/png","purpose":"maskable"}]},open(R+'manifest.json','w'),ensure_ascii=False,indent=1)
open(R+'sw.js','w').write(f"""/* Vamsam. (c) BYK. All Rights Reserved. Change V with every release. */
const V='vamsam-{v}-{abs(hash(h))%10**8 if False else __import__('hashlib').md5(h.encode()).hexdigest()[:8]}';
const FILES=['./','index.html','manifest.json','icon.svg','icon-192.png','icon-512.png','icon-maskable-512.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(V).then(c=>c.addAll(FILES.map(f=>new Request(f,{{cache:'reload'}})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('vamsam-')&&x!==V).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{{if(e.request.method!=='GET'||new URL(e.request.url).origin!==location.origin)return;e.respondWith(caches.match(e.request,{{ignoreSearch:true}}).then(r=>r||fetch(e.request).catch(()=>e.request.mode==='navigate'?caches.match('index.html'):Response.error())));}});
""")
def svg(r,s,t): return f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><rect width="512" height="512" rx="{r}" fill="#0B4A46"/><g transform="translate({t} {t}) scale({s})">{logo}</g></svg>'
open(R+'icon.svg','w').write(svg(112,11,47));open(F+'mask.svg','w').write(svg(0,8.4,96.4))
