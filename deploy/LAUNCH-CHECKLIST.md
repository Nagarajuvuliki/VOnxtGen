# VOnextGen – launch checklist

## What to upload to the server
Upload only:
```
index.html
privacy.html
terms.html
refund.html
404.html
robots.txt
sitemap.xml
static/
```
Do NOT upload: `design/`, `deploy/`, `.claude/`, the original `VOnextGen – ... (5).html`, or the `WhatsApp Image ...jpeg` files.
Server setup: see `deploy/nginx.conf` (HTTPS redirect, security headers, caching, 404 page).

---

## 1. Must fix before going live (sample content still on the site)

| Where | Now | Replace with | File |
|---|---|---|---|
| Phone number (top bar, contact) | +91 00000 00000 | Your real business number | `static/js/company.js` (`phone`) |
| Founder / Co-Founder names (footer) | "Founder Name" | Real names | `static/js/company.js` (`founder`, `cofounder`) |
| Email | hello@vonextgen.com | Confirm this mailbox exists and is checked | `static/js/company.js` (`email`) |
| Stats: 250+ customers, 12,000+ daily users, 99.9% uptime, 4.8/5 rating | Sample numbers | Your real numbers, or remove the stats strip | `index.html` (search `data-n=`) |
| Testimonials (Principal, Administrator, Founder) | Sample quotes | Real quotes with name, role and organisation, with their written permission | `index.html` (search `quotes`) |
| Google Play / App Store buttons | Go to the contact form | Real store links when the apps are published | `static/js/company.js` (`playUrl`, `appUrl`) |
| Website address | Assumed `https://vonextgen.com/` | Your real domain if different | `index.html` head, `robots.txt`, `sitemap.xml`, `deploy/nginx.conf` |

Showing made-up numbers or reviews as real can be treated as misleading advertising, and buyers (schools, hospitals) do check.

## 2. Legal pages (added – fill in `static/js/company.js`)
`privacy.html`, `terms.html` and `refund.html` are drafted and linked from the footer and the contact form.
Fill in `legalName`, `regNo`, `gstin`, `address`, `grievanceName`, `grievanceEmail`, `refundDays`, `cancelNoticeDays` and `whatsapp` in `static/js/company.js`.
Any value left empty shows a yellow "[… – to be added]" note on the site. Have a lawyer or CA review the three pages before launch.

What they cover:
- **Privacy Policy**: the contact form collects names, phones and emails. India's DPDP Act expects a clear notice of what you collect and why. Your hospital and school products handle sensitive data, so customers will ask for this.
- **Terms of Service**
- **Refund and Cancellation Policy**: payment gateways (Razorpay, PayU, Cashfree) ask for this, plus Privacy, Terms and Contact pages, before they approve you.
- **Company details in the footer**: registered company name (Pvt Ltd / LLP), CIN or LLPIN, GSTIN, registered office address.

## 3. Details to add that build trust (for growing in the AI era)
**Company and proof**
- Registration badges, if you have them: DPIIT Startup India recognition number, Udyam/MSME, ISO 27001 or similar.
- 2–3 short **case studies** with real results, for example "School X: fee collection time cut from 3 days to 1 day".
- Customer **logos**, with permission.
- **Founder profiles**: photo, 2-line background, LinkedIn link. People buy from people.
- A **team / About us** section: year founded, team size, office photo.

**Contact and conversion**
- **WhatsApp Business** click-to-chat number (most Indian SMB buyers prefer WhatsApp).
- **Google Business Profile** for Hyderabad. Use the same name, address and phone everywhere.
- Social links: LinkedIn company page, Instagram, YouTube.
- A real **form backend**. The form currently opens the visitor's email app, so anyone without a mail app on their phone can't send it. Use a service such as Formspree or your own small API, or send enquiries to WhatsApp.
- Prices or "starting from ₹…" for each plan. "Price on request" on every plan loses small buyers.

**Being found by Google and by AI assistants (ChatGPT, Gemini, Google AI answers)**
- A **separate page per product** (VOvidya, VoVaidya, VoVyapar, VoVyavastha) with features, screenshots, pricing and an FAQ. A single page can only rank for a few searches.
- An **FAQ section** that answers real buyer questions in plain sentences, for example "Does VOvidya work offline?", "Is patient data stored in India?". AI assistants quote clear answers like these.
- **Where data is stored, and security practices** (servers in India, backups, encryption, audit). Schools and hospitals ask this first.
- **Demo videos** (1–2 minutes per product) on YouTube, embedded on the site.
- A **blog** in English and Telugu: "How to run a clinic token system", "GST billing for small shops", and so on.
- After launch: add the site to **Google Search Console** and **Bing Webmaster Tools**, and submit `sitemap.xml`.
