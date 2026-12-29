/* ---------- relationship words: id -> [meaning, general, Tamil Brahmin] ---------- */
const W=(m,e,t,be,bt)=>({m,g:[e,t],b:[be||e,bt||t]});
const WORDS={
 father:W('Father','Appa','அப்பா'),mother:W('Mother','Amma','அம்மா'),son:W('Son','Magan','மகன்','Pillai','பிள்ளை'),daughter:W('Daughter','Magal','மகள்','Ponnu','பொண்ணு'),
 ebro:W('Elder brother','Anna','அண்ணா'),ybro:W('Younger brother','Thambi','தம்பி'),esis:W('Elder sister','Akka','அக்கா'),ysis:W('Younger sister','Thangai','தங்கை'),
 husband:W('Husband','Kanavar','கணவர்','Aathukkarar','ஆத்துக்காரர்'),wife:W('Wife','Manaivi','மனைவி','Aathukkari','ஆத்துக்காரி'),
 tha_f:W('Father’s father','Thaatha','தாத்தா'),pat_f:W('Father’s mother','Paatti','பாட்டி'),tha_m:W('Mother’s father','Thaatha','தாத்தா'),pat_m:W('Mother’s mother','Paatti','பாட்டி'),
 kotha:W('Great-grandfather','Kollu Thaatha','கொள்ளுத் தாத்தா'),kopa:W('Great-grandmother','Kollu Paatti','கொள்ளுப் பாட்டி'),eltha:W('Great-great-grandfather','Ellu Thaatha','எள்ளுத் தாத்தா'),elpa:W('Great-great-grandmother','Ellu Paatti','எள்ளுப் பாட்டி'),
 peran:W('Grandson','Peran','பேரன்'),pethi:W('Granddaughter','Pethi','பேத்தி'),koperan:W('Great-grandson','Kollu Peran','கொள்ளுப் பேரன்'),kopethi:W('Great-granddaughter','Kollu Pethi','கொள்ளுப் பேத்தி'),
 feb:W('Father’s elder brother','Periyappa','பெரியப்பா'),febw:W('Father’s elder brother’s wife','Periyamma','பெரியம்மா'),fyb:W('Father’s younger brother','Chithappa','சித்தப்பா'),fybw:W('Father’s younger brother’s wife','Chithi','சித்தி'),
 fz:W('Father’s sister','Athai','அத்தை'),fzh:W('Father’s sister’s husband','Mama','மாமா','Athimber','அத்திம்பேர்'),
 mb:W('Mother’s brother','Mama','மாமா'),mbw:W('Mother’s brother’s wife','Athai','அத்தை','Maami','மாமி'),mez:W('Mother’s elder sister','Periyamma','பெரியம்மா'),mezh:W('Mother’s elder sister’s husband','Periyappa','பெரியப்பா'),myz:W('Mother’s younger sister','Chithi','சித்தி'),myzh:W('Mother’s younger sister’s husband','Chithappa','சித்தப்பா'),
 pc_em:W('Elder male cousin (father’s brother’s or mother’s sister’s child)','Anna','அண்ணா'),pc_ym:W('Younger male cousin (father’s brother’s or mother’s sister’s child)','Thambi','தம்பி'),pc_ef:W('Elder female cousin (father’s brother’s or mother’s sister’s child)','Akka','அக்கா'),pc_yf:W('Younger female cousin (father’s brother’s or mother’s sister’s child)','Thangai','தங்கை'),
 fzs:W('Father’s sister’s son','Athaan','அத்தான்'),fzd:W('Father’s sister’s daughter','Athai Ponnu','அத்தை பொண்ணு','Athangaa','அத்தங்கா'),mbs:W('Mother’s brother’s son','Mama Paiyan','மாமா பையன்','Ammanji','அம்மாஞ்சி'),mbd:W('Mother’s brother’s daughter','Mama Ponnu','மாமா பொண்ணு','Ammangaa','அம்மங்கா'),
 nson:W('Man’s brother’s son, or woman’s sister’s son','Magan','மகன்','Pillai','பிள்ளை'),ndau:W('Man’s brother’s daughter, or woman’s sister’s daughter','Magal','மகள்','Ponnu','பொண்ணு'),mar_m:W('Man’s sister’s son, or woman’s brother’s son','Marumagan','மருமகன்','Marumaan','மருமான்'),mar_f:W('Man’s sister’s daughter, or woman’s brother’s daughter','Marumagal','மருமகள்','Marumaal','மருமாள்'),
 ebw:W('Elder brother’s wife','Anni','அண்ணி','Manni','மன்னி'),ybw:W('Younger brother’s wife','Thambi Manaivi','தம்பி மனைவி','Thambi Aathukkari','தம்பி ஆத்துக்காரி'),ezh:W('Elder sister’s husband','Mama','மாமா','Athimber','அத்திம்பேர்'),yzh:W('Younger sister’s husband','Maappillai','மாப்பிள்ளை'),
 sw:W('Son’s wife','Marumagal','மருமகள்','Maattupponnu','மாட்டுப்பொண்ணு'),dh:W('Daughter’s husband','Marumagan','மருமகன்','Maappillai','மாப்பிள்ளை'),
 splf:W('Husband’s or wife’s father','Maamanaar','மாமனார்'),splm:W('Husband’s or wife’s mother','Maamiyaar','மாமியார்'),
 web:W('Wife’s elder brother','Machan','மச்சான்','Machinan','மச்சினன்'),wyb:W('Wife’s younger brother','Machinan','மச்சினன்'),wez:W('Wife’s elder sister','Kozhundhiya','கொழுந்தியா','Machini','மச்சினி'),wyz:W('Wife’s younger sister','Machini','மச்சினி'),
 heb:W('Husband’s elder brother','Machaandaar','மச்சாண்டார்','Machinar','மச்சினர்'),hyb:W('Husband’s younger brother','Kozhundhan','கொழுந்தன்','Machinan','மச்சினன்'),hez:W('Husband’s elder sister','Naathanaar','நாத்தனார்'),hyz:W('Husband’s younger sister','Naathanaar','நாத்தனார்'),
 sagalai:W('Wife’s sister’s husband','Sagalai','சகலை','Shattagar','ஷட்டகர்'),orpadi:W('Husband’s brother’s wife','Orakathi','ஓரகத்தி','Orpadi','ஓர்ப்படி'),
 samb_m:W('Child’s father-in-law','Sambandhi','சம்பந்தி'),samb_f:W('Child’s mother-in-law','Sambandhi','சம்பந்தி')
};
const EN={father:'Father',mother:'Mother',son:'Son',daughter:'Daughter',ebro:'Elder brother',ybro:'Younger brother',esis:'Elder sister',ysis:'Younger sister',husband:'Husband',wife:'Wife',tha_f:'Grandfather',pat_f:'Grandmother',tha_m:'Grandfather',pat_m:'Grandmother',kotha:'Great-grandfather',kopa:'Great-grandmother',eltha:'Great-great-grandfather',elpa:'Great-great-grandmother',peran:'Grandson',pethi:'Granddaughter',koperan:'Great-grandson',kopethi:'Great-granddaughter',nson:'Nephew',ndau:'Niece',mar_m:'Nephew',mar_f:'Niece',sw:'Daughter-in-law',dh:'Son-in-law',splf:'Father-in-law',splm:'Mother-in-law',samb_m:'Child’s father-in-law',samb_f:'Child’s mother-in-law'};
for(const k of['feb','fyb','fzh','mb','mezh','myzh'])EN[k]='Uncle';for(const k of['febw','fybw','fz','mbw','mez','myz'])EN[k]='Aunt';for(const k of['pc_em','pc_ym','pc_ef','pc_yf','fzs','fzd','mbs','mbd'])EN[k]='Cousin';for(const k of['ezh','yzh','web','wyb','heb','hyb','sagalai'])EN[k]='Brother-in-law';for(const k of['ebw','ybw','wez','wyz','hez','hyz','orpadi'])EN[k]='Sister-in-law';
const SETS={brahmin:'Tamil Brahmin',general:'Tamil (general)',english:'English'};
const baseOf=(id=S.doc.setId)=>SETS[id]?id:S.doc.sets[id]?.base||'brahmin';
const curSet=()=>S.doc.sets[S.doc.setId]||{};
const setName=id=>SETS[id]||S.doc.sets[id]?.name||'My words';
function wordOf(id,setId=S.doc.setId){const s=S.doc.sets[setId]||{},o=s.over?.[id];if(o)return o;const base=SETS[setId]?setId:s.base;if(base==='english')return[EN[id],''];return WORDS[id][base==='general'?'g':'b'];}
const STEP={F:'father',M:'mother',S:'son',D:'daughter',H:'husband',W:'wife',eB:'elder brother',yB:'younger brother',eZ:'elder sister',yZ:'younger sister',B:'brother',Z:'sister'};
const chainText=c=>{const s=c.map(x=>STEP[x]).join('’s ');return s?s[0].toUpperCase()+s.slice(1):'';};
const G=id=>P(id).gender;
/* true: a is older; false: younger; null: cannot tell */
function older(a,b){const c=cmpDate(P(a).born,P(b).born);if(c)return c<0;const x=P(a),y=P(b);if((x.father&&x.father===y.father)||(x.mother&&x.mother===y.mother)){const s=sibsOf(a);return s.indexOf(a)<s.indexOf(b);}
 // compare by the age of their children when nothing else is known
 return null;}
function ancPaths(id){const m=S.c.anc??={};if(m[id])return m[id];const out=[[id]];for(let i=0;i<out.length&&out.length<3000;i++){const p=P(out[i].at(-1));for(const q of[p.father,p.mother])if(q&&!out[i].includes(q)&&out[i].length<11)out.push([...out[i],q]);}return m[id]=out;}
const sibStep=(a,b)=>{const o=older(b,a);return(o===true?'e':o===false?'y':'')+(G(b)==='m'?'B':'Z');};

/* all the blood connections between two people, nearest first */
function bloodAll(a,b){const by={},out=[],seen=new Set();for(const p of ancPaths(b))(by[p.at(-1)]??=[]).push(p);
 for(const pa of ancPaths(a))for(const pb of by[pa.at(-1)]||[]){if(pa.length+pb.length>14)continue;const u=pa.length-1,d=pb.length-1;const mid=new Set(pa.slice(0,-1));if(pb.slice(0,-1).some(x=>mid.has(x)))continue;
  const key=pa.slice(0,-1).join()+'|'+pb.slice(0,-1).join()+(u&&d?'':'|'+pa.at(-1));if(seen.has(key))continue;seen.add(key);
  out.push({u,d,pa,pb,ids:[...pa,...pb.slice(0,-1).reverse()]});}
 return out.sort((x,y)=>x.u+x.d-y.u-y.d||x.u-y.u);}
function classify(r){const{u,d,pa,pb}=r,A=pa[0],B=pb[0],bm=G(B)==='m';let id,mu=false,ch=[],vague=false;
 const old=(x,y)=>{const o=older(x,y);if(o==null)vague=true;return o===true;};
 if(!d){ch=pa.slice(1).map(x=>G(x)==='m'?'F':'M');if(u===1)id=bm?'father':'mother';else if(u===2)id=(bm?'tha':'pat')+(G(pa[1])==='m'?'_f':'_m');else if(u===3)id=bm?'kotha':'kopa';else id=bm?'eltha':'elpa';}
 else if(!u){ch=pb.slice(0,-1).reverse().map(x=>G(x)==='m'?'S':'D');id=d===1?(bm?'son':'daughter'):d===2?(bm?'peran':'pethi'):(bm?'koperan':'kopethi');}
 else{for(let k=1;k<u;k++)ch.push(G(pa[k])==='m'?'F':'M');ch.push(sibStep(pa[u-1],pb[d-1]));for(let k=d-2;k>=0;k--)ch.push(G(pb[k])==='m'?'S':'D');
  let i=u-1,j=d-1,st='p';while(i>0&&j>0){const same=G(pa[i])===G(pb[j]);st=st==='p'?(same?'p':'x'):(same?'x':'p');i--;j--;}
  if(!i&&!j){if(st==='p'){const o=old(B,A);id=u===1?(o?'e':'y')+(bm?'bro':'sis'):'pc_'+(o?'e':'y')+(bm?'m':'f');mu=u>2;}else{id=(G(pa[1])==='m'?'fz':'mb')+(bm?'s':'d');mu=u>2;}}
  else if(i>=2){id=(bm?'tha':'pat')+(G(pa[1])==='m'?'_f':'_m');if(i>=3)id=bm?'kotha':'kopa';mu=true;}
  else if(i===1){const pm=G(pa[1])==='m';const o=()=>old(B,pa[1]);id=pm===(st==='p')?(bm?(o()?'feb':'fyb'):'fz'):(bm?'mb':(o()?'mez':'myz'));mu=u>2||d>1;}
  else if(j>=2){id=bm?'peran':'pethi';if(j>=3)id=bm?'koperan':'kopethi';mu=true;}
  else{const same=G(A)===G(pb[1]);id=(st==='p')===same?(bm?'nson':'ndau'):(bm?'mar_m':'mar_f');mu=u>1;}}
 return{id,mu,ch,vague,ids:r.ids,kind:'blood'};}
const SPOUSE_OF={feb:'febw',fyb:'fybw',fz:'fzh',mb:'mbw',mez:'mezh',myz:'myzh',tha_f:'pat_f',tha_m:'pat_m',pat_f:'tha_f',pat_m:'tha_m',kotha:'kopa',kopa:'kotha',eltha:'elpa',elpa:'eltha',ebro:'ebw',pc_em:'ebw',ybro:'ybw',pc_ym:'ybw',esis:'ezh',pc_ef:'ezh',ysis:'yzh',pc_yf:'yzh',son:'sw',nson:'sw',daughter:'dh',ndau:'dh',mar_m:'ndau',mar_f:'nson',peran:'pethi',pethi:'peran',koperan:'kopethi',kopethi:'koperan'};
const SAME_SPOUSE=new Set(['feb','fyb','fz','mb','mez','myz','ebro','ybro','esis','ysis','pc_em','pc_ym','pc_ef','pc_yf','son','daughter']);
function throughSpouse(c,s,first){ // c: how s's relative B is related to s; first: does A reach B through own spouse
 const w=G(s)==='f';const m={father:'splf',mother:'splm',ebro:w?'web':'heb',pc_em:w?'web':'heb',ybro:w?'wyb':'hyb',pc_ym:w?'wyb':'hyb',esis:w?'wez':'hez',pc_ef:w?'wez':'hez',ysis:w?'wyz':'hyz',pc_yf:w?'wyz':'hyz',tha_f:'tha_f',tha_m:'tha_m',pat_f:'pat_f',pat_m:'pat_m',kotha:'kotha',kopa:'kopa',son:'son',daughter:'daughter',peran:'peran',pethi:'pethi',koperan:'koperan',kopethi:'kopethi'}[c.id];
 return m?{id:m,mu:c.mu||/^(tha|pat|ko)/.test(m)}:{id:c.id,mu:c.mu,via:w?'W':'H'};}
/* every way B is related to A. The word is what A calls B. */
function relations(a,b){if(a===b||!P(a)||!P(b))return[];const memo=S.c.rel??={};const mk=a+'>'+b;if(memo[mk])return memo[mk];
 const out=[],A=P(a),B=P(b);const add=r=>{const k=r.ch.join('.');if(out.some(o=>o.key===k||(o.id===r.id&&o.via===r.via&&!!o.mu===!!r.mu)))return;r.key=k;out.push(r);};
 if(A.spouse===b)add({id:G(b)==='m'?'husband':'wife',ch:[G(b)==='m'?'H':'W'],ids:[a,b],kind:'marriage'});
 const bl=bloodAll(a,b);bl.slice(0,6).forEach(r=>add(classify(r)));
 const s=A.spouse,t=B.spouse,sp=x=>G(x)==='m'?'H':'W';
 if(t&&t!==a){for(const r of bloodAll(a,t).slice(0,2)){const c=classify(r);if(!SPOUSE_OF[c.id]&&!['fzs','fzd','mbs','mbd'].includes(c.id))continue;let id=SPOUSE_OF[c.id];if(!id){const o=older(b,a)===true;id='pc_'+(o?'e':'y')+(G(b)==='m'?'m':'f');}add({id,mu:c.mu||!SAME_SPOUSE.has(c.id)&&!/^(tha|pat|ko|el|pe)/.test(c.id),ch:[...c.ch,sp(b)],vague:c.vague,ids:[...c.ids,b],kind:'marriage'});}}
 if(s&&s!==b){for(const r of bloodAll(s,b).slice(0,2)){const c=classify(r);if(r.u===0)continue;const m=throughSpouse(c,s);add({...m,ch:[sp(s),...c.ch],vague:c.vague,ids:[a,...c.ids],kind:'marriage'});}
  if(t&&t!==a&&t!==s)for(const r of bloodAll(s,t).slice(0,1)){if(r.u===0)continue;const c=classify(r);const base=c.id;let id,mu=c.mu,via;const w=G(s)==='f';
   if(/^(e|y)sis$|^pc_.f$/.test(base)&&w)id='sagalai';else if(/^(e|y)bro$|^pc_.m$/.test(base)&&!w)id='orpadi';else if(/^(e|y)(bro|sis)$|^pc_/.test(base)){id='pc_'+(older(b,a)===true?'e':'y')+(G(b)==='m'?'m':'f');mu=true;}else{id=SPOUSE_OF[base]||null;via=w?'W':'H';if(!id)continue;}
   add({id,mu,via,ch:[sp(s),...c.ch,sp(b)],ids:[a,...c.ids,b],kind:'marriage'});}}
 for(const k of kidsOf(a)){const q=P(k).spouse;if(q&&(P(q).father===b||P(q).mother===b))add({id:G(b)==='m'?'samb_m':'samb_f',ch:[G(k)==='m'?'S':'D',sp(q),G(b)==='m'?'F':'M'],ids:[a,k,q,b],kind:'marriage'});}
 if(!out.length){const path=walkPath(a,b);if(path)add({id:null,ch:stepsOf(path),ids:path,kind:'marriage'});}
 return memo[mk]=out.slice(0,5);}
function walkPath(a,b){const prev={[a]:null},q=[a];while(q.length){const x=q.shift();if(x===b)break;const p=P(x);for(const y of[p.father,p.mother,p.spouse,...kidsOf(x)])if(y&&!(y in prev)){prev[y]=x;q.push(y);}}if(!(b in prev))return null;const o=[];for(let x=b;x;x=prev[x])o.unshift(x);return o;}
function stepsOf(ids){const c=[];for(let i=1;i<ids.length;i++){const x=ids[i-1],y=ids[i],z=ids[i+1],m=G(y)==='m';if((P(x).father===y||P(x).mother===y)&&z&&(P(z).father===y||P(z).mother===y)){c.push(sibStep(x,z));i++;}else if(P(x).father===y||P(x).mother===y)c.push(m?'F':'M');else if(P(x).spouse===y)c.push(m?'H':'W');else c.push(m?'S':'D');}return c;}
/* the word to show, with the family's own word first */
function relWord(r){const own=curSet().chains?.[r.key]||curSet().chains?.[r.key.replace(/\b[ey](?=[BZ])/g,'')];if(own)return{e:own[0],t:own[1]};if(!r.id)return{e:chainText(r.ch),t:''};let[e,t]=wordOf(r.id);if(r.via){const[ve,vt]=wordOf(r.via==='W'?'wife':'husband');e=ve+'’s '+e;t=/[\u0B80-\u0BFF]/.test(t)?(r.via==='W'?'மனைவியின் ':'கணவரின் ')+t:vt&&t?vt+' '+t:t;}if(r.mu){const en=baseOf()==='english';if(!(en&&/^(Uncle|Aunt|Cousin)$/.test(e)))e+=en?' (distant)':' (murai)';if(/[\u0B80-\u0BFF]/.test(t))t+=' முறை';}return{e,t};}
function pairInfo(a,b){const pr=S.doc.pairs[a+'>'+b]||{};let list=relations(a,b).map(r=>({...r,...relWord(r),desc:chainText(r.ch),hidden:(pr.hide||[]).includes(r.key)}));if(pr.main){const i=list.findIndex(r=>r.key===pr.main);if(i>0)list.unshift(...list.splice(i,1));}return{list,own:pr.e||pr.t?{e:pr.e||pr.t,t:pr.e?pr.t:''}:null,pr};}
const both=w=>w.t&&w.e?w.e+' · '+w.t:w.e||w.t;
function relShort(a,b){const i=pairInfo(a,b);if(i.own)return both(i.own);const l=i.list.filter(r=>!r.hidden);if(!l.length)return'';return i.pr.both&&l[1]?both(l[0])+', '+both(l[1]):both(l[0]);}

/* husband and wife who share an ancestor */
function relatedCouples(){if(S.c.rc)return S.c.rc;const out=[];for(const p of all())if(p.gender==='m'&&p.spouse&&P(p.spouse).gender==='f'){const r=bloodAll(p.id,p.spouse)[0];if(r&&r.u&&r.d)out.push({h:p.id,w:p.spouse,ids:r.ids,up:new Set([...r.pa.slice(0,-1),...r.pb.slice(0,-1)]),apex:r.pa.at(-1)});}return S.c.rc=out;}
