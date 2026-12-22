# Put the Stefens & Hawks website on MilesWeb

You need:
- `stefens-hawks-site.zip` (in this folder)
- your new company domain, for example `stefenshawks.in`
- about 20 minutes

The college site on **tkspc.ac.in** is not touched at any point. The company site goes in its own folder and gets its own domain.

---

## 1. Get the domain ready

**If you don't have the domain yet:** in MilesWeb, go to **Domains → Register Domain** and buy it.

**If you bought it somewhere else (GoDaddy, Hostinger, etc.):**
1. In MilesWeb, open **Hosting → Business → Nameservers** and copy the two nameservers.
2. At the company where you bought the domain, replace its nameservers with these two.
3. The change can take a few hours to start working.

## 2. Add the domain to your hosting plan

1. In MilesWeb, open **Hosting → Business (tkspc.ac.in) → Add Website**.
2. Enter the new domain.

If MilesWeb says the plan has reached its website limit, the plan needs an upgrade (**Upgrade** button) before you can continue.

**If you add the domain from the Control Panel instead:**
- **cPanel:** go to **Domains → Create a New Domain**.
- **DirectAdmin:** go to **Domain Setup → Add New**.
- Make sure **"Share document root" with tkspc.ac.in is switched OFF**, so the new domain gets its own folder.

## 3. Upload the website files

1. Open **Control Panel → File Manager**.
2. Go to your **home folder**: the top level, where you can see `public_html`. **Do not open `public_html`.**
3. Create a new folder called **`stefens-hawks`**.
4. Open the new folder and upload **`stefens-hawks-site.zip`**.
5. Right-click the zip and choose **Extract**, then delete the zip.

You should now see `server.js`, `package.json` and a `public` folder inside `stefens-hawks`.

## 4. Create the Node.js app

1. In the Control Panel, open **Setup Node.js App**:
   - **cPanel:** under *Software*;
   - **DirectAdmin:** under *Extra Features*.
2. Click **Create Application** and fill in:

| Field | What to enter |
|---|---|
| Node.js version | The highest version offered (it must be **18 or newer**) |
| Application mode | **Production** |
| Application root | `stefens-hawks` |
| Application URL | your new domain |
| Application startup file | `server.js` |

3. Under **Environment variables**, click **Add variable** for each of these:

| Name | Value |
|---|---|
| `SITE_URL` | `https://yourdomain.in`. Use your real domain: no slash at the end, and it must start with `https://` |
| `TRUST_PROXY` | `1` |
| `GMAIL_USER` | `stefenshawks@gmail.com` |
| `GMAIL_APP_PASSWORD` | your Gmail app password. **Type it in yourself** and don't paste it into chats, emails or files |

These are optional, and you can add them now or later:
- `WHATSAPP_NUMBER`: adds the WhatsApp chat button;
- `GOOGLE_SITE_VERIFICATION`: the Google Search Console code;
- `PLAUSIBLE_DOMAIN`: turns on visitor statistics.

4. Click **Create**, then **Start** (or **Restart**).

The site has no extra packages, so you can skip **Run NPM Install**.

## 5. Turn on HTTPS

1. Go back to **Hosting → Business** in MilesWeb and click **Install SSL**. Choose the new domain.
   - **In cPanel:** **SSL/TLS Status → Run AutoSSL**.
   - **In DirectAdmin:** **SSL Certificates → Let's Encrypt**.
2. Wait a few minutes. Your site should then open at `https://yourdomain.in`.

## 6. Check it works

Open each of these and check what you see:

- [ ] `https://yourdomain.in/healthz` shows `{"ok":true}`
- [ ] `https://yourdomain.in` shows the home page, and the padlock appears in the address bar
- [ ] Products, Case studies, Team and Contact all open
- [ ] Send yourself a test enquiry from the Contact page. It should arrive at stefenshawks@gmail.com within a few minutes
- [ ] On a phone, the menu button opens the menu

## If something goes wrong

| What you see | What to do |
|---|---|
| "Service unavailable", a 503 error or a blank page | In **Setup Node.js App**, check the app shows **Started**, then click **Restart**. Then check the **Application root** is exactly `stefens-hawks`. |
| "Cannot find module" | The files went into the wrong folder. `server.js` must be directly inside `stefens-hawks`, not in a folder below it. |
| The form says it was received, but no email arrives | Some shared hosts block outgoing mail to Gmail. Your enquiries are **not lost**: the site saves them in `stefens-hawks/private-data/outbox` and tries again every minute. Ask MilesWeb support: *"Please allow outgoing connections from my hosting account to smtp.gmail.com on port 465."* |
| Old styling or the old site still shows | Clear your browser cache. If you changed nameservers recently, wait a few hours. |
| Links or the share preview show the wrong address | Fix `SITE_URL` in **Setup Node.js App**, then click **Restart**. |

## Updating the site later

- **New version of the site:** upload the new files into `stefens-hawks`, replacing the old ones. Then click **Restart** in **Setup Node.js App**.
- **Approving a customer review:** edit `stefens-hawks/reviews.json` in File Manager and save. The site picks up the change on its own; no restart is needed.
- **Never delete `private-data`.** It holds enquiries that haven't been emailed yet.

## After it's live

- **Search engines:** add the new domain in Google Search Console, put its code in `GOOGLE_SITE_VERIFICATION`, restart the app, and submit `https://yourdomain.in/sitemap.xml`.
- **Render:** if the site is also running on Render, decide whether to keep it as a backup or switch it off. Two copies of the same site on different addresses can split your Google ranking.
