// Product pages and product visuals: TendNest, Pandiyan Stores and College ERP.
// The factory receives the page helpers defined in server.js.
module.exports = function createProducts({ btn, eyebrow, photo, intro, cta, steps, tendVisual, tendCats }) {
  const chips = list => '<div class="chips">' + list.map(c => '<span>' + c + '</span>').join('') + '</div>';
  const featureGrid = items => '<div class="product-points">' + items.map(([h, p]) => '<div><h3>' + h + '</h3><p>' + p + '</p></div>').join('') + '</div>';

  /* ---------- Visuals ---------- */
  const pandiyanVisual = (eager = false) => '<div class="product-visual pandiyan-visual">' +
    photo('pandiyan-fresh', 'Fresh vegetables arranged on a green counter', 'pandiyan-photo', eager) +
    '<div class="pandiyan-card" aria-hidden="true"><div class="pandiyan-card-head"><img src="/pandiyan-mark.svg" alt="" width="34" height="34"><span><strong>Pandiyan Stores</strong><small>Theni, Tamil Nadu</small></span></div>' +
    ['Tomatoes · 1 kg', 'Toor dal · 1 kg', 'Milk · 500 ml'].map(x => '<div class="pandiyan-line"><span>' + x + '</span><b>− 1 +</b></div>').join('') +
    '<div class="pandiyan-pay">Cash on delivery</div></div><span class="screen-caption">PANDIYAN STORES / ILLUSTRATIVE BASKET</span></div>';

  const tendCardVisual = () => '<div class="product-visual"><div class="orbit o1"></div><div class="orbit o2"></div><div class="screen-stage"><span class="screen-device screen-nearby"><img src="/tendnest-nearby.webp" alt="" width="377" height="805" loading="lazy"></span><span class="screen-device screen-home"><img src="/tendnest-home.webp" alt="TendNest app home screen" width="396" height="806" loading="lazy"></span></div></div>';
  const bars = [['CO1', 82], ['CO2', 74], ['CO3', 68], ['CO4', 88], ['CO5', 61]];
  const erpVisual = () => '<div class="product-visual erp-visual"><div class="erp-window" role="img" aria-label="Illustrative College ERP principal dashboard with sample attendance, fee and CO attainment figures">' +
    '<div class="erp-bar"><i></i><i></i><i></i><b>Principal dashboard</b><small>Sample data</small></div><div class="erp-grid">' +
    '<div class="erp-tile"><small>Attendance today</small><strong>92%</strong><span class="erp-meter"><span class="w92"></span></span></div>' +
    '<div class="erp-tile erp-warn"><small>Below 75% attendance</small><strong>38</strong><span>students flagged early</span></div>' +
    '<div class="erp-tile"><small>Fees collected</small><strong>68%</strong><span class="erp-meter"><span class="w68"></span></span></div>' +
    '<div class="erp-tile erp-wide"><small>CO attainment · B.E. CSE · Sem 5</small><div class="erp-chart">' +
    bars.map(([k, v]) => '<span class="h' + v + '"><b>' + v + '%</b><i>' + k + '</i></span>').join('') + '</div></div>' +
    '<div class="erp-tile"><small>Parent alerts sent</small><strong>412</strong><span>WhatsApp, today</span></div>' +
    '</div></div><span class="screen-caption">COLLEGE ERP / SAMPLE DASHBOARD</span></div>';

  /* ---------- Feature blocks (home and products pages) ---------- */
  const products = [
    { id: 'tendnest', name: 'TendNest', mark: '◈', status: 'Interactive preview', title: 'Your everyday services, all in one place.',
      text: 'TendNest brings everyday home services, repairs and maintenance together in one convenient platform.',
      chips: tendCats, url: '/products/tendnest', cta: 'Explore TendNest', visual: () => tendVisual, cardVisual: tendCardVisual },
    { id: 'pandiyan', name: 'Pandiyan Stores', mark: '◉', status: 'Web store · Android app', title: 'Groceries and daily essentials, delivered.',
      text: 'An online supermarket for families in Theni, Tamil Nadu. Customers browse, search in Tamil or English, and order for cash on delivery. The store team picks, packs and tracks every order from one workspace.',
      chips: ['Vegetables', 'Dairy', 'Rice & grains', 'Pantry', 'Toiletries', 'Clothing'], url: '/products/pandiyan-stores', cta: 'Explore Pandiyan Stores', visual: () => pandiyanVisual() },
    { id: 'erp', name: 'College ERP', mark: '◆', status: 'Pilot 2027', title: 'Run your college. Be accreditation-ready.',
      text: 'A cloud ERP for Indian colleges and universities. Attendance, internal marks, CO-PO attainment, fees and parent alerts work together, so daily operations also build your NAAC and NBA evidence.',
      chips: ['QR attendance', 'CO-PO attainment', 'Fees & UPI', 'WhatsApp alerts', 'Principal dashboard'], url: '/products/college-erp', cta: 'Explore College ERP', visual: erpVisual }
  ];
  const caseUrls = { tendnest: '/case-studies/tendnest', pandiyan: '/case-studies/pandiyan-stores', erp: '/case-studies/college-erp' };
  const caseLink = id => '<p class="case-link"><a href="' + caseUrls[id] + '">Read the case study →</a></p>';
  const feature = (p, flip) => '<div class="feature' + (flip ? ' feature-flip' : '') + '" id="product-' + p.id + '">' + p.visual() +
    '<div class="feature-copy"><div class="product-tag">' + p.mark + ' &nbsp; ' + p.name + ' <small>' + p.status + '</small></div><h3>' + p.title + '</h3><p>' + p.text + '</p>' +
    chips(p.chips) + '<div class="actions">' + btn(p.cta, p.url) + btn('Case study', caseUrls[p.id], 'secondary') + '</div></div></div>';

  const homeProducts = () => '<section class="section wrap"><div class="section-heading">' + eyebrow('OUR PRODUCTS') + '<h2>Built by us. Used every day.</h2><p>We build and run our own products. The same team, process and standards go into client work. <a class="inline-link" href="/case-studies">Read the case studies →</a></p></div><div class="product-cards">' +
    products.map(p => '<a class="product-card product-card-' + p.id + '" href="' + p.url + '"><div class="product-card-visual">' + (p.cardVisual || p.visual)() + '</div><div class="product-card-copy"><span class="product-card-tag">' + p.name + ' · ' + p.status + '</span><h3>' + p.title + '</h3><span class="learn">Explore ' + p.name + ' ↗</span></div></a>').join('') +
    '</div></section>';

  const productsPage = () => intro('OUR PRODUCTS', 'Ideas we’re building.', 'Our own products put our design and engineering philosophy into practice, from everyday home help to grocery delivery and college administration.') +
    '<section class="section wrap product-stack">' + products.map((p, i) => feature(p, i % 2 === 1)).join('') + '</section>' + cta;

  /* ---------- Pandiyan Stores page ---------- */
  const pandiyanPage = () => '<div class="product-page pandiyan-page">' +
    intro('A STEFENS & HAWKS PRODUCT', 'Your neighbourhood supermarket, online.', 'Pandiyan Stores brings groceries, fresh produce and daily essentials from Theni to your door. It runs as a mobile-first web store and an Android app, with a full workspace for the store team.') +
    '<div class="wrap product-hero-visual">' + pandiyanVisual(true) + '</div>' +
    '<section class="section wrap">' + eyebrow('FOR SHOPPERS') + '<h2>Shopping that feels local.</h2>' + featureGrid([
      ['Search in Tamil or English', 'Find products by name, brand or pack size, with Tamil and English aliases and forgiving spelling.'],
      ['A basket that follows you', 'Guest baskets are kept on the device. Signed-in baskets sync across phones and computers.'],
      ['Lists and quick reorder', 'Save named shopping lists and reorder past items at today’s prices and stock.'],
      ['Clear checkout', 'Delivery fee, coupons, wallet credit and the cash-on-delivery amount are confirmed before you order.'],
      ['Order tracking', 'Follow your order from packing to delivery, and see the delivery partner’s shared location.'],
      ['Referral wallet', 'Invite friends and family and spend the credit on your next order.']]) + '</section>' +
    '<section class="section wrap">' + eyebrow('SHOP BY CATEGORY') + '<h2>Everything for the week.</h2><div class="cards pandiyan-cats">' +
      [['pandiyan-fresh', 'Fresh vegetables on a green counter', 'Vegetables & fruit'], ['pandiyan-pantry', 'Rice, lentils and pantry staples', 'Rice, grains & pantry'], ['pandiyan-care', 'Toiletries and personal care products', 'Toiletries & everyday care']]
        .map(([n, a, h]) => '<div class="service-card category-photo-card">' + photo(n, a, 'card-photo') + '<h3>' + h + '</h3></div>').join('') +
      '</div><p>Also dairy, perfumes, clothing and seasonal collections such as Diwali.</p></section>' +
    '<section class="section wrap">' + eyebrow('FOR THE STORE TEAM') + '<h2>Run the shop from one workspace.</h2>' + featureGrid([
      ['Catalogue and stock', 'Manage products, pack sizes, photos, offers and Tamil search aliases.'],
      ['Picking with barcode checks', 'A packing checklist with barcode or SKU confirmation for every line.'],
      ['Delivery partners', 'Delivery staff see only their own assignments and can share their location while delivering.'],
      ['Store hours and capacity', 'Pause orders, set opening hours and limit open orders on busy days.'],
      ['Delivery areas', 'Serve the PIN codes you choose, with an optional fee for each area.'],
      ['Simple insights', 'Product views, searches and checkouts, counted without tracking individual shoppers.']]) + '</section>' +
    '<section class="section wrap">' + eyebrow('HOW IT WORKS') + '<h2>From basket to doorstep.</h2>' +
      steps([['Browse', 'Pick a category or search for what you need.'], ['Basket', 'Choose pack sizes and quantities.'], ['Checkout', 'Confirm your address and pay cash on delivery.'], ['Delivered', 'The store packs, dispatches and tracks your order.']]) +
      '<p>Product photos on this page are illustrative. Prices, stock and delivery times depend on the store.</p>' + caseLink('pandiyan') + '</section>' +
    productCta('WANT A STORE LIKE THIS?', 'Bring your shop online.', 'We can build an online store and delivery workspace for your business.', 'Online Store / E-commerce') + '</div>';

  /* ---------- College ERP page ---------- */
  const erpPage = () => '<div class="product-page erp-page">' +
    intro('A STEFENS & HAWKS PRODUCT', 'The college ERP that gets you accreditation-ready.', 'One cloud platform for daily operations at Indian colleges and universities. Attendance, marks, fees and parent communication feed straight into your NAAC and NBA evidence.') +
    '<div class="wrap hero-actions">' + btn('Book a demo', '/products/college-erp/demo') + btn('Read the case study', '/case-studies/college-erp', 'secondary') + '</div>' +
    '<div class="wrap product-hero-visual">' + erpVisual() + '</div>' +
    '<section class="section wrap">' + eyebrow('PILOT MODULES') + '<h2>Everything a college runs on.</h2>' + featureGrid([
      ['Institution setup', 'Departments, programmes, batches, sections, subjects and university regulations.'],
      ['Bulk Excel import', 'Bring in students, parents and staff from your existing spreadsheets.'],
      ['Student 360 profile', 'Attendance, marks, fees and contact details for every student in one place.'],
      ['QR attendance', 'A rotating QR code with a location check, designed to take under 30 seconds per class.'],
      ['75% shortage warning', 'Students, mentors and parents are warned early, before attendance becomes a problem.'],
      ['Internal marks & CO-PO', 'Tag questions with course outcomes and Bloom’s levels; attainment is calculated automatically.'],
      ['Fees & UPI payments', 'Fee structures, concessions, online payment to the college’s own account, receipts and reminders.'],
      ['WhatsApp parent alerts', 'A daily absence digest, fee reminders and marks updates sent to parents.'],
      ['Principal dashboard', 'Attendance, fees and attainment across departments at a glance.']]) + '</section>' +
    '<section class="section wrap">' + eyebrow('BUILT FOR OUTCOME-BASED EDUCATION') + '<h2>Accreditation evidence, every day.</h2><div class="values erp-values">' +
      [['Rules as configuration', 'Grading, CBCS and internal-mark rules follow your university’s regulations, set up rather than hard-coded.'],
       ['CO-PO attainment', 'Course and programme outcome attainment builds up from the marks faculty already enter.'],
       ['Audit-ready records', 'Every change is logged with who made it and when.']].map(([h, p], i) => '<div><span>0' + (i + 1) + '</span>' + h + '<p>' + p + '</p></div>').join('') + '</div></section>' +
    '<section class="section wrap">' + eyebrow('ONE ACCOUNT FOR EVERY ROLE') + '<h2>The right view for everyone.</h2>' +
      chips(['Management & Principal', 'IQAC coordinator', 'Head of Department', 'Faculty', 'Office staff', 'Exam cell', 'Accounts', 'Placement officer', 'Students', 'Parents']) +
      '<p>Each role sees only what it needs. Access is checked on every action.</p>' + caseLink('erp') + '</section>' +
    '<section class="section wrap">' + eyebrow('SECURITY & PRIVACY') + '<h2>Your college’s data stays yours.</h2>' + featureGrid([
      ['Separate data for every college', 'Each college has its own isolated database space and its own web address.'],
      ['Role-based access', 'Every page and action is restricted to the roles that need it.'],
      ['Change history', 'An append-only audit log records every data change.'],
      ['Built for the DPDP Act', 'Consent records, data export and deletion, and hosting in India are part of the pilot plan.']]) + '</section>' +
    '<section class="cta wrap">' + eyebrow('PILOT PROGRAMME 2027') + '<h2>Bring College ERP to your campus.</h2><p>We are working with a small group of colleges for the first pilot. Book a demo and tell us about your institution.</p>' + btn('Book a demo', '/products/college-erp/demo') + '</section></div>';

  function productCta(kicker, h, p, service, label = 'Talk to us') {
    return '<section class="cta wrap">' + eyebrow(kicker) + '<h2>' + h + '</h2><p>' + p + '</p>' + btn(label, '/contact?service=' + encodeURIComponent(service)) + '</section>';
  }

  const visuals = { tend: tendVisual, tendCard: tendCardVisual, pandiyan: pandiyanVisual, erp: erpVisual };
  return { homeProducts, productsPage, pandiyanPage, erpPage, visuals };
};
