const menu=document.querySelector('.menu'), nav=document.querySelector('#navigation');
function setMenu(open){
 menu?.setAttribute('aria-expanded',String(open));
 menu?.setAttribute('aria-label',open?'Close navigation':'Open navigation');
 nav?.classList.toggle('open',open);
 if(!open)nav?.querySelectorAll('details[open]').forEach(d=>d.open=false);
}
menu?.addEventListener('click',()=>setMenu(menu.getAttribute('aria-expanded')!=='true'));
nav?.addEventListener('click',e=>{if(e.target.closest('a'))setMenu(false)});
matchMedia('(max-width: 960px)').addEventListener('change',()=>setMenu(false));
document.addEventListener('keydown',e=>{
 if(e.key!=='Escape')return;
 const open=nav?.querySelector('details[open]');
 if(open){open.open=false;open.querySelector('summary')?.focus()}
 else if(menu?.getAttribute('aria-expanded')==='true'){setMenu(false);menu.focus()}
});
document.addEventListener('click',e=>{
 if(!e.target.closest('.nav'))setMenu(false);
 else nav?.querySelectorAll('details[open]').forEach(d=>{if(!d.contains(e.target))d.open=false});
});
window.addEventListener('scroll',()=>{document.querySelector('header').classList.toggle('scrolled',scrollY>15);const t=document.querySelector('.to-top');if(t)t.classList.toggle('show',scrollY>innerHeight*1.2)},{passive:true});
const form=document.querySelector('#enquiry');
if(form){
 const selected=new URLSearchParams(location.search).get('service');
 if(selected){
  const aliases={'Web Application Development':'Web Application','Mobile Application Development':'Mobile Application'};
  const s=form.elements.service, value=aliases[selected]||selected;
  if([...s.options].some(o=>o.value===value))s.value=value;
 }
 form.addEventListener('submit',async e=>{
  e.preventDefault();if(!form.reportValidity())return;
  if(staticSite)return emailForm(form,formSubject(form));
  const button=form.querySelector('button'), status=document.querySelector('#form-status');
  button.disabled=true;status.textContent='Sending your enquiry…';
  try{const res=await fetch('/api/enquiry',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(Object.fromEntries(new FormData(form)))});
   const data=await res.json();if(!res.ok)throw Error(data.error||'Submission failed.');
   status.textContent=data.queued?'Your enquiry has been received and is queued for email delivery.':'Your enquiry has been emailed successfully. Thank you.';form.reset();
  }catch(err){status.textContent=err.message||'Could not send your enquiry. Please try again.'}
  finally{button.disabled=false}
 });
}
// Static hosting (no server): forms open the visitor's email app with their answers filled in.
const staticSite=document.documentElement.dataset.static==='1',inbox=document.documentElement.dataset.contact||'';
function emailForm(form,subject){
 const rows=new Map(),first=n=>String(n&&n.childNodes[0]?n.childNodes[0].textContent:'').trim();
 for(const el of form.elements){
  if(!el.name||el.name==='website'||el.name==='consent'||el.type==='submit')continue;
  if((el.type==='checkbox'||el.type==='radio')&&!el.checked)continue;
  let v=String(el.value||'').trim();if(!v)continue;
  const set=el.closest('fieldset');let label=set&&(el.type==='checkbox'||el.type==='radio')?first(set.querySelector('legend')):first(el.closest('label'));
  if(el.name==='rating')v+=' out of 5';
  label=label||el.name;rows.set(label,rows.has(label)?rows.get(label)+', '+v:v);
 }
 let body=[...rows].map(([k,v])=>k+': '+v).join('\n\n');
 if(body.length>1700)body=body.slice(0,1700)+'…';
 location.href='mailto:'+inbox+'?subject='+encodeURIComponent(subject)+'&body='+encodeURIComponent(body+'\n\n— Sent from stefenshawks.in');
 const status=form.querySelector('[role=status]');
 if(status)status.textContent='Your email app should open with your message ready. Press Send there to reach us. Nothing opened? Email us at '+inbox+'.';
}
const formSubject=f=>{const v=n=>(f.elements[n]&&f.elements[n].value||'').trim();
 if(f.id==='review-form')return 'Website review from '+v('name');
 if(f.id==='demo-form')return 'College ERP demo request – '+v('college');
 return 'Project enquiry'+(v('service')?' – '+v('service'):'')};
// Review and demo-request forms: post as JSON; repeated names (checkboxes) become lists.
document.querySelectorAll('form.api-form').forEach(f=>{
 f.addEventListener('submit',async e=>{
  e.preventDefault();if(!f.reportValidity())return;
  if(staticSite)return emailForm(f,formSubject(f));
  const button=f.querySelector('button[type=submit]'), status=f.querySelector('[role=status]'), data={};
  for(const [k,v] of new FormData(f)){if(k in data)data[k]=[].concat(data[k],v);else data[k]=v}
  if(f.querySelector('input[type=checkbox][name=modules]')&&!('modules' in data))data.modules=[];
  button.disabled=true;status.textContent=f.dataset.sending;
  try{const res=await fetch(f.dataset.endpoint,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(data)});
   const out=await res.json();if(!res.ok)throw Error(out.error||'Submission failed.');
   status.textContent=f.dataset.done;f.reset();
  }catch(err){status.textContent=err.message||'Could not send the form. Please try again.'}
  finally{button.disabled=false}
 });
});
/* The home hero animation lives in hero-scene.js */

const observer=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('visible');observer.unobserve(e.target)}}),{threshold:0,rootMargin:"0px 0px 45% 0px"});
if(!matchMedia('(prefers-reduced-motion: reduce)').matches)document.querySelectorAll('.section,.service-list article').forEach(e=>{if(e.getBoundingClientRect().top>innerHeight*1.45){e.classList.add('reveal');observer.observe(e)}});
document.querySelectorAll('.category').forEach(button=>button.addEventListener('click',()=>{
 document.querySelectorAll('.category').forEach(b=>b.setAttribute('aria-pressed',String(b===button)));
 const title=document.querySelector('.back-title');if(title)title.textContent=button.dataset.category;
}));

const screenLinks=[...document.querySelectorAll('.screen-device')];
if(screenLinks.length && typeof HTMLDialogElement!=='undefined'){
 const dialog=document.createElement('dialog');dialog.className='screen-dialog';
 dialog.innerHTML='<header><strong></strong><button type="button" aria-label="Close preview">Close ×</button></header><img alt="">';
 document.body.append(dialog);
 const image=dialog.querySelector('img'),title=dialog.querySelector('strong');
 dialog.querySelector('button').addEventListener('click',()=>dialog.close());
 dialog.addEventListener('click',e=>{if(e.target===dialog)dialog.close()});
 screenLinks.forEach(link=>link.addEventListener('click',e=>{
  if(e.ctrlKey||e.metaKey||e.shiftKey||e.altKey)return;
  e.preventDefault();title.textContent='TendNest · '+link.dataset.screen;image.src=link.href;image.alt=link.querySelector('img').alt;dialog.showModal();
 }));
}

/* Editorial details */
{
 document.querySelectorAll('.hero h1 br').forEach(br=>br.replaceWith(document.createTextNode(' ')));
 const intro=document.querySelector('.page-intro h1');
 if(intro){
  const words=intro.textContent.trim().split(/\s+/);
  if(words.length>2){const last=words.pop(),accent=document.createElement('span');accent.className='ink-accent';accent.textContent=last;intro.textContent=words.join(' ')+' ';intro.append(accent);}
 }
}

/* Learning Hub sections: fade and rise in as they scroll into view, and count numbers up. Elements already on screen,
   and everything when "reduce motion" is on, are left as they are. */
(()=>{const items=[...document.querySelectorAll('.lh-reveal')],counts=[...document.querySelectorAll('.lh-count')];
if(!items.length&&!counts.length||!('IntersectionObserver' in window)||matchMedia('(prefers-reduced-motion: reduce)').matches)return;
const below=e=>e.getBoundingClientRect().top>innerHeight*.9;
const io=new IntersectionObserver(es=>es.forEach(e=>{if(!e.isIntersecting)return;io.unobserve(e.target);
 if(e.target.classList.contains('lh-count'))run(e.target);else e.target.classList.add('lh-in')}),{rootMargin:'0px 0px -12% 0px'});
items.forEach(e=>{if(below(e)){e.classList.add('lh-armed');io.observe(e)}});
const fmt=(n,p)=>p+Math.round(n).toLocaleString('en-IN');
function run(el){const to=+el.dataset.to,p=el.dataset.prefix||'',t0=performance.now(),d=1400;
 const step=t=>{const k=Math.min(1,(t-t0)/d);el.textContent=fmt(to*(1-Math.pow(1-k,3)),p);if(k<1)requestAnimationFrame(step)};requestAnimationFrame(step)}
counts.forEach(el=>{if(below(el)){el.textContent=fmt(0,el.dataset.prefix||'');io.observe(el)}})})();
