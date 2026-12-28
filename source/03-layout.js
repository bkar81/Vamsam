/* ---------- which people are in view ---------- */
function baseIds(v){const root=P(v.root)?v.root:mainRoot();if(v.mode==='full'||v.mode==='list'&&!v.root||!root)return new Set(Object.keys(S.doc.people));
 const lim=v.gens||99,out=new Set([root]);const sp=id=>{const s=P(id).spouse;if(s)out.add(s);};
 const down=(id,g)=>{out.add(id);sp(id);if(g>=lim)return;for(const k of new Set([...kidsOf(id),...(P(id).spouse?kidsOf(P(id).spouse):[])]))if(!out.has(k))down(k,g+1);};
 const up=(id,g)=>{out.add(id);if(g>=lim)return;for(const q of[P(id).father,P(id).mother])if(q&&!out.has(q)){up(q,g+1);}};
 if(v.mode==='desc'||v.mode==='both'||v.mode==='list')down(root,1);if(v.mode==='anc'||v.mode==='both'){up(root,1);if(v.mode==='both')sp(root);}return out;}
function mainRoot(){if(S.c.root!==undefined)return S.c.root;let best=null,n=-1;for(const p of all())if(!p.father&&!p.mother){const d=descOf(p.id).size+(p.gender==='m'?.5:0);if(d>n){n=d;best=p.id;}}return S.c.root=best;}
const linksOf=id=>{const p=P(id);return[p.father,p.mother,p.spouse,...kidsOf(id)].filter(Boolean);};
function connected(ids,from){const out=new Set(),q=[...from].filter(x=>ids.has(x));q.forEach(x=>out.add(x));while(q.length)for(const y of linksOf(q.pop()))if(ids.has(y)&&!out.has(y)){out.add(y);q.push(y);}return out;}
function branchBelow(id){const m=[id,P(id).spouse].filter(Boolean),d=new Set();m.forEach(x=>descOf(x,d));for(const x of[...d])if(P(x).spouse)d.add(P(x).spouse);for(const x of m){d.delete(x);for(const y of ancOf(x))d.delete(y);}return d;}
function applyClosed(ids,v){let vis=new Set(ids);const size=x=>branchBelow(x).size;const anchor=P(v.root)?v.root:mainRoot();
 const cut=(key,gone)=>{const was=connected(vis,[key]);const now=new Set([...vis].filter(x=>!gone.has(x)));const keep=connected(now,[key,anchor]);for(const x of was)if(!keep.has(x))now.delete(x);vis=now;};
 for(const k of v.closed.filter(x=>P(x)).sort((a,b)=>size(b)-size(a)))if(vis.has(k))cut(k,branchBelow(k));
 for(const k of v.up.filter(x=>P(x)))if(vis.has(k)){const g=ancOf(k);cut(k,g);}
 return vis;}

/* ---------- tidy layered layout. One card per person, whatever the marriages. ----------
   a = along a generation, c = across generations. Vertical trees use a=x, c=y. */
function doLayout(ids,size,o){
 const has=x=>x&&ids.has(x),unit={},units=[],hor=o.dir==='h';
 const list=[...ids];
 for(const id of list){if(unit[id])continue;const s=has(P(id).spouse)?P(id).spouse:null;const m=s?(P(id).gender==='m'?[id,s]:[s,id]):[id];const u={i:units.length,m,g:null,kids:[],up:[]};units.push(u);m.forEach(x=>unit[x]=u);}
 const pu=id=>{const p=P(id);const u=(has(p.father)&&unit[p.father])||(has(p.mother)&&unit[p.mother])||null;return u;};
 for(const u of units)for(const x of u.m){const q=pu(x);if(q&&q!==u){q.kids.push(x);u.up.push([x,q]);}}
 for(const u of units)u.kids.sort(sibCmp);
 // generations
 const comps=[];for(const s of units){if(s.g!==null)continue;s.g=0;const c=[s],q=[s];while(q.length){const u=q.shift();for(const[,p]of u.up)if(p.g===null){p.g=u.g-1;c.push(p);q.push(p);}for(const k of u.kids){const v=unit[k];if(v.g===null){v.g=u.g+1;c.push(v);q.push(v);}}}
  for(let n=0,ch=true;ch&&n<c.length+50;n++){ch=false;for(const u of c)for(const k of u.kids)if(unit[k].g<u.g+1){unit[k].g=u.g+1;ch=true;}}
  for(let n=0,ch=true;ch&&n<50;n++){ch=false;for(const u of c)if(u.kids.length&&!u.up.length){const g=Math.min(...u.kids.map(k=>unit[k].g))-1;if(g>u.g){u.g=g;ch=true;}}}
  const mn=Math.min(...c.map(u=>u.g));c.forEach(u=>u.g-=mn);comps.push(c);}
 const R=Math.max(0,...units.map(u=>u.g))+1;
 const A=x=>hor?size[x].h:size[x].w,C=x=>hor?size[x].w:size[x].h;
 for(const u of units){u.w=u.m.reduce((s,x)=>s+A(x),0)+(u.m.length-1)*o.gapCouple;u.desc=0;}
 const desc=u=>{const s=new Set();const f=v=>{for(const k of v.kids){const w=unit[k];if(!s.has(w)){s.add(w);f(w);}}};f(u);return s.size;};
 const duals=units.filter(u=>u.up.length>1&&u.up[0][1]!==u.up[1][1]);
 const pref=new Map(),order=new Map();
 const want=o.root&&unit[o.root];
 const topOf=u=>{const s=new Set();while(u.up.length&&!s.has(u)){s.add(u);u=u.up[0][1];}return u;};
 const roots=units.filter(u=>!u.up.length).map(u=>[u,desc(u)]).sort((a,b)=>b[1]-a[1]).map(x=>x[0]);
 if(want){const t=topOf(want);roots.splice(roots.indexOf(t),1);roots.unshift(t);}
 function emitAll(){const done=new Set(),seq=[];
  const emit=u=>{if(done.has(u))return;done.add(u);seq.push(u);const ks=order.get(u)||u.kids;for(const k of ks){const v=unit[k];if(done.has(v))continue;const pr=pref.get(v);if(pr&&pr!==u&&!done.has(pr))continue;emit(v);}
   for(const[,q]of u.up)if(!done.has(q))emit(topFree(q,done));};
  const topFree=(u,d)=>{const s=new Set();while(!s.has(u)){s.add(u);const n=u.up.map(x=>x[1]).find(x=>!d.has(x));if(!n)break;u=n;}return u;};
  roots.forEach(emit);units.forEach(emit);return seq;}
 function assign(sweeps){const seq=emitAll(),rows=Array.from({length:R},()=>[]);let t=0;for(const u of seq)u.t=t++;
  // small stand-ins keep long lines out of the way of cards
  const nodes=[...units];const links=[];
  for(const u of units)for(const k of u.kids){const v=unit[k];let from=u;for(let g=u.g+1;g<v.g;g++){const d={dum:true,g,m:[],w:12,t:v.t-.5+g*1e-4,ins:[from],outs:[],x:0};nodes.push(d);links.push({p:from,c:d,k});from=d;}links.push({p:from,c:v,k});}
  for(const n of nodes)rows[n.g].push(n);rows.forEach(r=>r.sort((a,b)=>a.t-b.t));
  const pl=new Map(),cl=new Map();for(const l of links){(cl.get(l.p)||cl.set(l.p,[]).get(l.p)).push(l);(pl.get(l.c)||pl.set(l.c,[]).get(l.c)).push(l);}
  const sepOf=(a,b)=>{if(a.dum||b.dum)return 22;const pa=a.up[0]?.[1],pb=b.up[0]?.[1];return a.up.some(x=>b.up.some(y=>x[1]===y[1]))?o.gapSib:o.gapFam;};
  const seps=rows.map(r=>r.map((n,i)=>i?sepOf(r[i-1],n)+r[i-1].w:0));
  for(const r of rows){let x=0;r.forEach((n,i)=>{x+=i?seps[n.g][i]:0;n.x=x;});}
  const off=(n,k)=>{if(n.dum)return 6;let s=0;for(const x of n.m){if(x===k)return s+A(x)/2;s+=A(x)+o.gapCouple;}return n.w/2;};
  const drop=n=>n.m.length===2?A(n.m[0])+o.gapCouple/2:n.w/2;
  const relax=(r,g,wp,wc)=>{const n=r.length;if(!n)return;const D=[],Wt=[];let cs=0;const cum=[];r.forEach((u,i)=>{cs+=seps[g][i];cum.push(cs);let sw=0,sd=0;for(const l of pl.get(u)||[]){const w=wp*(u.dum?2:1);sd+=w*(l.p.x+drop(l.p)-off(u,l.k));sw+=w;}const kc=cl.get(u);if(kc){let s=0;for(const l of kc)s+=l.c.x+off(l.c,l.k);const w=wc*(u.dum?2:1);sd+=w*(s/kc.length-drop(u));sw+=w;}if(!sw){sw=.02;sd=.02*u.x;}D.push(sd/sw-cs);Wt.push(sw);});
   const st=[];for(let i=0;i<n;i++){let b={v:D[i],w:Wt[i],n:1};while(st.length&&st.at(-1).v>b.v){const q=st.pop();b={v:(q.v*q.w+b.v*b.w)/(q.w+b.w),w:q.w+b.w,n:q.n+b.n};}st.push(b);}
   let i=0;for(const b of st)for(let k=0;k<b.n;k++,i++)r[i].x=b.v+cum[i];};
  for(let s=0;s<sweeps;s++){for(let g=0;g<R;g++)relax(rows[g],g,1,s<sweeps/2?.3:1);for(let g=R-1;g>=0;g--)relax(rows[g],g,s<sweeps/2?.3:1,1.5);}
  for(let g=R-1;g>=0;g--)relax(rows[g],g,.25,2);
  return{rows,links,off,drop};}
 function cost(L){let s=0;const by={};for(const l of L.links){const a=l.p.x+L.drop(l.p),b=l.c.x+L.off(l.c,l.k);s+=Math.abs(a-b);(by[l.p.g]??=[]).push([a,b]);}for(const g in by){const v=by[g];if(v.length<400)for(let i=0;i<v.length;i++)for(let j=i+1;j<v.length;j++)if((v[i][0]-v[j][0])*(v[i][1]-v[j][1])<0)s+=260;}return s;}
 let fl=false;const flip=L=>{let f=false;for(const u of duals){const[q0,q1]=[u.m[0],u.m[1]].map(x=>u.up.find(y=>y[0]===x)?.[1]);if(q0&&q1&&q0.x>q1.x+40){u.m.reverse();f=true;}}return f;};
 let L=assign(12);if(flip(L))L=assign(12);
 if(o.order==='auto'&&duals.length){let best=cost(L),tries=Math.min(260,Math.round(30000/units.length));
  for(let pass=0;pass<2;pass++)for(const u of duals){for(const[x,q]of u.up){for(const pos of[0,1,2]){if(tries--<=0)break;const p0=pref.get(u),o0=order.get(q),m0=[...u.m];pref.set(u,q);const base=(order.get(q)||q.kids).filter(k=>k!==x);if(pos===1)order.set(q,[...base,x]);if(pos===2)order.set(q,[x,...base]);
     let N=assign(8);if(flip(N))N=assign(8);const c=cost(N);if(c<best-20)best=c;else{p0?pref.set(u,p0):pref.delete(u);o0?order.set(q,o0):order.delete(q);u.m=m0;}}}}
 }
 L=assign(40);if(flip(L))L=assign(40);
 // across positions, with one lane for each family's line so that lines never run on top of each other
 const chipU=new Set(o.chips?relatedCouples().filter(r=>has(r.h)&&unit[r.h]===unit[r.w]).map(r=>unit[r.h]):[]);
 let mn=Infinity;L.rows.forEach(r=>r.forEach(n=>mn=Math.min(mn,n.x)));const top=[],rowC=[],bus=[];let c=0;
 for(let g=0;g<R;g++){const r=L.rows[g];top[g]=c;rowC[g]=Math.max(0,...r.flatMap(n=>n.m.map(C)));const iv=new Map();for(const l of L.links)if(l.p.g===g){const a=l.p.x+L.drop(l.p),b=l.c.x+L.off(l.c,l.k);const e=iv.get(l.p)||[a,a,l.p];e[0]=Math.min(e[0],b);e[1]=Math.max(e[1],b);iv.set(l.p,e);}
  const lanes=[];bus[g]=new Map();for(const e of[...iv.values()].sort((x,y)=>x[0]-y[0])){if(e[1]-e[0]<3){bus[g].set(e[2],-1);continue;}let k=lanes.findIndex(z=>z+14<e[0]);if(k<0){k=lanes.length;lanes.push(0);}lanes[k]=e[1];bus[g].set(e[2],k);}
  const zone=43+(!hor&&r.some(n=>chipU.has(n))?26:0);const n=lanes.length;for(const[u,k]of bus[g])bus[g].set(u,c+rowC[g]+zone+Math.max(0,k)*15);c+=rowC[g]+(g<R-1?zone+Math.max(0,n-1)*15+o.gapRow:0);}
 const N={},couples=[],drops=[];const pt=(a,b)=>hor?[b,a-mn]:[a-mn,b];
 for(const u of units){let x=u.x;for(const id of u.m){const[X,Y]=pt(x,top[u.g]);N[id]={x:X,y:Y,w:size[id].w,h:size[id].h,g:u.g};x+=A(id)+o.gapCouple;}
  const mid=top[u.g]+(hor?Math.min(...u.m.map(C))/2:Math.min(48,Math.min(...u.m.map(C))/2));if(u.m.length===2){const a=u.x+A(u.m[0]),b=a+o.gapCouple;couples.push({m:u.m,a:pt(a,mid),b:pt(b,mid),mid:pt((a+b)/2,mid),low:pt((a+b)/2,top[u.g]+Math.max(...u.m.map(C)))});}
  const full=[...new Set(u.m.flatMap(x=>kidsOf(x)))];if(full.length)drops.push({m:u.m,kids:full,at:pt(u.x+L.drop(u),top[u.g]+Math.max(...u.m.map(C))+(chipU.has(u)&&!hor?46:20))});u.start=u.m.length===2?mid:top[u.g]+C(u.m[0]);u.end=top[u.g]+Math.max(...u.m.map(C));}
 const chain=new Map(),paths=[];for(const l of L.links){const a=l.p.x+L.drop(l.p),b=l.c.x+L.off(l.c,l.k);const y1=l.p.dum?top[l.p.g]:l.p.start,y2=l.c.dum?top[l.c.g]:top[l.c.g];const y=bus[l.p.g].get(l.p);const pts=chain.get(l.p.dum?l.p:null)||[];const seg=[...(l.p.dum?pts:[]),[a,y1],[a,y],[b,y],[b,y2]];if(l.c.dum)chain.set(l.c,seg);else paths.push({k:l.k,pts:seg.map(([p,q])=>pt(p,q))});}
 const Ws=Object.values(N);const Wd=Math.max(1,...Ws.map(n=>n.x+n.w)),Hd=Math.max(1,...Ws.map(n=>n.y+n.h));
 return{N,couples,drops,paths,W:Wd,H:Hd+(o.foot?44:0),gens:R,hor};}

/* ---------- lines ---------- */
function linePath(pts,style,hor){const p=pts.filter((q,i)=>!i||Math.abs(q[0]-pts[i-1][0])>.5||Math.abs(q[1]-pts[i-1][1])>.5);const f=n=>Math.round(n*10)/10;if(p.length<2)return'';
 const a=p[0],z=p.at(-1);if(style==='straight'&&p.length<=4){const m=p.length>2?p[1]:z;return hor?`M${f(a[0])} ${f(a[1])}L${f(m[0]-8)} ${f(a[1])}L${f(z[0])} ${f(z[1])}`:`M${f(a[0])} ${f(a[1])}L${f(a[0])} ${f(m[1]-8)}L${f(z[0])} ${f(z[1])}`;}
 if(style==='curve'&&p.length<=4){const m=p.length>2?p[1]:[(a[0]+z[0])/2,(a[1]+z[1])/2];return hor?`M${f(a[0])} ${f(a[1])}L${f(m[0]-18)} ${f(a[1])}C${f(m[0]+14)} ${f(a[1])} ${f(m[0]-14)} ${f(z[1])} ${f(z[0])} ${f(z[1])}`:`M${f(a[0])} ${f(a[1])}L${f(a[0])} ${f(m[1]-18)}C${f(a[0])} ${f(m[1]+14)} ${f(z[0])} ${f(m[1]-14)} ${f(z[0])} ${f(z[1])}`;}
 let s=`M${f(a[0])} ${f(a[1])}`;for(let i=1;i<p.length-1;i++){const[x0,y0]=p[i-1],[x,y]=p[i],[x2,y2]=p[i+1];const l1=Math.hypot(x-x0,y-y0),l2=Math.hypot(x2-x,y2-y),r=style==='elbow'?0:Math.min(9,l1/2,l2/2);if(!r||!l1||!l2){s+=`L${f(x)} ${f(y)}`;continue;}s+=`L${f(x-(x-x0)/l1*r)} ${f(y-(y-y0)/l1*r)}Q${f(x)} ${f(y)} ${f(x+(x2-x)/l2*r)} ${f(y+(y2-y)/l2*r)}`;}
 return s+`L${f(z[0])} ${f(z[1])}`;}
