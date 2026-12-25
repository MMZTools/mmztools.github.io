
(() => {
  "use strict";

  const LOGO = "/mmz-logo.png";
  const page = location.pathname.split("/").pop() || "index.html";
  const isWeather = page === "weather.html";

  const navLinks = [
    ["Home", "/index.html"],
    ["Tools", "/index.html#tools"],
    ["How it works", "/index.html#how"],
    ["Pricing", "/index.html#pricing"],
    ["About Us", "/about.html"],
    ["Privacy", "/privacy.html"],
    ["Contact Us", "/contact.html"]
  ];

  const headerTarget =
    document.querySelector("#mmz-shared-header") ||
    document.querySelector("header");

  const footerTarget =
    document.querySelector("#mmz-shared-footer") ||
    document.querySelector("footer");

  if (!headerTarget || !footerTarget) return;

  const navHTML = navLinks.map(([label, url]) => {
    const active =
      (page === "about.html" && label === "About Us") ||
      (page === "privacy.html" && label === "Privacy") ||
      (page === "contact.html" && label === "Contact Us") ||
      (page === "index.html" && label === "Home");

    return `<a href="${url}"${active ? ' aria-current="page"' : ""}>${label}</a>`;
  }).join("");

  headerTarget.outerHTML = `
    <header class="mmz-header">
      <a class="mmz-brand" href="/index.html" aria-label="MMZ Tools home">
        <img src="${LOGO}" alt="MMZ Tools" class="mmz-logo">
      </a>

      <button type="button" class="mmz-menu" aria-expanded="false" aria-controls="mmz-nav">☰ Menu</button>

      <nav class="mmz-nav" id="mmz-nav" aria-label="Main navigation">
        ${navHTML}
      </nav>
    </header>
  `;

  footerTarget.outerHTML = `
    <footer class="mmz-footer">
      <a class="mmz-brand" href="/index.html" aria-label="MMZ Tools home">
        <img src="${LOGO}" alt="MMZ Tools" class="mmz-logo">
      </a>

      <span class="mmz-copyright">
        © ${new Date().getFullYear()} MMZ. Simple tools for everyday work.
      </span>

      ${isWeather ? `
        <p class="mmz-attribution">
          Weather data provided by Open-Meteo.
        </p>
      ` : ""}

      <nav class="mmz-footer-links" aria-label="Footer navigation">
        <a href="/index.html">Home</a>
        <a href="/index.html#tools">Explore Tools</a>
        <a href="/about.html">About Us</a>
        <a href="/privacy.html">Privacy Policy</a>
        <a href="/terms.html">Terms &amp; Conditions</a>
        <a href="/disclaimer.html">Disclaimer</a>
        <a href="/contact.html">Contact Us</a>
      </nav>
    </footer>
  `;

  const menu = document.querySelector(".mmz-menu");
  const nav = document.getElementById("mmz-nav");
  const setMenu = open => {
    menu.setAttribute("aria-expanded", String(open));
    nav.classList.toggle("open", open);
  };
  menu.addEventListener("click", () => setMenu(menu.getAttribute("aria-expanded") !== "true"));
  nav.addEventListener("click", e => { if (e.target.closest("a")) setMenu(false); });

  if (!document.getElementById("mmz-shared-layout-style")) {
    const style = document.createElement("style");
    style.id = "mmz-shared-layout-style";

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
        border-bottom: 1px solid #e2e8f0;
      }

      .mmz-header {
        box-shadow: 0 6px 20px rgba(15, 23, 42, 0.05);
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
        gap: 14px;
      }

      .mmz-nav {
        gap: 4px;
      }

      .mmz-nav a,
      .mmz-footer-links a {
        color: #475569;
        font: 600 12px "DM Sans", Arial, sans-serif;
        text-decoration: none;
        min-height: 40px;
        display: inline-flex;
        align-items: center;
      }

      .mmz-nav a {
        color: #0f172a;
        padding: 0 12px;
        border-radius: 999px;
        transition: background-color 0.15s, color 0.15s;
      }

      .mmz-footer-links a {
        color: #1e3a8a;
      }

      .mmz-nav a:hover {
        background: #f8fafc;
        color: #0f172a;
      }

      .mmz-footer-links a:hover {
        color: #1d4ed8;
        text-decoration: underline;
      }

      .mmz-nav a[aria-current="page"] {
        background: #f1f5f9;
        font-weight: 800;
      }

      /* Homepage: highlight "Tools" while the tools section is the target */
      html:has(#tools:target) .mmz-nav a[href$="#tools"] {
        background: #f1f5f9;
        font-weight: 800;
      }

      html:has(#tools:target) .mmz-nav a[href="/index.html"] {
        background: transparent;
        font-weight: 600;
      }

      .mmz-nav a:focus-visible,
      .mmz-footer-links a:focus-visible,
      .mmz-brand:focus-visible {
        outline: 3px solid #1d4ed8;
        outline-offset: 4px;
        border-radius: 3px;
      }

      .mmz-footer {
        max-width: none;
        margin: 0;
        min-height: 100px;
        flex-wrap: wrap;
        border-top: 1px solid #e2e8f0;
        border-bottom: 0;
      }

      .mmz-copyright,
      .mmz-attribution {
        color: #475569;
        font-size: 11px;
        line-height: 1.6;
      }

      .mmz-attribution {
        width: 100%;
        margin: 0;
      }

      .mmz-menu {
        display: none;
      }

      @media (max-width: 700px) {
        .mmz-menu {
          display: inline-flex;
          align-items: center;
          min-height: 44px;
          padding: 0 14px;
          border: 1px solid #e2e8f0;
          border-radius: 10px;
          background: #fff;
          color: #0f172a;
          font: 700 13px "DM Sans", Arial, sans-serif;
          cursor: pointer;
        }

        .mmz-header .mmz-nav {
          display: none;
        }

        .mmz-header .mmz-nav.open {
          display: flex;
          flex-direction: row;
          flex-wrap: nowrap;
          justify-content: space-between;
          gap: 0;
        }

        .mmz-header {
          flex-wrap: wrap;
          gap: 8px;
          padding: 10px 14px;
        }

        .mmz-logo {
          width: clamp(76px, 23vw, 100px);
          height: auto;
          max-height: 50px;
        }

        .mmz-nav {
          width: 100%;
          min-width: 0;
          justify-content: center;
          gap: 2px 4px;
        }

        .mmz-nav a {
          font-size: clamp(9px, 2.6vw, 13px);
          min-height: 44px;
          padding: 0 clamp(2px, 0.9vw, 4px);
          justify-content: center;
          border-radius: 8px;
          white-space: nowrap;
        }

        .mmz-footer {
          padding: 22px 5%;
          align-items: flex-start;
          flex-direction: column;
        }

        .mmz-footer-links {
          justify-content: flex-start;
          gap: 4px 18px;
        }
      }
    `;

    document.head.appendChild(style);
  }
})();
