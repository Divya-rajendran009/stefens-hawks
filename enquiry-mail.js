const fs = require('node:fs');
const path = require('node:path');
const tls = require('node:tls');
const { once } = require('node:events');
const { randomUUID } = require('node:crypto');

const recipient = 'stefenshawks@gmail.com';
const validEmail = value => typeof value === 'string' && value.length <= 254 && /^[A-Za-z0-9.!#$%&'*+/=?^_`{|}~-]+@[A-Za-z0-9](?:[A-Za-z0-9.-]*[A-Za-z0-9])?\.[A-Za-z]{2,63}$/.test(value);

function loadMailEnvironment(root) {
  const file = path.join(root, '.env');
  if (!fs.existsSync(file)) return;
  for (const line of fs.readFileSync(file, 'utf8').split(/\r?\n/)) {
    const match = /^\s*(GMAIL_USER|GMAIL_APP_PASSWORD)\s*=\s*(.*?)\s*$/.exec(line);
    if (!match || process.env[match[1]] !== undefined) continue;
    let value = match[2];
    if ((value.startsWith('"') && value.endsWith('"')) || (value.startsWith("'") && value.endsWith("'"))) value = value.slice(1, -1);
    process.env[match[1]] = value;
  }
}

function configured() {
  return validEmail(process.env.GMAIL_USER || recipient) && Boolean(process.env.GMAIL_APP_PASSWORD?.replace(/\s/g, ''));
}

function messageFor(enquiry, sender) {
  if (!validEmail(sender) || !validEmail(enquiry.email)) throw new Error('Invalid email address');
  const body = [
    'New Stefens & Hawks website enquiry', '',
    'Name: ' + enquiry.name, 'Email: ' + enquiry.email,
    'Company: ' + (enquiry.company || 'Not provided'),
    'Service: ' + enquiry.service, 'Budget: ' + (enquiry.budget || 'Not provided'),
    '', 'Project description:', enquiry.description
  ].join('\n');
  const encoded = Buffer.from(body, 'utf8').toString('base64').match(/.{1,76}/g).join('\r\n');
  return [
    'From: Stefens & Hawks Website <' + sender + '>',
    'To: <' + recipient + '>', 'Reply-To: <' + enquiry.email + '>',
    'Subject: New website enquiry', 'Date: ' + new Date().toUTCString(),
    'Message-ID: <' + randomUUID() + '@stefenshawks.local>',
    'MIME-Version: 1.0', 'Content-Type: text/plain; charset=UTF-8',
    'Content-Transfer-Encoding: base64', '', encoded
  ].join('\r\n');
}

async function sendEnquiry(enquiry) {
  if (!configured()) throw new Error('Mail is not configured');
  const sender = process.env.GMAIL_USER || recipient;
  const password = process.env.GMAIL_APP_PASSWORD.replace(/\s/g, '');
  const message = messageFor(enquiry, sender);
  const socket = tls.connect({host:'smtp.gmail.com', port:465, servername:'smtp.gmail.com', rejectUnauthorized:true});
  socket.setTimeout(20000, () => socket.destroy(new Error('Mail connection timed out')));
  // Keep an error listener attached throughout the SMTP conversation.
  socket.on('error', () => {});
  let buffer = '';
  try {
    await once(socket, 'secureConnect');
    const reader = socket[Symbol.asyncIterator]();
    async function reply(expected) {
      let code;
      for (;;) {
        let newline;
        while ((newline = buffer.indexOf('\n')) < 0) {
          const chunk = await reader.next();
          if (chunk.done) throw new Error('Mail connection closed');
          buffer += chunk.value.toString('utf8');
          if (buffer.length > 65536) throw new Error('Invalid mail response');
        }
        const line = buffer.slice(0, newline).replace(/\r$/, '');
        buffer = buffer.slice(newline + 1);
        const match = /^(\d{3})([ -])/.exec(line);
        if (!match || (code && code !== Number(match[1]))) throw new Error('Invalid mail response');
        code = Number(match[1]);
        if (match[2] === ' ') {
          if (!expected.includes(code)) throw new Error('Mail server rejected request (' + code + ')');
          return code;
        }
      }
    }
    async function command(line, expected) { socket.write(line + '\r\n'); return reply(expected); }
    await reply([220]);
    await command('EHLO localhost', [250]);
    const auth = Buffer.from('\0' + sender + '\0' + password).toString('base64');
    if (await command('AUTH PLAIN ' + auth, [235,334]) === 334) await command(auth, [235]);
    await command('MAIL FROM:<' + sender + '>', [250]);
    await command('RCPT TO:<' + recipient + '>', [250,251]);
    await command('DATA', [354]);
    await command(message + '\r\n.', [250]);
    socket.end('QUIT\r\n');
  } catch (error) {
    socket.destroy();
    throw error;
  }
}

module.exports = { recipient, validEmail, loadMailEnvironment, configured, messageFor, sendEnquiry };
