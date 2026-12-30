// Runs first. On your own website this supplies downloads, AI and voice typing that Claude supplies inside its app.
window.SITE={own:!window.claude&&/^https?:$/.test(location.protocol)&&!/claude/i.test(location.hostname),ai:false,report:false};
if(SITE.own){
const st=fetch('api/status').then(r=>r.ok?r.json():{}).then(j=>Object.assign(SITE,j)).catch(()=>SITE);SITE.ready=st;
const b64=b=>new Promise((y,n)=>{const r=new FileReader();r.onload=()=>y(String(r.result).split(',')[1]);r.onerror=n;r.readAsDataURL(b)});
const ask=async(p,o={})=>{const images=[];for(const i of o.images||[])images.push({type:i.type||'image/jpeg',data:await b64(i)});
const r=await fetch('api/ask',{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify({messages:Array.isArray(p)?p:[{role:'user',content:String(p)}],images,web:!!o.webSearch})});
const j=await r.json().catch(()=>({}));if(!r.ok){const e=new Error(j.error||'failed');e.code=r.status==429?'rate_limited':'failed';throw e}o.onText?.({text:j.text});return j};
ask.limits=async()=>({webSearch:true,images:true});
ask.json=async(p,o)=>{const t=(await ask(p,o)).text,a=t.search(/[[{]/),z=Math.max(t.lastIndexOf(']'),t.lastIndexOf('}'));return JSON.parse(t.slice(a,z+1))};
window.claude={use:async n=>{if(n=='downloads')return{save:async({filename,data})=>{const u=URL.createObjectURL(data instanceof Blob?data:new Blob([data])),a=document.createElement('a');a.href=u;a.download=filename;document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(u),9000)}};
if(n=='sample'){await st;return SITE.ai?ask:null}return null}};
if('serviceWorker'in navigator&&isSecureContext)addEventListener('load',()=>navigator.serviceWorker.register('sw.js').catch(()=>{}));
addEventListener('beforeinstallprompt',e=>{e.preventDefault();SITE.install=e;dispatchEvent(new Event('hostinstall'))})}
