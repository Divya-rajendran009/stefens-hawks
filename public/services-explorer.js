(() => {
 const explorer=document.querySelector('.service-explorer');
 if(!explorer)return;
 const tabs=[...explorer.querySelectorAll('.sx-tab')];
 const panels=[...explorer.querySelectorAll('.sx-panel')];
 const nav=explorer.querySelector('.sx-tabs');
 const selectInput=explorer.querySelector('.sx-select');
 const motion=window.matchMedia('(prefers-reduced-motion: reduce)');
 let current=0,viewer=null;
 nav.setAttribute('role','tablist');
 tabs.forEach((tab,i)=>{
  tab.setAttribute('role','tab');
  tab.setAttribute('aria-controls','service-'+i);
  panels[i].setAttribute('role','tabpanel');
  panels[i].setAttribute('tabindex','0');
 });
 function indexFromHash(){
  const match=location.hash.match(/^#service-(\d+)$/);
  return match&&Number(match[1])<tabs.length?Number(match[1]):-1;
 }
 function revealTab(tab){
  if(nav.scrollWidth<=nav.clientWidth)return;
  const a=tab.getBoundingClientRect(),n=nav.getBoundingClientRect();
  if(a.left<n.left||a.right>n.right)nav.scrollBy({left:a.left-n.left-(n.width-a.width)/2,behavior:motion.matches?'instant':'smooth'});
 }
 function select(i,{focus=false,history=false}={}){
  const next=(i+tabs.length)%tabs.length;
  if(next!==current){
   const stage=panels[next].querySelector('.sx-stage'),rotate=panels[next].querySelector('.sx-rotate');
   stage.classList.remove('is-rotated');rotate.setAttribute('aria-pressed','false');
   rotate.querySelector('span').textContent='Rotate view';
  }
  current=next;
  selectInput.value=String(current);
  tabs.forEach((tab,n)=>{
   const active=n===current;
   tab.setAttribute('aria-selected',String(active));
   tab.tabIndex=active?0:-1;
   panels[n].hidden=!active;
  });
  if(history&&location.hash!=='#service-'+current)window.history.pushState(null,'','#service-'+current);
  if(focus)(window.matchMedia('(max-width:850px)').matches?selectInput:tabs[current]).focus({preventScroll:true});
  revealTab(tabs[current]);
  if(viewer)viewer.show(panels[current].querySelector('.sx-model'),current);
 }
 selectInput.addEventListener('change',()=>select(Number(selectInput.value),{history:true}));
 tabs.forEach((tab,i)=>{
  tab.addEventListener('click',e=>{
   if(e.metaKey||e.ctrlKey||e.shiftKey||e.altKey)return;
   e.preventDefault();select(i,{history:true});
  });
  tab.addEventListener('keydown',e=>{
   let next;
   if(e.key==='ArrowDown'||e.key==='ArrowRight')next=i+1;
   else if(e.key==='ArrowUp'||e.key==='ArrowLeft')next=i-1;
   else if(e.key==='Home')next=0;
   else if(e.key==='End')next=tabs.length-1;
   else if(e.key===' '){e.preventDefault();select(i,{history:true});return}
   else return;
   e.preventDefault();select(next,{focus:true,history:true});
  });
 });
 panels.forEach(panel=>{
  panel.querySelector('.sx-prev').addEventListener('click',()=>select(current-1,{history:true,focus:true}));
  panel.querySelector('.sx-next').addEventListener('click',()=>select(current+1,{history:true,focus:true}));
  const stage=panel.querySelector('.sx-stage'),rotate=panel.querySelector('.sx-rotate');
  rotate.addEventListener('click',()=>{
   const on=stage.classList.toggle('is-rotated');
   rotate.setAttribute('aria-pressed',String(on));
   rotate.querySelector('span').textContent=on?'Reset view':'Rotate view';
   if(viewer)viewer.rotate(on);
  });
  stage.addEventListener('pointermove',e=>{
   if(viewer||motion.matches||e.pointerType!=='mouse')return;
   const r=stage.getBoundingClientRect();
   stage.style.setProperty('--tilt-x',((e.clientY-r.top)/r.height*10-5).toFixed(2)+'deg');
   stage.style.setProperty('--tilt-y',((e.clientX-r.left)/r.width*14-7).toFixed(2)+'deg');
  });
  stage.addEventListener('pointerleave',()=>{
   stage.style.removeProperty('--tilt-x');stage.style.removeProperty('--tilt-y');
  });
 });
 function fromLocation(){const i=indexFromHash();if(i>=0)select(i)}
 window.addEventListener('hashchange',fromLocation);
 window.addEventListener('popstate',()=>{const i=indexFromHash();select(i<0?0:i)});
 select(Math.max(0,indexFromHash()));
 explorer.classList.add('is-ready');
 import('./service-scenes.js').then(({createViewer})=>{
  try{
   viewer=createViewer();
   viewer.show(panels[current].querySelector('.sx-model'),current);
   if(panels[current].querySelector('.sx-stage').classList.contains('is-rotated'))viewer.rotate(true);
  }catch(error){viewer=null;console.info('3D view unavailable, using the illustration fallback.')}
 }).catch(()=>{});
})();
