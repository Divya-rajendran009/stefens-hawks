# Stefens & Hawks

A responsive, motion-led company website with dedicated services, products, TendNest, about and contact pages.

## Run locally

Install Node.js 18 or later, then run:

    npm start

Open http://localhost:3000. No package installation is required.

## Configuration

- PORT sets the HTTP port, default 3000.
- SITE_URL sets the public origin used in the sitemap, for example https://example.com.
- ENQUIRY_DIR sets the private mail queue directory. The default is private-data inside the project. Use a persistent, access-controlled directory in production.

## Contact email delivery

Enquiries are sent to `stefenshawks@gmail.com` using Gmail SMTP. Copy `.env.example` to `.env` and set `GMAIL_APP_PASSWORD` to a Google app password for the account in `GMAIL_USER`. The default sender is `stefenshawks@gmail.com`. Restart the server after changing the file. Environment variables take precedence over `.env`.

Google requires 2-Step Verification for app passwords and may not offer them for every account. See https://support.google.com/accounts/answer/185833. Use an app password, never the regular account password. Keep `.env` private and do not commit or share it.

The form validates on the client and server, includes a honeypot and rate limiting, and queues mail privately before sending. Temporary delivery failures are retried while the server runs. If mail is unconfigured, the form reports that delivery is unavailable. For public deployment, use HTTPS, persistent private storage, a shared rate limiter and an appropriate retention policy. The queue and rate limiter are designed for one server instance.

## Hosting on MilesWeb (cPanel / DirectAdmin)

Step-by-step guide: [docs/MILESWEB-SETUP.md](docs/MILESWEB-SETUP.md). In short: upload the files to a folder outside `public_html`, create a Node.js app with `server.js` as the startup file, and set `SITE_URL` and `TRUST_PROXY=1`.

## Hosting on Render

The included `render.yaml` defines a free Node web service. Create a Blueprint from this repository in the [Render Dashboard](https://dashboard.render.com/). The service uses `MAIL_DIRECT=1` because free instances have ephemeral storage. Failed deliveries return an error so the visitor can retry.

Render free services block outbound SMTP ports. For email on the free plan, configure Gmail API OAuth credentials in the service's Environment settings. Set `GMAIL_OAUTH_CLIENT_ID`, `GMAIL_OAUTH_CLIENT_SECRET` and `GMAIL_OAUTH_REFRESH_TOKEN` for the Gmail account in `GMAIL_USER`, with the `https://www.googleapis.com/auth/gmail.send` scope. Enable the Gmail API in the Google Cloud project and obtain an offline refresh token using Google's [server-side authorization flow](https://developers.google.com/workspace/gmail/api/auth/web-server). Keep all credentials in the dashboard's secret environment settings.

On a paid service that allows outbound SMTP, `GMAIL_APP_PASSWORD` can be used instead. Never commit credentials. After connecting your owned domain in Render's Custom Domains settings, set `SITE_URL` to its HTTPS origin and follow Render's DNS instructions.

## Content and identity

The supplied logo uses “Stefens & Hawks”, while the brief also uses “StefanHawks”. This implementation follows the supplied logo. Confirm the preferred spelling before publishing.

TendNest screens are illustrative product concepts. The page identifies the proposed service journey as planned. Confirm the actual product capabilities before updating the copy.

Privacy and terms pages contain introductory information and should be reviewed for the actual operating jurisdiction and practices before launch. Contact and social URLs were omitted because none were provided.

## Structure

- server.js renders accessible pages, serves assets and handles enquiries.
- public/style.css contains responsive design tokens and layouts. public/upgrades.css adds product, contact and legal styles, the phone layout and dark mode.
- public/client.js handles navigation, form submission, scroll reveals and the animated 3D form.
- public/mark.png is the supplied logo monogram, prepared with a transparent background.

Motion respects reduced-motion settings. The visual system uses system fonts and a custom canvas renderer to avoid external dependencies.

Optional settings

- SITE_URL: the public HTTPS origin, e.g. https://stefenshawks.com. Used for canonical links, share images, the sitemap and HSTS. Set it before launch.
- CONTACT_EMAIL: the email shown in the footer, contact page and legal pages. Defaults to stefenshawks@gmail.com.
- SOCIAL_URL: an HTTPS social profile (e.g. LinkedIn), shown in the footer and in search-engine structured data.
- WHATSAPP_NUMBER: digits with country code, e.g. 919876543210. Adds a floating WhatsApp button and footer link.
- BOOKING_URL: an HTTPS booking page (Calendly, Cal.com). Adds a "Book a call" button on the contact page.
- GOOGLE_SITE_VERIFICATION / BING_SITE_VERIFICATION: the code from Google Search Console or Bing Webmaster Tools (HTML tag method). The site adds the meta tag so you can verify ownership and submit /sitemap.xml.
- PLAUSIBLE_DOMAIN or CF_ANALYTICS_TOKEN: turns on cookie-free analytics (Plausible, or Cloudflare Web Analytics) and allows it in the Content-Security-Policy.

## Products

- TendNest: /products/tendnest, with an interactive preview at /products/tendnest/app.
- Pandiyan Stores: /products/pandiyan-stores. Online supermarket and Android app for Theni, Tamil Nadu.
- College ERP: /products/college-erp. Cloud ERP for Indian colleges, pilot in 2027.

Product page content lives in products.js. Privacy and terms content lives in legal.js; review both with a legal adviser before launch.

## Case studies

`/case-studies` lists one case study per product (TendNest, Pandiyan Stores, College ERP). All the text lives in `case-studies.js`. Each study covers the challenge, what was built, key decisions, the technology, and an honest status line.

Keep them factual: only add results, numbers or customer quotes that are real, and update the **Status** line and `updated` date whenever a product launches or changes. When you finish a client project, you can add it as a new entry in the same list (with the client's permission).

## Customer reviews

The home page shows a "What our customers say" section, but only once `reviews.json` has at least one approved review. While the file is an empty list (`[]`), the section is hidden.

Only publish real reviews from real customers who agreed to it. Never write or edit reviews yourself.

1. Customers send a review from **/review** (linked in the footer and under the reviews section). They choose a star rating and tick a box allowing you to publish it.
2. The review is emailed to the enquiry inbox with the subject "New customer review (x/5) - needs approval". The email includes a ready-made entry.
3. Check that the person really is a customer. Then paste the entry into the list in `reviews.json`, commit and deploy.

Each entry looks like this. `role`, `company` and `project` are optional. The customer's email address is never published.

```json
{ "name": "…", "role": "…", "company": "…", "project": "Website", "rating": 5,
  "quote": "…", "date": "2027-01-15", "consent": true, "approved": true }
```

An entry is shown only when `consent` and `approved` are both `true`. To hide a review, set `approved` to `false`. The site shows up to six reviews. It does not add star ratings to Google's structured data, because Google ignores (and can penalise) reviews a company publishes about itself.

## Visual assets

The TendNest product sections use the two supplied app screenshots. Select either screen to view it at full size. The homepage renders the supplied SH monogram with a WebGL bevel and studio lighting, with a static logo fallback when WebGL is unavailable.

The TendNest page includes an interactive preview. Open `/products/tendnest/app` for the standalone experience. Service selection, scheduling, nearby requests, request history and preferences work locally in the browser session. The preview does not dispatch bookings, process payments or connect to providers.

## Photography

Service, process and TendNest category cards use distinct Pexels photographs. See PHOTO-CREDITS.md for sources and license information. The photographs are illustrative stock images. TendNest app screens use the supplied screenshots.
