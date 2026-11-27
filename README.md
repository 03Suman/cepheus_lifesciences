# Cepheus Lifesciences — Modern Static Website

Responsive multi-page website concept built with HTML5, CSS3, vanilla JavaScript, Bootstrap 5.3.3 CDN and Font Awesome 6.7.2 CDN.

## Pages
- `index.html` — Home / brand story
- `company.html` — Company, values and leadership
- `products.html` — Product portfolio
- `cepquil-3mg.html` — Cepquil 3 mg product detail
- `operations.html` — Operations and quality
- `research.html` — Research and innovation
- `contact.html` — Contact form and map
- `careers.html` — Career enquiries (no unverified vacancies)
- `investor.html` — Investor information placeholder

## Run locally
Open `index.html` in a browser, or run a local static server from this folder:
```bash
python -m http.server 8000
```
Then visit `http://localhost:8000`.

## Mandatory client configuration before launch
Edit `assets/config.js`:
1. Set `whatsappNumber` to the official WhatsApp number in international format, digits only (example `919876543210`). It is intentionally a placeholder because no authorised number was supplied.
2. Confirm the employee login URL. Current link points to `https://cepheuslifesciences.com:2096/`.
3. Confirm the official call number and address.
4. The contact form uses a `mailto:` draft addressed to `director@cepheuslifesciences.com`. It does not send email automatically. For reliable form delivery without opening a user's email application, connect a backend/API or a verified form service and configure spam protection.

## Content / compliance notes
- Company story, vision, mission, values, product categories, operations, research themes, leadership names and corporate address were adapted from the public Cepheus Lifesciences website.
- The Cepquil 3 mg product image and summary were taken from the supplied `Cepquil 3.docx`. Medical, regulatory and pack claims need client/regulatory review before publication.
- Other product cards are visibly marked as demo placeholders. Remove or replace them with client-approved product data.
- No dummy customer reviews or invented doctor endorsements are presented as real. Add testimonials only after the client supplies approved, verifiable content and consent.
- Map embed uses the corporate office address displayed on the current website: 2B (2nd Floor), 25A Raja Basanta Roy Road, Lake Market, Kolkata – 700029. The website's current homepage had a different phone/email presentation from its Contact page; details should be verified with the client.
- Leadership biographies are shortened from the current company website. Verify names, titles, headshots and biographies before launch.

## Deployment
Upload the complete folder contents to the hosting document root (e.g. `public_html`). Keep the `assets` folder alongside the HTML files. All libraries are loaded through CDNs, so an internet connection is needed for Bootstrap, Font Awesome and Google Fonts.

- Home page includes clearly labelled testimonial placeholders; replace with approved, attributable feedback before launch.
