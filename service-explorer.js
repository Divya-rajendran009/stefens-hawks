const photos=[
 ['service-website','Web design displayed on a desktop monitor'],
 ['service-webapp','Programming code and a web application on a computer screen'],
 ['service-mobile','A person testing a phone and wearable at a desk'],
 ['service-ai','A person working with AI software on a laptop'],
 ['service-support','Customer support staff wearing headsets at laptops'],
 ['service-automation','Colleagues reviewing data and charts on laptops'],
 ['software','Developer working across multiple computer monitors'],
 ['design','Designer sketching a mobile interface on paper'],
 ['service-network','Network cables connected to a server rack']
];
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
module.exports=function serviceExplorer({services,eyebrow,esc}){
 const number=i=>String(i+1).padStart(2,'0');
 const tabs=services.map(([name],i)=>'<a class="sx-tab" id="service-tab-'+i+'" href="#service-'+i+'"><span class="sx-tab-number">'+number(i)+'</span><span>'+esc(name)+'</span><span class="sx-tab-arrow" aria-hidden="true">↗</span></a>').join('');
 const options=services.map(([name],i)=>'<a class="sx-option" href="#service-'+i+'" data-index="'+i+'"><span class="sx-tab-number">'+number(i)+'</span><span>'+esc(name)+'</span><span class="sx-option-check" aria-hidden="true">✓</span></a>').join('');
 const panels=services.map(([name],i)=>{
  const [description,tags]=details[i], [photo,alt]=photos[i];
  return '<article class="sx-panel" id="service-'+i+'" aria-labelledby="service-title-'+i+'">'+
   '<div class="sx-photo sx-photo-'+i+'"><img src="/photo-'+photo+'.webp" alt="'+esc(alt)+'" width="1100" height="700" loading="'+(i?'lazy':'eager')+'" decoding="async"></div>'+
   '<div class="sx-panel-copy"><p class="sx-kicker">SERVICE '+number(i)+' / 09</p><h2 id="service-title-'+i+'">'+esc(name)+'</h2>'+
   '<p class="sx-description">'+esc(description)+'</p><div class="sx-tags" aria-label="Typical projects">'+tags.map(t=>'<span>'+esc(t)+'</span>').join('')+'</div>'+
   '<div class="sx-panel-footer"><a class="button primary" href="/contact?service='+encodeURIComponent(name)+'">Discuss this service <span aria-hidden="true">↗</span></a>'+
   '<div class="sx-pager" aria-label="Browse services"><button type="button" class="sx-prev" aria-label="Previous service">←</button><button type="button" class="sx-next" aria-label="Next service">→</button></div></div></div></article>';
 }).join('');
 return '<section class="wrap sx-intro">'+eyebrow('OUR SERVICES')+'<h1>Explore our <em>services.</em></h1><p>From the first interface to connected business systems, explore how we can help build your next product.</p></section>'+
  '<section class="wrap service-explorer" aria-label="Service explorer"><aside class="sx-sidebar"><div class="sx-sidebar-heading"><span>Service index</span><span>09</span></div><nav class="sx-tabs" aria-label="Explore services">'+tabs+'</nav>'+
  '<div class="sx-mobile-picker"><div class="sx-picker-label">Choose a service</div><details class="sx-picker"><summary><span class="sx-current-number">01</span><span class="sx-current-name">'+esc(services[0][0])+'</span><svg viewBox="0 0 24 24" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg></summary><nav class="sx-options" aria-label="Choose a service">'+options+'</nav></details></div></aside><div class="sx-panels">'+panels+'</div></section>'+
  '<section class="wrap sx-end"><div><h2>Have a project in mind?</h2><p>Tell us what you’re working on and we’ll find the right approach.</p></div><a class="button secondary" href="/contact">Contact us <span aria-hidden="true">↗</span></a></section>';
};
