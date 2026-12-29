# MMZ Tools

Free, browser-based tools at **https://mmztools.github.io**. A static site hosted on GitHub Pages, with no build step, no server and no user accounts.

## Tools

| Tool | Page | What it does | External requests made by the tool |
|---|---|---|---|
| Calculator | `calculator.html` | Standard and scientific: DEG/RAD, inverse trig, logs, powers, roots, factorial, brackets, memory, decimal places, step-by-step, fractions, constants, history, share | None |
| Unit Converter | `tools/unit-converter.html` | Unit conversion, fraction input, batch conversion, fraction-to-decimal inch table | None |
| Document Scanner | `tools/scanner.html` | Camera or photo input, automatic corner detection, crop and straighten, scan modes, before/after, multi-page PDF | OpenCV.js (docs.opencv.org), jsPDF (cdnjs) |
| Word to PDF | `tools/word-to-pdf.html` | DOCX to PDF keeping tables, formatting, header/footer and Urdu text | JSZip, docx-preview, modern-screenshot (jsDelivr), jsPDF (cdnjs) |
| Currency Converter | `tools/currency-converter.html` | Currency conversion | Frankfurter API |
| Age Calculator | `tools/age-calculator.html` | Age from date of birth | None |
| BMI Calculator | `tools/bmi-calculator.html` | Body mass index (not medical advice) | None |
| Weather | `weather.html` | Forecast by place | Open-Meteo geocoding and forecast APIs |

Pages also load web fonts from Google Fonts.

## Structure

```
index.html              Homepage with tool cards, search and filters (app.js)
calculator.html         Calculator (page, parser and interface in one file)
weather.html/.js        Weather tool
tools/                  Other tool pages; tool-page.css holds shared tool styles
about, contact, privacy, terms, disclaimer .html
mmz-shared-layout.js    Injects the shared header and footer
mmz-base.css            Common light theme and breadcrumbs, loaded after other styles
styles.css              Homepage and base styles
sitemap.xml, robots.txt
google*.html            Search Console verification; do not remove
tests/                  Calculator parser tests
```

### Redirect stubs

These only forward old URLs and are kept on purpose. Do not delete them without first checking redirects, references and Search Console traffic.

| Old URL | Forwards to |
|---|---|
| `tools/calculator.html` | `calculator.html` (the real calculator is at the root) |
| `unit-converter.html` | `tools/unit-converter.html` |

## Conventions

- Every page has exactly one header and one footer, both from `mmz-shared-layout.js`.
- No horizontal overflow at 360px width, and no console errors.
- The calculator parser never uses `eval()` or `Function()`.
- Heavy libraries load only on the page that needs them.
- Add new tool pages under `tools/`, and add them to the homepage and `sitemap.xml`.
- When a library or data source changes, update `privacy.html` as well.

## Run locally

Use a local web server (pages use root-relative paths, so opening files directly does not work fully):

```bash
python -m http.server 8000
```

Then open `http://localhost:8000`.

## Test

```bash
node tests/calc-engine.test.js
```

This covers the calculator parser only. There are no automated browser tests in the repository, so check changed pages by hand: desktop and phone widths, header/footer count, console errors.

## Release

Changes are made on a branch and merged into `main` through a pull request. GitHub Pages publishes `main`; allow a few minutes and refresh past the browser cache.

## Known limitations

- Word to PDF output is image-based, so its text cannot be selected, and fonts missing on the device are replaced.
- Scanner corner detection needs contrast between the page and its background.
- Currency and weather depend on third-party APIs and their terms and limits. Review these before adding advertising.
- A custom `.com` domain is not set up yet.
