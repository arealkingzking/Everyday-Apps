/* Everyday Suite website — shared data + behaviour */

/* Paste each app's Google Play link here when it goes live.
   Leave blank to show "Coming to Google Play". */
const PLAY_LINKS = {
  "inventory": "",
  "shop-pos": "",
  "assembly": "",
  "bookings": "",
  "estimates": "",
  "time-shifts": "",
  "expenses": "",
  "rewards": "",
};

const APPS = [
  { slug: "inventory", short: "Inventory", accent: "#38BDF8", status: "core",
    blurb: "Your stockroom hub. Know what you have, where it is, and what to reorder soon.",
    points: ["Barcode scanning & low-stock alerts", "Orders, storage layout & PDF reports", "Shopify, WooCommerce, Wix & Square CSVs"] },
  { slug: "shop-pos", short: "Shop POS", accent: "#22C55E", status: "core",
    blurb: "A simple checkout register that takes items off your shelves as you sell.",
    points: ["Fast checkout & receipts", "Shifts & cash drawer", "Member rewards & points"] },
  { slug: "assembly", short: "Assembly", accent: "#F59E0B", status: "core",
    blurb: "Make products from parts. Every build uses up the right parts automatically.",
    points: ["Recipes (list of parts per product)", "Builds update stock for you", "Build history & PDF reports"] },
  { slug: "bookings", short: "Bookings", accent: "#8B5CF6", status: "core",
    blurb: "Appointments for salons, studios, trades and more, with a waitlist that fills gaps.",
    points: ["Ready-made setups for your industry", "Waitlist & reminders", "Client list & visit notes"] },
  { slug: "estimates", short: "Estimates", accent: "#14B8A6", status: "soon",
    blurb: "For trades and custom orders. Send a quote, then turn it into an invoice in one tap.",
    points: ["Quotes → invoices", "Clean PDF you can share", "Track paid & unpaid"] },
  { slug: "time-shifts", short: "Time & Shifts", accent: "#6366F1", status: "soon",
    blurb: "Staff clock in and out with a PIN. Hours and commission add themselves up.",
    points: ["PIN clock-in / clock-out", "Hours for payroll", "Sales commission"] },
  { slug: "expenses", short: "Expenses", accent: "#F97316", status: "soon",
    blurb: "Snap receipts and log miles, then see your real profit next to your sales.",
    points: ["Receipt photos", "Mileage log", "Tax-time PDF reports"] },
  { slug: "rewards", short: "Rewards", accent: "#F43F5E", status: "soon",
    blurb: "A front-counter loyalty tablet that shares members and points with your POS.",
    points: ["Sign-up at the counter", "Points & memberships", "Synced with Shop POS"] },
];

const ICON = (slug) => `assets/brand/svg/${slug}.svg`;
const escapeHtml = (s) => s.replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));

function renderAppCards(el) {
  el.innerHTML = APPS.map((a) => {
    const link = PLAY_LINKS[a.slug];
    const live = a.status === "core";
    return `
    <article class="app-card" id="app-${a.slug}" style="--a:${a.accent}">
      <div class="top">
        <img src="${ICON(a.slug)}" alt="" width="60" height="60" loading="lazy">
        <h3><span>Everyday</span>${escapeHtml(a.short)}</h3>
      </div>
      <p>${escapeHtml(a.blurb)}</p>
      <ul>${a.points.map((p) => `<li>${escapeHtml(p)}</li>`).join("")}</ul>
      <div class="foot">
        <span class="badge ${live ? "live" : ""}">${live ? "Core app" : "Coming soon"}</span>
        ${link
          ? `<a class="play-link" href="${link}" target="_blank" rel="noopener">Google Play →</a>`
          : `<span class="play-link disabled">${live ? "Play Store soon" : "In the works"}</span>`}
      </div>
    </article>`;
  }).join("");
}

function renderKits(el) {
  const items = [{ slug: "suite", short: "Suite logo", accent: "#38BDF8" }, ...APPS];
  el.innerHTML = items.map((a) => {
    const name = a.slug === "suite" ? "Everyday Suite" : `Everyday ${a.short}`;
    const zip = a.slug === "suite" ? "everyday-suite-brand-kit.zip" : `${a.slug}-icon-kit.zip`;
    return `
    <article class="kit" style="--a:${a.accent}">
      <div class="preview">
        <img src="${ICON(a.slug)}" alt="${escapeHtml(name)} icon" width="96" height="96" loading="lazy">
        <img class="round" src="assets/brand/png/${a.slug}-play-512.png" alt="" width="60" height="60" loading="lazy">
        <img class="mini" src="assets/brand/png/${a.slug}-512.png" alt="" width="36" height="36" loading="lazy">
      </div>
      <div class="body">
        <h3>${escapeHtml(name)}</h3>
        <span class="hex">${a.accent}</span>
        <div class="links">
          <a class="btn small primary" style="--accent:${a.accent}" href="assets/brand/downloads/${zip}" download>${a.slug === "suite" ? "Everything (.zip)" : "Icon kit (.zip)"}</a>
          <a class="btn small" href="${ICON(a.slug)}" download>SVG</a>
          <a class="btn small" href="assets/brand/png/${a.slug}-play-512.png" download>Play 512</a>
          ${a.slug === "suite" ? "" : `<a class="btn small" href="assets/brand/png/${a.slug}-feature-1024x500.png" download>Feature graphic</a>`}
        </div>
      </div>
    </article>`;
  }).join("");
}

function toast(msg) {
  let t = document.querySelector(".toast");
  if (!t) { t = document.createElement("div"); t.className = "toast"; t.setAttribute("role", "status"); document.body.appendChild(t); }
  t.textContent = msg;
  t.classList.add("show");
  clearTimeout(t._h);
  t._h = setTimeout(() => t.classList.remove("show"), 2200);
}

async function copyFrom(id) {
  const text = document.getElementById(id).innerText;
  try { await navigator.clipboard.writeText(text); }
  catch {
    const ta = document.createElement("textarea"); ta.value = text; document.body.appendChild(ta);
    ta.select(); document.execCommand("copy"); ta.remove();
  }
  toast("Copied! Paste it into your AI assistant.");
}

document.addEventListener("DOMContentLoaded", () => {
  const cards = document.getElementById("apps");
  if (cards) renderAppCards(cards);
  const kits = document.getElementById("kits");
  if (kits) renderKits(kits);

  const btn = document.querySelector(".menu-btn");
  const nav = document.querySelector(".nav");
  if (btn && nav) btn.addEventListener("click", () => {
    const open = nav.classList.toggle("open");
    btn.setAttribute("aria-expanded", open);
  });

  document.querySelectorAll("[data-copy]").forEach((b) => b.addEventListener("click", () => copyFrom(b.dataset.copy)));
  document.querySelectorAll("[data-print]").forEach((b) => b.addEventListener("click", () => window.print()));

  // Highlight current section in the help table of contents
  const toc = document.querySelectorAll(".toc a");
  if (toc.length && "IntersectionObserver" in window) {
    const map = new Map([...toc].map((a) => [a.getAttribute("href").slice(1), a]));
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) {
          toc.forEach((a) => a.classList.remove("active"));
          map.get(e.target.id)?.classList.add("active");
        }
      });
    }, { rootMargin: "-30% 0px -60% 0px" });
    map.forEach((_, id) => { const s = document.getElementById(id); if (s) io.observe(s); });
  }

  const y = document.getElementById("year");
  if (y) y.textContent = new Date().getFullYear();
});
