(() => {
  "use strict";

  const script = document.currentScript;
  const root = new URL(".", script.src).href;

  const tools = [
    ["Calculator", "tools/calculator.html"],
    ["Unit Converter", "tools/unit-converter.html"],
    ["Currency Converter", "tools/currency-converter.html"],
    ["Age Calculator", "tools/age-calculator.html"],
    ["Word to PDF", "tools/word-to-pdf.html"],
    ["Weather", "tools/weather.html"],
    ["BMI Calculator", "tools/bmi-calculator.html"]
  ];

  const links = [
    ["About", "about.html"],
    ["Contact", "contact.html"],
    ["Privacy Policy", "privacy.html"],
    ["Terms", "terms.html"],
    ["Disclaimer", "disclaimer.html"]
  ];

  const header = document.querySelector("[data-mmz-header]");
  const footer = document.querySelector("[data-mmz-footer]");
  const otherTools = document.querySelector("[data-other-tools]");

  if (header) {
    header.innerHTML = `
      <a class="brand" href="${root}index.html">
        <img src="${root}mmz-logo.png"
             alt="MMZ Tools" class="brand-logo">
      </a>
      <nav aria-label="Main navigation">
        <a href="${root}index.html">Home</a>
        <a href="${root}index.html#tools">All Tools</a>
        <a href="${root}about.html">About</a>
        <a href="${root}contact.html">Contact</a>
      </nav>
    `;
  }

  if (otherTools) {
    otherTools.innerHTML = tools.map(([name, path]) => `
      <a class="other-tool-link" href="${root}${path}">
        ${name}
      </a>
    `).join("");
  }

  if (footer) {
    footer.innerHTML = `
      <div class="footer-brand">
        <a href="${root}index.html">
          <img src="${root}mmz-logo.png"
               alt="MMZ Tools" class="brand-logo">
        </a>
        <p>Simple tools for everyday work.</p>
      </div>

      <nav aria-label="Legal and company links">
        ${links.map(([name, path]) => `
          <a href="${root}${path}">${name}</a>
        `).join("")}
      </nav>

      <p>© ${new Date().getFullYear()} MMZ Tools. All rights reserved.</p>
    `;
  }
})();
