# Yoko Portfolio

A responsive personal portfolio for Yoko — Full-Stack Developer | AI Engineer. Built as a static site with Cloudflare Pages Functions for the contact endpoint.

## Deploy to Cloudflare Pages

1. In Cloudflare Dashboard, open **Workers & Pages → Create → Pages → Connect to Git**.
2. Select `zero007008/portfolio` and the `main` branch.
3. Framework preset: **None**. Build command: leave blank. Build output directory: `/` (repository root).
4. Deploy. Connect a custom domain from the Pages project **Custom domains** tab; follow the DNS instructions Cloudflare provides.
5. HTTPS is provided by Cloudflare after the domain is active. The repository includes baseline security headers in `_headers`.

## Configure Cloudflare Turnstile

1. Create a Turnstile widget in the Cloudflare dashboard for your deployed hostname.
2. Replace `YOUR_TURNSTILE_SITE_KEY` in `index.html` with the widget's **site key**.
3. In Pages → Settings → Variables and Secrets, add secret `TURNSTILE_SECRET_KEY` with the widget's **secret key**.
4. Redeploy. The contact function validates the token server-side before sending mail.

## Configure Gmail delivery

The contact form sends through the Gmail API from the Cloudflare Pages Function. It does not expose credentials in browser code.

Create an OAuth 2.0 client in Google Cloud, enable the Gmail API, and authorize a refresh token with the `https://www.googleapis.com/auth/gmail.send` scope for the Gmail account that should receive contact messages. Add these as **encrypted secrets** in Cloudflare Pages settings:

- `GOOGLE_CLIENT_ID`
- `GOOGLE_CLIENT_SECRET`
- `GOOGLE_REFRESH_TOKEN`
- `CONTACT_TO_EMAIL` — destination inbox address

Never commit OAuth credentials, refresh tokens, Turnstile secret keys, or private email addresses to GitHub. After adding variables, trigger a new deployment. Test with a real form submission and check the destination inbox and spam folder.

## Files

- `index.html` — page structure and editable portfolio content
- `style.css` — responsive paper / ink-wash design
- `script.js` — animations, navigation and contact form client
- `functions/api/contact.js` — Turnstile validation and Gmail API delivery
- `_headers` — security response headers

## Notes

- The Turnstile site key is a public frontend value; the secret key must remain in Cloudflare secrets.
- Gmail delivery requires Google OAuth setup by the site owner. The endpoint intentionally returns a setup error until all secrets are configured.
- Project cards link to repositories under the GitHub account. Update their titles and descriptions as project details evolve.
