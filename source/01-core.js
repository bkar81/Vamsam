'use strict';
/* Vamsam - family tree app. (c) BYK. All Rights Reserved. */
const VERSION='1.4.0';
const $=(s,r=document)=>r.querySelector(s), $$=(s,r=document)=>[...r.querySelectorAll(s)];
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const uid=(p='p')=>p+Date.now().toString(36)+Math.random().toString(36).slice(2,7);
const clone=o=>JSON.parse(JSON.stringify(o));
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
const norm=s=>String(s??'').toLowerCase().normalize('NFKC').replace(/\s+/g,' ').trim();
const MON=['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
const MONTH=['January','February','March','April','May','June','July','August','September','October','November','December'];

/* ---------- details a person can have ---------- */
const FIELDS=[
 ['photo','Photo','Basic'],['name','Name','Basic'],['tamil','Name in local language','Basic'],['nick','Nickname','Basic'],['maiden','Maiden name','Basic'],
 ['gender','Gender','Basic'],['years','Life years','Basic'],['born','Born','Life'],['died','Departed','Life'],['btime','Time of birth','Life'],['bplace','Birth place','Life'],['age','Age','Life'],
 ['dplace','Departed at','Life'],['anniv','Anniversary','Life'],['wplace','Wedding place','Life'],
 ['star','Star','Tradition'],['rasi','Rasi','Tradition'],['tithi','Tithi','Tradition'],['goth','Gothram','Tradition'],['sharma','Sharma','Tradition'],['kula','Kuladeivam','Tradition'],['native','Native place','Tradition'],
 ['lives','Lives in','Contact'],['phone','Phone','Contact'],['phone2','WhatsApp','Contact'],['email','Email','Contact'],['addr','Address','Contact'],
 ['blood','Blood group','More'],['health','Health notes','More'],['edu','Education','More'],['work','Work','More'],['hobby','Interests','More'],
 ['father','Father','Family'],['mother','Mother','Family'],['spouse','Spouse','Family'],['kids','Children','Family'],['rel','Relation (View as)','Family'],['notes','Notes','More']
].map(([k,n,g])=>({k,n,g}));
const TEXTS=['name','tamil','nick','maiden','bplace','dplace','wplace','star','rasi','tithi','goth','sharma','kula','native','btime','lives','phone','phone2','email','addr','blood','health','edu','work','hobby','notes','story','sources'];
const STARS=['Aswini','Bharani','Krithigai','Rohini','Mrigasirisham','Thiruvathirai','Punarpoosam','Poosam','Ayilyam','Magam','Pooram','Uthiram','Hastham','Chithirai','Swathi','Visakam','Anusham','Kettai','Moolam','Pooradam','Uthiradam','Thiruvonam','Avittam','Sathayam','Poorattathi','Uthirattathi','Revathi'];
const RASIS=['Mesham','Rishabam','Mithunam','Kadagam','Simmam','Kanni','Thulam','Viruchigam','Dhanusu','Magaram','Kumbam','Meenam'];
const BLOODS=['A+','A-','B+','B-','O+','O-','AB+','AB-','A1+','A1-','A1B+','A1B-','Bombay (hh)'];

/* ---------- settings ---------- */
const PRESETS={
 Small:{card:['photo','name','tamil','years'],tip:['born','died','age','anniv','star','rasi','native','lives','phone','work','spouse','kids']},
 Standard:{card:['photo','name','tamil','gender','born','age','died','star','rasi','tithi','native','lives','phone','blood'],tip:['btime','bplace','anniv','goth','sharma','kula','work','edu','spouse','kids','notes']},
 Horoscope:{card:['photo','name','tamil','gender','born','btime','bplace','star','rasi','tithi','goth','sharma','kula'],tip:['age','died','native','lives','phone','spouse']},
 Contact:{card:['photo','name','tamil','lives','phone','phone2','email','addr','blood'],tip:['born','died','age','work','spouse','kids']},
 Everything:{card:FIELDS.map(f=>f.k).filter(k=>!['rel','years'].includes(k)),tip:[]}
};
const THEMES={
 Banyan:{head:'#0B4A46',head2:'#135B56',acc:'#0B5C56',soft:'#D9ECE8',btn:'#F5B921',btnT:'#2B2000',bg:'#EEF3F1',panel:'#FFFFFF',ink:'#12302D',dim:'#48605D',edge:'#C3D2CE',cv:'#EEF3F1',dot:'#CBD9D5',m:['#F3F8FE','#6BA3E0','#C6DEF8'],f:['#FFF4F8','#E58FB2','#F9CFE0'],l:['#F3F5F4','#A9B8B5','#DDE3E1'],line:'#6F8A86',hi:'#E0A100',cInk:'#12302D',cDim:'#48605D'},
 Turmeric:{head:'#7A3E00',head2:'#925010',acc:'#8A4600',soft:'#FFE9B0',btn:'#C2183C',btnT:'#FFFFFF',bg:'#FFF8E6',panel:'#FFFFFF',ink:'#33200A',dim:'#6A5232',edge:'#E5D2A4',cv:'#FFEDB8',dot:'#F0D585',m:['#FFFFFF','#0B7A6B','#CDEBE5'],f:['#FFFFFF','#C2185B','#FAD3E1'],l:['#F7F2E4','#B5A67E','#E6DEC6'],line:'#8F6A2A',hi:'#C2183C',cInk:'#33200A',cDim:'#6A5232'},
 Kumkum:{head:'#6E0F2B',head2:'#86203E',acc:'#8E1538',soft:'#FBDDE4',btn:'#F5B921',btnT:'#2B2000',bg:'#FBF3F4',panel:'#FFFFFF',ink:'#33101A',dim:'#6B4A53',edge:'#E3C8CE',cv:'#7E1231',dot:'#93284A',m:['#FFFFFF','#8FB8EA','#D3E4FA'],f:['#FFF6EA','#F5B921','#FFE3A6'],l:['#F1E8EA','#BFA5AC','#DDD0D3'],line:'#F0C9A0',hi:'#FFD24A',cInk:'#33101A',cDim:'#6B4A53'},
 Lotus:{head:'#7B2A5E',head2:'#914074',acc:'#8A2F69',soft:'#F8DDEE',btn:'#1F8A70',btnT:'#FFFFFF',bg:'#FBF4F8',panel:'#FFFFFF',ink:'#331528',dim:'#6B4B60',edge:'#E2C9D8',cv:'#FBEAF3',dot:'#EDCBDD',m:['#F4FAFF','#6C9FD8','#CFE2F6'],f:['#FFFFFF','#D66A9F','#FAD0E2'],l:['#F5F1F3','#B9A9B2','#E0D6DB'],line:'#A66D8C',hi:'#1F8A70',cInk:'#331528',cDim:'#6B4B60'},
 Ocean:{head:'#0C3F66',head2:'#17527F',acc:'#0F5A8F',soft:'#D6E9F7',btn:'#FF8A3D',btnT:'#2B1200',bg:'#EFF5FA',panel:'#FFFFFF',ink:'#0F2A3F',dim:'#475F73',edge:'#C2D3E1',cv:'#E2EFF8',dot:'#BCD5E7',m:['#FFFFFF','#3F8FCB','#C4E0F4'],f:['#FFF7F4','#EE8A6B','#FBD5C8'],l:['#F0F3F5','#A5B3BF','#D9E0E6'],line:'#5E86A3',hi:'#E86A17',cInk:'#0F2A3F',cDim:'#475F73'},
 Night:{head:'#0A1615',head2:'#1C302D',acc:'#5CC9BA',soft:'#1F3D39',btn:'#F5B921',btnT:'#2B2000',bg:'#101D1B',panel:'#182A27',ink:'#EAF4F1',dim:'#A9C0BB',edge:'#33504B',cv:'#0E1A18',dot:'#223733',m:['#1B2E49','#6BA3E0','#34537C'],f:['#43233A','#E58FB2','#6E3E5C'],l:['#252C2B','#7F918E','#3A4543'],line:'#7FA39D',hi:'#FFC83D',cInk:'#F1F7F5',cDim:'#B9CCC8',dark:1},
 Plain:{head:'#222222',head2:'#3A3A3A',acc:'#222222',soft:'#E9E9E9',btn:'#222222',btnT:'#FFFFFF',bg:'#F6F6F6',panel:'#FFFFFF',ink:'#111111',dim:'#555555',edge:'#CFCFCF',cv:'#FFFFFF',dot:'#E4E4E4',m:['#FFFFFF','#333333','#E9E9E9'],f:['#FFFFFF','#333333','#E9E9E9'],l:['#F1F1F1','#888888','#DADADA'],line:'#444444',hi:'#000000',cInk:'#111111',cDim:'#4A4A4A'}
};
const LOOK={theme:'Banyan',card:PRESETS.Standard.card,tip:PRESETS.Standard.tip,shape:'soft',layout:'auto',cols:'auto',width:270,font:14,photo:66,photoShape:'circle',border:1.5,shadow:true,labels:true,
 garland:true,grey:true,gender:true,face:true,line:'round',lineW:2,rel:'always',chip:true,dir:'v',gapSib:28,gapFam:56,gapRow:26,bg:'dots',date:'D MMM YYYY',dow:true,order:'auto',minimap:true,tooltip:true,colors:{}};
const TRAD=new Set(['star','rasi','tithi','goth','sharma','kula']);
const DEVICE={cc:'91',text:100,pageZoom:false,pin:null,privAlways:false,remind:true,lastBackup:0,edits:0,presets:{},looks:{},custom:null,hidePre:[]};

const S={doc:null,trees:[],look:clone(LOOK),dev:clone(DEVICE),thumbs:{},tab:'tree',sel:null,hits:[],undo:[],redo:[],cacheKey:0,c:{}};
const P=id=>id?S.doc.people[id]:undefined;
const all=()=>Object.values(S.doc.people);
const theme=(l=S.look)=>{const t=clone(THEMES[l.theme]||THEMES.Banyan),c=l.colors||{};
 if(c.mBg)t.m[0]=c.mBg;if(c.mLine)t.m[1]=c.mLine;if(c.fBg)t.f[0]=c.fBg;if(c.fLine)t.f[1]=c.fLine;if(c.lBg)t.l[0]=c.lBg;if(c.lLine)t.l[1]=c.lLine;if(c.line)t.line=c.line;if(c.hi)t.hi=c.hi;if(c.cv){t.cv=c.cv;t.dot=mix(c.cv,lum(c.cv)>.4?'#000000':'#FFFFFF',.12);}if(c.ink){t.cInk=c.ink;t.cDim=c.ink;}return t;};
function rgb(h){return[1,3,5].map(i=>parseInt(h.slice(i,i+2),16));}
function lum(h){const[r,g,b]=rgb(h);return(.299*r+.587*g+.114*b)/255;}
function mix(a,b,k){const x=rgb(a),y=rgb(b);return'#'+x.map((v,i)=>Math.round(v+(y[i]-v)*k).toString(16).padStart(2,'0')).join('');}

function newDoc(name,setId){return{app:'vamsam',v:1,id:uid('t'),name,people:{},trad:true,fields:[],sets:{},setId:setId||'brahmin',pairs:{},view:{mode:'full',root:null,gens:0,as:null,closed:[],up:[]},made:Date.now(),changed:Date.now()};}
function newPerson(o){return Object.assign({id:uid(),name:'',gender:'m',father:null,mother:null,spouse:null,order:0,born:null,died:null,dead:false,wed:null,photos:[],events:[],custom:{}},o);}
/* The first versions used plain words as IDs for the sample people. Give them IDs like everyone else.
   The new ID comes from the family's own ID, so every copy of the same family gets the same one. */
const PLAIN=['murugan','valli','kumar','revathi','selvam','lakshmi','kamala','raghavan','divya','arun','priya','meena','suresh','nila','kavin'];
function realIds(d){const m={};for(const o of PLAIN)if(d.people[o]){let a=2166136261,b=5381;for(const c of d.id+'/'+o){a=Math.imul(a^c.charCodeAt(0),16777619)>>>0;b=(Math.imul(b,33)+c.charCodeAt(0))>>>0;}m[o]='p'+(a.toString(36).padStart(7,'0')+b.toString(36).padStart(7,'0')).slice(0,14);}
 if(!Object.keys(m).length)return d;const n=x=>m[x]||x,out={};for(const[id,p]of Object.entries(d.people)){p.id=n(id);for(const k of['father','mother','spouse'])p[k]=p[k]&&n(p[k]);out[p.id]=p;}d.people=out;
 d.pairs=Object.fromEntries(Object.entries(d.pairs).map(([k,v])=>[k.split('>').map(n).join('>'),v]));const v=d.view;v.root=v.root&&n(v.root);v.as=v.as&&n(v.as);v.closed=v.closed.map(n);v.up=v.up.map(n);return d;}
function fixDoc(d){ // make anything loaded safe to use
 const b=newDoc(d.name||'My family');d=Object.assign(b,d);d.view=Object.assign(newDoc('').view,d.view||{});
 for(const k of['fields'])if(!Array.isArray(d[k]))d[k]=[];for(const k of['sets','pairs','people'])if(!d[k]||typeof d[k]!=='object')d[k]={};
 for(const k of['closed','up'])if(!Array.isArray(d.view[k]))d.view[k]=[];
 const out={};for(const[id,q]of Object.entries(d.people)){const p=newPerson(q);p.id=id;p.name=String(p.name||'No name');p.gender=p.gender==='f'?'f':'m';for(const k of['born','died','wed'])p[k]=okDate(p[k]);if(p.died)p.dead=true;p.btime=okTime(p.btime);
  if(!Array.isArray(p.photos))p.photos=[];if(!Array.isArray(p.events))p.events=[];if(!p.custom)p.custom={};for(const k of TEXTS)if(p[k]!=null&&k!=='name')p[k]=String(p[k]);out[id]=p;}
 for(const p of Object.values(out)){for(const k of['father','mother','spouse'])if(p[k]&&(!out[p[k]]||p[k]===p.id))p[k]=null;}
 for(const p of Object.values(out)){if(p.spouse&&out[p.spouse].spouse!==p.id){if(!out[p.spouse].spouse)out[p.spouse].spouse=p.id;else p.spouse=null;}}
 // cut any loop where someone is their own ancestor
 const st={};const walk=id=>{st[id]=1;for(const k of['father','mother']){const q=out[id][k];if(!q)continue;if(st[q]===1)out[id][k]=null;else if(!st[q])walk(q);}st[id]=2;};
 for(const id in out)if(!st[id])walk(id);
 d.people=out;for(const k of['root','as'])if(d.view[k]&&!out[d.view[k]])d.view[k]=null;return realIds(d);}

/* ---------- dates ---------- */
/* time of birth is kept as 24-hour HH:MM and shown with AM or PM */
function okTime(s){const m=/^\s*(\d{1,2})[:.](\d{2})(?::\d{2})?\s*([ap])?\.?\s*m?/i.exec(s||'');if(!m)return'';let h=+m[1];if(m[3]){h%=12;if(/p/i.test(m[3]))h+=12;}return h<24&&+m[2]<60?String(h).padStart(2,'0')+':'+m[2]:'';}
const fmtTime=s=>{const t=okTime(s);if(!t)return'';const h=+t.slice(0,2);return(h%12||12)+t.slice(2)+(h<12?' AM':' PM');};
function okDate(x){if(!x||typeof x!=='object')return null;const y=+x.y||null,m=+x.m||null,d=+x.d||null;if(!y&&!m)return null;return{y,m:m>=1&&m<=12?m:null,d:m&&d>=1&&d<=31?d:null,a:!!x.a};}
function dayOf(x){const t=new Date(2000,0,1);t.setFullYear(x.y,x.m-1,x.d);return['Sun','Mon','Tue','Wed','Thu','Fri','Sat'][t.getDay()];}
function fmtDate(x,f=S.look.date){if(!x)return'';const{y,m,d}=x;let s;const p2=n=>String(n).padStart(2,'0');
 if(y&&m&&d)s=f.replace(/YYYY|MMMM|MMM|MM|DD|D/g,t=>({YYYY:y,MMMM:MONTH[m-1],MMM:MON[m-1],MM:p2(m),DD:p2(d),D:d}[t]));
 else if(m&&d)s=d+' '+MON[m-1];else if(y&&m)s=MON[m-1]+' '+y;else if(m)s=MONTH[m-1];else s=String(y);if(y&&m&&d&&!x.a&&S.look.dow!==false)s=dayOf(x)+', '+s;return(x.a?'About ':'')+s;}
function cmpDate(a,b){if(!a||!b||!a.y||!b.y)return null;if(a.y!==b.y)return a.y-b.y;if(a.m&&b.m&&a.m!==b.m)return a.m-b.m;if(a.m&&b.m&&a.d&&b.d&&a.d!==b.d)return a.d-b.d;return a.m&&b.m&&a.d&&b.d?0:null;}
function yearsBetween(a,b){if(!a||!b||!a.y||!b.y)return null;let n=b.y-a.y;if(a.m&&b.m&&(b.m<a.m||(b.m===a.m&&a.d&&b.d&&b.d<a.d)))n--;return n;}
const today=()=>{const n=new Date();return{y:n.getFullYear(),m:n.getMonth()+1,d:n.getDate()};};
function ageOf(p){if(p.dead&&!p.died)return null;const n=yearsBetween(p.born,p.dead?p.died:today());return n==null||n<0?null:n;}
function ageText(p){const n=ageOf(p);if(n==null)return'';const rough=p.born.a||!p.born.m||(p.dead&&(p.died.a||!p.died.m));return(p.dead?'Lived ':'')+(rough?'about ':'')+n+(p.dead?' years':'');}

/* ---------- family links ---------- */
function bump(){S.cacheKey++;S.c={};}
function kidsMap(){if(S.c.kids)return S.c.kids;const k={};for(const p of all())for(const q of[p.father,p.mother])if(q)(k[q]??=[]).push(p.id);for(const q in k)k[q].sort(sibCmp);return S.c.kids=k;}
const kidsOf=id=>kidsMap()[id]||[];
function sibCmp(a,b){const x=P(a),y=P(b);if((x.order||0)!==(y.order||0))return(x.order||0)-(y.order||0);const c=cmpDate(x.born,y.born);return c||0;}
function sibsOf(id){const p=P(id);const s=new Set([...(p.father?kidsOf(p.father):[]),...(p.mother?kidsOf(p.mother):[])]);if(!s.size)s.add(id);return[...s].sort(sibCmp);}
function descOf(id,out=new Set()){for(const k of kidsOf(id))if(!out.has(k)){out.add(k);descOf(k,out);}return out;}
function ancOf(id,out=new Set()){const p=P(id);for(const q of[p?.father,p?.mother])if(q&&!out.has(q)){out.add(q);ancOf(q,out);}return out;}
function renumber(ids){ids.forEach((id,i)=>P(id).order=i+1);}
/* place someone among the brothers and sisters by birth date, else last */
function placeSib(id){const s=sibsOf(id).filter(x=>x!==id);let i=s.length;for(let j=0;j<s.length;j++){const c=cmpDate(P(id).born,P(s[j]).born);if(c!=null&&c<0){i=j;break;}}s.splice(i,0,id);renumber(s);bump();}
function marry(a,b){if(!a||!b||a===b)return;const x=P(a),y=P(b);if(x.spouse===b)return;if(x.spouse)P(x.spouse).spouse=null;if(y.spouse)P(y.spouse).spouse=null;x.spouse=b;y.spouse=a;const w=x.wed||y.wed,wp=x.wplace||y.wplace;x.wed=y.wed=w||null;if(wp)x.wplace=y.wplace=wp;
 const h=x.gender==='m'?x:y,w2=h===x?y:x;for(const k of all()){if(k.father===h.id&&!k.mother)k.mother=w2.id;if(k.mother===w2.id&&!k.father)k.father=h.id;}bump();}
function setParent(id,q){const p=P(id),r=P(q);p[r.gender==='m'?'father':'mother']=q;const o=p[r.gender==='m'?'mother':'father'];if(o){if(!P(o).spouse&&!r.spouse)marry(o,q);}else if(r.spouse)p[r.gender==='m'?'mother':'father']=r.spouse;bump();placeSib(id);}
function removePerson(id){const p=P(id);for(const q of all())for(const k of['father','mother','spouse'])if(q[k]===id)q[k]=null;delete S.doc.people[id];const v=S.doc.view;v.closed=v.closed.filter(x=>x!==id);v.up=v.up.filter(x=>x!==id);if(v.root===id)v.root=p.spouse||p.father||p.mother||kidsMap()[id]?.[0]||null;if(v.as===id)v.as=null;for(const k in S.doc.pairs)if(k.split('>').includes(id))delete S.doc.pairs[k];bump();}
const first=p=>p.name.split(' ')[0];

/* ---------- value of one detail, as text ---------- */
const PRIVATE=new Set(['born','btime','years','age','phone','phone2','email','addr','anniv','health','blood']);
function val(p,k,o={}){if(o.priv&&!p.dead&&PRIVATE.has(k))return'';
 switch(k){case'photo':return'';case'gender':return p.gender==='f'?'Female':'Male';case'born':return fmtDate(p.born);case'btime':return fmtTime(p.btime);case'age':return ageText(p);
 case'died':return p.dead?(fmtDate(p.died)||'Yes'):'';
 case'years':{const b=p.born?.y,d=p.died?.y;return p.dead?(b||d?`${b||'?'} – ${d||'?'}`:'Departed'):(b?String(b):'');}
 case'anniv':return p.spouse?fmtDate(p.wed):'';case'wplace':return p.spouse?p.wplace||'':'';
 case'father':case'mother':case'spouse':return P(p[k])?.name||'';case'kids':{const n=kidsOf(p.id).length;return n?String(n):'';}
 case'rel':{const v=o.as||S.doc.view.as;return v&&P(v)&&v!==p.id?relShort(v,p.id):'';}
 case'phone2':return p.phone2&&p.phone2===p.phone?'Same as phone':p.phone2||'';
 default:if(k.startsWith('x:'))return String(p.custom[k.slice(2)]??'');return p[k]||'';}}
const allFields=()=>[...FIELDS.filter(f=>S.doc.trad!==false||!TRAD.has(f.k)),...S.doc.fields.map(f=>({k:'x:'+f.id,n:f.name,g:'My own details'}))];
const fieldName=k=>k==='rel'?'Relation':[...FIELDS,...allFields()].find(f=>f.k===k)?.n||k;
/* on cards and tooltips: tithi stands in for star and rasi once someone has passed away */
const fits=(p,k,on)=>!(on.has('tithi')&&(p.dead?k==='star'||k==='rasi':k==='tithi'));

/* ---------- storage on this device ---------- */
const DB={db:null,mem:{docs:{},kv:{},thumbs:{},photos:{}},
 open(){return new Promise(r=>{let q;try{q=indexedDB.open('vamsam',1);}catch(e){return r();}q.onupgradeneeded=()=>{for(const s of['docs','kv','thumbs','photos'])if(!q.result.objectStoreNames.contains(s))q.result.createObjectStore(s);};q.onsuccess=()=>{this.db=q.result;this.db.onversionchange=()=>this.db.close();r();};q.onerror=q.onblocked=()=>r();});},
 op(s,mode,f){return new Promise((r,j)=>{const t=this.db.transaction(s,mode),q=f(t.objectStore(s));let v;if(q)q.onsuccess=()=>v=q.result;t.oncomplete=()=>r(v);t.onerror=t.onabort=()=>j(t.error);});},
 get(s,k){return this.db?this.op(s,'readonly',o=>o.get(k)):Promise.resolve(this.mem[s][k]);},
 set(s,k,v){return this.db?this.op(s,'readwrite',o=>o.put(v,k)):Promise.resolve(this.mem[s][k]=v);},
 del(s,k){return this.db?this.op(s,'readwrite',o=>o.delete(k)):Promise.resolve(delete this.mem[s][k]);},
 keys(s){return this.db?this.op(s,'readonly',o=>o.getAllKeys()):Promise.resolve(Object.keys(this.mem[s]));}};
let saveT=0,saveOK=true;
function saveSoon(){clearTimeout(saveT);saveT=setTimeout(saveNow,250);}
async function saveNow(){clearTimeout(saveT);saveT=0;if(!S.doc)return;try{await DB.set('docs',S.doc.id,clone(S.doc));const t=S.trees.find(x=>x.id===S.doc.id);if(t){t.name=S.doc.name;t.n=all().length;t.changed=S.doc.changed;}await saveSet();saveOK=true;}
 catch(e){if(saveOK)toast('Could not save on this device. Please make a backup file now.','bad');saveOK=false;}}
const saveSet=()=>DB.set('kv','app',clone({trees:S.trees,cur:S.doc?.id,look:S.look,dev:S.dev}));
document.addEventListener('visibilitychange',()=>{if(document.hidden&&saveT)saveNow();});
addEventListener('pagehide',()=>{if(saveT)saveNow();});

/* every edit goes through here, so undo always works */
function change(fn,msg){const before=JSON.stringify(S.doc);let r;try{r=fn();}catch(e){S.doc=JSON.parse(before);bump();toast('That change could not be made.','bad');console.error(e);return;}
 bump();S.doc.changed=Date.now();S.undo.push(before);if(S.undo.length>60)S.undo.shift();S.redo=[];S.dev.edits++;saveSoon();refresh();if(msg)toast(msg);return r;}
function stepBack(a,b,msg){if(!a.length)return toast('Nothing to '+msg);b.push(JSON.stringify(S.doc));const v=S.doc.view;S.doc=JSON.parse(a.pop());S.doc.view=Object.assign(v,{root:S.doc.people[v.root]?v.root:S.doc.view.root,as:S.doc.people[v.as]?v.as:null});bump();if(S.sel&&!P(S.sel))S.sel=null;saveSoon();refresh();toast(msg==='undo'?'Undone':'Done again');}
const undo=()=>stepBack(S.undo,S.redo,'undo'),redo=()=>stepBack(S.redo,S.undo,'redo');
