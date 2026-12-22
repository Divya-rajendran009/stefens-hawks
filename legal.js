// Privacy Policy and Terms pages. Review both with a legal adviser before launch.
const UPDATED = '22 December 2026';

module.exports = function createLegal({ esc, intro, contactEmail }) {
  const mail = () => {
    const e = contactEmail();
    return '<a href="mailto:' + esc(e) + '">' + esc(e) + '</a>';
  };
  const section = (h, body) => '<h2>' + h + '</h2>' + body;
  const list = items => '<ul>' + items.map(i => '<li>' + i + '</li>').join('') + '</ul>';
  const wrap = (kicker, title, lead, body) => intro(kicker, title, lead) +
    '<article class="wrap legal"><p class="legal-updated">Last updated: ' + UPDATED + '</p>' + body + '</article>';

  const privacy = () => wrap('INFORMATION', 'Privacy Policy',
    'How Stefens & Hawks collects, uses and protects the personal data you share through this website.',
    section('Who we are', '<p>This website is run by Stefens &amp; Hawks (“we”, “us”). For this website, we are the Data Fiduciary under India’s Digital Personal Data Protection Act, 2023 (“DPDP Act”). You can contact us at ' + mail() + '.</p>') +
    section('What we collect', list([
      '<strong>Enquiry form:</strong> your name, email address, company (optional), the service you are interested in, budget and timeline (optional) and your project description.',
      '<strong>Review form:</strong> your name, email address, role and company (optional), what we built for you, your rating and your review. Your email address is never published; your name, role, company and review are published only if you agree and we approve it.',
      '<strong>College ERP demo requests:</strong> your name, role, email address, phone or WhatsApp number (optional), your college’s name, city, affiliated university and size, the modules you are interested in and any message.',
      '<strong>Technical data:</strong> your IP address is held in memory for up to one hour to prevent spam and abuse. It is not stored with what you send us.',
      '<strong>TendNest preview:</strong> anything you enter in the interactive preview stays in your own browser for that session. It is not sent to us.'
    ]) + '<p>We do not use advertising or tracking cookies. If we turn on website analytics, we use a privacy-friendly, cookie-free service that counts page visits without identifying you.</p>') +
    section('Why we use it', list([
      'To reply to your enquiry and discuss your project.',
      'To arrange and give a College ERP demo, and to follow up about the pilot programme if you asked about it.',
      'To check and, with your permission, publish customer reviews.',
      'To prepare a proposal or quotation if you ask for one.',
      'To protect the website against spam and misuse.'
    ]) + '<p>We process enquiry data on the basis of the consent you give when you submit the form. You can withdraw consent at any time by emailing us; this does not affect anything we did before you withdrew it.</p>') +
    section('Who we share it with', '<p>Enquiries are delivered to our business mailbox, provided by Google (Gmail), and our website is hosted by a cloud provider. These providers process data on our behalf. We do not sell your personal data or share it for marketing.</p>') +
    section('How long we keep it', '<p>We keep enquiries for as long as we need them to respond and follow up, and no longer than 24 months after our last contact with you, unless we enter into a contract with you. We then delete them.</p>') +
    section('Your rights', '<p>Under the DPDP Act you can:</p>' + list([
      'ask for a summary of the personal data we hold about you and how we use it;',
      'ask us to correct, complete, update or erase your data;',
      'withdraw your consent;',
      'nominate another person to exercise your rights if you die or become unable to; and',
      'raise a grievance with us, and if you are not satisfied, complain to the Data Protection Board of India.'
    ]) + '<p>Email ' + mail() + ' to use any of these rights. We will reply within 30 days.</p>') +
    section('Grievances', '<p>For any concern about how we handle your data, write to our grievance contact at ' + mail() + ' with the subject line “Privacy grievance”.</p>') +
    section('Our products', '<p>TendNest, Pandiyan Stores and College ERP each have their own privacy notice for people who use them. This policy covers this website only.</p>') +
    section('Children', '<p>This website is meant for businesses and adults. Please do not send us personal data about children through the enquiry form.</p>') +
    section('Changes', '<p>If we change this policy, we will update the date at the top of this page.</p>'));

  const terms = () => wrap('INFORMATION', 'Terms and Conditions',
    'The terms that apply when you use the Stefens & Hawks website.',
    section('About these terms', '<p>By using this website you agree to these terms. If you do not agree, please do not use the website.</p>') +
    section('Information on this website', '<p>We describe our services and products in good faith, but the content is general information, not an offer. Product screens, photographs and sample figures are illustrative. Features, availability and timelines may change.</p>') +
    section('Enquiries and projects', '<p>Sending an enquiry does not create a contract. The scope, price, timeline and terms of any project are agreed separately in writing.</p>') +
    section('Product previews', '<p>Interactive previews, such as the TendNest preview, are demonstrations. They do not book services, place orders or take payments.</p>') +
    section('Intellectual property', '<p>The Stefens &amp; Hawks name, logo, website design and text belong to us. Product names and logos belong to their owners. Stock photographs are used under their licences. You may not copy or reuse them without permission.</p>') +
    section('Acceptable use', '<p>Do not misuse the website, for example by sending spam through the enquiry form, trying to break its security or overloading it.</p>') +
    section('Liability', '<p>We provide this website “as is”. To the extent the law allows, we are not liable for any loss arising from your use of it, or from relying on its content.</p>') +
    section('Links', '<p>Links to other websites are provided for convenience. We are not responsible for their content.</p>') +
    section('Governing law', '<p>These terms are governed by the laws of India.</p>') +
    section('Contact', '<p>Questions about these terms? Email ' + mail() + '.</p>'));

  return { privacy, terms };
};
