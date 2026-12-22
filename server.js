const http=require('node:http'), fs=require('node:fs'), path=require('node:path');
const root=__dirname, pub=path.join(root,'public');
const mail=require('./enquiry-mail'), {createOutbox}=require('./enquiry-outbox');
mail.loadMailEnvironment(root);
const outbox=createOutbox(process.env.ENQUIRY_DIR||path.join(root,'private-data'),mail);
outbox.start();
const services=[
['Website Development','Digital storefronts and brand experiences built for speed, clarity and conversion.','A responsive marketing site, content platform or commerce experience.','Brands and teams establishing their online presence.','web'],
['Web Application Development','Connected web tools that make complex work feel simple.','Customer portals, dashboards and subscription platforms.','Operations teams and software startups.','app'],
['Mobile Application Development','Mobile experiences designed for the way people use their phones.','Android and iOS apps, service marketplaces and companion apps.','Businesses bringing a service to mobile.','app'],
['AI Development','Intelligent features that help people find, understand and act on information.','Knowledge assistants, document workflows and intelligent search.','Teams with information-heavy workflows.','ai'],
['AI Agents & Chatbots','Conversational tools that handle routine questions and guided tasks.','Support assistants and human-reviewed agent workflows.','Customer service and internal support teams.','ai'],
['Business Automation','Connected workflows that reduce repetitive manual work.','Approval flows, notifications and data synchronization.','Teams coordinating recurring operations.','flow'],
['Custom Software','Purpose-built systems shaped around your processes.','Internal tools, inventory systems and operational platforms.','Businesses with specialized requirements.','flow'],
['UI/UX Design','Research-led interfaces that make digital products easier to use.','Product discovery, prototypes and design systems.','Teams launching or improving a digital product.','design'],
['API & Integrations','Reliable connections between the tools your business uses.','Backend APIs, third-party integrations and data pipelines.','Teams managing connected systems.','web']];
const cats=[['Home cleaning','⌂'],['Plumbing','◈'],['Electrical','ϟ'],['Mechanic','⚙'],['Appliance repair','▣'],['Home maintenance','◇']];
const links=[['Home','/'],['Services','/services'],['Products','/products'],['About','/about'],['Team','/team'],['Contact','/contact']];
function asset(name){let v='0';try{const st=fs.statSync(path.join(pub,name));v=st.size.toString(36)+Math.floor(st.mtimeMs).toString(36)}catch{}return '/'+name+'?v='+v}
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const mark='<img class="mark" src="/mark.png" alt="">';
const brand='<a class="brand" href="/" aria-label="Stefens and Hawks home">'+mark+'<span>STEFENS <i>&</i> HAWKS</span></a>';
const arrow='<span aria-hidden="true">↗</span>';
const btn=(label,url,cls='primary')=>'<a class="button '+cls+'" href="'+url+'">'+label+' '+arrow+'</a>';
const eyebrow=s=>'<div class="eyebrow"><b></b>'+s+'</div>';
const art='<div class="art logo-illustration"><canvas id="knot" aria-label="Animated three-dimensional Stefens & Hawks monogram"></canvas></div>';
const appShell='<div class="tn-app" data-tendnest-app><noscript>Enable JavaScript to use the TendNest interactive preview.</noscript></div>';
function appExperience(full=false){return '<section class="'+(full?'tn-app-section':'section wrap tn-app-section')+'" id="app">'+(full?'':'<div class="section-heading">'+eyebrow('TENDNEST EXPERIENCE')+'<h2>Try TendNest.</h2><p>Explore the app, choose a service and save a preview request.</p><a class="tn-app-link" href="/products/tendnest/app">Open full app ↗</a></div>')+appShell+'</section>'}
function tendAppPage(){return '<div class="wrap tn-full-page"><h1 class="sr-only">TendNest app preview</h1><a class="tn-app-link" href="/products/tendnest">← Back to TendNest</a>'+appExperience(true)+'</div>'}
const product='<div class="product-visual"><div class="orbit o1"></div><div class="orbit o2"></div><div class="screen-stage"><a class="screen-device screen-nearby" href="/tendnest-nearby.webp" data-screen="Help nearby" aria-label="View TendNest Help nearby screen"><img src="/tendnest-nearby.webp" alt="TendNest Help nearby screen showing task types and offers" width="377" height="805"></a><a class="screen-device screen-home" href="/tendnest-home.webp" data-screen="Home" aria-label="View TendNest home screen"><img src="/tendnest-home.webp" alt="TendNest home screen showing scheduled and instant help" width="396" height="806"></a></div><span class="screen-caption">TENDNEST / APP SCREENS</span></div>';
const iconPaths={
 web:'<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 9h18M7 7h1m2 0h1"/>',
 app:'<rect x="7" y="2" width="10" height="20" rx="2"/><path d="M10 18h4"/>',
 ai:'<path d="m12 2 2.4 7.6L22 12l-7.6 2.4L12 22l-2.4-7.6L2 12l7.6-2.4z"/>',
 flow:'<path d="M3 7h15l-3-3m3 3-3 3M21 17H6l3-3m-3 3 3 3"/>',
 code:'<path d="m8 6-6 6 6 6m8-12 6 6-6 6m-3-15-2 18"/>',
 design:'<path d="m12 2 9 10-9 10-9-10zM3 12h18M12 2v20"/>'
};
const icon=k=>'<svg class="line-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+iconPaths[k]+'</svg>';
const photo=(name,alt,cls='',eager=false)=>'<div class="photo-frame '+cls+'"><img src="/photo-'+name+'.webp" alt="'+esc(alt)+'" width="1100" height="700" '+(eager?'fetchpriority="high"':'loading="lazy"')+' decoding="async"></div>';
const servicePhotos=[['website','Developer working on a website at a laptop'],['applications','Hand interacting with a mobile device'],['ai','Server infrastructure in a data center'],['automation','Hands working with business charts on a laptop'],['software','Developer at a multi-monitor workstation'],['design','Designer sketching a mobile interface on paper']];
const categoryPhotos=[['cleaning','Person cleaning a kitchen counter'],['plumbing','Plumber working on pipe fittings'],['electrical','Electrician working on a switchboard'],['mechanic','Mechanic working beneath a car hood'],['appliance','Technician repairing a home appliance'],['maintenance','Handyman installing a window frame']];
const processPhotos=[['discover','Team discussing ideas at a meeting'],['process-design','Designer working with a stylus on a digital tablet'],['build','Close-up of electronic components'],['launch','Rocket launching at night']];
const serviceCards=()=>[0,1,3,5,6,7].map((n,i)=>'<a class="service-card" href="/services#service-'+n+'">'+photo(...servicePhotos[i],'card-photo')+'<h3>'+['Website Development','Application Development','AI Development','Business Automation','Custom Software','UI/UX Design'][i]+'</h3><p>'+services[n][1]+'</p><span class="learn">Learn more ↗</span></a>').join('');
const processSteps=[['Discover','Understand the business, problem and objectives.'],['Design','Create the experience and technical direction.'],['Build','Develop, test and refine the solution.'],['Launch','Deploy, support and continuously improve.']];
const steps=(arr)=>'<div class="steps">'+arr.map((x,i)=>'<div>'+(x[0]===['Discover','Design','Build','Launch'][i]?photo(...processPhotos[i],'step-photo'):'')+'<span>0'+(i+1)+'</span><h3>'+x[0]+'</h3><p>'+x[1]+'</p></div>').join('')+'</div>';
const cta='<section class="cta wrap">'+eyebrow('START A PROJECT')+'<h2>Have an idea? Let’s make it real.</h2><p>Whether you’re starting from scratch or improving an existing business, we’re ready to help you build something meaningful.</p>'+btn('Start a Conversation','/contact')+'</section>';
const P=require('./products')({btn,eyebrow,photo,intro,cta,steps,tendVisual:product,tendCats:cats.map(c=>c[0])});
const L=require('./legal')({esc,intro,contactEmail});
const R=require('./reviews')({root,esc});
const CS=require('./case-studies')({btn,eyebrow,esc,visuals:P.visuals});
const DEMO=require('./erp-demo')({esc,eyebrow,intro});
function home(){return '<section class="hero wrap"><div class="hero-copy">'+eyebrow('TECHNOLOGY & DIGITAL PRODUCTS')+'<h1>Building what’s<br><em>next.</em></h1><p>We design and develop intelligent digital products, powerful applications and AI-driven solutions that help businesses grow.</p><div class="actions">'+btn('Start a Project','/contact')+btn('Explore Our Work','/products','secondary')+'</div></div>'+art+'</section><div class="capline"><div class="wrap"><span>OUR EXPERTISE</span><div>Web & Applications <i>✳</i> AI & Automation <i>✳</i> Product Design</div></div></div><section class="section wrap" id="capabilities"><div class="section-heading">'+eyebrow('WHAT WE DO')+'<h2>Technology that moves<br>your business forward.</h2></div><div class="cards home-cards">'+serviceCards()+'</div></section>'+P.homeProducts()+R.homeSection(eyebrow)+'<section class="section wrap">'+eyebrow('WHY STEFENS & HAWKS')+'<h2>Small ideas. Big possibilities.</h2><div class="values">'+[['Product-first thinking','We start from the problem and the people, not the technology.'],['Modern technology','Proven, current tools that are easy to maintain and grow.'],['AI-driven innovation','AI where it genuinely saves time, with people kept in the loop.'],['Custom-built solutions','Software shaped around how your business already works.'],['Scalable architecture','Foundations that grow from the first user to the thousandth.'],['User-focused experiences','Clear, fast interfaces that work on any phone.']].map((x,i)=>'<div><span>0'+(i+1)+'</span>'+x[0]+'<p>'+x[1]+'</p></div>').join('')+'</div></section><section class="section wrap">'+eyebrow('OUR PROCESS')+'<h2>From idea to launch.</h2>'+steps(processSteps)+'</section>'+cta}
function intro(k,h,p){return '<section class="page-intro wrap">'+eyebrow(k)+'<h1>'+h+'</h1><p>'+p+'</p></section>'}
function servicePage(){return intro('OUR CAPABILITIES','Technology, built around you.','Explore the ways we turn business challenges into useful digital products.')+'<div class="wrap photo-strip">'+photo('services-workspace','Computer workspace with development tools','',true)+photo('services-collaboration','Colleagues discussing notes on a whiteboard')+'</div><section class="wrap service-list">'+services.map((s,i)=>'<article id="service-'+i+'"><div class="symbol">'+icon(['web','app','app','ai','ai','flow','code','design','web'][i])+'</div><div><small>0'+(i+1)+' / '+s[4].toUpperCase()+'</small><h2>'+s[0]+'</h2><p>'+s[1]+'</p><p><strong>What we can build</strong> · '+s[2]+'</p><p><strong>Who it helps</strong> · '+s[3]+'</p>'+btn('Discuss a project','/contact?service='+encodeURIComponent(s[0]),'secondary')+'</div></article>').join('')+'</section>'+cta}
function products(){return P.productsPage()}
function tend(){return '<div class="tend-page">'+ '<section class="hero wrap"><div class="hero-copy">'+eyebrow('A STEFENS & HAWKS PRODUCT')+'<h1>Everyday help.<br><em>One simple app.</em></h1><p>From home cleaning and plumbing to electrical repairs and mechanic services, TendNest makes everyday assistance easier to find.</p><div class="actions">'+btn('Try TendNest','#app')+btn('Explore services','#categories','secondary')+'</div></div>'+'</section>'+appExperience()+'<section class="section wrap" id="categories">'+eyebrow('SERVICE CATEGORIES')+'<h2>One place for everyday help.</h2><div class="cards">'+cats.map((c,i)=>'<div class="service-card category-photo-card">'+photo(...categoryPhotos[i],'card-photo')+'<h3>'+c[0]+'</h3></div>').join('')+'</div><p>Also envisioned for laundry, ironing, dishwashing, painting, pest control and home shifting assistance.</p></section><section class="section wrap" id="how">'+eyebrow('HOW IT WORKS')+'<h2>A simpler service journey.</h2><p>Our planned experience guides customers through four steps.</p>'+steps([['Open TendNest','Start in the app.'],['Choose a service','Find the category you need.'],['Share details','Select a convenient time and provide the details.'],['Connect','Connect with a service provider to get the job done.']])+'</section><section class="section wrap">'+eyebrow('THE EXPERIENCE')+'<h2>Designed for everyday life.</h2><div class="values"><div>01 &nbsp; Clear service categories</div><div>02 &nbsp; Simple discovery</div><div>03 &nbsp; Guided requests</div><div>04 &nbsp; Connected assistance</div></div><p>App screens illustrate the product vision. Availability and service workflows depend on the final release.</p><p class="case-link"><a href="/case-studies/tendnest">Read the TendNest case study →</a></p></section>'+cta+'</div>'}
function about(){return intro('ABOUT US','We believe technology should solve real problems.','Stefens & Hawks brings engineering, design and AI together to create useful digital experiences.')+'<div class="wrap about-photo">'+photo('about-studio','Sunlit workspace with a computer on a desk','',true)+'</div><section class="section wrap"><div class="values">'+[['Our vision','A future where thoughtful technology makes everyday work and life simpler.'],['Our mission','Build digital products and intelligent systems that help businesses move forward.'],['Our beliefs','Useful products begin with a clear understanding of people and their needs.'],['Our approach','We discover, design, build and refine with a product-first mindset.'],['Innovation','We explore modern tools and AI where they can solve meaningful problems.'],['Our philosophy','Think beyond technology. Build solutions that matter.']].map(x=>'<div><h3>'+x[0]+'</h3><p>'+x[1]+'</p></div>').join('')+'</div></section>'+cta}
function team(){
 const members=[['Divya Rajendran','team-divya.jpeg','https://www.linkedin.com/in/divya-rajendran-145b76346','divya.rajendranps@gmail.com'],['Smirthika Dharmalingam','team-smirthika.jpeg','https://www.linkedin.com/in/smirthika-dharmalingam','smirthidharmaiit@gmail.com']];
 return '<section class="page-intro wrap team-intro">'+eyebrow('OUR TEAM')+'<h1>Meet the people behind Stefens & Hawks.</h1><p>Get to know our team and connect with us.</p></section><section class="wrap team-grid" aria-label="Team members">'+members.map(([name,image,linkedin,email])=>'<article class="team-card"><div class="team-portrait"><img src="/'+image+'" alt="Portrait of '+esc(name)+'" width="900" height="1000" loading="lazy" decoding="async"></div><div class="team-card-copy"><span class="team-index">Founder</span><h2>'+esc(name)+'</h2><a class="team-social" href="'+linkedin+'" target="_blank" rel="noopener noreferrer" aria-label="'+esc(name)+' on LinkedIn (opens in a new tab)">LinkedIn '+arrow+'</a> <a class="team-social" href="mailto:'+esc(email)+'">Email '+arrow+'</a></div></article>').join('')+'</section>'+cta;
}
const reviewProjects=['Website','Web application','Mobile app','AI or automation','TendNest','Pandiyan Stores','College ERP','Other'];
function reviewPage(){return intro('CUSTOMER REVIEWS','Share your experience.','Worked with Stefens & Hawks? Tell other people what it was like. We read every review before it appears on the site.')+'<section class="wrap form-wrap"><form id="review-form" class="api-form" data-endpoint="/api/review" data-sending="Sending your review…" data-done="Thank you! Your review has been sent. We will publish it after a quick check."><div class="form-grid"><label>Your name<input name="name" required maxlength="80" autocomplete="name"></label><label>Email address <small>(not published)</small><input name="email" type="email" required maxlength="254" autocomplete="email"></label><label>Your role <small>(optional)</small><input name="role" maxlength="80" placeholder="e.g. Founder, Principal"></label><label>Company or organisation <small>(optional)</small><input name="company" maxlength="120" autocomplete="organization"></label><label>What did we build for you?<select name="project" required><option value="">Select one</option>'+reviewProjects.map(x=>'<option>'+esc(x)+'</option>').join('')+'</select></label><fieldset class="rating-input"><legend>Your rating</legend><div>'+[5,4,3,2,1].map(n=>'<input type="radio" name="rating" id="rating-'+n+'" value="'+n+'"'+(n===5?' required':'')+'><label for="rating-'+n+'" title="'+n+' out of 5"><span class="sr-only">'+n+' out of 5 stars</span>★</label>').join('')+'</div></fieldset><label class="full">Your review<textarea name="quote" required minlength="20" maxlength="600" rows="5" placeholder="What did we do for you, and how did it go?"></textarea></label><label class="full check"><input type="checkbox" name="consent" value="yes" required> I agree that Stefens &amp; Hawks may show my name, role, company and this review on its website.</label><label class="trap" aria-hidden="true">Website<input name="website" tabindex="-1" autocomplete="off"></label></div><button class="button primary" type="submit">Send review <span aria-hidden="true">↗</span></button><p id="form-status" role="status" aria-live="polite"></p></form></section>'}
function contact(){return intro('PROJECT ENQUIRIES','Let’s talk about what you want to build.','Tell us a little about your project and the outcome you have in mind.')+'<section class="wrap form-wrap"><form id="enquiry"><div class="form-grid"><label>Full name<input name="name" required maxlength="120" autocomplete="name"></label><label>Email address<input name="email" type="email" required maxlength="254" autocomplete="email"></label><label>Company name <small>(optional)</small><input name="company" maxlength="160" autocomplete="organization"></label><label>Service required<select name="service" required><option value="">Select a service</option>'+enquiryServices.map(x=>'<option>'+esc(x)+'</option>').join('')+'</select></label>'+optionalSelect('Project budget','budget',enquiryBudgets)+optionalSelect('Timeline','timeline',enquiryTimelines)+'<label class="full">Project description<textarea name="description" required minlength="20" maxlength="5000" rows="6" placeholder="Tell us about your goals, users and requirements."></textarea></label></div><label class="trap" aria-hidden="true">Website<input name="website" tabindex="-1" autocomplete="off"></label><button class="button primary" type="submit">Send enquiry ↗</button><p id="form-status" role="status" aria-live="polite"></p></form>'+contactAlternatives()+'</section>'}
const enquiryServices=['Website Development','Web Application','Mobile Application','AI Development','AI Automation','Custom Software','UI/UX Design','Online Store / E-commerce','College ERP','Other'];
const enquiryBudgets=['Under ₹50,000','₹50,000 – ₹2 lakh','₹2 lakh – ₹5 lakh','₹5 lakh – ₹15 lakh','Above ₹15 lakh','Not sure yet'];
const enquiryTimelines=['As soon as possible','Within 1 month','1–3 months','3–6 months','Flexible'];
function optionalSelect(label,name,opts){return '<label>'+label+' <small>(optional)</small><select name="'+name+'"><option value="">Select</option>'+opts.map(x=>'<option>'+esc(x)+'</option>').join('')+'</select></label>'}
function contactAlternatives(){const e=contactEmail(),w=whatsappLink(),b=bookingUrl();return '<div class="contact-alt"><strong>Prefer to talk?</strong><p>Email <a href="mailto:'+esc(e)+'">'+esc(e)+'</a>'+(w?' or <a href="'+esc(w)+'" rel="noopener noreferrer">message us on WhatsApp</a>':'')+'. We usually reply within one working day.</p>'+(b?btn('Book a call',esc(b),'secondary'):'')+'</div>'}
function contactEmail(){const e=process.env.CONTACT_EMAIL||'';return /^[^\s@<>"]+@[^\s@<>"]+\.[^\s@<>"]+$/.test(e)?e:'stefenshawks@gmail.com'}
function whatsappLink(){const n=String(process.env.WHATSAPP_NUMBER||'').replace(/[^0-9]/g,'');return n.length>=10&&n.length<=15?'https://wa.me/'+n+'?text='+encodeURIComponent('Hi Stefens & Hawks, I would like to discuss a project.'):''}
function bookingUrl(){const u=process.env.BOOKING_URL||'';return /^https:\/\/[^\s"<>]+$/.test(u)?u:''}
function socialUrl(){const u=process.env.SOCIAL_URL||'';return /^https:\/\/[^\s"<>]+$/.test(u)?u:''}
function configuredLinks(){
 const email=contactEmail(), social=socialUrl(), wa=whatsappLink();
 let links='<a href="mailto:'+esc(email)+'">'+esc(email)+'</a>';
 if(wa)links+='<a href="'+esc(wa)+'" rel="noopener noreferrer">WhatsApp</a>';
 if(social)links+='<a href="'+esc(social)+'" rel="noopener noreferrer">Social profile</a>';
 return links;
}
function footer(){return '<footer><div class="wrap footer-grid"><div>'+brand+'<p>Digital products, intelligent applications and automation systems.</p></div><div><strong>Explore</strong>'+links.map(l=>'<a href="'+l[1]+'">'+l[0]+'</a>').join('')+'</div><div><strong>Products</strong><a href="/products/tendnest">TendNest</a><a href="/products/pandiyan-stores">Pandiyan Stores</a><a href="/products/college-erp">College ERP</a><a href="/case-studies">Case studies</a></div><div><strong>Contact</strong><a href="/contact">Project enquiries</a><a href="/review">Leave a review</a>'+configuredLinks()+'</div></div><div class="wrap foot-end">© '+new Date().getFullYear()+' Stefens & Hawks <div><a href="/privacy">Privacy Policy</a><a href="/terms">Terms</a></div></div></footer>'}
const pages={'/':['Home',home,'Stefens & Hawks designs and builds websites, web and mobile apps, AI tools and business automation that help businesses grow.'],'/services':['Services',servicePage,'Website, web app and mobile app development, AI agents and chatbots, business automation, custom software, UI/UX design and API integrations.'],'/products':['Products',products,'Products built by Stefens & Hawks, including TendNest, an app for everyday home services, repairs and maintenance.'],'/products/tendnest':['TendNest',tend,'TendNest brings home cleaning, plumbing, electrical, mechanic and appliance repair services together in one simple app. Try the interactive preview.'],'/products/tendnest/app':['TendNest App',tendAppPage,'Try the TendNest interactive preview: choose a service, schedule a visit or ask for help nearby.'],'/products/pandiyan-stores':['Pandiyan Stores',()=>P.pandiyanPage(),'Pandiyan Stores is an online supermarket and Android app for Theni, Tamil Nadu: groceries, fresh produce and daily essentials with cash on delivery and order tracking.'],'/products/college-erp/demo':['Book a College ERP Demo',()=>DEMO.page(),'Book an online demo of College ERP for your college: QR attendance, internal marks with CO-PO attainment, NAAC and NBA evidence, fees and WhatsApp parent alerts.'],
'/products/college-erp':['College ERP',()=>P.erpPage(),'A cloud ERP for Indian colleges: QR attendance, internal marks with automatic CO-PO attainment, fees and UPI payments, WhatsApp parent alerts and a principal dashboard.'],'/team':['Team',team,'Meet Divya Rajendran and Smirthika Dharmalingam, the founders of Stefens & Hawks, and connect with them on LinkedIn or by email.'],'/case-studies':['Case Studies',()=>CS.index(),'Case studies from Stefens & Hawks: how we designed and built TendNest, Pandiyan Stores and College ERP, from the problem to the technology and status.'],
'/case-studies/tendnest':['TendNest Case Study',()=>CS.page('tendnest'),'How we built TendNest, a home services and on-demand local help app with customer, helper and admin roles, live updates and safety built in.'],
'/case-studies/pandiyan-stores':['Pandiyan Stores Case Study',()=>CS.page('pandiyan-stores'),'How we built Pandiyan Stores, a mobile-first online supermarket for Theni with Tamil and English search, cash on delivery and a store-team workspace.'],
'/case-studies/college-erp':['College ERP Case Study',()=>CS.page('college-erp'),'How we are building College ERP for Indian colleges: QR attendance, CO-PO attainment for NAAC and NBA, fees, parent alerts and separate data for every college.'],
'/about':['About',about,'Stefens & Hawks brings engineering, design and AI together to build useful digital products. Learn about our vision, mission and approach.'],'/review':['Leave a Review',reviewPage,'Worked with Stefens & Hawks? Share a short review of your website, app or AI project. Every review is checked before it is published.','Leave a Review | Stefens & Hawks'],
'/contact':['Contact',contact,'Tell Stefens & Hawks about your website, app, AI or automation project and the outcome you have in mind.'],'/privacy':['Privacy Policy',()=>L.privacy(),'How Stefens & Hawks collects, uses and protects personal data shared through this website, and your rights under the DPDP Act.'],'/terms':['Terms',()=>L.terms(),'Terms for using the Stefens & Hawks website.']};
const seoTitles={
 '/products/college-erp/demo':'Book a College ERP Demo for Your College | Stefens & Hawks',
 '/case-studies':'Case Studies: Apps and Platforms We Built | Stefens & Hawks',
 '/case-studies/tendnest':'TendNest Case Study: Building a Home Services App | Stefens & Hawks',
 '/case-studies/pandiyan-stores':'Pandiyan Stores Case Study: Building an Online Grocery Store | Stefens & Hawks',
 '/case-studies/college-erp':'College ERP Case Study: Building a NAAC-Ready College ERP | Stefens & Hawks',
 '/':'Stefens & Hawks | Web, App & AI Development Company in India',
 '/services':'Web, Mobile App, AI & Automation Development Services | Stefens & Hawks',
 '/products':'Our Products: TendNest, Pandiyan Stores & College ERP | Stefens & Hawks',
 '/products/tendnest':'TendNest: Home Services App for Cleaning, Plumbing & Repairs | Stefens & Hawks',
 '/products/tendnest/app':'Try the TendNest App Preview | Stefens & Hawks',
 '/products/pandiyan-stores':'Pandiyan Stores: Online Grocery Delivery in Theni, Tamil Nadu | Stefens & Hawks',
 '/products/college-erp':'College ERP for Indian Colleges: Attendance, CO-PO & NAAC | Stefens & Hawks',
 '/about':'About Stefens & Hawks: Engineering, Design and AI',
 '/team':'Our Team: Founders of Stefens & Hawks',
 '/contact':'Contact Stefens & Hawks: Start Your Web, App or AI Project',
 '/privacy':'Privacy Policy | Stefens & Hawks',
 '/terms':'Terms and Conditions | Stefens & Hawks'};
for(const k of Object.keys(seoTitles))if(pages[k])pages[k][3]=seoTitles[k];
const crumbNames={'/products/college-erp/demo':'Book a demo','/case-studies':'Case Studies','/case-studies/tendnest':'TendNest','/case-studies/pandiyan-stores':'Pandiyan Stores','/case-studies/college-erp':'College ERP','/review':'Leave a Review','/services':'Services','/products':'Products','/products/tendnest':'TendNest','/products/tendnest/app':'TendNest App','/products/pandiyan-stores':'Pandiyan Stores','/products/college-erp':'College ERP','/about':'About','/team':'Team','/contact':'Contact','/privacy':'Privacy Policy','/terms':'Terms'};
function crumbTrail(url){if(url==='/'||!crumbNames[url])return [];const parts=url.split('/').filter(Boolean);const trail=[['Home','/']];let acc='';for(const p of parts){acc+='/'+p;if(crumbNames[acc])trail.push([crumbNames[acc],acc])}return trail}
function breadcrumbNav(url){const t=crumbTrail(url);if(t.length<3)return '';return '<nav class="breadcrumb wrap" aria-label="Breadcrumb"><ol>'+t.map(([n,u],i)=>i===t.length-1?'<li aria-current="page">'+esc(n)+'</li>':'<li><a href="'+u+'">'+esc(n)+'</a></li>').join('')+'</ol></nav>'}
const founders=[['Divya Rajendran','https://www.linkedin.com/in/divya-rajendran-145b76346','/team-divya.jpeg'],['Smirthika Dharmalingam','https://www.linkedin.com/in/smirthika-dharmalingam','/team-smirthika.jpeg']];
const productSchema={
 '/products/tendnest':{'@type':'WebApplication',name:'TendNest',applicationCategory:'LifestyleApplication',operatingSystem:'Web, Android, iOS',description:'An app that brings home cleaning, plumbing, electrical, mechanic, appliance repair and home maintenance services together in one place.'},
 '/products/pandiyan-stores':{'@type':'MobileApplication',name:'Pandiyan Stores',applicationCategory:'ShoppingApplication',operatingSystem:'Web, Android',description:'Online supermarket for Theni, Tamil Nadu: groceries, fresh produce and daily essentials with Tamil and English search, cash on delivery and order tracking.',areaServed:{'@type':'City',name:'Theni'}},
 '/products/college-erp':{'@type':'SoftwareApplication',name:'College ERP',applicationCategory:'EducationalApplication',operatingSystem:'Web, Android',description:'Cloud ERP for Indian colleges and universities: QR attendance with 75% shortage warnings, internal marks with automatic CO-PO attainment for NAAC and NBA, fees and UPI payments, WhatsApp parent alerts and a principal dashboard.',areaServed:{'@type':'Country',name:'India'}}
};
function structuredData(url,page){
 const base=siteBase(), org={'@type':'Organization','@id':base+'/#organization',name:'Stefens & Hawks',alternateName:'Stefens and Hawks',url:base+'/',logo:{'@type':'ImageObject',url:base+'/apple-touch-icon.png',width:180,height:180},image:base+'/og-image.png',description:'Stefens & Hawks designs and builds websites, web and mobile apps, AI tools and business automation.',email:contactEmail(),
  contactPoint:{'@type':'ContactPoint',contactType:'sales',email:contactEmail(),url:base+'/contact',availableLanguage:['English','Tamil']},
  founder:founders.map(([n,l])=>({'@type':'Person',name:n,sameAs:[l]})),...(socialUrl()?{sameAs:[socialUrl()]}:{})};
 const graph=[org,{'@type':'WebSite','@id':base+'/#website',url:base+'/',name:'Stefens & Hawks',publisher:{'@id':base+'/#organization'},inLanguage:'en-IN'}];
 if(page===notFoundPage)return graph;
 const pageType=url==='/about'?'AboutPage':url==='/contact'?'ContactPage':url==='/products'||url==='/services'?'CollectionPage':'WebPage';
 graph.push({'@type':pageType,'@id':base+url+'#webpage',url:base+url,name:page[3]||page[0],description:page[2],isPartOf:{'@id':base+'/#website'},about:{'@id':base+'/#organization'},inLanguage:'en-IN',primaryImageOfPage:base+'/og-image.png'});
 const t=crumbTrail(url);if(t.length>1)graph.push({'@type':'BreadcrumbList',itemListElement:t.map(([n,u],i)=>({'@type':'ListItem',position:i+1,name:n,item:base+u}))});
 if(productSchema[url])graph.push({...productSchema[url],url:base+url,image:base+'/og-image.png',publisher:{'@id':base+'/#organization'},author:{'@id':base+'/#organization'}});
 if(url==='/products')graph.push({'@type':'ItemList',name:'Stefens & Hawks products',itemListElement:Object.keys(productSchema).map((u,i)=>({'@type':'ListItem',position:i+1,url:base+u,name:productSchema[u].name}))});
 if(url==='/services')graph.push({'@type':'ItemList',name:'Stefens & Hawks services',itemListElement:services.map((sv,i)=>({'@type':'ListItem',position:i+1,item:{'@type':'Service',name:sv[0],description:sv[1],serviceType:sv[0],provider:{'@id':base+'/#organization'},areaServed:{'@type':'Country',name:'India'},url:base+'/services#service-'+i}}))});
 const csId=url.startsWith('/case-studies/')?url.slice(14):'';
 if(CS.byId[csId]){const c=CS.byId[csId];graph.push({'@type':'Article',headline:c.title,description:c.summary,url:base+url,mainEntityOfPage:base+url,image:base+'/og-image.png',inLanguage:'en-IN',author:{'@id':base+'/#organization'},publisher:{'@id':base+'/#organization'},about:{'@type':'SoftwareApplication',name:c.name,url:base+c.productUrl}})}
 if(url==='/case-studies')graph.push({'@type':'ItemList',name:'Stefens & Hawks case studies',itemListElement:CS.studies.map((c,i)=>({'@type':'ListItem',position:i+1,url:base+c.url,name:c.name+' case study'}))});
 if(url==='/team')graph.push(...founders.map(([n,l,img])=>({'@type':'Person',name:n,jobTitle:'Founder',image:base+img,sameAs:[l],worksFor:{'@id':base+'/#organization'}})));
 return graph;
}
const verificationTags=()=>{let t='';const g=process.env.GOOGLE_SITE_VERIFICATION||'',b=process.env.BING_SITE_VERIFICATION||'';if(/^[A-Za-z0-9_-]{10,100}$/.test(g))t+='<meta name="google-site-verification" content="'+g+'">';if(/^[A-Za-z0-9]{10,100}$/.test(b))t+='<meta name="msvalidate.01" content="'+b+'">';return t};
function notFound(){return '<section class="page-intro wrap not-found">'+eyebrow('ERROR 404')+'<h1>This page took a wrong turn.</h1><p>The page you’re looking for doesn’t exist or has moved. Try one of these instead.</p><div class="actions">'+btn('Back to home','/')+btn('Our services','/services','secondary')+btn('Contact us','/contact','secondary')+'</div></section>'}
const notFoundPage=['Page not found',notFound,'The page you are looking for could not be found.'];
const siteBase=()=>(process.env.SITE_URL||process.env.RENDER_EXTERNAL_URL||'http://localhost:'+(process.env.PORT||3000)).replace(/\/$/,'');
function head(title,desc,url,index=true,seo){const base=siteBase(), full=esc(seo||title+' | Stefens & Hawks');return '<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>'+full+'</title><meta name="description" content="'+esc(desc)+'">'+(index?'<link rel="canonical" href="'+esc(base+url)+'"><meta property="og:url" content="'+esc(base+url)+'">':'<meta name="robots" content="noindex">')+'<meta property="og:site_name" content="Stefens &amp; Hawks"><meta property="og:title" content="'+full+'"><meta property="og:description" content="'+esc(desc)+'"><meta property="og:type" content="website"><meta property="og:locale" content="en_IN"><meta property="og:image" content="'+esc(base)+'/og-image.png"><meta property="og:image:width" content="1200"><meta property="og:image:height" content="630"><meta property="og:image:alt" content="Stefens &amp; Hawks — Building what’s next."><meta name="twitter:card" content="summary_large_image"><meta name="twitter:title" content="'+full+'"><meta name="twitter:description" content="'+esc(desc)+'"><meta name="twitter:image" content="'+esc(base)+'/og-image.png">'+(index?'<meta name="robots" content="index, follow, max-image-preview:large, max-snippet:-1">':'')+verificationTags()+'<meta name="color-scheme" content="light dark"><meta name="theme-color" content="#f7f5f1" media="(prefers-color-scheme: light)"><meta name="theme-color" content="#17141b" media="(prefers-color-scheme: dark)"><link rel="icon" href="/favicon.ico" sizes="32x32"><link rel="icon" href="/favicon-32.png" type="image/png"><link rel="apple-touch-icon" href="/apple-touch-icon.png">'}
function layout(url,page=pages[url]){const title=page[0];return '<!doctype html><html lang="en-IN"><head>'+head(title,page[2],url,page!==notFoundPage&&url!=='/review',page[3])+'<link rel="stylesheet" href="'+asset('style.css')+'"><link rel="stylesheet" href="'+asset('cinematic.css')+'">'+(usesTendApp(url)?'<link rel="stylesheet" href="'+asset('tendnest-app.css')+'">':'')+'<link rel="stylesheet" href="'+asset('upgrades.css')+'">'+analyticsTag()+'<script type="application/ld+json">'+JSON.stringify({'@context':'https://schema.org','@graph':structuredData(url,page)}).replace(/</g,'\\u003c')+'</script><script defer src="'+asset('client.js')+'"></script><script defer src="'+asset('studio-motion.js')+'"></script>'+(usesTendApp(url)?'<script defer src="'+asset('tendnest-app.js')+'"></script>':'')+'</head><body><a class="skip" href="#main">Skip to content</a><header><div class="nav wrap">'+brand+'<button class="menu" aria-expanded="false" aria-controls="navigation">Menu ☰</button><nav id="navigation">'+links.map(l=>'<a '+(url===l[1]?'aria-current="page" ':'')+'href="'+l[1]+'">'+l[0]+'</a>').join('')+'</nav>'+btn('Let’s Talk','/contact','nav-cta')+'</div></header><main id="main">'+breadcrumbNav(url)+page[1]()+'</main>'+footer()+whatsappFloat()+'</body></html>'}
const usesTendApp=url=>url==='/products/tendnest'||url==='/products/tendnest/app';
function whatsappFloat(){const w=whatsappLink();return w?'<a class="wa-float" href="'+esc(w)+'" rel="noopener noreferrer" aria-label="Message Stefens & Hawks on WhatsApp"><svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm0 18.2a8.2 8.2 0 0 1-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2Zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.3-.4.3-.4.7-1.4.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.8 11.9 11.9 0 0 0 4.6 4c1.7.7 2.4.8 3.2.7.5-.1 1.5-.6 1.7-1.2.2-.6.2-1.1.2-1.2-.1-.1-.3-.2-.5-.3Z"/></svg><span>WhatsApp</span></a>':''}
const plausibleDomain=()=>{const d=process.env.PLAUSIBLE_DOMAIN||'';return /^[a-z0-9.-]+\.[a-z]{2,}$/i.test(d)?d:''};
const cfToken=()=>{const t=process.env.CF_ANALYTICS_TOKEN||'';return /^[a-f0-9]{32}$/i.test(t)?t:''};
function analyticsTag(){let t='';if(plausibleDomain())t+='<script defer data-domain="'+esc(plausibleDomain())+'" src="https://plausible.io/js/script.js"></script>';if(cfToken())t+='<script defer src="https://static.cloudflareinsights.com/beacon.min.js" data-cf-beacon=\'{"token":"'+cfToken()+'"}\'></script>';return t}
const rate=new Map();
setInterval(()=>{const cutoff=Date.now()-600000;for(const [key,value] of rate)if(value.t<cutoff)rate.delete(key);},600000).unref();
function standaloneTendNest(){return '<!doctype html><html lang="en-IN"><head>'+head('TendNest App',pages['/products/tendnest/app'][2],'/products/tendnest/app',true,pages['/products/tendnest/app'][3])+'<script type="application/ld+json">'+JSON.stringify({'@context':'https://schema.org','@graph':structuredData('/products/tendnest/app',pages['/products/tendnest/app'])}).replace(/</g,'\\u003c')+'</script>'+'<link rel="stylesheet" href="'+asset('style.css')+'"><link rel="stylesheet" href="'+asset('cinematic.css')+'"><link rel="stylesheet" href="'+asset('tendnest-app.css')+'"><link rel="stylesheet" href="'+asset('upgrades.css')+'">'+analyticsTag()+'<script defer src="'+asset('tendnest-app.js')+'"></script></head><body class="tn-standalone"><main id="main">'+tendAppPage()+'</main></body></html>'}
const zlib=require('node:zlib');
const securityHeaders={
 'X-Content-Type-Options':'nosniff',
 'Referrer-Policy':'strict-origin-when-cross-origin',
 'X-Frame-Options':'DENY',
 'Cross-Origin-Opener-Policy':'same-origin',
 'Permissions-Policy':'camera=(), microphone=(), geolocation=(), payment=(), usb=()',
 'Content-Security-Policy':"default-src 'self'; script-src 'self'"+(process.env.PLAUSIBLE_DOMAIN?' https://plausible.io':'')+(process.env.CF_ANALYTICS_TOKEN?' https://static.cloudflareinsights.com':'')+"; style-src 'self'; img-src 'self' data: blob:; font-src 'self'; connect-src 'self'"+(process.env.PLAUSIBLE_DOMAIN?' https://plausible.io':'')+(process.env.CF_ANALYTICS_TOKEN?' https://cloudflareinsights.com':'')+"; object-src 'none'; base-uri 'self'; form-action 'self'; frame-ancestors 'none'"+(process.env.NODE_ENV==='production'||process.env.RENDER?'; upgrade-insecure-requests':'')
};
if(process.env.SITE_URL?.startsWith('https://')||process.env.RENDER)securityHeaders['Strict-Transport-Security']='max-age=31536000; includeSubDomains';
const compressible=/^(text\/|application\/(json|xml|javascript))/;
function send(res,status,body,type='text/html; charset=utf-8',extra={}){
 const headers={'Content-Type':type,...securityHeaders,'Cache-Control':'no-cache',...extra};
 const req=res.req, accepts=String(req?.headers['accept-encoding']||'');
 if(compressible.test(type)){headers['Vary']='Accept-Encoding';const raw=Buffer.from(body);if(raw.length>1024&&/\bbr\b/.test(accepts)){body=zlib.brotliCompressSync(raw,{params:{[zlib.constants.BROTLI_PARAM_QUALITY]:5}});headers['Content-Encoding']='br'}else if(raw.length>1024&&/\bgzip\b/.test(accepts)){body=zlib.gzipSync(raw);headers['Content-Encoding']='gzip'}}
 res.writeHead(status,headers);res.end(body);
}
const types={'.webp':'image/webp','.css':'text/css; charset=utf-8','.js':'text/javascript; charset=utf-8','.png':'image/png','.jpeg':'image/jpeg','.jpg':'image/jpeg','.svg':'image/svg+xml','.ico':'image/x-icon','.txt':'text/plain; charset=utf-8','.xml':'application/xml'};
const staticCache=new Map();
function sendStatic(req,res,file){
 const st=fs.statSync(file), etag='W/"'+st.size.toString(36)+'-'+Math.floor(st.mtimeMs).toString(36)+'"';
 const ext=path.extname(file), versioned=new URL(req.url,'http://localhost').searchParams.has('v');
 const cache=versioned?'public, max-age=31536000, immutable':ext==='.css'||ext==='.js'?'no-cache':'public, max-age=604800, stale-while-revalidate=86400';
 if(req.headers['if-none-match']===etag){res.writeHead(304,{...securityHeaders,'ETag':etag,'Cache-Control':cache});return res.end()}
 let hit=staticCache.get(file);
 if(!hit||hit.etag!==etag){hit={etag,body:fs.readFileSync(file)};staticCache.set(file,hit)}
 send(res,200,hit.body,types[ext]||'application/octet-stream',{'ETag':etag,'Cache-Control':cache});
}
// The visitor's address, for rate limits. Behind a hosting proxy the socket address is the proxy itself,
// so read the header that proxy adds: Render (TRUST_RENDER_PROXY=1) or cPanel/DirectAdmin hosting such as
// MilesWeb (TRUST_PROXY=1, the right-most X-Forwarded-For entry, which the host's own web server appends).
function clientIp(req){
 const net=require('node:net');
 if(process.env.TRUST_RENDER_PROXY==='1'){const v=String(req.headers['cf-connecting-ip']||'');if(net.isIP(v))return v}
 if(process.env.TRUST_PROXY==='1'){const v=String(req.headers['x-forwarded-for']||'').split(',').pop().trim();if(net.isIP(v))return v}
 return req.socket.remoteAddress||'unknown';
}
http.createServer((req,res)=>{
 const u=new URL(req.url,'http://localhost'), p=u.pathname;
 if(p==='/healthz'&&req.method==='GET')return send(res,200,JSON.stringify({ok:true}),'application/json');
 if(p==='/api/enquiry' && req.method==='POST'){
  const ip=clientIp(req), now=Date.now(), r=rate.get(ip)||{n:0,t:now};
  if(now-r.t>600000){r.n=0;r.t=now} if(r.n>=10)return send(res,429,JSON.stringify({error:'Please try again later.'}),'application/json');
  let body='';req.on('data',c=>{body+=c;if(body.length>12000)req.destroy()});
  req.on('end',async()=>{let enquiry;try{
   const d=JSON.parse(body), allowed=enquiryServices, optional=(v,list)=>v===undefined||v===''||list.includes(v);
   if(!d||d.website||typeof d.name!=='string'||!d.name.trim()||d.name.length>120||!mail.validEmail(d.email)||!allowed.includes(d.service)||typeof d.description!=='string'||d.description.trim().length<20||d.description.length>5000||(d.company!==undefined&&typeof d.company!=='string')||(d.budget!==undefined&&typeof d.budget!=='string')||(d.company||'').length>160||!optional(d.budget,enquiryBudgets)||!optional(d.timeline,enquiryTimelines))throw Error();
   enquiry={received:new Date().toISOString(),name:d.name.trim(),email:d.email,company:(d.company||'').trim(),service:d.service,budget:d.budget||'',timeline:d.timeline||'',description:d.description.trim()};
  }catch{ return send(res,400,JSON.stringify({error:'Check your enquiry details and try again.'}),'application/json'); }
  r.n++;rate.set(ip,r);
  try{
   const delivered=await outbox.submit(enquiry);
   send(res,delivered?201:202,JSON.stringify({ok:true,queued:!delivered}),'application/json');
  }catch{
   send(res,503,JSON.stringify({error:'Email delivery is currently unavailable. Please try again later.'}),'application/json');
  }});return
 }
 if(p==='/api/erp-demo' && req.method==='POST'){
  const ip=clientIp(req), now=Date.now(), key='demo:'+ip, r=rate.get(key)||{n:0,t:now};
  if(now-r.t>3600000){r.n=0;r.t=now} if(r.n>=5)return send(res,429,JSON.stringify({error:'Please try again later.'}),'application/json');
  let body='';req.on('data',c=>{body+=c;if(body.length>8000)req.destroy()});
  req.on('end',async()=>{let request=null;try{request=DEMO.validate(JSON.parse(body),mail.validEmail)}catch{}
  if(!request)return send(res,400,JSON.stringify({error:'Check the highlighted details and try again.'}),'application/json');
  r.n++;rate.set(key,r);
  try{
   const delivered=await outbox.submit(request);
   send(res,delivered?201:202,JSON.stringify({ok:true,queued:!delivered}),'application/json');
  }catch{
   send(res,503,JSON.stringify({error:'Requests cannot be sent right now. Please email us instead.'}),'application/json');
  }});return
 }
 if(p==='/api/review' && req.method==='POST'){
  const ip=clientIp(req), now=Date.now(), key='review:'+ip, r=rate.get(key)||{n:0,t:now};
  if(now-r.t>3600000){r.n=0;r.t=now} if(r.n>=3)return send(res,429,JSON.stringify({error:'Please try again later.'}),'application/json');
  let body='';req.on('data',c=>{body+=c;if(body.length>6000)req.destroy()});
  req.on('end',async()=>{let review;try{
   const d=JSON.parse(body), str=(v,max)=>v===undefined||(typeof v==='string'&&v.length<=max), rating=Number(d&&d.rating);
   if(!d||d.website||typeof d.name!=='string'||!d.name.trim()||d.name.length>80||!mail.validEmail(d.email)||!str(d.role,80)||!str(d.company,120)||!reviewProjects.includes(d.project)||!Number.isInteger(rating)||rating<1||rating>5||typeof d.quote!=='string'||d.quote.trim().length<20||d.quote.length>600||d.consent!=='yes')throw Error();
   review={kind:'review',received:new Date().toISOString(),name:d.name.trim(),email:d.email,role:(d.role||'').trim(),company:(d.company||'').trim(),project:d.project,rating,quote:d.quote.trim()};
  }catch{ return send(res,400,JSON.stringify({error:'Check your review details and try again.'}),'application/json'); }
  r.n++;rate.set(key,r);
  try{
   const delivered=await outbox.submit(review);
   send(res,delivered?201:202,JSON.stringify({ok:true,queued:!delivered}),'application/json');
  }catch{
   send(res,503,JSON.stringify({error:'Reviews cannot be sent right now. Please try again later.'}),'application/json');
  }});return
 }
 if(req.method!=='GET'&&req.method!=='HEAD')return send(res,405,'Method not allowed');
 if(p==='/robots.txt')return send(res,200,'User-agent: *\nAllow: /\nDisallow: /api/\nSitemap: '+siteBase()+'/sitemap.xml\n','text/plain; charset=utf-8');
 if(p==='/sitemap.xml'){const base=siteBase(),lastmod=new Date(Math.max(...['server.js','products.js','legal.js'].map(n=>fs.statSync(path.join(root,n)).mtimeMs))).toISOString().slice(0,10);return send(res,200,'<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">'+Object.keys(pages).filter(x=>x!=='/review').map(x=>'<url><loc>'+esc(base+x)+'</loc><lastmod>'+lastmod+'</lastmod></url>').join('')+'</urlset>','application/xml')}
 if(/^\/[a-zA-Z0-9._-]+$/.test(p)){const file=path.join(pub,p.slice(1));if(fs.existsSync(file)&&fs.statSync(file).isFile())return sendStatic(req,res,file)}
 const route=p.length>1?p.replace(/\/$/,''):p;
 if(Object.hasOwn(pages,route))return send(res,200,route==='/products/tendnest/app'?standaloneTendNest():layout(route));
 send(res,404,layout(p,notFoundPage));
}).listen(Number(process.env.PORT)||3000,process.env.HOST||'127.0.0.1',()=>console.log('Stefens & Hawks running on port '+(process.env.PORT||3000)));



