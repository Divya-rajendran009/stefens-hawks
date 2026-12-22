// Case studies: how we designed and built our own products.
// Keep every statement factual. Do not add results, metrics or quotes that have not really happened.
// Status lines must say honestly where each product stands; update them as things change.
module.exports = function createCaseStudies({ btn, eyebrow, esc, visuals }) {
  const updated = 'December 2026';

  const studies = [
    {
      id: 'tendnest', name: 'TendNest', url: '/case-studies/tendnest', productUrl: '/products/tendnest',
      kind: 'Home services app', service: 'Mobile Application',
      title: 'TendNest: one app for “I need a hand”.',
      summary: 'Book home services, or post any small task at your own price.',
      card: 'Home services and local help, for customers, helpers and admins.',
      facts: [['Type', 'Consumer and helper app'], ['Platforms', 'Web and Android'], ['Status', 'Preparing for launch'], ['Our role', 'Design and engineering']],
      visual: () => visuals.tend, cardVisual: () => visuals.tendCard(),
      challenge: ['Small everyday jobs, like a parcel pickup or a breakdown, have no app. We wanted one that is safe for customers and fair to helpers.'],
      built: [
        ['Home visits', 'Book now or schedule ahead.'],
        ['Help Nearby', 'Name a task and a price; a nearby helper accepts.'],
        ['Helper mode', 'Go online, accept jobs, see earnings.'],
        ['Live updates', 'Track every step without refreshing.']
      ],
      approach: [
        ['Safety first', 'Start codes and verified helpers only.'],
        ['Unsafe requests blocked', 'Weapons, alcohol and loose fuel refused.'],
        ['Privacy by default', 'Location shared only during a job.']
      ],
      tech: ['Next.js', 'React', 'TypeScript', 'Node.js', 'PostgreSQL + PostGIS', 'Capacitor (Android)'],
      quality: '91 automated tests run on every change.',
      status: 'Works end to end in test mode. Live SMS, payments and ID checks come next.'
    },
    {
      id: 'pandiyan-stores', name: 'Pandiyan Stores', url: '/case-studies/pandiyan-stores', productUrl: '/products/pandiyan-stores',
      kind: 'Online supermarket', service: 'Online Store / E-commerce',
      title: 'Pandiyan Stores: the local supermarket, online.',
      summary: 'A mobile-first grocery store for Theni, Tamil Nadu.',
      card: 'Tamil and English search, cash on delivery and a store-team workspace.',
      facts: [['Type', 'E-commerce'], ['Platforms', 'Web, Android planned'], ['Status', 'Preparing for launch'], ['Our role', 'Design and engineering']],
      visual: () => visuals.pandiyan(), cardVisual: () => visuals.pandiyan(),
      challenge: ['Local shoppers search in Tamil and prefer cash on delivery. The store also needed one place to manage stock, packing and delivery.'],
      built: [
        ['Tamil or English search', 'Forgiving of typos.'],
        ['Cash-on-delivery checkout', 'Every charge shown upfront.'],
        ['Store workspace', 'Stock, offers, hours and areas.'],
        ['Barcode picking', 'Orders packed right, then tracked.']
      ],
      approach: [
        ['Phone-first design', 'Tested down to 320px screens.'],
        ['Separate roles', 'Customers, staff and drivers kept apart.'],
        ['Honest previews', 'Sample items are clearly labelled.']
      ],
      tech: ['React', 'Vite', 'Django REST Framework', 'MySQL'],
      quality: 'All 31 frontend tests pass on the latest release.',
      status: 'Built and tested. Real products and prices go in next.'
    },
    {
      id: 'college-erp', name: 'College ERP', url: '/case-studies/college-erp', productUrl: '/products/college-erp',
      kind: 'Education software (SaaS)', service: 'College ERP', ctaUrl: '/products/college-erp/demo', ctaLabel: 'Book a demo',
      title: 'College ERP: daily work that builds accreditation evidence.',
      summary: 'Attendance, marks, fees and parent alerts for Indian colleges.',
      card: 'NAAC and NBA evidence from daily work, with separate data for every college.',
      facts: [['Type', 'Multi-college cloud platform'], ['Platforms', 'Web and Android'], ['Status', 'Pilot in early 2027'], ['Our role', 'Design, engineering and security']],
      visual: () => visuals.erp(), cardVisual: () => visuals.erp(),
      challenge: ['Colleges rebuild accreditation evidence by hand from spreadsheets. Every university also has its own rules.'],
      built: [
        ['QR attendance', 'Under 30 seconds per class.'],
        ['Marks and CO-PO', 'Attainment calculated automatically.'],
        ['Fees and UPI', 'Paid to the college’s own account.'],
        ['Parent alerts', 'Absences and fees on WhatsApp.']
      ],
      approach: [
        ['Separate data per college', 'Proven by dedicated tests.'],
        ['Deny by default', 'Every action checks the role.'],
        ['Rules as configuration', 'Each university set up, not coded.']
      ],
      tech: ['Django', 'PostgreSQL', 'React', 'Android'],
      quality: 'Tests and security checks run on every change.',
      status: 'Foundations are done. Pilot modules are being built now.'
    }
  ];

  const byId = Object.fromEntries(studies.map(s => [s.id, s]));
  const chips = list => '<div class="chips">' + list.map(c => '<span>' + esc(c) + '</span>').join('') + '</div>';
  const grid = items => '<div class="product-points">' + items.map(([h, p]) => '<div><h3>' + esc(h) + '</h3><p>' + esc(p) + '</p></div>').join('') + '</div>';
  const paras = list => list.map(p => '<p>' + esc(p) + '</p>').join('');

  function page(id) {
    const s = byId[id], i = studies.indexOf(s), next = studies[(i + 1) % studies.length];
    return '<article class="case-study">' +
      '<section class="page-intro wrap">' + eyebrow('CASE STUDY · ' + s.kind.toUpperCase()) + '<h1>' + esc(s.title) + '</h1><p>' + esc(s.summary) + '</p></section>' +
      '<div class="wrap"><dl class="case-facts">' + s.facts.map(([k, v]) => '<div><dt>' + esc(k) + '</dt><dd>' + esc(v) + '</dd></div>').join('') + '</dl></div>' +
      '<div class="wrap product-hero-visual">' + s.visual() + '</div>' +
      '<section class="section wrap case-text">' + eyebrow('THE CHALLENGE') + '<h2>What needed solving.</h2>' + paras(s.challenge) + '</section>' +
      '<section class="section wrap">' + eyebrow('WHAT WE BUILT') + '<h2>The product.</h2>' + grid(s.built) + '</section>' +
      '<section class="section wrap">' + eyebrow('HOW WE BUILT IT') + '<h2>Decisions that matter.</h2>' + grid(s.approach) + '</section>' +
      '<section class="section wrap case-text">' + eyebrow('TECHNOLOGY') + '<h2>The stack.</h2>' + chips(s.tech) + '<p>' + esc(s.quality) + '</p></section>' +
      '<section class="section wrap case-text">' + eyebrow('WHERE IT STANDS') + '<h2>Status today.</h2><p>' + esc(s.status) + '</p><p class="case-updated">Last updated ' + updated + '.</p>' +
        '<div class="actions">' + btn('See ' + esc(s.name), s.productUrl, 'secondary') + '</div></section>' +
      '<section class="cta wrap">' + eyebrow('WANT SOMETHING SIMILAR?') + '<h2>Let’s build yours.</h2><p>Built to the same standard as ' + esc(s.name) + '.</p>' +
        btn(s.ctaLabel || 'Start a Project', s.ctaUrl || '/contact?service=' + encodeURIComponent(s.service)) + '</section>' +
      '<nav class="wrap case-next" aria-label="Next case study"><a href="' + next.url + '"><small>Next case study</small><strong>' + esc(next.name) + ' →</strong></a></nav>' +
      '</article>';
  }

  const card = s => '<a class="product-card case-card" href="' + s.url + '"><div class="product-card-visual">' + s.cardVisual() + '</div>' +
    '<div class="product-card-copy"><span class="product-card-tag">Case study · ' + esc(s.kind) + '</span><h3>' + esc(s.name) + '</h3><p>' + esc(s.card) + '</p><span class="learn">Read the case study ↗</span></div></a>';

  const index = () => '<section class="page-intro wrap">' + eyebrow('OUR WORK') + '<h1>Case studies.</h1><p>How we built our own products.</p></section>' +
    '<section class="section wrap"><div class="product-cards case-cards">' + studies.map(card).join('') + '</div></section>' +
    '<section class="cta wrap">' + eyebrow('START A PROJECT') + '<h2>Have an idea? Let’s make it real.</h2><p>Tell us what you want to build.</p>' + btn('Start a Conversation', '/contact') + '</section>';

  // Link shown on product pages and the products list.
  const link = id => byId[id] ? '<p class="case-link"><a href="' + byId[id].url + '">Read the ' + esc(byId[id].name) + ' case study →</a></p>' : '';

  return { studies, byId, page, index, link, updated };
};
