/* Stefens & Hawks Learning Hub: the /learning page, the home page section and the placement partner logos.
   The courses themselves are sold and taught on a separate site, learn.stefenshawks.in. Every fact here is copied
   from that site's catalogue; when the Learning Hub changes (new courses, partners or packages), update this file. */
module.exports = ({ btn, eyebrow, esc }) => {
  const url = 'https://learn.stefenshawks.in';
  const outLink = (path, label, cls = 'primary') => '<a class="button ' + cls + '" href="' + url + path + '" rel="noopener">' + label + ' <span aria-hidden="true">↗</span></a>';

  // Placement partners, as listed on the Learning Hub (logo files are public/partner-*.png).
  const partners = [['Adroit Automation', 'adroit'], ['Apptivo', 'apptivo'], ['Ashok Leyland', 'ashok-leyland'], ['Brakes India', 'brakes-india'],
    ['ChainSys', 'chainsys'], ['Eureka Forbes', 'eureka-forbes'], ['Euro Process Automatik', 'euro-process-automatik'], ['Gainup', ''],
    ['Hyundai WIA', 'hyundai-wia'], ['Joyson Safety Systems', 'joyson'], ['Larsen & Toubro', 'larsen-toubro'], ['Lakshmi Machine Works', 'lmw'],
    ['Lucas-TVS', 'lucas-tvs'], ['MetaMax', 'metamax'], ['Motherson', 'motherson'], ['Pricol', 'pricol'], ['ReGen Infrastructure & Services', 'regen'],
    ['Roots Industries', 'roots'], ['Tata Motors', 'tata-motors'], ['Texmo Industries', 'texmo'], ['TVS', 'tvs'], ['WABCO', 'wabco'], ['Windcare India', 'windcare']];

  // A row of logos that scrolls on its own and loops: the list is drawn twice (the copy hidden from screen readers)
  // and the row moves left by exactly one list. With "reduce motion" on it stops and wraps instead (studio-pages.css).
  const slide = ([name, logo], copy) => '<li' + (copy ? ' aria-hidden="true"' : '') + '>' + (logo
    ? '<img src="/partner-' + logo + '.png" alt="' + (copy ? '' : esc(name)) + '" title="' + esc(name) + '" width="200" height="100" decoding="async">'
    : '<span title="' + esc(name) + '">' + esc(name) + '</span>') + '</li>';
  const partnerRow = () => '<div class="partner-viewport"><ul class="partner-track">' + partners.map(p => slide(p, false)).join('') + partners.map(p => slide(p, true)).join('') + '</ul></div>';
  // The home page heads the row "Trusted by" with no small label above it; the Learning Hub page keeps
  // "Our placement partners", as the Learning Hub does.
  const partnersSection = (cls = '', heading = 'Our placement partners', label = 'PLACEMENTS') => '<section class="section wrap partners ' + cls + '" aria-labelledby="partners-title"><div class="section-heading">' + (label ? eyebrow(label) : '') +
    '<h2 id="partners-title">' + heading + '</h2><p>' + partners.length + ' companies offer placements to Learning Hub learners.</p></div>' + partnerRow() + '</section>';

  // Small line icons (inline SVG, so no extra requests and no inline styles, which the CSP blocks).
  const ICONS = {
    award: '<circle cx="12" cy="9" r="6"/><path d="m8.5 13.8-1.5 7.2 5-3 5 3-1.5-7.2"/>',
    letter: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/>',
    wallet: '<rect x="3" y="6" width="18" height="13" rx="2"/><path d="M16 12.5h2M3 10h18M7 6l8-3 1 3"/>',
    target: '<circle cx="12" cy="12" r="8"/><circle cx="12" cy="12" r="4"/><circle cx="12" cy="12" r=".6"/>',
    play: '<rect x="3" y="4" width="18" height="14" rx="2"/><path d="m10 8.5 5 2.5-5 2.5zM8 21h8"/>',
    code: '<path d="m8 8-4 4 4 4M16 8l4 4-4 4M13.5 5l-3 14"/>',
    paper: '<path d="M7 3h7l4 4v14H7z"/><path d="M14 3v4h4M10 12h5M10 16h5"/>',
    timer: '<circle cx="12" cy="13" r="8"/><path d="M12 9v4l2.5 2M10 2h4"/>',
    scale: '<path d="M12 4v16M6 20h12M5 8h14M5 8l-2.5 6a3 3 0 0 0 5 0zM19 8l-2.5 6a3 3 0 0 0 5 0z"/>',
    layers: '<path d="m12 3 9 5-9 5-9-5z"/><path d="m3 13 9 5 9-5"/>',
    screen: '<rect x="3" y="4" width="18" height="12" rx="2"/><path d="M8 20h8M12 16v4"/>',
    server: '<rect x="4" y="4" width="16" height="7" rx="1.5"/><rect x="4" y="13" width="16" height="7" rx="1.5"/><path d="M8 7.5h.01M8 16.5h.01"/>',
    coffee: '<path d="M4 9h13v5a5 5 0 0 1-5 5H9a5 5 0 0 1-5-5z"/><path d="M17 10h1.5a2.5 2.5 0 0 1 0 5H17M8 3v3M12 3v3"/>',
    pen: '<path d="M4 20h4L19 9l-4-4L4 16z"/><path d="m13.5 6.5 4 4"/>',
    chart: '<path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/>',
    arrow: '<path d="M7 17 17 7M9 7h8v8"/>'};
  const icon = n => '<svg class="lh-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false">' + ICONS[n] + '</svg>';
  const photo = (name, alt, eager) => '<img src="/photo-' + name + '.webp" alt="' + esc(alt) + '" width="1400" height="934" ' + (eager ? 'fetchpriority="high"' : 'loading="lazy"') + ' decoding="async">';
  // A number that counts up when it scrolls into view (client.js). Without JavaScript it simply shows the final value.
  const count = (to, prefix = '') => '<strong class="lh-count" data-to="' + to + '" data-prefix="' + prefix + '">' + prefix + Number(to).toLocaleString('en-IN') + '</strong>';
  const stat = ([to, label, prefix]) => '<div>' + count(to, prefix) + '<span>' + esc(label) + '</span></div>';
  const points = list => '<ul class="lh-points lh-reveal lh-stagger">' + list.map(([i, t]) => '<li>' + icon(i) + '<span>' + esc(t) + '</span></li>').join('') + '</ul>';

  const packages = [['layers', 'Full stack developer'], ['screen', 'Front end developer'], ['server', 'Back end developer (Python)'],
    ['coffee', 'Back end developer (Java)'], ['pen', 'UI/UX designer'], ['chart', 'Data & AI']];
  const perks = [['award', 'Government-certified certificate'], ['letter', 'Letter of recommendation'],
    ['wallet', 'Paid internship, from ₹20,000 a month'], ['target', 'Placement preparation and mock interviews']];
  const courses = ['Data Structures & Algorithms', 'HTML Foundations', 'CSS Essentials', 'JavaScript Fundamentals', 'Python for Beginners',
    'SQL and Databases', 'React Essentials', 'C Programming', 'C++ Programming', 'Java Foundations', 'Spring Boot APIs', 'Backend & APIs',
    'Computer Science Core', 'Data Science & AI Foundations', 'Linux, DevOps & Cloud', 'System Design', 'Database Design & NoSQL', 'Git & GitHub',
    'UI/UX Design', 'Quantitative Aptitude', 'Logical Reasoning', 'Verbal Ability', 'Interview & Career Preparation'];
  // Two rows of course names that drift in opposite directions; like the logo row, each list is drawn twice.
  const marqueeRow = (list, cls) => '<div class="course-row ' + cls + '"><ul>' + [0, 1].map(copy => list.map(c => '<li' + (copy ? ' aria-hidden="true"' : '') + '>' + esc(c) + '</li>').join('')).join('') + '</ul></div>';
  const courseMarquee = () => '<div class="course-marquee">' + marqueeRow(courses.slice(0, 12), 'row-a') + marqueeRow(courses.slice(12), 'row-b') + '</div>';

  // Which classes are open and which are coming soon is copied from the Learning Hub's catalogue.
  const boards = [['CBSE', [[6, 1], [7, 1], [8, 1], [9, 0], [10, 1], [11, 0], [12, 1]]], ['Tamil Nadu State Board', [[9, 0], [10, 0], [11, 0], [12, 1]]]];
  const boardsHTML = () => '<div class="lh-boards">' + boards.map(([name, cls]) => '<div><p>' + esc(name) + '</p><div class="lh-classes">' +
    cls.map(([g, open]) => '<span class="' + (open ? 'open' : '') + '" title="Class ' + g + (open ? ', available' : ', coming soon') + '">' + g + '</span>').join('') + '</div></div>').join('') +
    '<p class="lh-legend"><span class="open"></span>Available <span></span>Coming soon</p></div>';

  const exams = [['UPSC', 'IAS · IPS · IFS', 'upsc.gov.in'], ['TNPSC Group 1', 'Deputy Collector · DSP', 'tnpsc.gov.in'], ['TNPSC Group 2', 'Group 2 and 2A posts', 'tnpsc.gov.in'],
    ['TNPSC Group 4', 'VAO · Junior Assistant', 'tnpsc.gov.in'], ['SSC CGL', 'Central government Group B and C', 'ssc.gov.in'], ['Bank PO', 'IBPS and SBI', 'ibps.in'],
    ['RRB NTPC', 'Indian Railways', 'indianrailways.gov.in'], ['JEE Main', 'NITs · IIITs · JEE Advanced', 'jeemain.nta.nic.in'], ['NEET UG', 'MBBS · BDS · AYUSH', 'neet.nta.nic.in'], ['CAT', 'MBA at the IIMs', 'iimcat.ac.in']];
  const examGrid = () => '<div class="lh-exams lh-reveal lh-stagger">' + exams.map(([n, t, site]) => '<a href="https://' + site + '/" rel="noopener noreferrer" title="Official website: ' + site + '"><strong>' + esc(n) + '</strong><span>' + esc(t) + '</span></a>').join('') + '</div>';

  const govBadge = '<p class="lh-gov">' + icon('award') + '<span>In collaboration with the Central Government and the Government of Tamil Nadu</span></p>';

  const page = () =>
    '<section class="wrap lh-hero"><div class="lh-hero-copy">' + eyebrow('STEFENS & HAWKS LEARNING HUB') +
      '<h1>Courses, school classes and exam preparation.</h1><p>For college students, school students and exam aspirants, with a government-certified certificate.</p>' +
      '<div class="actions">' + outLink('', 'Open the Learning Hub') + '<a class="button secondary" href="#career">Explore</a></div></div>' +
      '<div class="lh-hero-photo">' + photo('learn-college', 'Two college students working together on a laptop', true) +
        '<div class="lh-float">' + icon('wallet') + '<div><strong>₹20,000 a month</strong><span>internship stipend</span></div></div></div></section>' +
    '<section class="wrap lh-stats lh-reveal lh-stagger" aria-label="The Learning Hub in numbers">' + [[23, 'tech courses'], [333, 'chapters'], [205, 'hands-on labs'], [exams.length, 'competitive exams']].map(stat).join('') + '</section>' +
    '<nav class="wrap lh-tabs" aria-label="Learning Hub sections"><a href="#career">Career courses</a><a href="#school">School classes</a><a href="#exams">Competitive exams</a></nav>' +

    '<section class="section wrap lh-block" id="career"><div class="lh-block-head">' + eyebrow('FOR COLLEGE STUDENTS') +
      '<h2>Career packages</h2><p>Six months, about two hours a day, then a paid internship.</p></div>' +
      '<div class="lh-packages lh-reveal lh-stagger">' + packages.map(([i, n]) => '<div>' + icon(i) + '<span>' + esc(n) + '</span></div>').join('') + '</div>' +
      '<div class="lh-perks lh-reveal lh-stagger">' + perks.map(([i, t]) => '<div>' + icon(i) + '<span>' + esc(t) + '</span></div>').join('') + '</div>' +
      '<p class="lh-sub">Or take any of the ' + courses.length + ' courses on its own</p>' + courseMarquee() +
      '<div class="actions lh-center">' + outLink('/index.html#/', 'See packages and prices') + '</div></section>' +

    '<section class="section wrap lh-split" id="school"><div class="lh-split-photo">' + photo('learn-school', 'Three school students in uniform') + govBadge + '</div>' +
      '<div class="lh-split-copy">' + eyebrow('CLASSES 6 TO 12') + '<h2>School classes</h2><p class="lh-lead">CBSE and Tamil Nadu State Board, every subject, chapter by chapter.</p>' +
      points([['award', 'Government-certified certificate'], ['play', 'A lesson, animated explainer and quiz for every chapter'], ['code', 'Coding and AI beyond the syllabus']]) +
      boardsHTML() + '<div class="actions">' + outLink('/index.html#/school', 'Find your class') + '</div></div></section>' +

    '<section class="section wrap lh-split lh-flip" id="exams"><div class="lh-split-photo">' + photo('learn-exams', 'A student smiling with a book') +
        '<p class="lh-gov lh-soon">' + icon('timer') + '<span>Opening soon</span></p></div>' +
      '<div class="lh-split-copy">' + eyebrow('COMPETITIVE EXAMS') + '<h2>PYQs and mock tests</h2><p class="lh-lead">Practise for ' + exams.length + ' exams in the exact pattern of the real paper.</p>' +
      points([['paper', 'Previous year question papers'], ['timer', 'Full-length timed mock tests'], ['scale', 'Same questions, marks, time and negative marking as the real exam']]) +
      '<div class="actions">' + outLink('/index.html#/exams', 'See the exams') + '</div></div>' + examGrid() + '</section>' +

    partnersSection('learning-partners', 'Our placement partners', '') +
    '<section class="cta wrap lh-cta"><h2>Start learning today</h2><p>Sign up with your name and mobile number.</p>' + outLink('', 'Go to learn.stefenshawks.in') + '</section>';

  // Home page: three photo cards (career, school, exams), a row of numbers, then the partner logos under "Trusted by".
  const tracks = [
    ['career', 'learn-college', 'Two college students working on a laptop', 'College students', 'Career courses', '6 career packages and a paid internship from ₹20,000 a month.'],
    ['school', 'learn-school', 'Three school students in uniform', 'Classes 6 to 12', 'School classes', 'CBSE and Tamil Nadu State Board, with the Central and Tamil Nadu governments.'],
    ['exams', 'learn-exams', 'A student smiling with a book', exams.length + ' exams', 'Competitive exams', 'PYQs and mock tests for UPSC, TNPSC, SSC, Bank PO, Railways, JEE, NEET and CAT.']];
  const homeSection = () => '<section class="section wrap lh-home"><div class="lh-home-head">' + eyebrow('LEARNING HUB') + '<h2>Stefens & Hawks Learning Hub</h2>' +
      '<p>Learn with a government-certified certificate, from school to your first job.</p><div class="actions">' + btn('Explore the Learning Hub', '/learning') + outLink('', 'Open the Learning Hub', 'secondary') + '</div></div>' +
    '<div class="lh-tracks lh-reveal lh-stagger">' + tracks.map(([id, img, alt, tag, h, p]) => '<a class="lh-track" href="/learning#' + id + '">' + photo(img, alt) +
      '<div class="lh-track-body"><span class="lh-tag">' + esc(tag) + '</span><h3>' + esc(h) + '</h3><p>' + esc(p) + '</p><span class="lh-go">' + icon('arrow') + '</span></div></a>').join('') + '</div>' +
    '<div class="lh-stats lh-reveal lh-stagger">' + [[23, 'tech courses'], [205, 'hands-on labs'], [exams.length, 'competitive exams'], [20000, 'monthly internship stipend', '₹']].map(stat).join('') + '</div>' +
    '</section>';
  const homePartners = () => partnersSection('home-partners', 'Trusted by', '');

  return { url, page, homeSection, homePartners };
};
