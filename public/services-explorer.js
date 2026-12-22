(() => {
 const explorer=document.querySelector('.service-explorer');
 if(!explorer)return;
 const tabs=[...explorer.querySelectorAll('.sx-tab')];
 const panels=[...explorer.querySelectorAll('.sx-panel')];
 const picker=explorer.querySelector('.sx-picker');
 const summary=picker.querySelector('summary');
 const options=[...picker.querySelectorAll('.sx-option')];
 const nav=explorer.querySelector('.sx-tabs');
 const small=window.matchMedia('(max-width:850px)');
 let current=0;
 nav.setAttribute('role','tablist');
 nav.setAttribute('aria-orientation','vertical');
 tabs.forEach((tab,i)=>{
  tab.setAttribute('role','tab');tab.setAttribute('aria-controls','service-'+i);
  panels[i].setAttribute('role','tabpanel');panels[i].setAttribute('tabindex','0');
 });
 function indexFromHash(){
  const match=location.hash.match(/^#service-(\d+)$/);
  return match&&Number(match[1])<tabs.length?Number(match[1]):-1;
 }
 function select(i,{focus=false,history=false}={}){
  current=(i+tabs.length)%tabs.length;
  tabs.forEach((tab,n)=>{
   const active=n===current;
   tab.setAttribute('aria-selected',String(active));tab.tabIndex=active?0:-1;
   panels[n].hidden=!active;
   if(active)panels[n].querySelector('img').loading='eager';
   options[n].setAttribute('aria-current',active?'true':'false');
  });
  summary.querySelector('.sx-current-number').textContent=String(current+1).padStart(2,'0');
  summary.querySelector('.sx-current-name').textContent=options[current].querySelector('span:nth-child(2)').textContent;
  picker.open=false;
  if(history&&location.hash!=='#service-'+current)window.history.pushState(null,'','#service-'+current);
  if(focus)(small.matches?summary:tabs[current]).focus({preventScroll:true});
 }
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
 options.forEach((option,i)=>{
  option.addEventListener('click',e=>{
   if(e.metaKey||e.ctrlKey||e.shiftKey||e.altKey)return;
   e.preventDefault();select(i,{history:true});summary.focus({preventScroll:true});
  });
  option.addEventListener('keydown',e=>{
   let next;
   if(e.key==='ArrowDown')next=(i+1)%options.length;
   else if(e.key==='ArrowUp')next=(i+options.length-1)%options.length;
   else if(e.key==='Home')next=0;
   else if(e.key==='End')next=options.length-1;
   else return;
   e.preventDefault();options[next].focus();
  });
 });
 summary.addEventListener('keydown',e=>{
  if(e.key==='ArrowDown'||e.key==='ArrowUp'){
   e.preventDefault();picker.open=true;options[current].focus();
  }
 });
 picker.addEventListener('keydown',e=>{
  if(e.key==='Escape'&&picker.open){e.preventDefault();picker.open=false;summary.focus()}
 });
 document.addEventListener('pointerdown',e=>{if(picker.open&&!picker.contains(e.target))picker.open=false});
 picker.addEventListener('focusout',e=>{if(e.relatedTarget&&!picker.contains(e.relatedTarget))picker.open=false});
 panels.forEach(panel=>{
  panel.querySelector('.sx-prev').addEventListener('click',()=>select(current-1,{history:true,focus:true}));
  panel.querySelector('.sx-next').addEventListener('click',()=>select(current+1,{history:true,focus:true}));
 });
 window.addEventListener('hashchange',()=>{const i=indexFromHash();if(i>=0)select(i)});
 window.addEventListener('popstate',()=>{const i=indexFromHash();select(i<0?0:i)});
 select(Math.max(0,indexFromHash()));
 explorer.classList.add('is-ready');
})();
