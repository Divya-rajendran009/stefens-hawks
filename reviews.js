// Customer reviews shown on the home page.
// Only real reviews from real customers go in reviews.json, and only with their permission to publish.
const fs = require('node:fs');
const path = require('node:path');

module.exports = function createReviews({ root, esc }) {
  const file = path.join(root, 'reviews.json');
  let cache = { mtime: -1, list: [] };

  function valid(r) {
    return r && r.approved === true && r.consent === true &&
      typeof r.name === 'string' && r.name.trim() && r.name.length <= 80 &&
      typeof r.quote === 'string' && r.quote.trim().length >= 10 && r.quote.length <= 600 &&
      Number.isInteger(r.rating) && r.rating >= 1 && r.rating <= 5;
  }

  function list() {
    try {
      const mtime = fs.statSync(file).mtimeMs;
      if (mtime !== cache.mtime) {
        const data = JSON.parse(fs.readFileSync(file, 'utf8'));
        cache = { mtime, list: Array.isArray(data) ? data.filter(valid) : [] };
      }
    } catch { cache = { mtime: -1, list: [] }; }
    return cache.list;
  }

  const stars = n => '<span class="stars" role="img" aria-label="' + n + ' out of 5 stars">' +
    '★'.repeat(n) + '<span class="stars-off">' + '★'.repeat(5 - n) + '</span></span>';

  function card(r) {
    const who = [r.role, r.company].filter(x => typeof x === 'string' && x.trim()).map(esc).join(', ');
    const project = typeof r.project === 'string' && r.project.trim() ? '<span class="review-project">' + esc(r.project) + '</span>' : '';
    return '<figure class="review-card">' + stars(r.rating) +
      '<blockquote>“' + esc(r.quote.trim()) + '”</blockquote>' +
      '<figcaption><span class="review-avatar" aria-hidden="true">' + esc(r.name.trim()[0].toUpperCase()) + '</span>' +
      '<span><strong>' + esc(r.name.trim()) + '</strong>' + (who ? '<small>' + who + '</small>' : '') + '</span>' + project +
      '</figcaption></figure>';
  }

  // Home page section. Hidden completely until at least one approved review exists.
  function homeSection(eyebrow) {
    const reviews = list();
    if (!reviews.length) return '';
    const avg = reviews.reduce((s, r) => s + r.rating, 0) / reviews.length;
    const summary = reviews.length > 1
      ? '<p class="review-summary">' + stars(Math.round(avg)) + ' <strong>' + avg.toFixed(1) + ' out of 5</strong> from ' + reviews.length + ' customer reviews</p>'
      : '';
    return '<section class="section wrap reviews" id="reviews"><div class="section-heading">' + eyebrow('CUSTOMER REVIEWS') +
      '<h2>What our customers say.</h2>' + summary + '</div>' +
      '<div class="review-grid">' + reviews.slice(0, 6).map(card).join('') + '</div>' +
      '<p class="review-cta">Worked with us? <a href="/contact#reviews">Share your experience</a></p></section>';
  }

  return { list, homeSection };
};
