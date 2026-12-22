const kinds=['website','webapp','mobile','ai','chat','automation','software','design','api'];
const details=[
 ['A fast, responsive online presence built around your brand and your customers’ next steps.',['Business websites','Online stores','Content platforms']],
 ['Purpose-built browser applications that give your users a clear view of their work.',['Dashboards','Customer portals','SaaS platforms']],
 ['Mobile experiences designed for everyday use across Android and iOS.',['Service marketplaces','Companion apps','Mobile workflows']],
 ['Practical AI features that help people search, understand and work with information.',['Smart search','Document workflows','AI assistants']],
 ['Conversational tools for routine questions, with a clear path to human support.',['Support bots','Knowledge assistants','Human handoff']],
 ['Connected workflows that reduce repetitive tasks and keep teams informed.',['Approvals','Notifications','Data sync']],
 ['Software shaped around your operations, from early discovery through testing.',['Internal tools','Inventory systems','Business platforms']],
 ['Research-led interfaces that make complex tasks feel straightforward.',['Prototypes','Design systems','Usability reviews']],
 ['Reliable connections between the tools and data your business already uses.',['API development','System integrations','Data pipelines']]
];
module.exports=function serviceExplorer({services,serviceArt,eyebrow,esc}){
 const tabs=services.map(([name],i)=>'<a class="sx-tab" id="service-tab-'+i+'" href="#service-'+i+'"><span class="sx-tab-number">'+String(i+1).padStart(2,'0')+'</span><span>'+esc(name)+'</span><span class="sx-tab-arrow" aria-hidden="true">↗</span></a>').join('');
 const panels=services.map(([name,summary,examples,audience],i)=>{
  const [description,tags]=details[i];
  return '<article class="sx-panel" id="service-'+i+'" aria-labelledby="service-title-'+i+'">'+
   '<div class="sx-stage sx-tone-'+(i%3)+'"><div class="sx-stage-grid" aria-hidden="true"></div>'+
   '<div class="sx-stage-label" aria-hidden="true"><span>3D VIEW</span><span> / </span><span>'+String(i+1).padStart(2,'0')+'</span></div>'+
   '<div class="sx-model">'+serviceArt(kinds[i],i,true)+'</div><span class="sx-drag-hint" aria-hidden="true">Drag to rotate</span>'+
   '<button class="sx-rotate" type="button" aria-pressed="false" aria-label="Rotate illustration"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 9a8 8 0 1 0 0 6M20 4v5h-5"/></svg><span>Rotate view</span></button></div>'+
   '<div class="sx-panel-copy"><div class="sx-title-row"><div><p class="sx-kicker">SERVICE '+String(i+1).padStart(2,'0')+' / 09</p><h2 id="service-title-'+i+'">'+esc(name)+'</h2></div></div>'+
   '<p class="sx-description">'+esc(description)+'</p><div class="sx-tags" aria-label="Typical projects">'+tags.map(t=>'<span>'+esc(t)+'</span>').join('')+'</div>'+
   '<div class="sx-panel-footer"><a class="button primary" href="/contact?service='+encodeURIComponent(name)+'">Discuss this service <span aria-hidden="true">↗</span></a>'+
   '<div class="sx-pager" aria-label="Browse services"><button type="button" class="sx-prev" aria-label="Previous service">←</button><button type="button" class="sx-next" aria-label="Next service">→</button></div></div></div></article>';
 }).join('');
 return '<section class="wrap sx-intro">'+eyebrow('OUR SERVICES')+'<h1>Explore our <em>services.</em></h1><p>From the first interface to connected business systems, explore how we can help build your next product.</p></section>'+
  '<section class="wrap service-explorer" aria-label="Service explorer"><aside class="sx-sidebar"><div class="sx-sidebar-heading"><span>Service index</span><span>09</span></div><nav class="sx-tabs" aria-label="Explore services">'+tabs+'</nav>'+
  '<label class="sx-select-label">Choose a service<select class="sx-select">'+services.map(([name],i)=>'<option value="'+i+'">'+String(i+1).padStart(2,'0')+' — '+esc(name)+'</option>').join('')+'</select></label></aside><div class="sx-panels">'+panels+'</div></section>'+
  '<section class="wrap sx-end"><div><h2>Have a project in mind?</h2><p>Tell us what you’re working on and we’ll find the right approach.</p></div><a class="button secondary" href="/contact">Contact us <span aria-hidden="true">↗</span></a></section>';
};
