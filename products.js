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
      text: 'Home services and repairs, in one app.',
      chips: tendCats, url: '/products/tendnest', cta: 'Explore TendNest', visual: () => tendVisual, cardVisual: tendCardVisual },
    { id: 'pandiyan', name: 'Pandiyan Stores', mark: '◉', status: 'Web store · Android app', title: 'Groceries and daily essentials, delivered.',
      text: 'An online supermarket for Theni. Search in Tamil or English, pay cash on delivery.',
      chips: ['Vegetables', 'Dairy', 'Rice & grains', 'Pantry', 'Toiletries', 'Clothing'], url: '/products/pandiyan-stores', cta: 'Explore Pandiyan Stores', visual: () => pandiyanVisual() },
    { id: 'erp', name: 'College ERP', mark: '◆', status: 'Pilot 2027', title: 'Run your college. Be accreditation-ready.',
      text: 'Attendance, marks, fees and parent alerts that build your NAAC and NBA evidence.',
      chips: ['QR attendance', 'CO-PO attainment', 'Fees & UPI', 'WhatsApp alerts', 'Principal dashboard'], url: '/products/college-erp', cta: 'Explore College ERP', visual: erpVisual }
  ];
  const caseUrls = { tendnest: '/case-studies/tendnest', pandiyan: '/case-studies/pandiyan-stores', erp: '/case-studies/college-erp' };
  const caseLink = id => '<p class="case-link"><a href="' + caseUrls[id] + '">Read the case study →</a></p>';
  const feature = (p, flip) => '<div class="feature' + (flip ? ' feature-flip' : '') + '" id="product-' + p.id + '">' + p.visual() +
    '<div class="feature-copy"><div class="product-tag">' + p.mark + ' &nbsp; ' + p.name + ' <small>' + p.status + '</small></div><h3>' + p.title + '</h3><p>' + p.text + '</p>' +
    chips(p.chips) + '<div class="actions">' + btn(p.cta, p.url) + btn('Case study', caseUrls[p.id], 'secondary') + '</div></div></div>';

  const homeProducts = () => '<section class="section wrap"><div class="section-heading">' + eyebrow('OUR PRODUCTS') + '<h2>Built by us. Used every day.</h2><p>Our own products, built to the same standard as client work. <a class="inline-link" href="/case-studies">Case studies →</a></p></div><div class="product-cards">' +
    products.map(p => '<a class="product-card product-card-' + p.id + '" href="' + p.url + '"><div class="product-card-visual">' + (p.cardVisual || p.visual)() + '</div><div class="product-card-copy"><span class="product-card-tag">' + p.name + ' · ' + p.status + '</span><h3>' + p.title + '</h3><span class="learn">Explore ' + p.name + ' ↗</span></div></a>').join('') +
    '</div></section>';

  const productsPage = () => intro('OUR PRODUCTS', 'Ideas we’re building.', 'Home help, groceries and college administration.') +
    '<section class="section wrap product-stack">' + products.map((p, i) => feature(p, i % 2 === 1)).join('') + '</section>' + cta;

  /* ---------- Pandiyan Stores page ---------- */
  const pandiyanPage = () => '<div class="product-page pandiyan-page">' +
    intro('A STEFENS & HAWKS PRODUCT', 'Your neighbourhood supermarket, online.', 'Groceries and daily essentials from Theni, delivered to your door.') +
    '<div class="wrap product-hero-visual">' + pandiyanVisual(true) + '</div>' +
    '<section class="section wrap">' + eyebrow('FOR SHOPPERS') + '<h2>Shopping that feels local.</h2>' + featureGrid([
      ['Tamil or English search', 'Find anything, even with typos.'],
      ['Quick reorder', 'Saved lists and past orders.'],
      ['Clear checkout', 'Cash on delivery, no surprises.'],
      ['Order tracking', 'From packing to your door.']]) + '</section>' +
    '<section class="section wrap">' + eyebrow('SHOP BY CATEGORY') + '<h2>Everything for the week.</h2><div class="cards pandiyan-cats">' +
      [['pandiyan-fresh', 'Fresh vegetables on a green counter', 'Vegetables & fruit'], ['pandiyan-pantry', 'Rice, lentils and pantry staples', 'Rice, grains & pantry'], ['pandiyan-care', 'Toiletries and personal care products', 'Toiletries & everyday care']]
        .map(([n, a, h]) => '<div class="service-card category-photo-card">' + photo(n, a, 'card-photo') + '<h3>' + h + '</h3></div>').join('') +
      '</div></section>' +
    '<section class="section wrap">' + eyebrow('FOR THE STORE TEAM') + '<h2>Run the shop from one workspace.</h2>' + featureGrid([
      ['Catalogue and stock', 'Products, prices and offers.'],
      ['Barcode picking', 'Every order packed right.'],
      ['Delivery partners', 'Each sees only their own trips.'],
      ['Hours and areas', 'Opening hours and PIN codes.']]) + '</section>' +
    '<section class="section wrap">' + eyebrow('HOW IT WORKS') + '<h2>From basket to doorstep.</h2>' +
      steps([['Browse', 'Search or pick a category.'], ['Basket', 'Choose sizes and quantities.'], ['Checkout', 'Pay cash on delivery.'], ['Delivered', 'Packed and tracked.']]) +
      '<p>Photos are illustrative.</p>' + caseLink('pandiyan') + '</section>' +
    productCta('WANT A STORE LIKE THIS?', 'Bring your shop online.', 'We build online stores for local businesses.', 'Online Store / E-commerce') + '</div>';

  /* ---------- College ERP page ---------- */
  const erpPage = () => '<div class="product-page erp-page">' +
    intro('A STEFENS & HAWKS PRODUCT', 'The college ERP that gets you accreditation-ready.', 'Daily college operations that build your NAAC and NBA evidence.') +
    '<div class="wrap hero-actions">' + btn('Book a demo', '/products/college-erp/demo') + btn('Read the case study', '/case-studies/college-erp', 'secondary') + '</div>' +
    '<div class="wrap product-hero-visual">' + erpVisual() + '</div>' +
    '<section class="section wrap">' + eyebrow('PILOT MODULES') + '<h2>Everything a college runs on.</h2>' + featureGrid([
      ['QR attendance', 'Under 30 seconds per class.'],
      ['Shortage warnings', 'Alerts before 75% is missed.'],
      ['Marks and CO-PO', 'Attainment calculated for you.'],
      ['Fees and UPI', 'Paid to the college’s own account.'],
      ['Parent alerts', 'Absences and fees on WhatsApp.'],
      ['Principal dashboard', 'Every department at a glance.']]) + '</section>' +
    '<section class="section wrap">' + eyebrow('BUILT FOR OUTCOME-BASED EDUCATION') + '<h2>Accreditation evidence, every day.</h2><div class="values erp-values">' +
      [['Your university’s rules', 'Set up, not hard-coded.'],
       ['CO-PO from daily marks', 'No extra data entry.'],
       ['Audit-ready', 'Every change is logged.']].map(([h, p], i) => '<div><span>0' + (i + 1) + '</span>' + h + '<p>' + p + '</p></div>').join('') + '</div></section>' +
    '<section class="section wrap">' + eyebrow('ONE ACCOUNT FOR EVERY ROLE') + '<h2>The right view for everyone.</h2>' +
      chips(['Management & Principal', 'IQAC coordinator', 'Head of Department', 'Faculty', 'Office staff', 'Exam cell', 'Accounts', 'Placement officer', 'Students', 'Parents']) +
      '<p>Each role sees only what it needs.</p>' + caseLink('erp') + '</section>' +
    '<section class="section wrap">' + eyebrow('SECURITY & PRIVACY') + '<h2>Your college’s data stays yours.</h2>' + featureGrid([
      ['Separate data', 'Every college is isolated.'],
      ['Role-based access', 'Checked on every action.'],
      ['DPDP Act ready', 'Consent, export and India hosting.']]) + '</section>' +
    '<section class="cta wrap">' + eyebrow('PILOT PROGRAMME 2027') + '<h2>Bring College ERP to your campus.</h2><p>A small pilot group starts in early 2027.</p>' + btn('Book a demo', '/products/college-erp/demo') + '</section></div>';

  function productCta(kicker, h, p, service, label = 'Talk to us') {
    return '<section class="cta wrap">' + eyebrow(kicker) + '<h2>' + h + '</h2><p>' + p + '</p>' + btn(label, '/contact?service=' + encodeURIComponent(service)) + '</section>';
  }

  const visuals = { tend: tendVisual, tendCard: tendCardVisual, pandiyan: pandiyanVisual, erp: erpVisual };
  return { homeProducts, productsPage, pandiyanPage, erpPage, visuals };
};
