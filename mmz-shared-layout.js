(() => {
  "use strict";

  const EMAIL = "MMZTools@gmail.com";
  const LOGO = "mmz-logo.png";

  const page = location.pathname.split("/").pop() || "index.html";
  const isHome = page === "index.html";
  const isWeather = page === "weather.html";

  const navLinks = [
    ["Tools", "index.html#tools"],
    ["How it works", "index.html#how"],
    ["Pricing", "index.html#pricing"],
    ["About Us", "about.html"]
  ];

  const header = document.querySelector("header");
  const footer = document.querySelector("footer");

  if (!header || !footer) return;

  const navHTML = navLinks.map(([label, url]) => {
    const active = page === "about.html" && label === "About Us";
    return `<a href="${url}"${active ? ' aria-current="page"' : ""}>${label}</a>`;
  }).join("");

  header.outerHTML = `
    <header class="mmz-header">
      <a class="mmz-brand" href="index.html" aria-label="MMZ Tools home">
        <img src="${LOGO}" alt="MMZ Tools" class="mmz-logo">
      </a>
      <nav class="mmz-nav" aria-label="Main navigation">
        ${navHTML}
      </nav>
    </header>
  `;

  footer.outerHTML = `
    <footer class="mmz-footer">
      <a class="mmz-brand" href="index.html" aria-label="MMZ Tools home">
        <img src="${LOGO}" alt="MMZ Tools" class="mmz-logo">
      </a>

      <span class="mmz-copyright">
        © ${new Date().getFullYear()} MMZ. Simple tools for everyday work.
      </span>

      ${isWeather ? `
        <p class="mmz-attribution">Weather data provided by Open-Meteo.</p>
      ` : ""}

      <nav class="mmz-footer-links" aria-label="Footer navigation">
        <a href="index.html#tools">Explore Tools</a>
        <a href="index.html#pricing">Pricing</a>
        <a href="about.html">About Us</a>
        <a href="privacy.html">Privacy Policy</a>
        <a href="terms.html">Terms &amp; Conditions</a>
        <a href="disclaimer.html">Disclaimer</a>
        <a href="mailto:${EMAIL}">Contact Us</a>
      </nav>
    </footer>
  `;

  const style = document.createElement("style");
  style.textContent = `
    .mmz-header,
    .mmz-footer {
      width: 100%;
      padding: 14px max(12px, calc((100% - 1160px) / 2));
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 16px;
      background: #fff;
      border-bottom: 1px solid #e5ebf4;
    }

    .mmz-brand {
      display: inline-flex;
      flex: 0 0 auto;
      align-items: center;
      text-decoration: none;
    }

    .mmz-logo {
      display: block;
      width: 125px;
      height: 54px;
      max-width: 100%;
      object-fit: contain;
    }

    .mmz-nav,
    .mmz-footer-links {
      display: flex;
      align-items: center;
      justify-content: flex-end;
      flex-wrap: wrap;
      gap: 18px;
    }

    .mmz-nav a,
    .mmz-footer-links a {
      color: #46566f;
      font: 600 12px "DM Sans", Arial, sans-serif;
      text-decoration: none;
    }

    .mmz-nav a:hover,
    .mmz-footer-links a:hover {
      color: #244db7;
      text-decoration: underline;
    }

    .mmz-nav a:focus-visible,
    .mmz-footer-links a:focus-visible,
    .mmz-brand:focus-visible {
      outline: 3px solid #315fd5;
      outline-offset: 4px;
      border-radius: 3px;
    }

    .mmz-footer {
      max-width: 1160px;
      margin: 0 auto;
      min-height: 100px;
      flex-wrap: wrap;
      border-top: 1px solid #e5ebf4;
      border-bottom: 0;
    }

    .mmz-copyright,
    .mmz-attribution {
      color: #46566f;
      font-size: 11px;
      line-height: 1.6;
    }

    .mmz-attribution {
      width: 100%;
      margin: 0;
    }

    @media (max-width: 700px) {
      .mmz-header {
        flex-wrap: nowrap;
        gap: 8px;
        padding: 10px 12px;
      }

      .mmz-logo {
        width: clamp(76px, 23vw, 100px);
        height: auto;
        max-height: 50px;
      }

      .mmz-nav {
        flex: 1;
        min-width: 0;
        flex-wrap: nowrap;
        justify-content: flex-end;
        gap: clamp(6px, 1.5vw, 10px);
      }

      .mmz-nav a {
        font-size: clamp(10px, 2.7vw, 12px);
        white-space: nowrap;
      }

      .mmz-footer {
        padding: 22px 5%;
        align-items: flex-start;
        flex-direction: column;
      }

      .mmz-footer-links {
        justify-content: flex-start;
        gap: 12px 18px;
      }
    }

    @media (max-width: 350px) {
      .mmz-logo {
        width: 70px;
      }

      .mmz-nav {
        gap: 5px;
      }

      .mmz-nav a {
        font-size: 9px;
      }
    }
  `;

  document.head.appendChild(style);
})();
