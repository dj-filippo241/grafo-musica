// Sleeves: le copertine dei dischi, divise per chi le ha disegnate. Sta dopo people.js: aggiunge una vista e avvolge le funzioni della pagina.
// Le immagini restano su Discogs: qui c'è solo l'indirizzo. Il loro server rifiuta le raffiche (429), quindi si chiedono poche alla volta, prima quelle sullo schermo.
;(()=>{
const K='sleeves',FILE=K+'/data';let D=null
window.COP=d=>{D=d;PRONTI.add(FILE)}
document.head.append(E('style',{textContent:`
#sleeves{position:fixed;left:136px;right:16px;top:16px;bottom:116px;overflow:auto;background:#000;border:1px solid #fff;padding:12px;scrollbar-width:thin;scrollbar-color:#fff #000}
#sleeves h1:not(:first-child){margin-top:28px}#sleeves h1{font-size:20px;font-weight:400;line-height:1.3}#sleeves>p{margin:2px 0 12px}#sleeves a{color:#fff;text-underline-offset:3px}
#sleeves h2{font-size:12px;font-weight:400;border-top:1px dotted #fff;margin-top:16px;padding:4px 0}#sleeves h2 button{padding:0 2px;text-decoration:underline;text-underline-offset:3px}
#sleeves .mu{display:grid;grid-template-columns:repeat(auto-fill,minmax(112px,1fr));gap:8px}
#sleeves .co{position:relative;display:block;width:100%;aspect-ratio:1;padding:0;overflow:hidden;border:1px solid #fff;background:#000;color:#fff}
#sleeves .co span{position:absolute;inset:0;padding:6px;font-size:11px;line-height:1.35;overflow:hidden;overflow-wrap:anywhere}
#sleeves .co img{position:absolute;inset:0;width:100%;height:100%;object-fit:contain;background:#000}
#sleeves .co:hover,#sleeves .co:focus-visible{outline:2px solid #fff;outline-offset:1px}
@media(min-width:761px){body:has(#scheda:not([hidden])) #sleeves{right:368px}}
@media(max-width:760px),(max-height:500px){#sleeves{left:8px;right:8px;top:64px}#sleeves .mu{grid-template-columns:repeat(auto-fill,minmax(88px,1fr))}}`}))
const el=E('div',{id:K,hidden:true,tabIndex:0});$('#numeri').after(el)
// ---- la vista sta prima di «stats»
VISTE.splice(VISTE.findIndex(v=>v.k=='numeri'),0,{k:K,d:'the covers, by who designed them, then by label'})
$('#viste').replaceChildren(...VISTE.map((q,k)=>E('button',{textContent:EN(q.k),title:q.d,hidden:!!q.via,onclick:()=>vista(k)})))
// ---- le immagini: 16 subito, poi circa una al secondo. Un rifiuto rimette l'immagine in coda e allunga la pausa
const fatte=new Set(),coda=new Set();let gettoni=16,ultimo=Date.now(),pausa=0,orologio=0
function gira(){orologio=0;const t=Date.now();gettoni=Math.min(16,gettoni+(t-ultimo)/1000);ultimo=t
  if(!el.hidden&&t>=pausa)for(const b of coda){if(!b.isConnected){coda.delete(b);continue}const gia=fatte.has(b.u);if(!gia&&gettoni<1)break;coda.delete(b);if(!gia)gettoni--;mettiImg(b)}
  if(coda.size&&!el.hidden)orologio=setTimeout(gira,250)}
const avanti=()=>{orologio||=setTimeout(gira,0)}
function mettiImg(b){const im=E('img',{alt:'',decoding:'async',referrerPolicy:'no-referrer'});im.onload=()=>fatte.add(b.u);im.onerror=()=>{im.remove();b.giri=(b.giri||0)+1;if(b.giri<4){pausa=Date.now()+8000;gettoni=0;if(b.vis){coda.add(b);avanti()}else b.da=1}};im.src='https://i.discogs.com/'+b.u;b.append(im);b.da=0}
const occhio=new IntersectionObserver(v=>{for(const{target:b,isIntersecting:si}of v){b.vis=si;if(si&&b.da)coda.add(b);else if(!si)coda.delete(b)}avanti()},{root:el,rootMargin:'120px'})
// ---- la parete: un pezzo alla volta, mentre si scorre
let resto=[],FATTA='';const piede=E('div'),fine=new IntersectionObserver(v=>{if(v.some(q=>q.isIntersecting))pezzo()},{root:el,rootMargin:'600px'})
const persona=h=>{const i=DATI.h.findIndex(q=>q.id==h);if(i>=0)apri('h',i)}
function apriPersona(g){if(!aspetta(()=>apriPersona(g),'people/index'))g[1]?persona(g[1]):0}
function disco(i,di){const[id,t,a,l,y,u]=D.d[i],s=[a,t].filter(Boolean).join(' – '),b=E('button',{className:'co',title:[s,l,y||'',di].filter(Boolean).join(' · '),ariaLabel:s,onclick(){const k=DATI.y.ix?.get(id);k!=null?apri('y',k):open('https://www.discogs.com/release/'+id,'_blank','noopener')}},E('span',{textContent:s}));b.u=u;b.da=1;occhio.observe(b);return b}
function pezzo(){let n=0
  while(n<60){if(MURO){const[m,v]=MURO,w=v.splice(0,60);m.append(...w.map(([i,g])=>disco(i,g)));n+=w.length;if(!v.length)MURO=null;continue}
    if(!resto.length)break;const[g,v]=resto.shift(),mu=E('div',{className:'mu'})
    if(!v){piede.before(E('h1',{textContent:g}));continue}
    if(typeof g=='string'){piede.before(E('h2',{textContent:g+' · '+v.length.toLocaleString('en')}),mu);MURO=[mu,[...v]];continue}
    piede.before(E('h2',{},g[1]!=null?E('button',{textContent:g[0],onclick:()=>apriPersona(g)}):g[0],' · '+v.length),mu);MURO=[mu,v.map(i=>[i,g[1]!=null?g[0]:''])]}
  fine.unobserve(piede);if(resto.length||MURO)fine.observe(piede)}
let MURO=null,CR=null
function parete(){CR??=new Set(D.g.flatMap(g=>g[2]));el.style.bottom=$('#basso').offsetHeight+88+'px';const chi=JSON.stringify([T0,T1,FI]);if(chi==FATTA)return avanti();FATTA=chi
  const ok=D.d.map(d=>(!T0||d[4]>=T0&&d[4]<=T1)&&(!SEL||(RD.get(d[0])||[]).some(x=>SEL[x]))),molti=[],uno=new Map();let chiN=0;const visti=new Set()
  for(const g of D.g){const v=g[2].filter(i=>ok[i]);if(!v.length)continue;chiN++;v.forEach(i=>visti.add(i));if(v.length>1)molti.push([g,v]);else uno.set(v[0],[...(uno.get(v[0])||[]),g[0]])}
  const eti=new Map(),sciolti=[];D.d.forEach((d,i)=>{if(!ok[i]||visti.has(i)||CR.has(i))return;visti.add(i);d[3]?eti.set(d[3],[...(eti.get(d[3])||[]),i]):sciolti.push(i)});const perE=[...eti].filter(q=>q[1].length>1).sort((a,b)=>b[1].length-a[1].length),soliE=[...eti].filter(q=>q[1].length<2).flatMap(q=>q[1]).concat(sciolti).sort((a,b)=>(D.d[a][4]||9999)-(D.d[b][4]||9999))
  molti.sort((a,b)=>b[1].length-a[1].length);const gia=new Set(molti.flatMap(q=>q[1])),soli=[...uno].filter(([i])=>!gia.has(i)).sort((a,b)=>(D.d[a[0]][4]||9999)-(D.d[b[0]][4]||9999)).map(([i,n])=>[i,n.join(', ')])
  resto=[...molti,...(soli.length?[['one cover each',soli]]:[]),...(perE.length||soliE.length?[['no designer credited on discogs, by label']]:[]),...perE.map(([n,v])=>[[n],v]),...(soliE.length?[['one record per label',soliE.map(i=>[i,''])]]:[])];MURO=null;occhio.disconnect();fine.disconnect();coda.clear()
  el.replaceChildren(E('h1',{textContent:visti.size.toLocaleString('en')+' covers, '+chiN.toLocaleString('en')+' designers'}),E('p',{},'First by designer, then by label when Discogs does not say who made the sleeve. Images load from ',link('https://www.discogs.com','discogs'),', about one per second.'),piede);el.scrollTop=0;if(!visti.size)piede.before(E('p',{textContent:'nothing with these filters'}));pezzo()}
// ---- le funzioni della pagina
const mondo0=mondo;mondo=function(k,o){return k==K?{k,no:[],ix:{},li:[],B:[0,1,0,1],ord:[],c:[]}:mondo0(k,o)}
const vista0=vista;vista=function(k,tieni){if(VISTE[k]?.k==K&&aspetta(()=>vista(k,tieni),FILE,...TUTTO))return;vista0(k,tieni)}
const filtra0=filtra;filtra=function(){filtra0();if(M.k==K)parete()}
const segna0=segna;segna=function(){const v=M?.k!=K;if(el.hidden!=v){el.hidden=v;if(!v)avanti()}segna0()}
addEventListener('resize',()=>{if(M.k==K)el.style.bottom=$('#basso').offsetHeight+88+'px'})
})()
