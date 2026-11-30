# Akshar Multi-speciality Dental Clinic and Implant Centre — Website

Premium static website for **Akshar Multi-speciality Dental Clinic and Implant Centre** (अक्षर दातांचा दवाखाना), Chopda, Jalgaon District, Maharashtra — 425107.

- Doctor: **Dr. Rishabh S. Patel** — B.D.S., M.D.S. (Pediatric Dentist), Reg. No. A-45770
- Phone / WhatsApp: **+91 9112451373**
- Google Business Profile: https://www.google.com/maps/place/Akshar+Multi-speciality+Dental+Clinic+and+Implant+Centre/@21.2443288,75.2953441,17z

## Technology

Pure **HTML5 + CSS3 + Vanilla JavaScript** — no frameworks, no build step, no npm dependencies. Deployable directly to Vercel with the **Other** framework preset.

```
/
├── index.html          Homepage (17 sections)
├── about.html          About the clinic
├── treatments.html     Treatments & consultation enquiries
├── doctor.html         Dr. Rishabh S. Patel profile
├── gallery.html        Real clinic photo gallery (lightbox)
├── faq.html            14 FAQs in 5 categories
├── contact.html        Contact + appointment enquiry form
├── 404.html            Not-found page
├── vercel.json         Clean URLs, caching, security headers
├── robots.txt          noindex until owner approval (see below)
├── favicon.svg
└── assets/
    ├── css/style.css   Shared design system
    ├── js/main.js      Animations, nav, accordion, lightbox, WhatsApp forms
    └── images/         Optimized WebP photographs
```

## Local development

Any static server works:

```bash
cd akshar-dental
python3 -m http.server 8080
# open http://localhost:8080
```

## Deploying to Vercel

1. Push the project folder to a GitHub repository.
2. In Vercel: **Add New → Project → Import** the repository.
3. Framework Preset: **Other**. Leave **Build Command** and **Install Command** empty.
4. Use the project root. No environment variables needed.
5. Deploy, then test all routes: `/`, `/about`, `/treatments`, `/doctor`, `/gallery`, `/faq`, `/contact`, and any wrong URL for the 404 page.

`vercel.json` already configures:
- `cleanUrls: true` (links work as `/about` etc., on refresh too)
- Long-term caching for `/assets/*`, must-revalidate for HTML
- `X-Content-Type-Options`, `X-Frame-Options`, `Referrer-Policy`, `Permissions-Policy` headers that do not block Google Maps, WhatsApp links or images

## Going live (after business-owner approval)

All pages currently ship with `<meta name="robots" content="noindex, nofollow">` and `robots.txt` disallows all crawlers, so the site stays private during client review. To publish:

1. **Remove the noindex meta tag** from all 8 HTML pages.
2. Update `robots.txt`: replace `Disallow: /` with `Allow: /` and add your sitemap line (see the comments inside the file).
3. **Canonical URLs:** add `<link rel="canonical" href="https://YOUR-DOMAIN/page">` to each page once the production domain is finalized (no domain has been invented in this build).
4. **Sitemap:** create `sitemap.xml` listing the seven clean URLs plus the homepage, submit it in Google Search Console and update the `robots.txt` Sitemap line.
5. Update the `og:url` / JSON-LD `url` fields with the final domain.
6. Re-test all pages, then request indexing for the homepage.

## Appointment form behaviour

Both forms (homepage floating panel + contact page) validate natively in the browser:

- 10-digit Indian mobile number (`[6-9]` start), date cannot be in the past
- Submitting opens **WhatsApp** (`https://wa.me/919112451373`) with an encoded, pre-filled message
- Nothing is stored — no localStorage, cookies, database or backend
- Appointments are confirmed **directly by the clinic**; the site never shows a fake confirmation

## Image licensing & attribution

**Original clinic photographs (all rights belong to Akshar Dental Clinic):**

| File | Description |
| --- | --- |
| `assets/images/clinic-entrance.webp` | Clinic entrance with Marathi signboard on opening day |
| `assets/images/clinic-treatment-room.webp` | Treatment room with dental chair in clinical use |
| `assets/images/clinic-inauguration.webp` | Inauguration ceremony with the new dental chair |

**Licensed stock photography** (sourced via web image search from public clinic/portrait sources; general dental scene photography used for illustrative editorial purposes): `stock-hero-consult.webp`, `stock-pediatric.webp`, `stock-implant.webp`, `stock-rct.webp`, `stock-cleaning.webp`, `stock-braces.webp`, `stock-checkup.webp`, `stock-child-brushing.webp`, `stock-child-care.webp`, `stock-consult-room.webp`, `stock-featured-care.webp`, `stock-cta-smile.webp`.

These are used to illustrate general dental care topics and are **not** presented as photographs of the Chopda clinic or its patients. If the clinic obtains replacements, overwrite the same filenames. Watermarked sources (Alamy, Dreamstime, Shutterstock, YouTube thumbnails) were identified during selection and excluded.

Fonts: **Plus Jakarta Sans** and **Inter** via Google Fonts (SIL Open Font License).

## Notes on content accuracy

- Consultation hours are deliberately not published (not verified) — visitors are asked to call or WhatsApp the clinic.
- No reviews, ratings, awards, patient counts, experience years or prices are claimed anywhere.
- Services that depend on individual examination are labelled as "consultation" or "enquiry" rather than confirmed treatments.
- Street address beyond "Chopda, Jalgaon District — 425107" is not published because it is not verified; the Google Maps embed gives the exact location.
