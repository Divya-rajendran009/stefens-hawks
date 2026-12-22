// Case studies: how we designed and built our own products.
// Keep every statement factual. Do not add results, metrics or quotes that have not really happened.
// Status lines must say honestly where each product stands; update them as things change.
module.exports = function createCaseStudies({ btn, eyebrow, esc, visuals }) {
  const updated = 'December 2026';

  const studies = [
    {
      id: 'tendnest', name: 'TendNest', url: '/case-studies/tendnest', productUrl: '/products/tendnest',
      kind: 'Home services app', service: 'Mobile Application',
      title: 'Building TendNest: one app for “I need a hand”.',
      summary: 'A phone-first app where people book home services at fixed prices, or post any small task at their own price and let a verified helper nearby accept it.',
      card: 'Home services and on-demand local help, with helper, customer and admin roles in one app.',
      facts: [['Type', 'Consumer and helper app'], ['Platforms', 'Web app and Android app'], ['Status', 'Working build, preparing for launch'], ['Our role', 'Product design, engineering and testing']],
      visual: () => visuals.tend, cardVisual: () => visuals.tendCard(),
      challenge: [
        'Booking help at home usually means picking from a fixed menu. Small, everyday jobs fall through the gaps: picking up a parcel, standing in a queue, carrying something upstairs, or getting help when a scooter breaks down.',
        'We wanted one app that handles both kinds of help, keeps customers safe when a stranger comes to the door, and pays helpers fairly and visibly.'
      ],
      built: [
        ['Phone login', 'Sign in with a 6-digit code sent to your phone. No passwords to remember.'],
        ['Home visits', 'Book cleaning, cooking, laundry or repairs now or up to 14 days ahead, pay, and follow the visit live.'],
        ['Help Nearby', 'Describe any small task and what you will pay. Verified helpers close by get an alert, and the first to accept comes over.'],
        ['Helper mode', 'Helpers apply with their skills, go online, see paid jobs near them with what they will earn, and complete each step in the app.'],
        ['Admin verification', 'Only helpers verified by an admin can go online. Admins can suspend a helper instantly.'],
        ['Live updates', 'Assignments, distance, arrival and completion update on screen without refreshing the page.']
      ],
      approach: [
        ['Safety designed in', 'A 4-digit start code is shown only to the customer, and five wrong tries lock the job. Phone numbers and live location are shared only while a job is active.'],
        ['Unsafe requests blocked', 'Requests involving weapons, narcotics, alcohol or loose petrol are refused, with safer alternatives suggested, such as a push to the nearest pump.'],
        ['Every step recorded', 'Each change of a job’s state is logged, and both sides rate each other after the job.'],
        ['Privacy by default', 'Location is asked for only while the app is open. Users can delete their account from the app, as Google Play requires.']
      ],
      tech: ['Next.js', 'React', 'TypeScript', 'Node.js API', 'PostgreSQL + PostGIS', 'Capacitor (Android)', 'GitHub Actions'],
      quality: 'The API has 91 automated tests. GitHub runs them, plus type checks and a full website build, on every change. Every pull request also builds a test Android app that can be installed on a phone.',
      status: 'TendNest works end to end in test mode, including every role: customer, helper and admin. Before public launch it needs real SMS codes, live payments and refunds, push notifications and helper ID checks connected through provider accounts.'
    },
    {
      id: 'pandiyan-stores', name: 'Pandiyan Stores', url: '/case-studies/pandiyan-stores', productUrl: '/products/pandiyan-stores',
      kind: 'Online supermarket', service: 'Online Store / E-commerce',
      title: 'Building Pandiyan Stores: a neighbourhood supermarket, online.',
      summary: 'A mobile-first web store and store-team workspace for a supermarket in Theni, Tamil Nadu, with Tamil and English search and cash on delivery.',
      card: 'A mobile-first grocery store with Tamil and English search, cash on delivery and a full workspace for the store team.',
      facts: [['Type', 'E-commerce and store operations'], ['Platforms', 'Mobile-first web store, Android app planned'], ['Status', 'Built and tested, preparing for launch'], ['Our role', 'Design, engineering and testing']],
      visual: () => visuals.pandiyan(), cardVisual: () => visuals.pandiyan(),
      challenge: [
        'Local supermarkets know their customers, but shopping online usually means going to a big national app. Families in a town like Theni also search the way they speak, often in Tamil, and many prefer to pay cash on delivery.',
        'The store needed more than a shop window: a way to manage stock, pack orders accurately and hand them to delivery staff, without extra software.'
      ],
      built: [
        ['Search in Tamil or English', 'Products can be found by name, brand or pack size, using Tamil and English aliases and forgiving spelling.'],
        ['One basket everywhere', 'Home, categories, search and the mobile basket all share the same basket, which rechecks stock and prices before checkout.'],
        ['Clear cash-on-delivery checkout', 'Delivery fee, coupons, wallet credit and the amount to pay at the door are confirmed before the order is placed.'],
        ['Referral wallet', 'Customers invite friends and family and spend the credit on later orders, with a full transaction history.'],
        ['Store workspace', 'Catalogue, stock, pack sizes, offers, opening hours, delivery areas and order limits are managed in one place.'],
        ['Picking and delivery', 'A packing checklist with barcode or SKU checks, and delivery staff who see only their own assignments.']
      ],
      approach: [
        ['Designed for phones first', 'A sticky search bar, visual categories, compact product cards and a bottom navigation bar, checked on screens down to 320px wide.'],
        ['Roles kept apart', 'Customers, store staff and delivery partners each see only what their role needs, enforced by the API.'],
        ['Honest about previews', 'Sample products and prices are clearly labelled as demo content and cannot be ordered until real store data is added.'],
        ['Seasonal themes', 'The storefront supports festival collections and themes, such as Diwali, without changing the code.']
      ],
      tech: ['React', 'Vite', 'Django REST Framework', 'MySQL', 'JWT sign-in', 'OpenAPI docs', 'Vercel'],
      quality: 'Frontend and backend tests run on every change. The latest storefront release passed all 31 frontend tests and a production build, along with browser checks on phone and desktop layouts.',
      status: 'The store and workspace are built and tested. Next steps are loading the store’s real products and prices, going live on the web, and publishing the Android app.'
    },
    {
      id: 'college-erp', name: 'College ERP', url: '/case-studies/college-erp', productUrl: '/products/college-erp',
      kind: 'Education software (SaaS)', service: 'College ERP', ctaUrl: '/products/college-erp/demo', ctaLabel: 'Book a demo',
      title: 'Building College ERP: daily operations that double as accreditation evidence.',
      summary: 'A cloud ERP for Indian colleges where attendance, internal marks, fees and parent alerts feed straight into NAAC and NBA evidence.',
      card: 'Attendance, marks, CO-PO attainment, fees and parent alerts for Indian colleges, with separate data for every college.',
      facts: [['Type', 'Multi-college cloud platform'], ['Platforms', 'Web app and Android app'], ['Status', 'In development, pilot planned for early 2027'], ['Our role', 'Product design, engineering, security and testing']],
      visual: () => visuals.erp(), cardVisual: () => visuals.erp(),
      challenge: [
        'Indian colleges run on spreadsheets, paper registers and separate tools for fees and messages. When accreditation comes around, staff spend weeks rebuilding evidence such as CO-PO attainment from records that were never designed for it.',
        'Every university also has its own rules for grading, credits and internal marks, so a one-size-fits-all system does not work.'
      ],
      built: [
        ['Institution setup', 'Departments, programmes, batches, sections, subjects and university regulations.'],
        ['QR attendance', 'A rotating QR code with a location check, designed to take under 30 seconds per class on an inexpensive Android phone.'],
        ['Early shortage warnings', 'Students, mentors and parents hear early when attendance heads below 75%.'],
        ['Internal marks and CO-PO', 'Questions are tagged with course outcomes and Bloom’s levels, so attainment is calculated from marks faculty already enter.'],
        ['Fees and UPI', 'Fee structures, concessions, online payments straight to the college’s own account, receipts and reminders.'],
        ['Parent alerts and dashboard', 'WhatsApp updates for absences, fees and marks, and a principal dashboard across departments.']
      ],
      approach: [
        ['Separate data for every college', 'Each college has its own isolated database space and web address. Isolation tests are written first and must pass before anything else.'],
        ['Access checked everywhere', 'Every page and action is denied by default and opened only to the roles that need it.'],
        ['Append-only audit log', 'Every data change is recorded with who made it and when, and old records cannot be edited.'],
        ['Rules as configuration', 'Grading, CBCS and internal-mark rules are set up per university rather than written into the code.']
      ],
      tech: ['Django', 'Django REST Framework', 'PostgreSQL', 'Schema-per-college tenancy', 'React', 'Android app', 'GitHub Actions'],
      quality: 'Every change runs automated tests, including dedicated tests that prove one college can never see another college’s data. Security checks also run on every change: code scanning, dependency audits, secret scanning and production-settings checks.',
      status: 'The foundations are in place: separate data for each college, role-based access, an audit log and login protection. The pilot modules are being built now for a small group of colleges in early 2027.'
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
      '<section class="cta wrap">' + eyebrow('WANT SOMETHING SIMILAR?') + '<h2>Let’s build yours.</h2><p>The same team, process and standards behind ' + esc(s.name) + ' go into every client project.</p>' +
        btn(s.ctaLabel || 'Start a Project', s.ctaUrl || '/contact?service=' + encodeURIComponent(s.service)) + '</section>' +
      '<nav class="wrap case-next" aria-label="Next case study"><a href="' + next.url + '"><small>Next case study</small><strong>' + esc(next.name) + ' →</strong></a></nav>' +
      '</article>';
  }

  const card = s => '<a class="product-card case-card" href="' + s.url + '"><div class="product-card-visual">' + s.cardVisual() + '</div>' +
    '<div class="product-card-copy"><span class="product-card-tag">Case study · ' + esc(s.kind) + '</span><h3>' + esc(s.name) + '</h3><p>' + esc(s.card) + '</p><span class="learn">Read the case study ↗</span></div></a>';

  const index = () => '<section class="page-intro wrap">' + eyebrow('OUR WORK') + '<h1>Case studies.</h1><p>How we designed and built our own products: the problem, the decisions, the technology and where each one stands today.</p></section>' +
    '<section class="section wrap"><div class="product-cards case-cards">' + studies.map(card).join('') + '</div></section>' +
    '<section class="cta wrap">' + eyebrow('START A PROJECT') + '<h2>Have an idea? Let’s make it real.</h2><p>Tell us what you want to build and we will show you how we would approach it.</p>' + btn('Start a Conversation', '/contact') + '</section>';

  // Link shown on product pages and the products list.
  const link = id => byId[id] ? '<p class="case-link"><a href="' + byId[id].url + '">Read the ' + esc(byId[id].name) + ' case study →</a></p>' : '';

  return { studies, byId, page, index, link, updated };
};
