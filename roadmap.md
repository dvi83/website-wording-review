# Website roadmap

Last checked: 11 Nov 2026, 12:25 UTC. Live at https://fitbss.com (www redirects to it) and https://trustworth-copy-studio.lovable.app.

## Needs you (can't be done from here)

- [ ] **Buy the hello@fitbss.com mailbox.** The address is on the site but the mailbox doesn't exist, so anything sent there bounces. Next step — Microsoft 365 Business Basic (email-only, ~£4.30/user/month) or Microsoft 365 Apps for Business (~£8.70/user/month, includes Word/Excel/Outlook desktop). Both give the mailbox plus SPF/DKIM/DMARC. Free fallbacks: Zoho Mail free (mailbox, webmail only) or Cloudflare Email Routing (forwards to an existing address, no mailbox). DNS records go in Cloudflare.
- [ ] **Redeploy** so the new site-icon files go live: `git pull && npm install && npm run build && npx wrangler deploy`.
- [ ] **Tell Google to refresh its saved icon** (can wait — not advertising yet). Search Console → URL inspection → type `fitbss.com` → Request indexing. Repeat for `fitbss.com/privacy`. Google is still showing an old copy of the icon it saved before we changed it.
- [ ] **One testimonial.** Agreed plan: bring in a single real client quote once there is one.
- [ ] **Fees numbers.** Parked by choice — the page describes the process only. Add numbers only if you both agree them.

## Can be done here

- [ ] **Rename the Lovable address** — `trustworth-copy-studio.lovable.app` is still a public URL; could be `fitbss`.

## Done

- Privacy notice page, sitemap, sharing picture, absolute canonical, proper icons, FIT site icon (10 Nov).
- Registered office address in the footer and in the page's structured data (11 Nov).
- Google Search Console: fitbss.com verified, sitemap submitted 11 Nov with status Success, 2 pages discovered.
- fitbss.com is served through Cloudflare, not Lovable hosting — no Lovable domain connection needed, and no paid Lovable plan.

- Navy/gold single-page site: hero, husband-and-wife story, outcomes, "What it costs", email-only contact.
- No phone number, no `tel:` link, no "call us" wording anywhere.
- No prices published; no blank "price to be confirmed" cards or internal reminder banner.
- Domain fitbss.com, email hello@fitbss.com, LLP + OC461767 in the footer, Veronica = Management Accountant.
- Site published and serving on fitbss.com.
