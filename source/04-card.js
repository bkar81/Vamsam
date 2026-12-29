/* ---------- text measuring and wrapping ---------- */
const FONT='"Mukta Malar",system-ui,sans-serif',HEAD='"Baloo Thambi 2","Mukta Malar",sans-serif';
const mctx=document.createElement('canvas').getContext('2d'),mcache=new Map();
function tw(t,px,wt=400){const k=px+'|'+wt+'|'+t;let w=mcache.get(k);if(w===undefined){mctx.font=`${wt} ${px}px ${FONT}`;w=mctx.measureText(t).width;if(mcache.size>20000)mcache.clear();mcache.set(k,w);}return w;}
const seg=window.Intl&&Intl.Segmenter?new Intl.Segmenter('ta',{granularity:'grapheme'}):null;
const chars=s=>seg?[...seg.segment(s)].map(x=>x.segment):[...s];
function wrap(t,px,wt,max,lines=5){const out=[];let cur='';for(let w of String(t).split(/\s+/)){while(w){const tr=cur?cur+' '+w:w;if(tw(tr,px,wt)<=max){cur=tr;break;}if(cur){out.push(cur);cur='';continue;}const cs=chars(w);let i=1;while(i<cs.length&&tw(cs.slice(0,i+1).join(''),px,wt)<=max)i++;out.push(cs.slice(0,i).join(''));w=cs.slice(i).join('');}}if(cur)out.push(cur);
 if(out.length>lines){out.length=lines;let l=out[lines-1];while(l&&tw(l+'…',px,wt)>max)l=chars(l).slice(0,-1).join('');out[lines-1]=l+'…';}return out.length?out:[''];}

/* ---------- faces, photos, garland ---------- */
let clipN=0;
function hashN(s){let h=7;for(const c of s)h=(h*31+c.charCodeAt(0))>>>0;return h;}
const CLOTH={m:['#0B5C56','#2F6C9E','#5C7F3B','#C98A00','#7A4A2B','#C23B3B','#4A5AA8'],f:['#A3123A','#0B7A6B','#D07A00','#7B3F8C','#C2557A','#5A4FA3','#B5482A']};
function avatar(p,x,y,s,o){const t=o.t,col=p.dead&&o.grey?t.l:p.gender==='f'?t.f:t.m,k=s/64;const pic=o.thumb?.(p);let b;const round=o.photoShape!=='square';
 const disc=round?`<circle cx="32" cy="32" r="31" fill="${col[2]}"/>`:`<rect x="1" y="1" width="62" height="62" rx="9" fill="${col[2]}"/>`;
 const id='av'+(++clipN),clip=`<clipPath id="${id}">${round?'<circle cx="32" cy="32" r="31"/>':'<rect x="1" y="1" width="62" height="62" rx="9"/>'}</clipPath>`;
 if(pic)b=`${clip}${disc}<image href="${pic}" x="1" y="1" width="62" height="62" preserveAspectRatio="xMidYMid slice" clip-path="url(#${id})"${p.dead&&o.grey?' opacity=".92"':''}/>`;
 else if(!o.face){const n=p.name.split(/\s+/).filter(Boolean);const i=(chars(n[0]||'?')[0]+(n[1]?chars(n[1])[0]:'')).toUpperCase();b=`${disc}<text x="32" y="41" text-anchor="middle" font-size="25" font-weight="700" fill="${t.cInk}">${esc(i)}</text>`;}
 else{const f=p.gender==='f',a=ageOf(p),old=p.dead?(a==null||a>=50):a>=55,hair=old?'#A9ADAD':'#1F1A1A',cl=CLOTH[p.gender][hashN(p.id)%7],kid=!p.dead&&a!=null&&a<18;
  b=`${clip}${disc}<g clip-path="url(#${id})">${f?`<path d="M17 30c0-13 7-19 15-19s15 6 15 19v14H17z" fill="${hair}"/>`:''}<path d="M12 56c3-10 11-13 20-13s17 3 20 13v8H12z" fill="${cl}"/><rect x="27" y="36" width="10" height="11" rx="5" fill="#B87A4F"/><circle cx="32" cy="29" r="11.5" fill="#C98B5E"/><path d="${f?'M20.5 30c0-10 5-14 11.5-14s11.5 4 11.5 14c-2-6-6-9-11.5-9.5-5.5.5-9.5 3.5-11.500 9.500z':'M20.500 28c-1-9 5-13 11.500-13s12.500 4 11.500 13c-2-5-4-6-11.500-6s-9.500 1-11.500 6z'}" fill="${hair}"/>${f?'<circle cx="32" cy="25" r="1.400" fill="#A3123A"/>':kid?'':`<path d="M27 34.500c2-2 4-1.500 5-.7 1-.8 3-1.300 5 .7-2 .8-4 .8-5 .2-1 .6-3 .6-5-.2z" fill="${hair}"/>`}</g>`;}
 if(p.dead&&o.garland){const g=round?'M5 18C6 44 18 61 32 61s26-17 27-43':'M4 6C5 40 16 60 32 60s27-20 28-54';b+=`<path d="${g}" fill="none" stroke="#F08A00" stroke-width="7" stroke-linecap="round" stroke-dasharray=".1 6.8"/><path d="${g}" fill="none" stroke="#FFD24A" stroke-width="3" stroke-linecap="round" stroke-dasharray=".1 6.8"/>`;}
 return`<g transform="translate(${x} ${y}) scale(${k})">${b}</g>`;}
const avatarHTML=(p,s)=>`<svg class="av" width="${s}" height="${s}" viewBox="-2 0 68 66" aria-hidden="true">${avatar(p,0,0,64,cardOpt())}</svg>`;

function cardOpt(l=S.look,x={}){return{...l,t:theme(l),thumb:p=>S.thumbs[p.photos[0]?.id],...x};}
function shapePath(w,h,s){const m=Math.min(w,h)/2,[a,b,c,d]=({square:[2,2,2,2],soft:[14,14,14,14],pill:[30,30,30,30],leaf:[34,5,34,5],arch:[w/2,w/2,10,10],ticket:[14,14,2,2]}[s]||[14,14,14,14]).map(r=>Math.min(r,s==='arch'?60:m));return`M${a} 0H${w-b}Q${w} 0 ${w} ${b}V${h-c}Q${w} ${h} ${w-c} ${h}H${d}Q0 ${h} 0 ${h-d}V${a}Q0 0 ${a} 0Z`;}

/* ---------- one card, drawn as pure SVG so that the picture export is exact ---------- */
function drawCard(p,o){const t=o.t,fs=o.font,on=new Set(o.card);const col=p.dead&&o.grey?t.l:o.gender?(p.gender==='f'?t.f:t.m):[t.dark?'#1D2F2C':'#FFFFFF',t.line,t.soft];
 const rows=[];for(const k of o.keys||allFields().map(f=>f.k))if(on.has(k)&&!['photo','name','tamil'].includes(k)&&fits(p,k,on)){if(o.asOn===false&&k==='rel')continue;const v=val(p,k,{priv:o.priv});if(v)rows.push([k==='rel'?'Relation':fieldName(k),v,k]);}
 if(!on.has('rel')&&S.doc.view.as&&o.asOn!==false&&P(S.doc.view.as)){const v=S.doc.view.as===p.id?'':val(p,'rel');if(v)rows.unshift(['Relation',v,'rel']);}
 const lay=o.layout==='auto'?(on.size<=5?'top':'side'):o.layout,ph=on.has('photo')?o.photo:0,pad=13+(o.shape==='leaf'||o.shape==='pill'?3:0);
 const two=lay==='side'&&(o.cols===2||o.cols==='2'||(o.cols==='auto'&&rows.length>11));let W=lay==='top'?Math.round(Math.min(o.width,Math.max(118,o.width*.5))*(rows.length>3?1.35:1)):Math.round(o.width*(two?1.62:1));
 const nm=fs+3,nmT=lay==='top'?nm-1:nm,big=Math.max(on.has('name')?tw(p.name,nmT,700):0,on.has('tamil')&&p.tamil?tw(p.tamil,lay==='top'?fs:fs+1,400):0);W=Math.max(W,Math.ceil(big+2*pad+(lay==='side'&&ph?ph+13:0)+2)); /* a name is never broken: its card grows */
 const ln=Math.round(fs*1.42),out=[];let y=pad;
 const T=(x,yy,s,px,wt,c,an,extra='')=>`<text x="${Math.round(x*10)/10}" y="${Math.round(yy*10)/10}" font-size="${px}" font-weight="${wt}" fill="${c}"${an?` text-anchor="${an}"`:''}${extra}>${esc(s)}</text>`;
 if(lay==='top'){if(o.shape==='arch')y+=8;if(ph){out.push(avatar(p,(W-ph)/2,y,ph,o));y+=ph+5;}
  if(on.has('name'))for(const l of[p.name]){y+=nm+1;out.push(T(W/2,y-2,l,nm-1,700,t.cInk,'middle'));}
  if(on.has('tamil')&&p.tamil)for(const l of[p.tamil]){y+=ln;out.push(T(W/2,y-4,l,fs,400,t.cDim,'middle'));}
  for(const[k,v,key]of rows){const s=o.labels&&key!=='years'&&key!=='rel'?k+': '+v:v;for(const l of wrap(s,fs-1,key==='rel'?700:400,W-2*pad+8,3)){y+=ln-1;out.push(T(W/2,y-4,l,fs-1,key==='rel'?700:400,key==='rel'?t.cInk:t.cDim,'middle'));}}
  y+=pad-4;}
 else{const hx=pad+(ph?ph+13:0),hw=W-hx-pad;let hy=0;const nl=on.has('name')?[p.name]:[],tl=on.has('tamil')&&p.tamil?[p.tamil]:[];const th=nl.length*(nm*1.24)+tl.length*(fs+1)*1.4;if(o.shape==='arch')y+=14;
  const hh=Math.max(ph,th);hy=y+(hh-th)/2;for(const l of nl){hy+=nm*1.24;out.push(T(hx,hy-4,l,nm,700,t.cInk));}for(const l of tl){hy+=(fs+1)*1.4;out.push(T(hx,hy-5,l,fs+1,400,t.cDim));}
  if(ph)out.push(avatar(p,pad,y+(hh-ph)/2,ph,o));y+=hh;
  if(rows.length){if(hh){y+=10;out.push(`<path d="M${pad} ${y}H${W-pad}" stroke="${col[1]}" stroke-width="1" opacity=".7"/>`);y+=5;}
   const nC=two?2:1,gap=16,cw=(W-2*pad-(nC-1)*gap)/nC;const lw=o.labels?Math.min(cw*.46,Math.max(...rows.map(r=>tw(r[0],fs-.5)))+9):0;
   const cells=rows.map(([k,v])=>({k:o.labels?wrap(k,fs-.5,400,lw-5,3):[],v:wrap(v,fs,600,cw-lw,6)}));cells.forEach(c=>c.h=Math.max(c.k.length,c.v.length)*ln);
   const tot=cells.reduce((s,c)=>s+c.h,0);let i=0,maxY=y;for(let c=0;c<nC;c++){let yy=y,used=0;const goal=nC===2&&!c?tot/2:Infinity;while(i<cells.length&&(used+cells[i].h/2<=goal)){const q=cells[i],x=pad+c*(cw+gap);q.k.forEach((l,j)=>out.push(T(x,yy+ln*(j+1)-5,l,fs-.5,400,t.cDim)));q.v.forEach((l,j)=>out.push(T(x+lw,yy+ln*(j+1)-5,l,fs,600,t.cInk)));yy+=q.h;used+=q.h;i++;}maxY=Math.max(maxY,yy);}y=maxY;}
  y+=pad-2;}
 const H=Math.round(Math.max(y,40)),d=shapePath(W,H,o.shape);
 return{w:W,h:H,body:(o.shadow?`<path d="${d}" fill="#000" opacity="${t.dark?.35:.1}" transform="translate(0 2.5)"/>`:'')+`<path class="cb" d="${d}" fill="${col[0]}" stroke="${col[1]}" stroke-width="${o.border}"/>`+out.join('')};}

/* automatic columns are the same for the whole tree, so that every card has one width */
function autoCols(ps,o){if(o.cols!=='auto'||!ps.length)return o;const ks=(o.keys||allFields().map(f=>f.k)).filter(k=>o.card.includes(k)&&!['photo','name','tamil'].includes(k));const n=ps.filter(p=>ks.reduce((s,k)=>s+(fits(p,k,new Set(o.card))&&val(p,k,{priv:o.priv})?1:0),0)>11).length;return{...o,cols:n>=ps.length*.35?2:1};}
/* ---------- the whole picture ---------- */
function scene(o){const v=o.view,l=o.look,co=cardOpt(l,{priv:o.priv,keys:allFields().map(f=>f.k),asOn:o.as!==false}),t=co.t;clipN=0;const base=baseIds(v),ids=o.open?base:applyClosed(base,v);const cards={},size={};
 const cc=autoCols([...base].map(P),co);for(const id of ids){const c=drawCard(P(id),cc);cards[id]=c;size[id]=c;}
 // couples sit level: same height for husband and wife
 for(const id of ids){const s=P(id).spouse;if(s&&ids.has(s)&&size[id].h!==size[s].h&&l.dir==='v'){const h=Math.max(size[id].h,size[s].h);for(const x of[id,s])if(size[x].h<h){const c=cards[x],d0=shapePath(c.w,c.h,l.shape),d1=shapePath(c.w,h,l.shape);c.body=c.body.split(d0).join(d1);c.h=h;}}}
 const L=doLayout(ids,size,{dir:l.dir,gapCouple:l.dir==='h'?34:38,gapSib:+l.gapSib,gapFam:+l.gapFam,gapRow:+l.gapRow,chips:l.chip,order:l.order,root:v.root,foot:true});
 const rc=relatedCouples().filter(r=>ids.has(r.h)&&ids.has(r.w)),gold=new Set(),gc=new Set();for(const r of rc)if(l.rel==='always'||(l.rel==='selected'&&(o.sel===r.h||o.sel===r.w))){r.up.forEach(x=>gold.add(x));gc.add(r.h+r.w);if(P(r.apex).spouse)gc.add('');}
 const path=o.path||null,on=new Set(path||[]);const lk=[],hi=[];
 for(const q of L.paths){const p=P(q.k),d=linePath(q.pts,l.line,L.hor);const onp=path&&path.some((x,i)=>x===q.k&&[path[i-1],path[i+1]].some(y=>y&&(y===p.father||y===p.mother)));(gold.has(q.k)||onp?hi:lk).push(`<path d="${d}"/>`);}
 for(const c of L.couples){const[a,b]=[c.a,c.b],key=c.m.join(''),k2=c.m[1]+c.m[0];const g=gc.has(key)||gc.has(k2),onp=path&&path.some((x,i)=>c.m.includes(x)&&c.m.includes(path[i+1])&&x!==path[i+1]);const h=L.hor,off=g?3.5:0;const ln=z=>h?`<path d="M${a[0]+z} ${a[1]}V${b[1]}"/>`:`<path d="M${a[0]} ${a[1]+z}H${b[0]}"/>`;(g||onp?hi:lk).push(g?ln(-off)+ln(off):ln(0));}
 const rowsOf=[];const cg=Object.entries(L.N).sort((a,b)=>a[1].g-b[1].g||a[1].x-b[1].x).map(([id,n])=>{const cls=(o.sel===id?' sel':'')+(o.hits?.includes(id)?' hit':'')+(on.has(id)?' onp':'')+(path&&!on.has(id)?' faint':'');return`<g class="card${cls}" data-id="${esc(id)}"${o.live?` tabindex="0" role="button" aria-label="${esc(P(id).name)}"`:''} transform="translate(${Math.round(n.x*10)/10} ${Math.round(n.y*10)/10})">${cards[id].body}</g>`;}).join('');
 let chips='';if(l.chip)for(const r of rc){const c=L.couples.find(c=>c.m.includes(r.h)&&c.m.includes(r.w));if(!c)continue;const s=L.hor?'Relatives':'Married relatives',w=tw(s,13,700)+22;const[x,y]=L.hor?c.mid:[c.low[0],c.low[1]+15];chips+=`<g transform="translate(${x-w/2} ${y-11.5})"><rect width="${w}" height="23" rx="11.5" fill="${t.hi}"/><text x="${w/2}" y="16.5" font-size="13" font-weight="700" text-anchor="middle" fill="${lum(t.hi)>.55?'#2B2000':'#FFFFFF'}">${s}</text></g>`;}
 let btns='';const shut=new Set(v.closed);for(const d of L.drops){const inB=d.kids.filter(k=>base.has(k));if(!inB.length)continue;const hid=inB.filter(k=>!ids.has(k)),closed=d.m.some(x=>shut.has(x));let s='−';if(hid.length||closed){const n=[...branchBelow(d.m[0])].filter(x=>base.has(x)&&!ids.has(x)).length;if(!n&&!o.live)continue;s='+'+(n||'');}else if(!o.live)continue;const w=s==='−'?28:tw(s,14,700)+20;const pl=s!=='−';btns+=`<g class="tog" data-tog="${esc(d.m[0])}"${o.live?` tabindex="0" role="button" aria-label="${pl?'Show':'Hide'} the branch below ${esc(P(d.m[0]).name)}"`:''} transform="translate(${d.at[0]} ${d.at[1]})"><circle r="21" fill="transparent"/><rect x="${-w/2}" y="-14" width="${w}" height="28" rx="14" fill="${pl?t.btn:t.panel}" stroke="${t.acc}" stroke-width="1.5"/><text y="5" font-size="${pl?14:18}" font-weight="700" text-anchor="middle" fill="${pl?t.btnT:t.acc}">${s}</text></g>`;}
 for(const id of v.up)if(ids.has(id)&&!o.open){const n=L.N[id],k=[...ancOf(id)].filter(x=>!ids.has(x)).length;if(!k)continue;btns+=`<g class="tog" data-up="${esc(id)}" ${o.live?`tabindex="0" role="button" aria-label="Show the parents of ${esc(P(id).name)}"`:''} transform="translate(${n.x+n.w/2} ${n.y-14})"><circle r="20" fill="transparent"/><rect x="-24" y="-12" width="48" height="24" rx="12" fill="${t.btn}" stroke="${t.acc}" stroke-width="1.5"/><text y="5" font-size="13" font-weight="700" text-anchor="middle" fill="${t.btnT}">▲ ${k}</text></g>`;}
 const body=`<g fill="none" stroke="${t.line}" stroke-width="${l.lineW}" stroke-linecap="round" stroke-linejoin="round">${lk.join('')}</g><g fill="none" stroke="${t.hi}" stroke-width="${+l.lineW+1.5}" stroke-linecap="round" stroke-linejoin="round">${hi.join('')}</g>${cg}${chips}${btns}`;
 return{body,W:L.W,H:L.H,N:L.N,t,ids,base,gens:L.gens};}

/* ---------- fan chart of ancestors ---------- */
function fanScene(o){const v=o.view,root=P(v.root)?v.root:mainRoot(),t=theme(o.look);if(!root)return{body:'',W:1,H:1,N:{},t,ids:new Set()};let depth=0;const D=(id,g)=>{depth=Math.max(depth,g);for(const q of[P(id).father,P(id).mother])if(q&&g<7)D(q,g+1);};D(root,0);if(v.gens)depth=Math.min(depth,v.gens-1);depth=Math.max(depth,1);
 const r0=92,ring=i=>i<4?112:128,R=[r0];for(let i=1;i<=depth;i++)R[i]=R[i-1]+ring(i);const Rm=R[depth]+14,cx=Rm,cy=Rm;let s='';const N={};const a0=-200,a1=20,pol=(r,a)=>[cx+r*Math.cos(a*Math.PI/180),cy+r*Math.sin(a*Math.PI/180)],F=n=>Math.round(n*10)/10;
 const cell=(id,g,b,e)=>{const p=P(id),c=p.dead&&o.look.grey?t.l:p.gender==='f'?t.f:t.m,ri=R[g-1]+3,ro=R[g],pad=Math.min(.5,(e-b)*.05);const[x1,y1]=pol(ri,b+pad),[x2,y2]=pol(ro,b+pad),[x3,y3]=pol(ro,e-pad),[x4,y4]=pol(ri,e-pad),big=e-b>180?1:0;const m=(b+e)/2,[mx,my]=pol((ri+ro)/2,m);const arc=(e-b)*Math.PI/180*(ri+ro)/2,rad=arc<78;let rot,max;if(rad){rot=m;if(rot<-90||rot>90)rot+=180;max=ro-ri-10;}else{rot=m+90;max=Math.min(arc-14,170);}if(rot>90)rot-=180;if(rot<-90)rot+=180;let fs=rad?Math.min(13,Math.max(7,arc/2.6)):14;fs=Math.max(5,Math.min(fs,fs*max/tw(p.name,fs,700)));const L=[p.name],y=val(p,'years',{priv:o.priv});if(!rad&&p.tamil)L.push(...wrap(p.tamil,fs-1,400,max,1).map(q=>({q})));if(!rad&&y)L.push({q:y});
  s+=`<g class="card${o.sel===id?' sel':''}" data-id="${esc(id)}"${o.live?` tabindex="0" role="button" aria-label="${esc(p.name)}"`:''}><path class="cb" d="M${F(x1)} ${F(y1)}L${F(x2)} ${F(y2)}A${ro} ${ro} 0 ${big} 1 ${F(x3)} ${F(y3)}L${F(x4)} ${F(y4)}A${ri} ${ri} 0 ${big} 0 ${F(x1)} ${F(y1)}Z" fill="${c[0]}" stroke="${c[1]}" stroke-width="1.5"/><g transform="translate(${F(mx)} ${F(my)}) rotate(${F(rot)})">${L.map((q,i)=>`<text text-anchor="middle" y="${F((i-(L.length-1)/2)*fs*1.3+fs*.35)}" font-size="${fs-(q.q?1:0)}" font-weight="${q.q?400:700}" fill="${q.q?t.cDim:t.cInk}">${esc(q.q||q)}</text>`).join('')}</g></g>`;N[id]??={x:mx-60,y:my-50,w:120,h:100,g};
  if(g<depth){const md=(b+e)/2;if(p.father)cell(p.father,g+1,b,md);if(p.mother)cell(p.mother,g+1,md,e);}};
 const p=P(root);const md=(a0+a1)/2;if(p.father)cell(p.father,1,a0,md);if(p.mother)cell(p.mother,1,md,a1);
 const c=p.gender==='f'?t.f:t.m,co=cardOpt(o.look),nl=[p.name],rf=Math.min(16,16*158/tw(p.name,16,700));s+=`<g class="card${o.sel===root?' sel':''}" data-id="${esc(root)}"${o.live?` tabindex="0" role="button" aria-label="${esc(p.name)}"`:''}><circle class="cb" cx="${cx}" cy="${cy}" r="${r0-2}" fill="${c[0]}" stroke="${c[1]}" stroke-width="2"/>${avatar(p,cx-32,cy-66,64,co)}${nl.map((q,i)=>`<text x="${cx}" y="${cy+20+i*19}" text-anchor="middle" font-size="${rf}" font-weight="700" fill="${t.cInk}">${esc(q)}</text>`).join('')}<text x="${cx}" y="${cy+22+nl.length*19}" text-anchor="middle" font-size="14" fill="${t.cDim}">${esc(p.tamil||'')}</text></g>`;N[root]={x:cx-90,y:cy-90,w:180,h:180,g:0};
 return{body:s,W:Rm*2,H:cy+Math.max(r0,Rm*Math.sin(20*Math.PI/180))+10,N,t,ids:new Set(Object.keys(N)),base:new Set(Object.keys(N)),gens:depth+1};}
const makeScene=o=>o.view.mode==='fan'?fanScene(o):scene(o);
