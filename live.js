// Moving parts of the home page and section headers.
{
const $=i=>document.getElementById(i),E=ISF.E,nf=n=>n.toLocaleString('en-IN'),still=matchMedia('(prefers-reduced-motion:reduce)').matches;
/* run a canvas only while it is on screen */
const stage=(cv,draw)=>{const x=cv.getContext('2d');let on=false,raf=0,w=0,h=0;const step=t=>{raf=0;if(!w)return;const d=Math.min(2,devicePixelRatio||1);x.setTransform(1,0,0,1,0,0);x.clearRect(0,0,cv.width,cv.height);x.setTransform(d,0,0,d,0,0);draw(x,w,h,still?4000:t);if(on&&!still)go()},go=()=>{raf||=requestAnimationFrame(step)};
const ro=new ResizeObserver(()=>{const d=Math.min(2,devicePixelRatio||1);w=cv.clientWidth;h=cv.clientHeight;cv.width=w*d;cv.height=h*d;go()});ro.observe(cv);const io=new IntersectionObserver(e=>{on=e[0].isIntersecting;on&&go()});io.observe(cv);return go};

/* ticker, countdown, timeline */
const D=ISF.DLS,wd=t=>{const n=ISF.days(t);return n==0?'Today':n==1?'Tomorrow':n+' days'};
const cl=D.filter(x=>/closes/.test(x[1])),nx=cl[0]||D[0],same=cl.filter(x=>x[0]==nx?.[0]).length;
if(nx){$('cdn').textContent=nx[1].startsWith('Schol')&&same>1?`${same} national scholarships`:nx[2];const[y,m,d]=nx[0].split('-'),end=new Date(y,m-1,d,23,59,59);
const c=()=>{const s=Math.max(0,Math.floor((end-Date.now())/1000));$('clock').innerHTML=[[Math.floor(s/86400),'days'],[Math.floor(s/3600)%24,'hours'],[Math.floor(s/60)%60,'minutes'],[s%60,'seconds']].map(x=>`<div><b>${String(x[0]).padStart(2,'0')}</b>${x[1]}</div>`).join('')};c();setInterval(()=>{document.hidden||$('v-start').hidden||c()},1000)}

/* globe */
{const PL={'United States':[40,-90],'United Kingdom':[53,-1.500],'Canada':[52,-100],'Australia':[-31,145],'Germany':[51,10],'Ireland':[53,-8],'New Zealand':[-41,174],'France':[46.500,2.500],'Japan':[36,138]},R=Math.PI/180,IN=[22,79];let sel=1,rot=-79,drag=null,tgt=-38;
const v3=(la,lo)=>[Math.cos(la*R)*Math.sin(lo*R),Math.sin(la*R),Math.cos(la*R)*Math.cos(lo*R)],pts=[];for(let i=0;i<LAND.length;i+=2)pts.push(v3(LAND[i]/10,LAND[i+1]/10));
$('wl').innerHTML=CTY.map((c,i)=>`<button data-w="${i}">${c[0]}<span>${E(c[1].replace(' in public universities',''))} lakh a year</span></button>`).join('')+'<p style="font-size:15px;margin:14px 0 0">Rough yearly tuition in ₹. Press a country to see its route, twice to open its plan.</p>';
const mark=()=>[...$('wl').querySelectorAll('button')].forEach((b,i)=>b.classList.toggle('on',i==sel));mark();
const kick=stage($('orb'),(x,w,h,t)=>{const r=w*.405,cx=w/2,cy=h*.53;if(drag==null){if(tgt!=null){const g=tgt+Math.sin(t/3800)*13;rot+=(((g-rot)%360+540)%360-180)*.05}else rot-=.09}const a=rot*R,ca=Math.cos(a),sa=Math.sin(a),ti=-.32,ct=Math.cos(ti),st=Math.sin(ti);const pr=([X,Y,Z],k=1)=>{const x1=X*ca+Z*sa,z1=-X*sa+Z*ca,y2=Y*ct+z1*st,z2=-Y*st+z1*ct;return[cx+x1*r*k,cy-y2*r*k,z2]};
const g=x.createRadialGradient(cx-r*.3,cy-r*.35,r*.1,cx,cy,r);g.addColorStop(0,'#1d7a59');g.addColorStop(1,'#0b3526');x.beginPath();x.arc(cx,cy,r,0,7);x.fillStyle=g;x.fill();
const s=Math.max(1.6,w/270);for(const p of pts){const q=pr(p);if(q[2]<=0)continue;x.fillStyle=`rgba(255,255,255,${.25+q[2]*.75})`;const z=s*(.55+q[2]*.6);x.fillRect(q[0]-z/2,q[1]-z/2,z,z)}
const A=v3(...IN);Object.values(PL).forEach((c,i)=>{const B=v3(...c),dot=Math.min(1,A[0]*B[0]+A[1]*B[1]+A[2]*B[2]),om=Math.acos(dot),so=Math.sin(om)||1,on=i==sel;const at=f=>{const k=Math.sin((1-f)*om)/so,l=Math.sin(f*om)/so;return pr([A[0]*k+B[0]*l,A[1]*k+B[1]*l,A[2]*k+B[2]*l],1+Math.sin(f*Math.PI)*om*.1)};
x.beginPath();let pen=false;for(let f=0;f<=1.001;f+=.025){const q=at(f);if(q[2]>-.12){pen?x.lineTo(q[0],q[1]):x.moveTo(q[0],q[1]);pen=true}else pen=false}x.strokeStyle=on?'#ffd23f':'rgba(255,255,255,.38)';x.lineWidth=on?3:1;x.stroke();const q=at((t/2400+i*.17)%1);if(q[2]>-.05){x.beginPath();x.arc(q[0],q[1],on?5:2.6,0,7);x.fillStyle=on?'#fff':'#ffe9a3';x.fill()}
const e=pr(B);if(e[2]>0){x.beginPath();x.arc(e[0],e[1],on?7:3.500,0,7);x.fillStyle='#ffd23f';x.fill();if(on){x.font=`600 ${Math.max(15,w/30)}px Schibsted Grotesk,system-ui,sans-serif`;x.fillStyle='#fff';x.textAlign=e[0]>cx?'right':'left';x.fillText(Object.keys(PL)[i],e[0]+(e[0]>cx?-13:13),e[1]-12)}}});
const e=pr(A);if(e[2]>0){x.beginPath();x.arc(e[0],e[1],6,0,7);x.fillStyle='#fff';x.fill()}});
$('wl').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;const i=+b.dataset.w;if(i==sel&&tgt!=null){$('t-ac').value=ISF.mem.f['t-ac']=CTY[i][0];ISF.keep();location.hash='abroadplan';return}sel=i;mark();const c=Object.values(PL)[i][1];let m=(c+79)/2;if(Math.abs(c-79)>180)m+=180;tgt=-m;kick()});
const O=$('orb');O.addEventListener('pointerdown',e=>{drag=e.clientX;tgt=null;O.setPointerCapture(e.pointerId)});O.addEventListener('pointermove',e=>{if(drag==null)return;rot+=(e.clientX-drag)*.35;drag=e.clientX;kick()});for(const v of['pointerup','pointercancel'])O.addEventListener(v,()=>drag=null)}
$('hlp').innerHTML=HL.map(h=>`<a href="tel:${h[0].replace(/-/g,'')}"><b>${h[0]}</b>${E(h[1])}</a>`).join('');

/* numbers count up once */
if(!still)document.querySelectorAll('.figs b').forEach(b=>{const n=+b.textContent.replace(/,/g,'');let s;const f=t=>{s||=t;const p=Math.min(1,(t-s)/1500);b.textContent=nf(Math.round(n*(1-(1-p)**4)));p<1&&requestAnimationFrame(f)};requestAnimationFrame(f)});
}
