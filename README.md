# MMZ — Initial Website

This is the first working, responsive static website prototype for MMZ.

## Included tools
- Basic calculator
- Unit converter (length, weight, temperature)
- Currency converter (Frankfurter API)
- Age calculator
- DOCX to PDF (browser-side Mammoth + html2pdf)
- Weather forecast (Open-Meteo geocoding + forecast API)
- BMI calculator

## Run locally
The simplest option is to open `index.html` in a modern browser. For a local web server, from this folder run:

```bash
python -m http.server 8000
```

Then open `http://localhost:8000`.

## Deploy
This is a static site and can be deployed to a static hosting provider such as Vercel, Netlify or Cloudflare Pages. Upload the contents of this folder or connect a Git repository.

## Important launch checklist
This is an initial prototype, not yet a production monetized service.
- Replace `hello@example.com` with a real support email.
- Purchase and connect an available `.com` domain.
- Add a real privacy policy, terms, cookie notice (where applicable), and contact page.
- Test on real Android devices and desktop browsers.
- Add server-side security and abuse controls before accepting user uploads at scale.
- Add authentication, subscription billing, and a verified payment provider before selling memberships.
- Apply for AdSense only after publishing sufficient original content and meeting its policies.
- Review third-party API terms, availability, rate limits and attribution requirements.
- For document conversion, test complex Word layouts; browser conversion may not preserve every feature.
- Do not treat BMI output as medical advice.

## Not included yet
No domain purchase, hosting deployment, Google Play publication, user accounts, payment processing, advertisements, or production backend has been configured. Those require separate accounts, credentials, verification and testing.
