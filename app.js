{
const $=i=>document.getElementById(i),E=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
let mem={};try{mem=JSON.parse(localStorage.getItem('isf')||'{}')}catch(e){}
mem.f??={};mem.saved??=[];
const keep=()=>{try{localStorage.setItem('isf',JSON.stringify(mem))}catch(e){}};
const d=new Date(),today=`${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`;
const link=(u,l)=>u?`<a href="${E(u)}">${E(l||u)}</a>`:'';
const opts=(a,first)=>(first!=null?`<option value="">${E(first)}</option>`:'')+a.map(x=>Array.isArray(x)?`<option value="${E(x[0])}">${E(x[1])}</option>`:`<option value="${E(x)}">${E(x)}</option>`).join('');
const states=Object.keys(IDX).filter(s=>s!='Abroad').sort();
const CL=[[0,'Not in school yet'],...Array.from({length:12},(_,i)=>[i+1,'Class '+(i+1)]),[15,'College or graduate']];
const TY=[['army','Army schools'],['kv','Kendriya Vidyalaya'],['jnv','Jawahar Navodaya'],['sainik','Sainik and military schools'],['airnavy','Air Force and Navy schools'],['govt','Government schools'],['aided','Government-aided schools'],['private','Private schools'],['na','Type not listed']];
const tyName=Object.fromEntries(TY);
$('me-class').innerHTML=opts(CL,'Choose class');$('me-state').innerHTML=opts(states,'Choose state');
$('ad-class').innerHTML=opts(CL.slice(0,13),'Any class');$('ad-state').innerHTML=opts(states,'All India');
$('ex-class').innerHTML=opts(CL.slice(1),'Any class');$('ex-cat').innerHTML=opts([...new Set(EX.map(e=>e[0]))],'All fields');
$('sc-state').innerHTML=opts([...states.map(s=>[s,`${s} (${IDX[s].s.toLocaleString('en-IN')})`]),['Abroad','Indian schools abroad ('+IDX.Abroad.s+')'],['*','All India (loads every state)']]);
$('sc-type').innerHTML=opts(TY,'All types');
$('co-state').innerHTML=opts(states.map(s=>[s,`${s} (${IDX[s].c.toLocaleString('en-IN')})`]));
$('st-state').innerHTML=opts(states);
$('bo-t').innerHTML=opts([...new Set(BD.map(b=>b[0]))],'All boards');

const stat=a=>{if(a.c&&a.c<today)return'closed';if(a.o&&a.o>today)return'soon';if(a.c&&(!a.o||a.o<=today))return'open';return'none'};
const SL={open:'Open now',soon:'Opening soon',none:'Dates to come',closed:'Closed'};
const days=x=>{const p=t=>{const[y,m,q]=t.split('-');return Date.UTC(y,m-1,q)};return Math.round((p(x)-p(today))/864e5)};
const left=n=>n==0?'today':n==1?'1 day left':n+' days left';
const admRow=a=>{const s=stat(a),n=s=='open'&&a.c?days(a.c):null,tot=n!=null&&a.o?n-days(a.o)||1:1;return`<div class="row"><h3>${E(a.n)}</h3><span class="tag ${s}">${SL[s]}${n!=null?': '+(n?left(n):'last day'):s=='soon'?': in '+days(a.o)+(days(a.o)==1?' day':' days'):''}</span>${n!=null&&a.o?`<div class="bar"><i style="width:${Math.round(100*(tot-n)/tot)}%"></i></div>`:''}<p><b>${E(a.w)}</b> ${E(a.who)}</p><div class="b">${link(a.u,a.l)}${s=='open'&&a.c?link(calL(a.c,a.n,'Last date'),'Add reminder'):s=='soon'?link(calL(a.o,a.n,'Form opens'),'Add reminder'):''}</div></div>`};
const ord={open:0,soon:1,none:2,closed:3};
const ownRte=s=>ADM.some(a=>a.st==s&&/RTE|EWS/.test(a.n));
const adms=(c,s)=>ADM.filter(a=>(c===''||a.cl.includes(+c))&&(!s||a.st==s||a.st=='All'&&!(a.id=='rte'&&ownRte(s))&&!(s=='Tamil Nadu'&&/^jnv/.test(a.id)))).sort((x,y)=>ord[stat(x)]-ord[stat(y)]||(s?(x.st=='All')-(y.st=='All'):0));
/* national school groups that run branches: which directory type, or which states */
const ADT={kv:'kv',kv2:'kv',armyday:'army',jnv6:'jnv',jnv9:'jnv',sainik:'sainik'},ADP={army:{'Himachal Pradesh':'Dagshai','Uttar Pradesh':'Noida (girls)','Punjab':'Beas','Delhi':'Dhaula Kuan (boys)','Uttarakhand':'Pithoragarh'},rms:{'Himachal Pradesh':'Chail','Rajasthan':'Ajmer and Dholpur','Karnataka':'Belagavi and Bengaluru'},rimc:{'Uttarakhand':'Dehradun'}};
const MO=['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'],dm=t=>`${+t.slice(8)} ${MO[t.slice(5,7)-1]}`;
const admLine=(a,extra='')=>{const s=stat(a),n=s=='open'?days(a.c):s=='soon'?days(a.o):0;return`<article class="al ${s}"><div class="aw"><b>${s=='open'?(n==0?'Last day':n==1?'1 day left':n+' days left'):s=='soon'?(n==1?'Tomorrow':'In '+n+' days'):SL[s]}</b><span>${s=='open'?'Open until '+dm(a.c):s=='soon'?'Opens '+dm(a.o):s=='closed'?'Closed '+dm(a.c):'No date yet'}</span></div><div class="ax"><h4>${E(a.n)}</h4><p><b>${E(a.w)}</b> ${E(a.who)}</p>${extra}<div class="b">${link(a.u,a.l)}${s=='open'?link(calL(a.c,a.n,'Last date'),'Add reminder'):s=='soon'?link(calL(a.o,a.n,'Form opens'),'Add reminder'):''}<a href="${E(SHARE(a.n+'\n'+a.w+'\n'+a.u))}">Share</a><button class="tx" data-rep="${E(a.n)}">Report a mistake</button></div></div></article>`};
const admSec=(t,sub,h)=>h?`<section class="as"><h3>${t}</h3>${sub?`<p>${sub}</p>`:''}${h}</section>`:'';
const TN={kv:['Kendriya Vidyalaya','Kendriya Vidyalayas'],army:['Army Public School','Army Public Schools'],jnv:['Navodaya Vidyalaya','Navodaya Vidyalayas'],sainik:['Sainik or military school','Sainik and military schools']};
const DEP={'Goa':['Each school takes its own forms. The Directorate of Education can help: 0832-2416023, dir-educ.goa@nic.in.','https://education.goa.gov.in','Goa Directorate of Education'],'Puducherry':['Each school takes its own forms. The government publishes the approved fee for every private school, so check it before you pay.','https://schooledn.py.gov.in','Puducherry school education'],'Manipur':['Each school takes its own forms. Ask the Directorate of Education (Schools).','https://manipureducation.gov.in','Manipur education department'],'Arunachal Pradesh':['Each school takes its own forms. Ask the district education office (DDSE).','https://arunachalpradesh.gov.in','Arunachal government'],'Ladakh':['Each school takes its own forms. Ask the Chief Education Officer in Leh or Kargil.','https://ladakh.gov.in','Ladakh administration']};
let adT=0;
async function admissions(){const c=$('ad-class').value,s=$('ad-state').value,f=$('ad-status').value,t=++adT,all=adms(c,s),r=all.filter(a=>!f||stat(a)==f),none='<p class="note">Nothing matches. Try “Any class” or another status.</p>';
if(!s){$('ad').innerHTML='<div class="adl">'+(admSec('All over India','Choose a state above to see its own admissions and the schools near you.',r.filter(a=>a.st=='All').map(a=>admLine(a)).join(''))+admSec('State by state','',r.filter(a=>a.st!='All').map(a=>admLine(a)).join(''))||none)+'</div>';return}
let D=null;try{D=await get('schools-'+IDX[s].slug)}catch(_){}if(t!=adT)return;
const by=k=>D?D.filter(x=>x[3]==k):[],own=r.filter(a=>a.st==s),nat=r.filter(a=>a.st=='All'),here=[],away=[],any=[];
for(const a of nat){const k=ADT[a.id],p=ADP[a.id];if(k&&D){const l=by(k);if(!l.length)k!='kv'&&away.push(admLine(a));else here.push(admLine(a,`<details><summary>${l.length} ${TN[k][l.length==1?0:1]} in ${E(s)}</summary><ul class="nl">${l.slice(0,12).map(x=>`<li><b>${E(tidy(x[0]))}${x[5]?', '+E(x[5]):''}</b><span>${E(tidy(x[6],x[7]))} ${x[7]||''}</span>${x[8]?`<a href="tel:${E(x[8].replace(/-/g,''))}">${E(x[8])}</a>`:''}</li>`).join('')}</ul><button data-go="${E(s)}|${k}">${l.length>12?'See all '+l.length:'Open in the school list'}</button></details>`))}
else if(p)p[s]?here.push(admLine(a,`<p class="hr">In ${E(s)}: ${E(p[s])}</p>`)):away.push(admLine(a));else any.push(admLine(a))}
const pv=by('private').length,S=ST[s];
$('ad').innerHTML=`<div class="adl"><p class="cnt"><b>${E(s)}: ${r.length} admission${r.length==1?'':'s'}</b></p>`+
(admSec(`Only in ${E(s)}`,'',own.map(a=>admLine(a)).join('')||(f||c!==''?'<p class="note">No state admission matches these filters.</p>':`<p class="note">We found no separate state-run admission for ${E(s)} with details we could check. ${DEP[s]?E(DEP[s][0])+' '+link(DEP[s][1],DEP[s][2]):'Ask the state education department. '+(S?link(S[3],S[2]):'')}</p>`))+
admSec(`Central schools in ${E(s)}`,'National admissions with schools in this state.',here.join(''))+
(pv&&(f==''||f=='none')?`<section class="as"><h3>Private schools in ${E(s)}</h3><p>${pv.toLocaleString('en-IN')} private CBSE and ICSE schools in our list. Each sets its own admission date, so call the ones you like.</p><button class="go" data-go="${E(s)}|private">See private schools in ${E(s)}</button></section>`:'')+
admSec(`Students from ${E(s)} can also apply`,'These are open to students from any state.',any.join(''))+admSec('Boarding schools in other states','No school of this kind in '+E(s)+' in our list, but students can apply.',away.join('')))+'</div>'}

const exRow=e=>{const past=e[7]&&e[7]<today;return`<div class="row"><h3>${E(e[1])}</h3><span class="tag ${e[5]&&!past?'open':''}">${past?'Finished for this cycle':e[5]?'Date checked':'Usual timing'}</span><p><b>${E(e[4])}.</b> ${E(e[3])}</p>${e[9]?`<div class="b">${link(e[9],e[8]+' website')}<a href="${E(SHARE(e[1]+'\n'+e[4]+'\n'+e[9]))}">Share</a>${e[6]&&e[6]>=today?link(calL(e[6],e[1],'Exam'),'Add reminder'):''}</div>`:''}</div>`};
const exs=c=>EX.filter(e=>c===''||e[2].includes(+c));
function exams(){const c=$('ex-cat').value,q=$('ex-q').value.trim().toLowerCase();let g='';
$('ex').innerHTML=exs($('ex-class').value).filter(e=>(!c||e[0]==c)&&(!q||e.join(' ').toLowerCase().includes(q))).map(e=>(e[0]!=g?`<h3 class="sub">${E(g=e[0])}</h3>`:'')+exRow(e)).join('')||'<p class="note">No exam matches. Try another class or field.</p>'}

const benefits=s=>ST[s][4].map(b=>`<div class="row"><h3>${E(b[0])}</h3><span class="tag ${b[2]?'open':''}">${b[2]?'Checked':'Confirm on portal'}</span><p>${E(b[1])}</p></div>`).join('');
function state(){const s=$('st-state').value,x=ST[s],i=IDX[s],bs=BD.filter(b=>b[1].includes(s));
$('st').innerHTML=`<h3 class="sub">${E(s)}</h3>${benefits(s)}<div class="row"><h3>Every state also gives</h3><p>Free government schooling, midday meals up to Class 8, free books up to Class 8 in most schools, RTE free seats in private schools, and the central scholarships.</p></div>
<div class="note"><p><b>Apply at:</b> ${link(x[3],x[2])}</p><p><b>School board:</b> ${E(x[0])}</p><p><b>State entrance exam:</b> ${E(x[1])}</p>${bs.map(b=>`<p>${E(b[2])}: ${E(b[3]||'no phone listed')}${b[4]?', '+E(b[4]):''}</p>`).join('')}</div>
<h3 class="sub">Schools and colleges listed here</h3><div class="b">${TY.filter(t=>i.g[t[0]]).map(t=>`<button data-go="${E(s)}|${t[0]}">${t[1]}: ${i.g[t[0]].toLocaleString('en-IN')}</button>`).join('')}<button data-co="${E(s)}">Colleges: ${i.c.toLocaleString('en-IN')}</button></div>`}

function me(){const c=$('me-class').value,s=$('me-state').value;let h='';
$('mine').hidden=c===''&&!s;if(c!==''||s){const a=c==='15'?[]:adms(c,s).filter(x=>stat(x)!='closed'),e=c===''?[]:exs(c).filter(x=>!(x[7]&&x[7]<today));
h=(a.length?`<h2>Admissions for you</h2>${a.map(admRow).join('')}`:'')+(s?`<h2 style="margin-top:32px">Benefits in ${E(s)}</h2>${benefits(s)}<div class="b">${link(ST[s][3],'Apply: '+ST[s][2])}<button data-go="${E(s)}|">See ${IDX[s].s.toLocaleString('en-IN')} schools</button><button data-co="${E(s)}">See ${IDX[s].c.toLocaleString('en-IN')} colleges</button></div>`:'')+(e.length?`<h2 style="margin-top:32px">Exams you can take</h2>${e.map(exRow).join('')}`:'')}
$('me').innerHTML=h}

const calL=(t,n,k)=>'https://calendar.google.com/calendar/render?action=TEMPLATE&text='+encodeURIComponent(k+': '+n)+'&dates='+t.replace(/-/g,'')+'/'+t.replace(/-/g,'');
const DLS=[...ADM.filter(x=>stat(x)=='open'&&x.c).map(x=>[x.c,'Form closes',x.n,'admissions']),...ADM.filter(x=>stat(x)=='soon').map(x=>[x.o,'Form opens',x.n,'admissions']),...FIND.filter(x=>x[9]>=today&&x[9]).map(x=>[x[9],'Scholarship closes',x[0],'finder']),...EX.filter(e=>e[7]>=today&&e[7]).map(e=>[e[6]>=today?e[6]:e[7],e[5]?'Exam':'Exam, expected',e[1],'exams'])].sort((x,y)=>x[0]<y[0]?-1:1);
const maps=()=>{$('imap').innerHTML=MAPS.map(([n,p])=>{const v=IDX[n].s;return`<path d="${p}" data-st="${E(n)}" class="${$('st-state').value==n?'on':''}" style="fill:color-mix(in srgb,var(--fig) ${v>2000?100:v>1200?80:v>800?62:v>400?44:v>100?30:18}%,var(--soft))"><title>${E(n)}: ${v.toLocaleString('en-IN')} schools</title></path>`}).join('')};
const chips=()=>$('chips').innerHTML=[['','All schools'],...TY].map(t=>`<button data-ty="${t[0]}" aria-pressed="${$('sc-type').value==t[0]}">${t[1]}</button>`).join('');
const cache={};
const get=f=>cache[f]??=fetch('data/'+f+'.json').then(r=>{if(!r.ok)throw 0;return r.json()}).catch(e=>{delete cache[f];throw e});
const admFor={kv:'kv',army:'armyday',jnv:'jnv6',sainik:'sainik'};
const isSaved=k=>mem.saved.some(x=>x.k==k);
const ROWS={};const FN={p:'physics lab',c:'chemistry lab',b:'biology lab',m:'maths lab',k:'computer lab',w:'swimming pool',i:'indoor games',g:'gym',d:'dance room',u:'music room',h:'health check-ups'};
const IC={pin:'M12 21s7-6.200 7-11.500A7 7 0 0 0 5 9.500C5 14.800 12 21 12 21ZM12 12a2.500 2.500 0 1 0 0-5 2.500 2.500 0 0 0 0 5Z',go:'M4 11 20 4l-7 16-2.500-6.500Z',web:'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18ZM3 12h18M12 3c5 5 5 13 0 18M12 3c-5 5-5 13 0 18',tel:'M5 4h4l2 5-2.500 1.500a11 11 0 0 0 5 5L15 13l5 2v4a1 1 0 0 1-1 1A15 15 0 0 1 4 5a1 1 0 0 1 1-1Z',wa:'M12 4v11M8 8l4-4 4 4M5 13v6h14v-6',bad:'M12 4 21 20H3ZM12 10v5M12 17.500v.5',mark:'M7 4h10v16l-5-4-5 4Z',find:'M10.500 17a6.500 6.500 0 1 0 0-13 6.500 6.500 0 0 0 0 13ZM15.500 15.500 20 20'};
const ico=k=>`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${IC[k]}"/></svg>`;
const act=(u,k,l)=>`<a href="${E(u)}">${ico(k)}<span>${l}</span></a>`;
const cap=n=>n>0?n.toLocaleString('en-IN'):'';
/* tidy an address: no repeated PIN, stray commas or doubled spaces */
const tidy=(s,pin)=>{s=String(s||'');if(pin)s=s.replace(new RegExp('[\\s,.:-]*(?:pin\\s*(?:code)?[\\s:.-]*)?'+pin.slice(0,3)+'\\s?'+pin.slice(3),'gi'),' ');return s.replace(/\s*,\s*/g,', ').replace(/(,\s*)+/g,', ').replace(/\s+/g,' ').replace(/^[\s,.;:-]+|[\s,;:-]+$/g,'')};
const sbtn=(k,n,p)=>`<button class="mk" data-save="${E(k)}" data-n="${E(n)}" data-p="${E(p)}" aria-pressed="${isSaved(k)}">${ico('mark')}<span>${isSaved(k)?'Saved':'Save'}</span></button>`;
function school(r,st){const [n,b,no,g,lv,di,ad,pin,ph,w,y,me,sx,h,fa]=r;ROWS['s'+b+no]=r;const place=[di,st].filter(Boolean).join(', '),a=ADM.find(x=>x.id==admFor[g]);
const nm=di&&["army","kv","jnv","sainik"].includes(g)&&!n.toLowerCase().includes(di.toLowerCase())?n+", "+di:n,adr=tidy(ad,pin),q=encodeURIComponent([n,adr,pin].filter(Boolean).join(', '));
const cell=(l,v)=>`<div><dt>${l}</dt><dd${v?'':' class="na"'}>${v?E(v):'Not listed'}</dd></div>`;
const fc=fa?[...[...fa[0]].map(x=>FN[x]),fa[3]?fa[3]+' acre campus':'',fa[4]?cap(fa[4])+' library books':''].filter(Boolean):[];
return`<article class="sch"><header><div class="sh"><span class="ty">${E(tyName[g].replace(/ schools$/,''))}</span><span class="bd">${b=='CISCE'?'ICSE'+(lv==12?' / ISC':''):b}</span>${sbtn('s'+b+no,n,place)}</div>
<h3>${E(nm)}</h3><p class="lo">${ico('pin')}<span><b>${E(place)}${pin?' '+pin:''}</b>${adr?`<br>${E(adr)}`:''}</span></p></header>
<dl>${cell('Classes',lv?'Up to '+lv:'')}${cell('Students',sx)}${cell('Medium',me)}${cell('Founded',y)}${cell('Hostel',h?'Yes':'')}${cell(b=='CISCE'?'School code':'Affiliation',no)}</dl>
${a?`<p class="ad ${stat(a)}"><b>${SL[stat(a)]}</b> ${E(a.w)}</p>`:''}${fc.length||fa?.[1]?`<details><summary>Facilities and transport</summary><ul>${fc.map(x=>`<li>${E(x[0].toUpperCase()+x.slice(1))}</li>`).join('')}</ul>${fa[1]?`<p>Nearest railway station: ${E(fa[1])}, ${fa[2]} km</p>`:''}<p>Facilities, phone and founding year are from the 2018 record.</p></details>`:''}
<div class="ac">${act('https://www.google.com/maps/search/?api=1&query='+q,'pin','Map')}${act('https://www.google.com/maps/dir/?api=1&destination='+q,'go','Directions')}${w?act('http://'+w,'web','Website'):''}${ph?act('tel:'+ph.replace(/-/g,''),'tel',E(ph)):''}${act(SHARE([nm,place+(pin?' '+pin:''),b=='CISCE'?'ICSE':b,ph,w].filter(Boolean).join('\n')),'wa','Share')}</div><p class="rl"><button data-rep="${E(nm+', '+place+' ('+no+')')}">Something wrong? Tell us</button></p></article>`}
const CUR={},wide=matchMedia('(min-width:900px)');
function open(p,k,go){const box=$(p),bs=box.querySelectorAll('.dr'),b=bs[k],on=b.getAttribute('aria-expanded')=='true';box.querySelector('.din')?.remove();bs.forEach(x=>x.setAttribute('aria-expanded','false'));const h=CUR[p].draw(CUR[p].m[k]);
if(wide.matches){b.setAttribute('aria-expanded','true');const d=box.querySelector('.dp');d.innerHTML=h;d.scrollTop=0}else if(!on||!go){b.setAttribute('aria-expanded','true');const d=document.createElement('div');d.className='din';d.innerHTML=h;b.after(d)}}
wide.addEventListener('change',()=>{for(const p in CUR)if($(p).querySelector('.dr')){const k=[...$(p).querySelectorAll('.dr')].findIndex(x=>x.getAttribute('aria-expanded')=='true');$(p).querySelector('.dp').innerHTML='';if(k>=0||wide.matches)open(p,Math.max(0,k))}});
function lister(p,kind,load,filt,draw,noun){const N0=p=='un'?30:50;let rows=[],n=N0,tok=0;
const box=$(p),show=()=>{const m=rows.filter(filt());const dir=p!='un',so=p=='sc'?$('sc-sort').value:'';let grp=null;
if(dir){const D=x=>p=='sc'?x[0][5]||'':x[3]||'',N=x=>p=='sc'?x[0][0]:x[0],nm=(x,y)=>N(x).localeCompare(N(y));m.sort(so=='c'?(x,y)=>y[0][4]-x[0][4]||nm(x,y):so=='o'?(x,y)=>(x[0][10]||'9999').localeCompare(y[0][10]||'9999')||nm(x,y):so=='n'?nm:(x,y)=>!D(x)-!D(y)||D(x).localeCompare(D(y))||nm(x,y));
grp=so=='c'?x=>x[0][4]?'Up to Class '+x[0][4]:'Classes not listed':so=='o'?x=>x[0][10]?x[0][10].slice(0,3)+'0s':'Year not listed':so=='n'?x=>N(x)[0].toUpperCase():x=>D(x)||'District not listed'}
const head=`<p class="cnt"><b>${m.length.toLocaleString('en-IN')} ${noun=='universit'?(m.length==1?'university':'universities'):noun+(m.length==1?'':'s')}</b></p>`,more=m.length>n?`<button class="go" data-more="${p}">Show ${Math.min(dir?50:30,m.length-n)} more</button>`:'',none=m.length?'':'<p class="note">Nothing matches. Remove a filter or try a shorter word.</p>';
if(!dir){box.innerHTML=head+m.slice(0,n).map(draw).join('')+more+none;return}
const cn={};m.forEach(x=>{const g=grp(x);cn[g]=(cn[g]||0)+1});let g0='';CUR[p]={m,draw};
box.innerHTML=head+(m.length?`<div class="dir"><div class="dls">${m.slice(0,n).map((x,k)=>{const g=grp(x),r=p=='sc'?x[0]:x,h=g!=g0?`<h3 class="dg">${E(g0=g)}<span>${cn[g].toLocaleString('en-IN')}</span></h3>`:'',key=p=='sc'?'s'+r[1]+r[2]:'c'+r[0]+r[3];const meta=p=='sc'?[tyName[r[3]].replace(/ schools$/,''),so&&r[5],r[4]&&'Class '+r[4],r[12]!='Co-ed'&&r[12],r[13]&&'Hostel']:[r[1]];
return h+`<button class="dr" data-pick="${p}|${k}" aria-expanded="false"><span class="dn"><b>${E(tidy(r[0]))}</b><small>${E(meta.filter(Boolean).join('  ·  '))}</small></span>${p=='sc'?`<em>${r[1]=='CISCE'?'ICSE':r[1]}</em>`:''}${isSaved(key)?'<i>Saved</i>':''}</button>`}).join('')}${more}</div><aside class="dp" aria-live="polite"></aside></div>`:none);
if(m.length&&wide.matches)open(p,0)};
return{more(){const k=[...box.querySelectorAll('.dr')].findIndex(x=>x.getAttribute('aria-expanded')=='true');n+=N0;show();if(k>0)open(p,k)},show(){n=N0;show()},async load(){const t=++tok;n=N0;box.innerHTML='<p style="margin:16px 0">Loading the list…</p>';try{const r=await load(m=>{if(t==tok)box.innerHTML=`<p style="margin:16px 0">${m}</p>`});if(t!=tok)return;rows=r;kind(rows);show()}catch(e){if(t==tok)box.innerHTML='<p class="note">The list did not load. Check your connection, then <button data-retry="'+p+'">try again</button></p>'}}}}
const setD=(id,a,l)=>{const v=$(id).value||mem.f[id]||'';$(id).innerHTML=opts([...new Set(a.filter(Boolean))].sort(),l);$(id).value=v;if($(id).selectedIndex<0)$(id).value=''};
const words=v=>v.trim().toLowerCase().split(/\s+/).filter(Boolean);
const L={
sc:lister('sc',r=>setD('sc-dist',$('sc-state').value=='*'?[]:r.map(x=>x[0][5]),'Any'),async say=>{const s=$('sc-state').value,l=s=='*'?states:[s],o=[];for(const x of l){if(l.length>1)say(`Loading ${o.length.toLocaleString('en-IN')} schools so far…`);for(const r of await get('schools-'+IDX[x].slug))o.push([r,x,(r[0]+' '+r[5]+' '+r[6]+' '+r[7]+' '+r[2]).toLowerCase()])}return o},
()=>{const t=$('sc-type').value,b=$('sc-board').value,di=$('sc-dist').value,x=$('sc-sex').value,h=$('sc-host').value,q=words($('sc-q').value);return([r,,k])=>(!t||r[3]==t)&&(!b||r[1]==b)&&(!di||r[5]==di)&&(!x||r[12]==x)&&(!h||r[13])&&q.every(w=>k.includes(w))},([r,s])=>school(r,s=='Abroad'?'':s),'school'),
co:lister('co',r=>setD('co-dist',r.map(x=>x[3]),'Any'),()=>get('colleges-'+IDX[$('co-state').value].slug),
()=>{const s=$('co-sub').value,re=s&&new RegExp(s,'i'),di=$('co-dist').value,q=words($('co-q').value);return r=>(!re||re.test(r[0]))&&(!di||r[3]==di)&&q.every(w=>(r[0]+' '+r[1]).toLowerCase().includes(w))},
r=>{const s=$('co-state').value;const pl=[r[3],s].filter(Boolean).join(', ');return`<article class="sch"><header><div class="sh"><span class="ty">${E(r[2]||'College')}</span>${sbtn('c'+r[0]+r[3],r[0],pl)}</div><h3>${E(tidy(r[0]))}</h3><p class="lo">${ico('pin')}<span><b>${E(pl)}</b></span></p></header><dl class="one"><div><dt>University or council</dt><dd${r[1]?'':' class="na"'}>${E(r[1]||'Not listed')}</dd></div></dl><div class="ac">${act('https://www.google.com/search?q='+encodeURIComponent(r[0]+' '+r[3]+' official website admission'),'find','Find website')}${act('https://www.google.com/maps/search/?api=1&query='+encodeURIComponent(r[0]+', '+pl),'pin','Map')}</div></article>`},'college'),
un:lister('un',r=>{if(!$('un-c').options.length){setD('un-c',r.map(x=>x[0]),'All countries')}},()=>get('universities'),
()=>{const c=$('un-c').value,q=words($('un-q').value);return r=>(!c||r[0]==c)&&q.every(w=>r[1].toLowerCase().includes(w))},r=>`<div class="row"><h3>${E(r[1])}</h3><span class="tag">${E(r[0])}</span><div class="b">${link(r[2],'University website')}</div></div>`,'universit')};

function boards(){const t=$('bo-t').value,q=$('bo-q').value.trim().toLowerCase();
$('bo').innerHTML=BD.filter(b=>(!t||b[0]==t)&&(!q||b.join(' ').toLowerCase().includes(q))).map(b=>`<div class="row"><h3>${E(b[2])}</h3><span class="tag">${E(b[0])}</span><p class="mut">${E(b[1])}</p><div class="b"><span><b>Phone:</b> ${E(b[3]||'not listed')}</span><span style="overflow-wrap:anywhere"><b>Email:</b> ${E(b[4]||'not listed')}</span>${b[5]?link('https://'+b[5],b[5]):''}</div></div>`).join('')||'<p class="note">No board matches that search.</p>'}
function saved(){$('sv').innerHTML=mem.saved.length?mem.saved.map(x=>`<div class="row"><h3>${E(x.n)}</h3><button data-save="${E(x.k)}">Remove</button><p>${E(x.p)}</p></div>`).join('')+'<button class="go" id="copy">Copy my list</button> <span id="copied" role="status"></span>':'<p class="note">Nothing saved yet. Press Save on any school or college to build your list.</p>'}
$('so').innerHTML=(()=>{let g='';return SC.map(s=>(s[0]!=g?`<h3 class="sub">${E(g=s[0])}</h3>`:'')+`<div class="row"><h3>${E(s[1])}</h3><span class="tag">${E(s[2])}</span><p>${E(s[3])}</p><div class="b">${link(s[4],'Official site')}<a href="${E(SHARE(s[1]+': '+s[2]+'\n'+s[4]))}">Share</a></div></div>`).join('')})();
$('ab-in').innerHTML=[['Engineering: DASA','NRI, OCI, PIO and foreign students can enter NITs, IIITs and other central institutes with a JEE Main rank. In 2026 Indian nationals needed two years of schooling abroad. The 2027 rules are not out yet.','https://dasanit.org','DASA'],['Engineering: Gulf workers’ children (CIWG)','One-third of DASA seats are kept for children of Indian workers in the Gulf, at a lower fee.','https://dasanit.org','DASA'],['Medicine','NEET UG is compulsory for MBBS in India, for NRI and foreign students too. Many private colleges have an NRI quota.','https://neet.nta.nic.in','NEET'],['Other degrees','Apply through Study in India, or straight to the university’s international office.','https://studyinindia.gov.in','Study in India'],['School','CBSE and ICSE schools admit students from foreign boards. Bring report cards, the transfer certificate and the birth certificate, with an English translation. Admission to Class 10 or 12 is hard, so move before Class 9 or 11.','#schools','Find schools'],['Certificates','Ask AIU for an equivalence certificate for a foreign Class 12.','https://www.aiu.ac.in','AIU']].map(x=>`<div class="row"><h3>${x[0]}</h3><p>${x[1]}</p><div class="b">${link(x[2],x[3])}</div></div>`).join('');
$('ab-out').innerHTML=CO.map(c=>`<div class="row"><h3>${E(c[0])}</h3><span class="tag">Starts ${E(c[1])}</span><p><b>Tests:</b> ${E(c[2])}. <b>Apply:</b> ${E(c[3])} <b>Visa:</b> ${E(c[4])}.</p><div class="b">${link(c[5],'Official guide')}</div></div>`).join('');
$('cbr').innerHTML=CBR.map(c=>`<div class="row"><h3>${c[0]}</h3><p>${c[1]||'Phone not listed'}<br>${c[2]}</p></div>`).join('');
$('hl').innerHTML=HL.map(h=>`<div class="row"><h3>${E(h[1])}</h3><a href="tel:${h[0].replace(/-/g,'')}" style="font-size:30px;font-weight:800;letter-spacing:-.03em">${h[0]}</a></div>`).join('');
$('rt').innerHTML=RT.map(g=>`<h3 class="sub" style="font-size:26px">${E(g[0])}</h3><div class="two">${g[1].map(r=>`<div class="row"><h3>${E(r[0])}</h3><p>${E(r[1])}</p><p class="mut">${E(r[2])}</p><p><b>Contact:</b> ${E(r[3])}</p></div>`).join('')}</div>`).join('');

const run={start:me,admissions,schools:()=>{chips();L.sc.load()},colleges:()=>L.co.load(),states:()=>{state();maps()},exams,abroad:()=>L.un.load(),boards,saved};
const V=[...(window.XV||[]),'start','admissions','schools','colleges','states','exams','scholarships','abroad','boards','rights','saved'];
window.ISF={mem,keep,E,link,opts,states,stat,days,left,today,DLS,ADM,calL,school:q=>{$('sc-state').value=mem.f['sc-state']='*';$('sc-q').value=mem.f['sc-q']=q;for(const k of['sc-type','sc-board','sc-sex','sc-host'])$(k).value=mem.f[k]='';keep();location.hash=='#schools'?route():location.hash='schools'},exam:q=>{$('ex-q').value=mem.f['ex-q']=q;$('ex-class').value=$('ex-cat').value='';keep();location.hash=='#exams'?exams():location.hash='exams'},state:s=>{$('st-state').value=mem.f['st-state']=s;keep();if(location.hash=='#states'){state();maps()}else location.hash='states'},rerun:()=>route()};
function route(){let h=location.hash.slice(1);if(!V.includes(h))h='start';V.forEach(v=>$('v-'+v).hidden=v!=h);
window.SHELL?.(h);run[h]?.();window.XRUN[h]?.();scrollTo(0,0)}
document.querySelectorAll('select,input,textarea').forEach(e=>{if(!e.id||e.id=='cq'||e.id=='lang'||e.type=='file')return;if(e.type=='checkbox'){e.checked=!!mem.f[e.id];return}const v=mem.f[e.id];if(v!=null&&!/-dist$|^un-c$/.test(e.id)){e.value=v;if(e.tagName=='SELECT'&&e.selectedIndex<0)e.selectedIndex=0}});
if(!mem.f['sc-state'])$('sc-state').value='Delhi';if(!mem.f['co-state'])$('co-state').value='Delhi';if(!mem.f['st-state'])$('st-state').value='Delhi';
let tm;addEventListener('input',e=>{const i=e.target.id;if(!i||i=='cq'||i=='lang'||e.target.type=='file')return;mem.f[i]=e.target.type=='checkbox'?e.target.checked:e.target.value;if(i.startsWith('t-')||i.startsWith('k-')){keep();window.XRUN[location.hash.slice(1)]?.(i);return}
if(i=='me-state'&&e.target.value)for(const k of['sc-state','co-state','st-state','ad-state']){$(k).value=e.target.value;mem.f[k]=e.target.value}
if(i=='sc-state'||i=='co-state'){const k=i.slice(0,2)+'-dist';$(k).value='';delete mem.f[k]}
keep();const p=i.slice(0,2);if(i=='sc-type')chips();if(i=='st-state')maps();
if(i=='sc-state'||i=='co-state')L[p].load();else if(L[p]){clearTimeout(tm);tm=setTimeout(()=>L[p].show(),e.target.type=='search'?180:0)}
else({me,ad:admissions,ex:exams,st:state,bo:boards})[p]?.()});
addEventListener('click',async e=>{const b=e.target.closest('button');if(!b)return;const x=b.dataset;

if(x.ty!=null){$('sc-type').value=mem.f['sc-type']=x.ty;keep();chips();L.sc.show()}

if(x.pick){const[p,k]=x.pick.split('|');open(p,+k,1)}
if(x.more)L[x.more].more();if(x.retry)L[x.retry].load();
if(x.go!=null){const[s,t]=x.go.split('|');for(const k of['sc-board','sc-sex','sc-host','sc-q','sc-dist']){$(k).value='';delete mem.f[k]}$('sc-state').value=mem.f['sc-state']=s;$('sc-type').value=mem.f['sc-type']=t;keep();location.hash='schools'}
if(x.co){for(const k of['co-sub','co-q','co-dist']){$(k).value='';delete mem.f[k]}$('co-state').value=mem.f['co-state']=x.co;keep();location.hash='colleges'}
if(x.save){if(isSaved(x.save))mem.saved=mem.saved.filter(y=>y.k!=x.save);else mem.saved.push({k:x.save,n:x.n,p:x.p,d:ROWS[x.save]||null});keep();if(!$('v-saved').hidden)saved();else{const on=isSaved(x.save);const l=b.querySelector('span');(l||b).textContent=on?'Saved':'Save';b.setAttribute('aria-pressed',on);const dr=b.closest('.dir')?.querySelector('.dr[aria-expanded=true]');if(dr){dr.querySelector('i')?.remove();if(on)dr.insertAdjacentHTML('beforeend','<i>Saved</i>')}}}
if(b.id=='copy'){try{await navigator.clipboard.writeText(mem.saved.map(y=>y.n+', '+y.p).join('\n'));$('copied').textContent='Copied'}catch(_){$('copied').textContent='Copy was blocked. Select the text instead.'}}});
addEventListener('click',e=>{const p=e.target.closest('[data-st]');if(p)ISF.state(p.dataset.st)});
$('next').innerHTML=DLS.slice(0,8).map(([t,k,n,v])=>{const q=days(t);return`<a class="dl ${q<8?'hot':''}" href="#${v}"><b>${+t.slice(8)}<small>${['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'][t.slice(5,7)-1]}</small></b><span>${E(n)}</span><em>${k}</em><i>${q==0?'Today':q==1?'Tomorrow':q+' days'}</i></a>`}).join('');
addEventListener('hashchange',()=>document.startViewTransition&&!matchMedia('(prefers-reduced-motion:reduce)').matches?document.startViewTransition(route):route());route();
}
