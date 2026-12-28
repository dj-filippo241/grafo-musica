// People: chi c'è dietro ai dischi. Mappe per ruolo, schede di persona, crediti completi, membri delle band, tutte le uscite di un brano.
// Sta fra lo script principale e l'avvio: aggiunge viste e avvolge le funzioni della pagina, senza cambiarle. I dati (dati-people.mjs, uscite_pagina.py) arrivano quando servono.
;(()=>{
const con=(...n)=>VISTE.find(v=>n.includes(v.k)),PK=con('persone','people'),BK=con('buchi','not in library','missing'),VECCHIE=[con('studio'),con('grafica','artwork'),con('remix')],FK=con('fabbrica','factory','manufacturing')
const slug=s=>s.replace(/ /g,'-'),CRED=['remixing','production','writing','vocals','instruments','arranging','engineering','mixing','mastering','cutting','dj mixing','artwork','photo','notes','film','business','band members','other'],SL=CRED.map(slug)
// ---- i file: PP(nome, versione, dati) e U(numero, uscite). Li portano carica() e aspetta() della pagina
const C={},IX='people/index';let GR=[]
window.PP=(n,v,d)=>{if(v!=G.v)return vecchio(v);C[n]=d;if(n=='index')indice_(d);PRONTI.add('people/'+n)}
window.U=(n,d)=>{C['u'+n]=d;PRONTI.add('uscite/'+n)}
const quando=(n,f,ko=()=>{})=>PRONTI.has(n)?f():carica(n).then(f,ko)
// ---- le persone sono un tipo di nodo in più, «h». Le aziende stanno in fondo allo stesso elenco. «y» è un mio disco
let nP=0,FAB={},CERCA=null;const REF={i:[],g:[],r:[],b:[]},PE=[]
function indice_(d){const n=d.n.split('\n'),al=d.al.split('\n');nP=d.nP;FAB=d.fab;Object.assign(REF,d.ref);PE.length=0;n.forEach((x,i)=>PE.push({n:x,id:d.id[i],b:d.b[i],m:d.m[i],t:d.t[i],f:+d.f[i],a:d.a[i]??-1,al:al[i]?al[i].split('|'):[]}));GR=d.gruppi;delete NOMI_.h;CERCA=null}
const bit=s=>1<<GR.findIndex(g=>slug(g)==s),nome=g=>GR[g]||''
let DY=null;const dy=()=>{if(DY||!PRONTI.has('brani'))return DY||[];const v=[],m=new Map();G.arts.forEach((a,i)=>a.d.forEach(q=>{if(!q[3])return;const j=m.get(q[3]);if(j!=null){if(!v[j].ar.includes(i))v[j].ar.push(i);return}m.set(q[3],v.length);v.push({n:q[0],id:q[3],y:q[1],ar:[i],m:q[9],v:q[4],b:1,f:a.f})}));v.ix=m;return DY=v}
DATI.h=PE;Object.defineProperty(DATI,'y',{get:dy,enumerable:true});Object.assign(NOMI,{h:'person',y:'record'});CASA.h='h'
// ---- le viste. Le vecchie restano, nascoste: chi le chiede finisce nella mappa nuova
const TIPI_=[['all',63],['together',1],['guests',2],['same person',32]],BIT={insieme:1,ospite:2,produzione:4,remix:8,missaggio:16,stesso:32}
Object.assign(PK,{d:'who worked with whom, and who is behind the records',m:TIPI_});BK.d='who signs my records but is not in the library'
{const via=[...VECCHIE,BK],nuove=CRED.map((g,i)=>({k:SL[i],d:g,cr:1,m:[['all',-1]]})),v=[...VISTE.filter(q=>!via.includes(q)),...via,...nuove];[...via,...nuove].forEach(q=>q.via=1);VISTE.splice(0,VISTE.length,...v)
 $('#viste').replaceChildren(...VISTE.map((q,k)=>E('button',{textContent:EN(q.k),title:q.d,hidden:!!q.via,onclick:()=>vista(k)})))}
const eVecchia=k=>VECCHIE.findIndex(v=>v.k==k),credito=k=>SL.includes(k),people=()=>M&&(M.k==PK.k||M.k==BK.k||credito(M.k))
const nuova=(k,m='')=>{const i=eVecchia(k);return i==0?/^(master|tutti|all)$/.test(m)?'mastering':m=='mix'?'mixing':'cutting':i==1?/^(foto|photo)$/.test(m)?'photo':'artwork':'remixing'}
// ---- colori. In una mappa di ruolo dicono cos'altro fa quella persona per quell'artista: bianco solo questo, se no il colore dell'altro mestiere
const FAMI=[['production',['production','arranging'],AMB],['writing',['writing'],VIO],['vocals',['vocals'],LIM],['instruments',['instruments'],VER],['remix, dj mix',['remixing','dj mixing'],PIN],['studio',['mastering','cutting','mixing','engineering'],AZZ],['artwork, photo',['artwork','photo','film'],ROS],['notes, other',['notes','business','other'],7]]
const famG=g=>FAMI.find(f=>f[1].includes(nome(g))),colG=g=>famG(g)?.[2]??0
RUOLI[PK.k]=[[8,PIN],[4,AMB],[16,VIO],[2,LIM],[1,AZZ],[32,0]]
function tinteDi(k,li){if(k=='band-members'){RUOLI[k]=[[1,AZZ],[2,AMB]];LEGENDE[k]=[['artist, member',0],['current',AZZ],['former',AMB]];return}const mio=GR[SL.includes(k)?GR.findIndex(g=>slug(g)==k):0],R=FAMI.map(([n,v,c])=>[v.filter(g=>g!=mio&&GR.includes(g)).reduce((s,g)=>s|1<<GR.indexOf(g),0),c,n]).filter(q=>q[0]),c=R.map(q=>li.reduce((s,l)=>s+(l[2]&q[0]?1:0),0));RUOLI[k]=R;LEGENDE[k]=[['only '+mio,0],...R.map((q,i)=>[(q[1]==famG(GR.indexOf(mio))?.[2]?'other ':'also ')+q[2],q[1],c[i]]).filter(q=>q[2]).sort((a,b)=>b[2]-a[2])]}
const colN0=colN;colN=function(n){if(n.t!='h'||schema()=='y')return colN0(n);if(n.ch==null){const g=n.d.t,k=M.hh?M.k:'';n.ch=!k||slug(nome(g))==k||k=='band-members'?0:colG(g)}return n.ch}
// la barra delle sottocategorie: fra artisti, poi dai crediti
const BA=['artists','credits'].map(n=>E('div',{className:'barra people',hidden:true},E('span',{textContent:n}))),tasto=(n,ti,f,s)=>{const b=E('button',{textContent:n,title:ti,onclick:f});b.s=s;return b}
TIPI_.forEach(([n,m])=>BA[0].append(tasto(n,{all:'every link between artists',together:'made a record together',guests:'one is a guest on the other’s record','same person':'two names, one person'}[n],()=>{if(M.k!=PK.k)vista(quale(PK.k));if(M.k==PK.k)mani(m)},PK.k+m)))
BA[0].append(tasto('not in library',BK.d,()=>vista(quale(BK.k)),BK.k))
CRED.forEach((g,i)=>BA[1].append(tasto(g,{other:'every role that fits nowhere else','band members':'who is or was in the band'}[g]||'who is credited for '+g,()=>vista(quale(SL[i])),SL[i])))
$('#barre').prepend(...BA);document.head.append(E('style',{textContent:`
#scheda .cr{grid-template-columns:96px minmax(0,1fr);gap:0 6px;align-items:start}#scheda .cr>span:first-child{overflow-wrap:break-word}
#scheda .br button{text-decoration-style:dotted}#scheda .tg{border:1px solid #fff;padding:0 4px;margin-left:6px;white-space:nowrap}#scheda .tg.si{background:#fff;color:#000}
#scheda .ru{display:block}#scheda .ri>button{text-decoration:underline;text-underline-offset:3px;padding:0 2px;margin-left:-2px;min-height:0}#scheda .us details ul{padding-left:10px}#scheda .us li,#scheda .cr{align-items:start}#scheda button:disabled{cursor:default;text-decoration:none;background:none;color:#fff}`}))
function barra(){const si=people();BA.forEach(b=>b.hidden=!si);if(!si)return;$('#mano').hidden=true;const s=M.k==PK.k?PK.k+mano:M.k,k=VISTE.indexOf(PK);premi($('#viste'),i=>i==k);$('#viste').children[k].scrollIntoView({block:'nearest',inline:'nearest'})
  for(const b of BA)for(const q of b.children)if(q.tagName=='BUTTON'){q.setAttribute('aria-pressed',q.s==s);if(q.s==s&&q.s!=PK.k+63)q.scrollIntoView({block:'nearest',inline:'nearest'})}if(s==PK.k+63)$('#barre').scrollLeft=BA[0].scrollLeft=0}
// ---- la mappa di un ruolo. Ogni legame tiene i bit di tutti i gruppi fra quella persona e quell'artista (band: 1 membro, 2 ex membro)
function costruisci(k){const d=C['m-'+k],no=[],ix={},li=[],met=(t,i,q,x,y,r,f)=>{ix[t+i]=no.length;no.push({t,i,d:q,x,y,r,f,vi:[],pe:[],tp:[],tt:-1,ok:true})}
  d.a.forEach(([i,x,y])=>met('a',i,G.arts[i],x,y,.7+Math.sqrt(G.arts[i].b)*.55,G.arts[i].f));const n0=no.length;d.q.forEach(([p,x,y,b,f,yy,ds])=>{met('h',p,Object.assign(Object.create(PE[p]),{b,yy,y:yy[yy.length>>1]||0}),x,y,1.4+Math.sqrt(b)*1.15,f);no.at(-1).ds=ds.map(i=>d.d[i])})
  for(const[a,b,w,m]of d.li){const p=ix['a'+a],q=n0+b;li.push([p,q,m,m]);no[p].vi.push(q);no[q].vi.push(p);no[p].pe.push(w);no[q].pe.push(w);no[p].tp.push(m);no[q].tp.push(m)}
  no.forEach(n=>n.p=n.vi.length*2+n.d.b*.25+(n.t=='a'?0:4));for(const t of['i','g','b','r'])REF[t].forEach((p,i)=>{if(ix['h'+p]!=null)ix[t+i]=ix['h'+p]});tinteDi(k,li)
  return{k,no,ix,li,B:d.B,ord:[...no.keys()].sort((a,b)=>no[b].p-no[a].p),c:d.c,pun:false,asse:false,hh:1}}
const mondo0=mondo;mondo=function(k,o=ord_){if(credito(k))return MONDI[k]??=costruisci(k);if(k==PK.k&&!MONDI[k])LEG[k]=['a','a',G.e2.map(([a,b,w,c])=>[a,b,w,Object.keys(c).reduce((s,q)=>s|(BIT[q]||0),0)])];const m=mondo0(k,o);if(k==BK.k&&PE.length&&!m.hb){m.hb=1;REF.b.forEach((p,i)=>{if(m.ix['b'+i]!=null)m.ix['h'+p]??=m.ix['b'+i]})}return m}
const filtra0=filtra;filtra=function(){filtra0();if(M.hh&&(T0||SEL)){for(const n of M.no)if(n.t=='h'&&!n.vi.some(j=>M.no[j].ok))n.ok=false;sporco=true}}
// le due file di pulsanti stanno sotto la mappa, non sopra
const inquadra0=inquadra;inquadra=function(){inquadra0();if(!people()||stretto())return;const[a,b,c,d]=M.B,giu=Math.max(114,H-$('#basso').getBoundingClientRect().top+8);z=Math.max(.05,Math.min((W-146)/(b-a||1),(H-16-giu)/(d-c||1)));ox=W/2+52-(a+b)/2*z;oy=16+(H-16-giu)/2-(c+d)/2*z;sporco=true}
const mani0=mani;mani=function(b){mani0(b);barra()}
const file=k=>credito(k)?[IX,'people/m-'+k]:k==BK.k?[IX]:[]
const vista0=vista;vista=function(k,tieni){const v=VISTE[k]?.k;if(eVecchia(v)>=0)return vista(quale(nuova(v)),tieni);if(file(v).length&&aspetta(()=>vista(k,tieni),...file(v),...TUTTO))return;BA.forEach(b=>b.hidden=!(v==PK.k||file(v).length));vista0(k,tieni);barra()}
// da una persona alla sua mappa: quella chiesta, se c'è; se no quella del ruolo che fa più spesso
const casaDi=(p,k)=>{const h=PE[p];return p>=nP||h.t<0?'':k&&h.m&bit(k)?k:slug(nome(h.t))}
const vai0=vai;vai=function(k,ch,pu=-1){const t=ch[0],i=+ch.slice(1),v=eVecchia(k)>=0;if('higb'.includes(t)||t=='r'&&(v||credito(k))){if(aspetta(()=>vai(k,ch,pu),IX,...TUTTO))return;const p=t=='h'?i:REF[t][i];if(FAB[p]!=null)return vai(FK.k,'f'+FAB[p]);ch='h'+p
    if(k=='h'||v)k=people()&&M.ix[ch]!=null&&k=='h'?M.k:casaDi(p,v?nuova(k):'');if(!k)return fuori(p);if(credito(k)&&!(PE[p].m&bit(k)))k=casaDi(p)||k}
  else if(v)k=nuova(k);if(file(k).length&&aspetta(()=>vai(k,ch,pu),...file(k),...TUTTO))return;vai0(k,ch,pu)}
// una scheda di una cosa che non sta in questa mappa: si accende quello che la riguarda
const fuori=(p,t='h')=>{punto=fermo=scelto=sopra=-1;apri(t,p)}
// ---- le schede
let QUALE=-1,INTERA=false
const apri0=apri;apri=function(tp,i){if('igb'.includes(tp)&&tp)return aspetta(()=>apri(tp,i),IX,...TUTTO)||apri('h',REF[tp][i]);if(tp=='h')return aspetta(()=>apri('h',i),IX,'people/p'+(i>>8),...TUTTO)||persona(i);if(tp=='y')return aspetta(()=>apri('y',i),...TUTTO)||record(i)
  INTERA=true;try{apri0(tp,i)}finally{INTERA=false}if(tp=='a')quando('people/bands',()=>{if(QUI+''=='a,'+i)artista(i)})}
const apriBrano0=apriBrano;apriBrano=function(x){QUALE=x;try{apriBrano0(x)}finally{QUALE=-1}}
const edizioni0=edizioni;edizioni=function(m,mia,vin){if(QUALE>=0)return[crediti(mia,QUALE),uscite(QUALE,m,mia,()=>edizioni0(m,mia,vin))];if(INTERA)return[crediti(mia),...edizioni0(m,mia,vin)];const y=mia&&dy().ix?.get(mia);return[...(y?[E('div',{className:'l'},E('button',{textContent:'credits',onclick:()=>fuori(y,'y')}))]:[]),...edizioni0(m,mia,vin)]}
// membri di una band, e la stessa persona fra i crediti
function artista(i){const B=C.bands,v=B.b[i]||[],h=B.h[i],az=$('#scheda .az');if(!az||az.fatto)return;az.fatto=1;az.after(...[1,0].flatMap(o=>lista(o?'members':'former members',v.filter(q=>!!q[2]==!!o).map(([p,n])=>['h'+p,n]))));if(h!=null)az.append(E('button',{textContent:'credits',title:'every record this name is credited on',onclick:()=>vai('h','h'+h)}))}
const plu=(n,s)=>n.toLocaleString('en')+' '+s+(n==1?'':'s'),tag=(s,si)=>E('span',{className:'tg'+(si?' si':''),textContent:s})
// un disco: se è un album solo si va lì, se è un brano al brano, se no alla scheda del disco
const alDisco=id=>{const T=RD.get(id)||[],u=T.length?G.br[T[0]][6]:-1;if(u>=0&&G.alb[u].n!='—'&&T.every(x=>G.br[x][6]==u))return vai('brani','u'+u);if(T.length==1)return vaiBrano(T[0]);fuori(dy().ix.get(id),'y')}
function persona(p){const d=PE[p],B=C['p'+(p>>8)],e=B.p[p&255],u=[],q=s=>u.push(E('p',{textContent:s})),az=p>=nP,yy=e.d.map(r=>B.d[r[0]][4]).filter(Boolean);compat=null;QUI=['h',p]
  if(d.al.length)q('= '+d.al.join(', '));q([az&&'company',plu(e.d.length,'record'),yy.length&&(yy[0]==yy.at(-1)?yy[0]:yy[0]+'–'+yy.at(-1)),e.r?.b!=null&&'not in the library'].filter(Boolean).join(' · '));if(e.w)q(e.w.join(', '))
  const r=e.r||{},a1=r.i!=null?['i',r.i]:r.g!=null?['g',r.g]:[0,0],fa=azioni(...a1,d.id?[link('https://www.discogs.com/artist/'+d.id,'discogs')]:[]);if(r.i!=null&&r.g!=null)fa.append(E('button',{textContent:'filter artwork',onclick:()=>filtro('g',r.g)}));if(fa.children.length)u.push(fa)
  const c={};for(const[,m]of e.d)for(let g=0;g<GR.length;g++)if(m>>g&1)c[g]=(c[g]||0)+1;for(let g=0;g<GR.length;g++)if(d.m>>g&1)c[g]??=0
  u.push(...lista('roles',Object.entries(c).sort((x,y)=>y[1]-x[1]).map(([g,n])=>[0,nome(g)+(n?' '+n:''),()=>vai(slug(nome(g)),'h'+p)])))
  if(d.a>=0)u.push(...lista('in the library',[['a'+d.a,G.arts[d.a].n]]));for(const o of[1,0])u.push(...lista(o?'member of':'former member of',(e.b||[]).filter(b=>!!b[1]==!!o).map(([a])=>['a'+a,G.arts[a].n])))
  u.push(...lista(az?'artists':'on records by',e.a.filter(a=>a!=d.a).map(a=>['a'+a,G.arts[a].n])))
  const rx=(r.r||[]).flatMap(i=>G.rem[i].t);u.push(...lista('remixes · '+rx.length,rx.map(x=>[0,G.arts[G.br[x][1]].n+' – '+G.br[x][0],()=>vaiBrano(x)])))
  if(e.d.length)u.push(E('h2',{textContent:'records'+(e.d.length>15?' · '+e.d.length:'')}),righeU(e.d.map(([k,,ru])=>{const[id,t,ar,l,y,mio]=B.d[k],s=(ar?ar+' – ':'')+t;return E('li',{},E('span',{textContent:y||'····'}),E('span',{className:'ri'},mio?E('button',{textContent:s,onclick:()=>alDisco(id)}):disco(id,s),l?' · '+l:'',ru?E('span',{className:'ru',textContent:'↳ '+ru}):''))})))
  mostra(d.n,u);segna()}
function record(i){const d=dy()[i],T=RD.get(d.id)||[];compat=null;QUI=['y',i];const u=[E('p',{textContent:['record',d.y,d.v?'mine, on vinyl':''].filter(Boolean).join(' · ')}),E('div',{className:'az'},disco(d.id,'discogs')),...lista('by',d.ar.map(a=>['a'+a,G.arts[a].n]))];if(T.length)u.push(...tracce(T,d.ar.length>1));u.push(crediti(d.id),...edizioni0(d.m,d.id,d.v));mostra(d.n,u);segna()}
// crediti di un disco come su Discogs. Con un brano: prima i suoi, poi quelli di tutto il disco, gli altri dietro un numero
function crediti(id,x=-1){const el=E('div',{className:'crediti'}),fs='s'+id%64;if(id)quando('people/'+fs,()=>{const o=C[fs][id];if(!o?.r)return;const T=o.t||[],qui=x<0?-1:T.findIndex(t=>t[2]==x+1)
    const chi=([n,p,k],senza)=>{const s=E('span',{},E('button',{textContent:n,disabled:p<0,onclick:()=>vai('h','h'+p)}));if(k&&!senza){const v=typeof k=='string'?[k]:k.map(j=>{const[po,ti,b]=T[j],s=k.length==1&&ti?ti:po||ti;return b&&b!=x+1?E('button',{textContent:s,title:ti,onclick:()=>vaiBrano(b-1)}):E('span',{textContent:s,title:ti})});s.append(E('span',{className:'br'},'(',...v.flatMap((q,j)=>j?[', ',q]:[q]),') '))}return s}
    const riga=([r,,v],senza)=>{const c=E('span',{className:'l'}),n=v.map(q=>chi(q,senza)),m=n.length>11?8:n.length;c.append(...n.slice(0,m));if(n.length>m)c.append(E('button',{textContent:'+ '+(n.length-m),ariaLabel:'Show '+(n.length-m)+' more',onclick(){this.remove();c.append(...n.slice(m));n[m].querySelector('button')?.focus({preventScroll:true})}}));return E('li',{className:'cr'},E('span',{textContent:r}),c)}
    const pezzi=f=>o.r.map(([r,g,v])=>[r,g,v.filter(f)]).filter(q=>q[2].length),tit=E('h2',{textContent:'credits'});if(o.x)tit.append(' · ',link('https://www.discogs.com/release/'+o.x,'from another edition'));el.append(tit)
    if(x<0)return void el.append(righeU(o.r.map(q=>riga(q))))
    const mio=q=>Array.isArray(q[2])&&q[2].includes(qui),A=qui<0?[]:pezzi(mio),B=pezzi(q=>!q[2]),Z=pezzi(q=>q[2]&&!mio(q));if(A.length)el.append(E('p',{textContent:'this track'}),righeU(A.map(q=>riga(q,1))));if(B.length)el.append(...(A.length||Z.length?[E('p',{textContent:'whole record'})]:[]),righeU(B.map(q=>riga(q))))
    if(Z.length)el.append(E('details',{},E('summary',{textContent:(qui<0?'single tracks · ':'other tracks · ')+Z.reduce((s,q)=>s+q[2].length,0)}),E('ul',{},...Z.map(q=>riga(q)))))});return el}
// tutte le uscite di un brano, disco per disco. Se mancano, l'elenco delle edizioni di prima
function uscite(x,m,mia,vecchio){const el=E('div',{className:'us'}),n=x>>9,prima=()=>el.replaceChildren(...vecchio());quando('uscite/'+n,()=>{const[R,P]=C['u'+n],v=(P[x]||[]).map(i=>R[i]);if(!v.length)return prima()
    const g=new Map(),an=r=>r[2]||9999;v.forEach(r=>{const k=r[1]||-r[0];g.has(k)?g.get(k).push(r):g.set(k,[r])});const D=[...g].map(([k,r])=>[k,r.sort((a,b)=>an(a)-an(b)||(b[0]==mia)-(a[0]==mia))]).sort((a,b)=>an(a[1][0])-an(b[1][0])||a[1][0][8]-b[1][0][8]),y0=an(D[0][1][0]),k0=D[0][0]
    const segni=(r,k,c=1)=>[...(k==k0&&y0<9999&&r.some(q=>an(q)==y0)?[tag('first',1)]:[]),...(r.some(q=>q[0]==mia)?[tag('mine',1)]:[]),...(c&&r.some(q=>q[8])?[tag('compilation')]:[])],dati=r=>[r[4],r[5],r[3],r[6]].filter(Boolean).join(' · ')
    el.append(E('h2',{textContent:'releases · '+v.length.toLocaleString('en')}),righeU(D.map(([k,r],j)=>{const t=r[0][7]||'—',tot=k>0&&G.ed[k]?.[0]||0,y=E('span',{textContent:r[0][2]||'····'});if(r.length==1&&tot<2)return E('li',{},y,E('span',{},disco(r[0][0],[t,dati(r[0])].filter(Boolean).join(' · ')),...segni(r,k)))
      return E('li',{},y,E('details',{open:!j},E('summary',{},t+' · '+r.length,...segni(r,k)),righeU(r.map(q=>E('li',{},E('span',{textContent:q[2]||'····'}),E('span',{},disco(q[0],dati(q)||'discogs'),...(r.length>1?segni([q],k,0):[])))),6),...(tot>r.length?[link('https://www.discogs.com/master/'+k,'all '+tot+' on discogs')]:[])))}),8))},prima);return el}
// ---- la scelta che resta. Di una persona si accendono i brani dei suoi dischi, col colore del ruolo; nelle mappe di ruolo, di una cosa che non c'è, chi sta sui suoi dischi
const brandi0=brandi;brandi=function(t,i){if(t!='h'&&t!='y')return brandi0(t,i);const lu=new Map();if(t=='y')for(const x of RD.get(dy()[i].id)||[])lu.set(x,[-1,'']);else{const B=C['p'+(i>>8)],e=B.p[i&255],qui=M.hh&&PE[i].m&bit(M.k)?bit(M.k):0;for(const j of e.r?.r||[])for(const x of G.rem[j].t)lu.set(x,[PIN,'remixing']);for(const[k,m]of e.d){let g=qui&m?GR.findIndex((_,q)=>qui>>q&1):m?31-Math.clz32(m&-m):-1;for(const x of RD.get(B.d[k][0])||[])if(!lu.has(x))lu.set(x,[g<0?0:colG(g),nome(g)])}}return{lu,io:new Set(lu.keys())}}
const riaccendi0=riaccendi;riaccendi=function(){riaccendi0();if(!M.hh||scelto>=0||!IO)return;const ds=new Set([...IO].map(x=>G.arts[G.br[x][1]].d[G.br[x][2]][3]).filter(Boolean)),v=ACC||new Set();if(QUI?.[0]=='h')C['p'+(QUI[1]>>8)].p[QUI[1]&255].d.forEach(q=>ds.add(C['p'+(QUI[1]>>8)].d[q[0]][0]));if(QUI?.[0]=='y')ds.add(dy()[QUI[1]].id);M.no.forEach((n,j)=>{if(n.t=='h'&&n.ds.some(i=>ds.has(i)))v.add(j)});ACC=v.size?v:null;sporco=true}
const ritrova0=ritrova;ritrova=function(){if(QUI[0]=='y'){scelto=-1;return apri('y',QUI[1])}if(QUI[0]!='h'){ritrova0();return}const i=QUI[1],go=()=>{const h=PE[i],r=C['p'+(i>>8)].p[i&255].r||{},c=['h'+i,'a'+h.a,...(r.r||[]).map(j=>'r'+j),'f'+FAB[i]].find(q=>M.ix[q]!=null);scelto=c?M.ix[c]:-1;if(scelto>=0&&M.k=='luoghi')scelto=-1;if(scelto>=0&&VISTE[V].m&&!(M.no[scelto].tt&mano)){const m=VISTE[V].m.find(m=>M.no[scelto].tt&m[1]);if(m)mani(m[1])}apri('h',i)};aspetta(()=>QUI&&ritrova(),IX,'people/p'+(i>>8),...TUTTO)||go()}
// ---- cerca: persone e aziende insieme al resto. I vecchi nodi di studio e grafica servono solo a scegliere un percorso
const elenco0=elenco;elenco=function(){const v=elenco0();if(filo0&&!filo1||!PE.length)return v;return CERCA??=[...v.filter(q=>typeof q[0]!='string'||!'igb'.includes(q[0][0])),...PE.flatMap((h,i)=>h.a>=0||FAB[i]!=null||!h.b&&!h.m?[]:[['h'+i,h.n,i>=nP?'company':nome(h.t)||'person',Math.min(h.b,99)+.5,pia([h.n,...h.al].join(' | '))]])]}
$('#q').addEventListener('focus',()=>quando(IX,()=>{if($('#q').value)$('#q').oninput()}))
// ---- frecce: solo le viste del menu
addEventListener('keydown',e=>{if(e.key!='ArrowRight'&&e.key!='ArrowLeft'||e.metaKey||e.ctrlKey||e.altKey||/^(SELECT|INPUT|TEXTAREA)$/.test(e.target.tagName))return;e.stopImmediatePropagation();const v=VISTE.flatMap((q,i)=>q.via?[]:[i]),k=people()?VISTE.indexOf(PK):Math.max(0,V);vista(v[(v.indexOf(k)+(e.key=='ArrowRight'?1:-1)+v.length)%v.length])},true)
// ---- indirizzi: #people, #people.mastering/h/Nome. Quelli vecchi (#studio?mano=mix, #persone/a/…) si aprono ancora
const NL_='not-in-library'
function traduci(h){h=h.replace(/^#/,'');const j=h.search(/\?[a-z]+=/);let[v,...r]=(j<0?h:h.slice(0,j)).split('/'),q=j<0?[]:h.slice(j+1).split('&');const ma=dec(q.find(s=>s.startsWith('mano='))?.slice(5)||''),senza=()=>q=q.filter(s=>!s.startsWith('mano=')),s=/^(people(\.|$)|persone\.)/.test(v)?v.split('.').slice(1).join('.'):null,i=['studio','grafica','remix'].indexOf(v)
  if(s!=null){const t=TIPI_.find(t=>slug(t[0])==s);senza();if(t&&t[1]!=63)q.push('mano='+cod(t[0]));v=credito(s)?s:s==NL_?BK.k:PK.k}else if(v=='persone')v=PK.k;else if(v=='buchi')v=BK.k;else if(i>=0){v=nuova(VECCHIE[i].k,ma);senza()}
  return{v,t:r[0]||'',n:r.slice(1),h:[v,...r].join('/')+(q.length?'?'+q.join('&'):'')}}
const applica0=applica;applica=function(h,primo){const q=traduci(h),f=[...file(q.v),...(q.v!='percorso'&&q.t&&'higb'.includes(q.t)?[IX]:[])];if(f.length&&aspetta(()=>applica(h,primo),...f,...TUTTO,...perIndirizzo('#'+q.h))){if(primo)FERMO_=1;return}
  // una persona chiesta in una mappa dove non sta si apre nella sua
  if('higr'.includes(q.t)&&q.t&&credito(q.v)){const i=trova(q.t,q.n.map(dec)),p=q.t=='h'?i:REF[q.t][i];if(p>=0&&!(PE[p].m&bit(q.v))){const k=casaDi(p);if(k&&k!=q.v)return applica('#'+q.h.replace(/^[^/]*/,'people.'+k),primo)}}
  applica0('#'+q.h,primo);barra()}
const indirizzo0=indirizzo;indirizzo=function(){const r=indirizzo0();if(M.k=='percorso'||!people())return r;const s=M.k==PK.k?slug(TIPI_.find(t=>t[1]==mano)?.[0]||'all'):M.k==BK.k?NL_:M.k,j=r[0].indexOf('/');return['people'+(s=='all'?'':'.'+s)+(j<0?'':r[0].slice(j)),r[1],r[2].split('&').filter(q=>q&&!q.startsWith('mano=')).join('&')]}
capoH=i=>{const h=PE[i],r=C['p'+(i>>8)]?.p[i&255]?.r||{};return h.a>=0?'a'+h.a:r.i!=null?'i'+r.i:r.g!=null?'g'+r.g:null}
})()
