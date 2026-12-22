// College ERP demo request page and its server-side validation.
// Requests are emailed to the enquiry inbox through the same outbox as project enquiries.
module.exports = function createErpDemo({ esc, eyebrow, intro }) {
  const roles = ['Principal', 'Management / Trustee', 'IQAC coordinator', 'Head of Department', 'Faculty', 'Office / administration', 'Other'];
  const sizes = ['Under 500', '500 – 1,000', '1,000 – 3,000', '3,000 – 10,000', 'Over 10,000'];
  const modules = ['QR attendance', 'Internal marks & CO-PO attainment', 'NAAC / NBA evidence', 'Fees & UPI payments', 'WhatsApp parent alerts', 'Principal dashboard', 'Bulk Excel import'];
  const pilot = ['Yes, we are interested in the 2027 pilot', 'Just a demo for now'];
  const contactBy = ['Email', 'Phone call', 'WhatsApp'];

  const options = list => list.map(x => '<option>' + esc(x) + '</option>').join('');
  const radios = (name, list, required) => list.map((x, i) =>
    '<label class="choice"><input type="radio" name="' + name + '" value="' + esc(x) + '"' + (required && i === 0 ? ' required' : '') + '> <span>' + esc(x) + '</span></label>').join('');

  const page = () => '<div class="erp-demo">' +
    intro('COLLEGE ERP · PILOT 2027', 'Book a College ERP demo.', 'See how attendance, internal marks, CO-PO attainment, fees and parent alerts work together, and how they build your NAAC and NBA evidence as you go.') +
    '<section class="wrap demo-layout">' +
      '<aside class="demo-aside">' + eyebrow('WHAT TO EXPECT') +
        '<ol class="demo-steps">' +
          '<li><strong>Tell us about your college</strong><span>It takes about two minutes.</span></li>' +
          '<li><strong>We reply to arrange a time</strong><span>By email, phone or WhatsApp, whichever you prefer.</span></li>' +
          '<li><strong>An online walkthrough</strong><span>Focused on the modules your college cares about, with time for your questions.</span></li>' +
        '</ol>' +
        '<p class="demo-note">College ERP is in development. The demo shows the modules being built for a small group of pilot colleges in early 2027.</p>' +
        '<p class="demo-note"><a href="/case-studies/college-erp">Read how we are building it →</a></p>' +
      '</aside>' +
      '<form id="demo-form" class="api-form" data-endpoint="/api/erp-demo" data-sending="Sending your request…" data-done="Thank you! Your demo request has been sent. We will be in touch to arrange a time.">' +
        '<div class="form-grid">' +
          '<label>Your name<input name="name" required maxlength="80" autocomplete="name"></label>' +
          '<label>Your role<select name="role" required><option value="">Select your role</option>' + options(roles) + '</select></label>' +
          '<label>Email address<input name="email" type="email" required maxlength="254" autocomplete="email"></label>' +
          '<label>Phone or WhatsApp <small>(optional)</small><input name="phone" type="tel" maxlength="20" autocomplete="tel" inputmode="tel" pattern="[+0-9 ()-]{10,20}" placeholder="+91 98765 43210"></label>' +
          '<label>College name<input name="college" required maxlength="160" autocomplete="organization"></label>' +
          '<label>City and state<input name="city" required maxlength="100" placeholder="e.g. Theni, Tamil Nadu"></label>' +
          '<label>Affiliated university <small>(optional)</small><input name="university" maxlength="120" placeholder="e.g. Anna University"></label>' +
          '<label>Number of students<select name="students" required><option value="">Select a range</option>' + options(sizes) + '</select></label>' +
          '<fieldset class="full choices"><legend>Most interested in <small>(optional)</small></legend><div class="choice-grid">' +
            modules.map(m => '<label class="choice"><input type="checkbox" name="modules" value="' + esc(m) + '"> <span>' + esc(m) + '</span></label>').join('') + '</div></fieldset>' +
          '<fieldset class="full choices"><legend>Pilot programme</legend><div class="choice-grid">' + radios('pilot', pilot, true) + '</div></fieldset>' +
          '<fieldset class="full choices"><legend>Best way to reach you <small>(optional)</small></legend><div class="choice-row">' + radios('contactBy', contactBy, false) + '</div></fieldset>' +
          '<label class="full">Anything else? <small>(optional)</small><textarea name="message" maxlength="1500" rows="4" placeholder="For example: current software, number of departments, accreditation timeline."></textarea></label>' +
          '<label class="full check"><input type="checkbox" name="consent" value="yes" required> <span>I agree that Stefens &amp; Hawks may contact me about College ERP, as described in the <a href="/privacy">Privacy Policy</a>.</span></label>' +
          '<label class="trap" aria-hidden="true">Website<input name="website" tabindex="-1" autocomplete="off"></label>' +
        '</div>' +
        '<button class="button primary" type="submit">Request a demo <span aria-hidden="true">↗</span></button>' +
        '<p id="form-status" role="status" aria-live="polite"></p>' +
      '</form>' +
    '</section></div>';

  // Single-line text: no control characters (these values also go into the email subject and body).
  const line = (v, max, required) => v === undefined || v === '' ? !required :
    typeof v === 'string' && v.trim().length > 0 && v.length <= max && !/[\u0000-\u001f\u007f]/.test(v);

  // Returns the cleaned request, or null when anything is missing or invalid.
  function validate(d, validEmail) {
    if (!d || typeof d !== 'object' || d.website) return null;
    const mods = d.modules === undefined ? [] : Array.isArray(d.modules) ? d.modules : [d.modules];
    const phone = typeof d.phone === 'string' ? d.phone.trim() : '';
    const ok = line(d.name, 80, true) && roles.includes(d.role) && validEmail(d.email) &&
      line(d.college, 160, true) && line(d.city, 100, true) && line(d.university, 120, false) &&
      sizes.includes(d.students) && pilot.includes(d.pilot) &&
      (d.contactBy === undefined || d.contactBy === '' || contactBy.includes(d.contactBy)) &&
      mods.length <= modules.length && mods.every(m => modules.includes(m)) &&
      (phone === '' || /^[+0-9 ()-]{10,20}$/.test(phone) && phone.replace(/\D/g, '').length >= 10) &&
      (d.message === undefined || typeof d.message === 'string' && d.message.length <= 1500) &&
      d.consent === 'yes';
    if (!ok) return null;
    const t = v => (typeof v === 'string' ? v.trim() : '');
    return {
      kind: 'erp-demo', received: new Date().toISOString(), name: t(d.name), role: d.role, email: d.email,
      phone, college: t(d.college), city: t(d.city), university: t(d.university), students: d.students,
      modules: [...new Set(mods)], pilot: d.pilot, contactBy: d.contactBy || '', message: t(d.message)
    };
  }

  return { page, validate };
};
