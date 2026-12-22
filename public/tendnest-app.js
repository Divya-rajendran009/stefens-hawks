(() => {
  const root = document.querySelector('[data-tendnest-app]');
  if (!root) return;
  const icons = {
    home:'<path d="m3 10 9-7 9 7v10H6V10"/><path d="M10 20v-7h4v7"/>',
    nearby:'<path d="m3 12 5-5 4 1 3-2 6 5-5 6-4 2-5-4-4-3Z"/><path d="m8 12 4-3 4 3"/>',
    requests:'<rect x="4" y="5" width="16" height="16" rx="3"/><path d="M8 3v4m8-4v4M4 10h16m-12 5h3"/>',
    account:'<circle cx="12" cy="8" r="4"/><path d="M4 21c0-5 3-8 8-8s8 3 8 8"/>',
    pin:'<path d="M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="2.5"/>',
    clock:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
    bolt:'<path d="m13 2-9 12h7l-1 8 10-13h-7l0-7Z"/>',
    clean:'<path d="m4 19 9-9 5 5-5 5H4Zm9-9 4-7 4 4-3 8"/>',
    water:'<path d="M12 3c-2 4-7 8-7 13a7 7 0 0 0 14 0c0-5-5-9-7-13Z"/>',
    tool:'<path d="m14 6 4-4 3 3-4 4m-2-4 4 4-11 12-4-4L15 5Z"/>',
    bag:'<rect x="4" y="8" width="16" height="13" rx="3"/><path d="M8 8V6a4 4 0 0 1 8 0v2"/>',
    car:'<path d="m3 14 2-5 2-3h10l3 4 1 4v4H3v-4Zm0 0h18"/><circle cx="7" cy="18" r="2"/><circle cx="17" cy="18" r="2"/>',
    arrow:'<path d="M5 12h14m-6-6 6 6-6 6"/>',
    check:'<path d="m4 12 5 5L20 6"/>'
  };
  const icon = name => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${icons[name] || icons.tool}</svg>`;
  const escape = value => String(value ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const services = [['Home cleaning','clean'],['Plumbing','water'],['Electrical','bolt'],['Mechanic','car'],['Appliance repair','tool'],['Home maintenance','home']];
  const kinds = [['Errand','bag','Pick up, buy or drop off something'],['Roadside','car','Vehicle trouble on the road'],['Odd job','tool','A small task that needs a hand']];
  let state = {tab:'Home', view:'home', kind:'Errand', service:'', mode:'', requests:[], profile:{name:'',area:''}, draft:{}};
  try {
    const saved = JSON.parse(sessionStorage.getItem('tendnest-preview') || '{}');
    if (Array.isArray(saved.requests)) state.requests = saved.requests;
    if (saved.profile) state.profile = {...state.profile, ...saved.profile};
  } catch {}
  const save = () => { try { sessionStorage.setItem('tendnest-preview', JSON.stringify({requests:state.requests,profile:state.profile})); } catch {} };
  const today = () => {const d=new Date();return `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`;};
  const nav = () => `<nav class="tn-nav" aria-label="TendNest navigation">${[['Home','home'],['Nearby','nearby'],['Requests','requests'],['Account','account']].map(([name,i])=>`<button type="button" data-tab="${name}" ${state.tab===name?'aria-current="page"':''}>${icon(i)}<span>${name}</span></button>`).join('')}</nav>`;
  const button = (text, action, cls='') => `<button type="button" class="tn-button ${cls}" data-action="${action}">${text}</button>`;
  const back = () => button('← Back','back','tn-back');
  const home = () => `<div class="tn-home"><div class="tn-home-grid"><div class="tn-hero"><div class="tn-hero-shade"></div><div class="tn-hero-content"><span>HOME SERVICES</span><h3>A helping hand,<br>close to home.</h3></div></div><div class="tn-book"><h3>Book home help</h3><p>Choose how you’d like to get help.</p><div class="tn-book-options"><button data-action="schedule">${icon('requests')}<strong>Schedule</strong><small>Pick a day and time</small></button><button data-action="instant">${icon('bolt')}<strong>Instant visit</strong><small>Request help now</small></button></div><button class="tn-nearby-card" data-tab="Nearby">${icon('nearby')}<span><strong>Help nearby</strong><small>Name a small task and your price</small></span>${icon('arrow')}</button></div></div><div class="tn-services"><h3>Browse services</h3><div class="tn-service-grid">${services.map(([name,i])=>`<button data-service="${name}">${icon(i)}<span>${name}</span>${icon('arrow')}</button>`).join('')}</div></div></div>`;
  const field = (label,name,type='text',extra='',placeholder='') => `<label class="tn-field">${label}<input name="${name}" type="${type}" value="${escape(state.draft[name] || '')}" placeholder="${escape(placeholder)}" ${extra}></label>`;
  const notes = (label,placeholder) => `<label class="tn-field">${label}<textarea name="notes" rows="3" maxlength="600" placeholder="${escape(placeholder)}">${escape(state.draft.notes || '')}</textarea></label>`;
  const form = () => {
    const nearby=state.view==='nearby', scheduled=state.mode==='schedule';
    return `<div class="tn-form-view">${back()}<h3>${nearby?'Help nearby':scheduled?'Schedule a visit':'Request a visit'}</h3><p>${nearby?'Name the task and your offer.':'Tell us what you need and choose your visit details.'}</p><form data-tn-form="request">${nearby?`<fieldset class="tn-kinds"><legend>What kind of help?</legend>${kinds.map(([name,i,desc])=>`<button type="button" data-kind="${name}" aria-pressed="${state.kind===name}">${icon(i)}<strong>${name}</strong><small>${desc}</small></button>`).join('')}</fieldset>${field('What do you need?','task','text','required maxlength="100"','For example, pick up a parcel')}`:`<label class="tn-field">Service<select name="service" required><option value="">Choose a service</option>${services.map(([name])=>`<option ${state.service===name?'selected':''}>${name}</option>`).join('')}</select></label>`}${notes('Details '+(nearby?'(optional)':'(optional)'),'Add anything that would help the provider')}${scheduled?`<div class="tn-field-row">${field('Date','date','date',`required min="${today()}"`)}${field('Time','time','time','required')}</div>`:''}${nearby?`<div class="tn-field-row">${field('Your offer (₹)','offer','number','required min="49" max="100000" step="1"','149')}<label class="tn-field">How long will it take?<select name="duration">${['15 min','30 min','1 hour','2 hours'].map(x=>`<option ${state.draft.duration===x||(!state.draft.duration&&x==='30 min')?'selected':''}>${x}</option>`).join('')}</select></label></div><label class="tn-check"><input type="checkbox" name="purchase" ${state.draft.purchase?'checked':''}> The helper needs to buy something for me</label><div data-purchase-field ${state.draft.purchase?'':'hidden'}>${field('Maximum purchase cost (₹)','cost','number','min="1" max="100000" step="1"','Amount')}</div>`:''}${field('Neighborhood','area','text','required maxlength="80"','Enter your area')}${state.draft.area?'':`<span hidden></span>`}<button type="submit" class="tn-button">Save preview request ${icon('arrow')}</button><p class="tn-disclaimer">This preview saves a request for this session. No booking or payment is sent.</p></form></div>`;
  };
  const requests = () => `<div class="tn-list-view"><h3>Your requests</h3><p>Requests saved in this preview session appear here.</p>${state.requests.length?state.requests.map((r,i)=>`<button class="tn-request" data-request="${i}"><span><strong>${escape(r.title)}</strong><small>${escape(r.area)} · ${escape(r.mode)}</small></span><b>${escape(r.status)}</b>${icon('arrow')}</button>`).join(''):`<div class="tn-empty">${icon('requests')}<strong>No requests yet</strong><span>Book a visit or ask for nearby help to get started.</span>${button('Browse services','home')}</div>`}</div>`;
  const detail = () => {const r=state.requests[state.selected];if(!r)return requests();return `<div class="tn-list-view">${back()}<h3>${escape(r.title)}</h3><p>Preview request · ${escape(r.status)}</p><dl class="tn-details"><dt>Visit type</dt><dd>${escape(r.mode)}</dd><dt>Neighborhood</dt><dd>${escape(r.area)}</dd>${r.when?`<dt>Time</dt><dd>${escape(r.when)}</dd>`:''}${r.offer?`<dt>Offer</dt><dd>₹${escape(r.offer)}</dd>`:''}${r.notes?`<dt>Details</dt><dd>${escape(r.notes)}</dd>`:''}</dl>${r.status!=='Cancelled'?button('Cancel preview request','cancel','tn-secondary'):''}</div>`;};
  const account = () => `<div class="tn-form-view"><h3>Account</h3><p>Save your preferences for this preview session.</p><form data-tn-form="profile"><label class="tn-field">Display name<input name="name" maxlength="60" value="${escape(state.profile.name)}" placeholder="Your name"></label><label class="tn-field">Neighborhood<input name="area" maxlength="80" value="${escape(state.profile.area)}" placeholder="Your area"></label><button class="tn-button" type="submit">Save preferences ${icon('check')}</button></form></div>`;
  function render(focus=false) {
    const content=state.view==='detail'?detail():state.view==='form'||state.view==='nearby'?form():state.tab==='Requests'?requests():state.tab==='Account'?account():home();
    root.innerHTML=`<div class="tn-top"><div class="tn-brand">${icon('home')}<strong>TendNest</strong></div><div class="tn-top-actions"><button type="button" class="tn-location" data-action="location">${icon('pin')}<span>${escape(state.profile.area || 'Set location')}</span></button><span class="tn-preview">Interactive preview</span></div></div><div class="tn-layout">${nav()}<div class="tn-content">${content}</div></div><div class="tn-live" role="status" aria-live="polite"></div>`;
    if(state.view==='form'&&state.mode==='instant'){
      const area=root.querySelector('[name="area"]')?.closest('.tn-field');
      if(area)area.insertAdjacentHTML('beforebegin',field('Your offer (₹)','offer','number','required min="169" max="100000" step="1"','169'));
    }
    const cost=root.querySelector('[name="cost"]');if(cost)cost.required=!!state.draft.purchase;
    const offer=root.querySelector('[name="offer"]');if(offer&&!offer.value)offer.value=state.mode==='instant'?'169':'149';
    if(state.view==='detail'){
      const r=state.requests[state.selected], list=root.querySelector('.tn-details');
      if(r&&list)for(const [label,value] of [['Duration',r.duration],['Maximum purchase cost',r.cost?'₹'+r.cost:'']]){
        if(value){const term=document.createElement('dt'),description=document.createElement('dd');term.textContent=label;description.textContent=value;list.append(term,description);}
      }
    }
    if(state.view==='detail'){const panel=root.querySelector('.tn-list-view');if(panel)panel.insertAdjacentHTML('beforeend',button('Remove from preview','remove','tn-secondary'));}
    if (focus) {root.querySelector('.tn-content').scrollTop=0;const h=root.querySelector('.tn-content h3');if(h){h.tabIndex=-1;h.focus({preventScroll:true});}}
  }
  function go(tab) {state.tab=tab;state.view=tab==='Nearby'?'nearby':'home';state.mode='';state.draft={area:state.profile.area};render(true);}
  function capture() {const form=root.querySelector('[data-tn-form="request"]');if(!form)return;const data=Object.fromEntries(new FormData(form));state.draft={...state.draft,...data,purchase:!!form.elements.purchase?.checked};if(data.service)state.service=data.service;}
  root.addEventListener('click', e => {
    const b=e.target.closest('button');if(!b||!root.contains(b))return;
    if(b.dataset.tab){go(b.dataset.tab);return;}
    if(b.dataset.kind){capture();state.kind=b.dataset.kind;render();return;}
    if(b.dataset.service){state.tab='Home';state.view='form';state.mode='schedule';state.service=b.dataset.service;state.draft={area:state.profile.area};render(true);return;}
    if(b.dataset.request!==undefined){state.selected=Number(b.dataset.request);state.view='detail';render(true);return;}
    switch(b.dataset.action){
      case 'home': go('Home');break;
      case 'location': go('Account');root.querySelector('[name="area"]')?.focus();break;
      case 'back': if(state.view==='detail'){go('Requests');}else{go('Home');}break;
      case 'schedule':case 'instant': state.tab='Home';state.view='form';state.mode=b.dataset.action;state.service='';state.draft={area:state.profile.area};render(true);break;
      case 'cancel': if(state.requests[state.selected]){state.requests[state.selected].status='Cancelled';save();render(true);}break;
      case 'remove': state.requests.splice(state.selected,1);save();go('Requests');break;
    }
  });
  root.addEventListener('change',e=>{if(e.target.name==='purchase'){const holder=root.querySelector('[data-purchase-field]');holder.hidden=!e.target.checked;const cost=holder.querySelector('input');cost.required=e.target.checked;}});
  root.addEventListener('submit',e=>{
    const form=e.target.closest('[data-tn-form]');if(!form)return;e.preventDefault();if(!form.reportValidity())return;
    const data=Object.fromEntries(new FormData(form));
    if(form.dataset.tnForm==='profile'){state.profile={name:data.name,area:data.area};save();render();root.querySelector('.tn-live').textContent='Preferences saved for this session.';return;}
    const near=state.view==='nearby';
    state.requests.unshift({title:near?data.task:data.service,mode:near?`Nearby · ${state.kind}`:state.mode==='schedule'?'Scheduled visit':'Instant visit',area:data.area,notes:data.notes,offer:data.offer||'',duration:near?data.duration:'',cost:near&&data.purchase?data.cost:'',when:data.date?`${data.date} ${data.time}`:'',status:'Saved'});save();go('Requests');root.querySelector('.tn-live').textContent='Preview request saved.';
  });
  render();
})();
