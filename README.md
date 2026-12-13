# Cepheus Lifesciences — Production Website Package

Responsive multi-page static website for Cepheus Lifesciences Pvt. Ltd.
Built with HTML5, CSS3, vanilla JavaScript, Bootstrap 5.3.3 CDN and Font Awesome CDN.

## Project structure

```text
cepheus-lifesciences-full/
├── index.html
├── company.html
├── products.html
├── cepquil-3mg.html
├── cepquil-10mg.html
├── cepquil-sr-6mg.html
├── cepquil-sr-10mg.html
├── operations.html
├── research.html
├── investor.html
├── careers.html
├── contact.html
├── partials/
│   ├── header.html
│   └── footer.html
├── assets/
│   ├── config.js
│   ├── images/products/            # Optimized WebP pack photographs
│   ├── css/base.css
│   ├── css/pages/                  # Page-specific styles
│   ├── js/main.js
│   └── js/pages/                   # Page-specific scripts
├── robots.txt
├── sitemap.xml
└── README.md
```

## Product content and source boundaries

The supplied product list names: Cepquil 3, Cepquil 5, Cepquil 10, Cepquil SR 6, Cepquil SR 10, Cepulse and Zolpinel 5.

Pack photographs were supplied for Cepquil 3, Cepquil 10, Cepquil SR 6 and Cepquil SR 10. The supplied Word document contains product-information text for Cepquil SR 6 and Cepquil SR 10. This website uses limited pack-level details and does not reproduce unreviewed dosing or treatment claims.

For Cepquil 5, Cepulse and Zolpinel 5, only the product names were supplied. Composition, dosage form, indications, pack sizes and pack images are intentionally not invented. Add approved material after company/regulatory review.

Supplied pack photographs have been converted to optimized WebP for faster delivery while preserving visible artwork.

## Local preview

Run from this folder:

```bash
python -m http.server 8000
```

Open `http://localhost:8000`. Do not open HTML files directly with `file://` because shared header/footer partials are fetched with JavaScript.

## Configuration before deployment

Edit `assets/config.js`:

- `whatsappNumber`: add the official company WhatsApp number in international format, digits only. It is blank because no verified WhatsApp number was supplied. Until configured, WhatsApp enquiry actions open a pre-addressed email draft instead.
- `contactEmail`: currently `director@cepheuslifesciences.com`, matching the previously requested recipient. The current company website also publishes `contact@cepheuslife.com`; confirm which inbox should receive public enquiries.
- `phoneDisplay` and `phoneDial`: currently set to the phone number published on the current company website. Confirm it remains active before launch.
- `officeAddress`: currently set to the Kolkata corporate address published on the current company website. Confirm visitor access and the map pin before launch.
- `employeeLoginUrl`: employee portal destination.

## Important production launch requirements

1. **Company approval:** obtain written approval for product names, pack artwork, product descriptions, company profile, leadership information and public contact details.
2. **Regulatory review:** product content must be checked by the company's regulatory/medical team against current approved labels and applicable Indian requirements before publication. This is a corporate information website, not a prescribing resource or online pharmacy.
3. **Contact form:** the static contact form opens a prefilled email draft in the visitor's email application. It does not send mail automatically. For reliable website submissions, connect a backend/API or reputable form service with server-side validation, spam protection and a privacy notice.
4. **WhatsApp:** add and test the official WhatsApp number in `assets/config.js`. Until then, enquiry actions fall back to email.
5. **Email:** confirm whether the public recipient should be `director@cepheuslifesciences.com` or `contact@cepheuslife.com`.
6. **Reviews:** fabricated reviews and star ratings have been removed. Publish only genuine, permissioned and attributable feedback, if desired.
7. **Google Business Profile QR:** removed from the homepage as requested. The Kolkata location map and directions link remain.
8. **Investor documents and vacancies:** no invented financial information, investor claims or job openings are published. Add only current, approved information.
9. **SEO:** page titles, descriptions, canonical URLs, social metadata, `robots.txt` and `sitemap.xml` are included. After deployment, submit the sitemap in Google Search Console and verify domain ownership.
10. **Hosting:** upload the folder contents to the domain document root over HTTPS. Preserve the relative folder structure.
11. **Performance/testing:** test navigation, product enquiry fallbacks, email draft generation, map links, image loading and all pages on real Android and iOS devices. Enable Brotli/Gzip and cache headers for static assets where supported.
12. **Privacy/legal:** add company-approved Privacy Policy, Terms and required regulatory notices before launch, as advised by the company's compliance team.

## Design and accessibility

- Cepheus navy/orange identity and responsive layouts.
- Concentric circle hero composition on the homepage.
- Transparent logo in navigation and high-contrast social/footer logo.
- Separate CSS and JavaScript files for each page.
- Mobile drawer navigation, keyboard Escape handling, skip link and reduced-motion support.
- Responsive product cards with optimized product pack images.
- Floating WhatsApp shortcut with email fallback if WhatsApp is not configured.
