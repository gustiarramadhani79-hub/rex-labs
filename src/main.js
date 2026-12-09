/* REX LABS — page behaviour. No dependencies. Content comes from src/data/apps.js. */
(() => {
  "use strict";

  const SITE = window.REX_SITE || {};
  const APPS = window.REX_APPS || [];
  const $ = (selector, root = document) => root.querySelector(selector);
  const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  const esc = (value) =>
    String(value ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
  const formatDate = (iso) => {
    const d = new Date(iso + "T00:00:00");
    return Number.isNaN(d.getTime()) ? iso : d.toLocaleDateString("id-ID", { day: "numeric", month: "long", year: "numeric" });
  };

  /* ---------- Download availability ----------
     A download is offered only when the file really exists. The check asks the server for the file's
     headers (nothing is downloaded). Missing file, error or no network all mean "not available". */
  const availability = new Map(); // app id -> "checking" | "yes" | "no"

  async function checkAvailability(app) {
    if (!app.downloadUrl) {
      availability.set(app.id, "no");
      return;
    }
    availability.set(app.id, "checking");
    try {
      const response = await fetch(app.downloadUrl, { method: "HEAD", cache: "no-store" });
      const type = response.headers.get("content-type") || "";
      availability.set(app.id, response.ok && !type.includes("text/html") ? "yes" : "no");
    } catch {
      availability.set(app.id, "no");
    }
  }

  const availText = (state) =>
    ({ yes: "File tersedia untuk diunduh.", no: "Belum tersedia. File APK belum diunggah.", checking: "Memeriksa ketersediaan file…" })[state] || "";

  function downloadLabel(state) {
    return state === "yes" ? 'Unduh APK <span class="arrow" aria-hidden="true">→</span>' : state === "checking" ? "Memeriksa…" : "Belum tersedia";
  }

  function paintAvailability() {
    $$("[data-download]").forEach((button) => {
      const state = availability.get(button.dataset.download) || "checking";
      button.innerHTML = downloadLabel(state);
      button.toggleAttribute("disabled", state !== "yes");
    });
    $$("[data-avail]").forEach((node) => {
      const state = availability.get(node.dataset.avail) || "checking";
      node.dataset.state = state;
      node.textContent = availText(state);
    });
    const link = $("#confirmLink");
    if (link) {
      const state = availability.get(link.dataset.id);
      link.setAttribute("aria-disabled", state === "yes" ? "false" : "true");
      if (state !== "yes") link.removeAttribute("href");
    }
  }

  /* ---------- Rendering ---------- */
  const specRows = (app) => `
    <div><dt class="mono">Versi</dt><dd>${esc(app.version)}</dd></div>
    <div><dt class="mono">Ukuran APK</dt><dd>${esc(app.fileSize)}</dd></div>
    <div><dt class="mono">Kompatibilitas</dt><dd>${esc(app.androidCompatibility)}</dd></div>
    <div><dt class="mono">Diperbarui</dt><dd>${esc(formatDate(app.lastUpdated))}</dd></div>`;

  const actions = (app) => `
    <div class="actions">
      <button class="btn btn--solid" type="button" data-download="${esc(app.id)}" disabled>Memeriksa…</button>
      <button class="btn btn--ghost" type="button" data-details="${esc(app.id)}">Lihat detail</button>
    </div>
    <p class="avail mono" data-avail="${esc(app.id)}" aria-live="polite"></p>`;

  function renderFeatured(app) {
    const shots = (app.screenshots || []).slice(0, 2);
    return `
      <article class="feature" data-reveal>
        <div class="feature__info">
          <div class="feature__top">
            <span class="app-icon"><img src="${esc(app.icon)}" alt="" width="56" height="56"></span>
            <span class="badge mono">${esc(app.status)}</span>
          </div>
          <div>
            <p class="mono eyebrow">${esc(app.category)}</p>
            <h3>${esc(app.name)}</h3>
          </div>
          <p class="feature__desc">${esc(app.description)}</p>
          <dl class="specs mono">${specRows(app)}</dl>
          ${actions(app)}
        </div>
        <div class="shots" aria-hidden="true">
          ${shots.map((s) => `<div class="phone"><img src="${esc(s.src)}" alt="" loading="lazy"></div>`).join("")}
        </div>
      </article>`;
  }

  function renderCompact(app) {
    return `
      <article class="compact__item" data-reveal>
        <span class="app-icon"><img src="${esc(app.icon)}" alt="" width="56" height="56"></span>
        <div><h3>${esc(app.name)}</h3><p>${esc(app.tagline || app.description)}</p></div>
        ${actions(app)}
      </article>`;
  }

  function renderApps() {
    const featured = APPS.filter((a) => a.featured);
    const rest = APPS.filter((a) => !a.featured);
    $("#apps").innerHTML =
      featured.map(renderFeatured).join("") +
      (rest.length ? `<div class="compact">${rest.map(renderCompact).join("")}</div>` : "") +
      `<div class="next" data-reveal><span class="mono">Berikutnya</span><p>Aplikasi lain sedang dikerjakan. Tidak ada yang diumumkan sebelum siap.</p></div>`;
  }

  /* ---------- Modals ---------- */
  let scrollLocks = 0;
  const lockScroll = () => { if (scrollLocks++ === 0) document.documentElement.style.overflow = "hidden"; };
  const unlockScroll = () => { if (--scrollLocks <= 0) { scrollLocks = 0; document.documentElement.style.overflow = ""; } };

  function openModal(dialog) {
    if (dialog.open) return;
    lockScroll();
    dialog.showModal();
    requestAnimationFrame(() => requestAnimationFrame(() => dialog.classList.add("is-open")));
  }

  function closeModal(dialog) {
    if (!dialog.open) return;
    const finish = () => { dialog.close(); unlockScroll(); };
    dialog.classList.remove("is-open");
    if (reduceMotion.matches) return finish();
    let done = false;
    const once = () => { if (!done) { done = true; finish(); } };
    dialog.addEventListener("transitionend", (e) => { if (e.target === dialog && e.propertyName === "opacity") once(); }, { once: false });
    setTimeout(once, 520);
  }

  function wireDialog(dialog) {
    dialog.addEventListener("cancel", (event) => { event.preventDefault(); closeModal(dialog); }); // Escape
    dialog.addEventListener("click", (event) => { if (event.target === dialog) closeModal(dialog); }); // outside click
  }

  const appById = (id) => APPS.find((a) => a.id === id);

  function openDetail(id) {
    const app = appById(id);
    if (!app) return;
    const dialog = $("#detail");
    const shots = app.screenshots || [];
    dialog.innerHTML = `
      <div class="modal__bar">
        <span class="app-icon"><img src="${esc(app.icon)}" alt="" width="44" height="44"></span>
        <h2 id="detailTitle">${esc(app.name)}</h2>
        <button class="x" type="button" data-close aria-label="Tutup" autofocus></button>
      </div>
      <div class="modal__body">
        <section>
          <p class="modal__lead">${esc(app.description)}</p>
          <dl class="specs mono">${specRows(app)}</dl>
        </section>
        <section>
          <h3>Fitur</h3>
          <ul class="feat-list">${(app.features || []).map((f) => `<li>${esc(f)}</li>`).join("")}</ul>
        </section>
        ${shots.length ? `
        <section>
          <h3>Tangkapan layar</h3>
          <div class="gallery" id="gallery" tabindex="0" aria-label="Galeri tangkapan layar">
            ${shots.map((s) => `<figure><img src="${esc(s.src)}" alt="${esc(s.alt)}" loading="lazy"></figure>`).join("")}
          </div>
          <div class="gallery__nav">
            <button type="button" data-gal="-1" aria-label="Sebelumnya">←</button>
            <button type="button" data-gal="1" aria-label="Berikutnya">→</button>
          </div>
          ${app.screenshotNote ? `<p class="note">${esc(app.screenshotNote)}</p>` : ""}
        </section>` : ""}
        <section>
          <h3>Riwayat versi</h3>
          <ol class="log">${(app.changelog || []).map((c) => `<li><div><b>${esc(c.version)}</b> <span class="mono">${esc(formatDate(c.date))}</span></div><p>${esc(c.notes)}</p></li>`).join("")}</ol>
        </section>
      </div>
      <div class="modal__foot">
        <button class="btn btn--solid" type="button" data-download="${esc(app.id)}" disabled>Memeriksa…</button>
        <button class="btn btn--ghost" type="button" data-close>Tutup</button>
        <p class="avail mono" data-avail="${esc(app.id)}" aria-live="polite"></p>
      </div>`;
    paintAvailability();
    openModal(dialog);
  }

  function openConfirm(id) {
    const app = appById(id);
    if (!app) return;
    const state = availability.get(app.id);
    const dialog = $("#confirm");
    dialog.innerHTML = `
      <div class="modal__bar">
        <h2 id="confirmTitle">Sebelum mengunduh</h2>
        <button class="x" type="button" data-close aria-label="Tutup" autofocus></button>
      </div>
      <div class="modal__body">
        <section>
          <dl class="specs mono">
            <div><dt class="mono">Aplikasi</dt><dd>${esc(app.name)}</dd></div>
            <div><dt class="mono">Versi</dt><dd>${esc(app.version)}</dd></div>
            <div><dt class="mono">Ukuran APK</dt><dd>${esc(app.fileSize)}</dd></div>
            <div><dt class="mono">Kompatibilitas</dt><dd>${esc(app.androidCompatibility)}</dd></div>
          </dl>
        </section>
        ${app.sha256 ? `
        <section class="hash">
          <h3>Checksum SHA-256</h3>
          <code id="hashText">${esc(app.sha256)}</code>
          <button class="copy" type="button" id="copyHash">Salin checksum</button>
        </section>` : ""}
        <p class="remind">Periksa izin dan kompatibilitas aplikasi, dan hanya pasang APK dari sumber yang kamu percaya. Android akan meminta izin memasang dari sumber ini.</p>
        <p class="sent" id="sentNote" role="status"></p>
      </div>
      <div class="modal__foot">
        <a class="btn btn--solid" id="confirmLink" data-id="${esc(app.id)}" ${state === "yes" ? `href="${esc(app.downloadUrl)}" download="${esc(app.fileName || "")}"` : 'aria-disabled="true"'}>Unduh APK <span class="arrow" aria-hidden="true">→</span></a>
        <button class="btn btn--ghost" type="button" data-close>Batal</button>
      </div>`;
    openModal(dialog);
  }

  /* ---------- Events ---------- */
  document.addEventListener("click", async (event) => {
    const target = event.target.closest("button, a");
    if (!target) return;

    if (target.dataset.details) return openDetail(target.dataset.details);
    if (target.dataset.download && !target.disabled) return openConfirm(target.dataset.download);
    if (target.hasAttribute("data-close")) return closeModal(target.closest("dialog"));

    if (target.dataset.gal) {
      const gallery = $("#gallery");
      const step = (gallery.querySelector("figure")?.getBoundingClientRect().width || 160) + 12;
      gallery.scrollBy({ left: Number(target.dataset.gal) * step, behavior: reduceMotion.matches ? "auto" : "smooth" });
      return;
    }

    if (target.id === "copyHash") {
      const text = $("#hashText").textContent;
      try {
        await navigator.clipboard.writeText(text);
        target.textContent = "Tersalin";
      } catch {
        const range = document.createRange();
        range.selectNodeContents($("#hashText"));
        const selection = getSelection();
        selection.removeAllRanges();
        selection.addRange(range);
        target.textContent = "Tekan lama untuk menyalin";
      }
      return;
    }

    if (target.id === "confirmLink") {
      if (target.getAttribute("aria-disabled") === "true") return event.preventDefault();
      // The browser takes over from here. Whether the file arrives is up to the browser, so say only that.
      $("#sentNote").textContent = "Permintaan unduhan dikirim ke browser kamu. Periksa notifikasi atau folder Unduhan.";
    }
  });

  ["#detail", "#confirm"].forEach((selector) => wireDialog($(selector)));

  /* ---------- Navigation ---------- */
  const nav = $("#nav");
  const menuBtn = $("#menuBtn");
  const setMenu = (open) => {
    nav.classList.toggle("is-open", open);
    menuBtn.setAttribute("aria-expanded", String(open));
    menuBtn.setAttribute("aria-label", open ? "Tutup menu" : "Buka menu");
  };
  menuBtn.addEventListener("click", () => setMenu(!nav.classList.contains("is-open")));
  $$("#menu a").forEach((a) => a.addEventListener("click", () => setMenu(false)));
  document.addEventListener("keydown", (e) => { if (e.key === "Escape") setMenu(false); });

  const onScroll = () => nav.classList.toggle("is-scrolled", window.scrollY > 8);
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  const sectionIds = ["aplikasi", "tentang", "informasi"];
  const links = new Map($$("[data-nav]").map((a) => [a.dataset.nav, a]));
  const spy = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        links.forEach((a, key) => a.setAttribute("aria-current", String(key === entry.target.id)));
      });
    },
    { rootMargin: "-45% 0px -50% 0px" }
  );
  sectionIds.forEach((id) => { const el = document.getElementById(id); if (el) spy.observe(el); });
  new IntersectionObserver((entries) => {
    if (entries[0].isIntersecting) links.forEach((a) => a.setAttribute("aria-current", "false"));
  }).observe($("#home"));

  /* ---------- Reveal on scroll ---------- */
  function observeReveals() {
    const items = $$("[data-reveal]:not(.in)");
    if (!("IntersectionObserver" in window)) return items.forEach((el) => el.classList.add("in"));
    const io = new IntersectionObserver(
      (entries) => entries.forEach((entry) => { if (entry.isIntersecting) { entry.target.classList.add("in"); io.unobserve(entry.target); } }),
      { rootMargin: "0px 0px -8% 0px", threshold: 0.05 }
    );
    items.forEach((el) => io.observe(el));
  }

  /* ---------- Start ---------- */
  renderApps();
  observeReveals();

  const latest = APPS.find((a) => a.featured) || APPS[0];
  if (latest) $("#heroRelease").textContent = `${latest.name} ${latest.version}`;
  $("#year").textContent = new Date().getFullYear();
  $("#developer").textContent = SITE.developer || "REX LABS";
  if (SITE.contact) {
    const href = /^(https?:|mailto:)/.test(SITE.contact) ? SITE.contact : null;
    $("#contact").innerHTML = href
      ? `<p class="muted">Ikuti dan hubungi REX LABS di TikTok.</p><p><a class="btn btn--solid" href="${esc(href)}" rel="noopener" target="_blank">${esc(SITE.contactLabel || SITE.contact.replace(/^mailto:/, ""))} <span class="arrow" aria-hidden="true">↗</span></a></p>`
      : `<p>${esc(SITE.contact)}</p>`;
  }

  paintAvailability();
  Promise.all(APPS.map(checkAvailability)).then(paintAvailability);
})();
