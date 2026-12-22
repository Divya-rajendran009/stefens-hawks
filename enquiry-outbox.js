const fs = require('node:fs');
const path = require('node:path');
const { randomUUID } = require('node:crypto');

function createOutbox(directory, mail) {
  const folder = path.join(directory, 'outbox');
  const active = new Set();
  async function deliver(file) {
    if (active.has(file)) return false;
    active.add(file);
    try {
      const item = JSON.parse(fs.readFileSync(file, 'utf8'));
      if (item.sent) { fs.unlinkSync(file); return true; }
      if (item.nextAttempt > Date.now()) return false;
      try {
        await mail.sendEnquiry(item.enquiry);
      } catch {
        item.attempts += 1;
        item.nextAttempt = Date.now() + Math.min(3600000, 60000 * 2 ** Math.min(item.attempts - 1, 6));
        fs.writeFileSync(file, JSON.stringify(item), { mode: 0o600 });
        return false;
      }
      // Mark accepted mail before removing its private queue record.
      item.sent = true;
      fs.writeFileSync(file, JSON.stringify(item), { mode: 0o600 });
      fs.unlinkSync(file);
      return true;
    } finally { active.delete(file); }
  }
  async function submit(enquiry) {
    if (!mail.configured()) throw new Error('Mail is not configured');
    if (process.env.MAIL_DIRECT === '1') { await mail.sendEnquiry(enquiry); return true; }
    fs.mkdirSync(folder, { recursive: true, mode: 0o700 });
    const file = path.join(folder, randomUUID() + '.json');
    fs.writeFileSync(file, JSON.stringify({ enquiry, attempts: 0, nextAttempt: 0 }), { flag: 'wx', mode: 0o600 });
    return await deliver(file);
  }
  let draining = false;
  async function retry() {
    if (draining || !mail.configured() || !fs.existsSync(folder)) return;
    draining = true;
    try {
      for (const name of fs.readdirSync(folder)) {
        if (/^[0-9a-f-]+\.json$/.test(name)) {
          try { await deliver(path.join(folder, name)); } catch { /* Leave the record for the next retry. */ }
        }
      }
    } finally { draining = false; }
  }
  function start() {
    if (process.env.MAIL_DIRECT === '1') return;
    const timer = setInterval(() => { retry().catch(() => {}); }, 60000);
    timer.unref();
    retry().catch(() => {});
  }
  return { submit, retry, start };
}

module.exports = { createOutbox };
