/* BRF Glasbruksgatan – gemensamt skript för alla sidor */
(function () {
  "use strict";
  const data = window.BRF || { news: [], newcomerDocs: [], forms: [], pages: [] };
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => Array.from(el.querySelectorAll(s));

  const months = ["januari", "februari", "mars", "april", "maj", "juni", "juli", "augusti", "september", "oktober", "november", "december"];
  const fmtDate = (iso) => {
    const [y, m, d] = iso.split("-").map(Number);
    return `${d} ${months[m - 1]} ${y}`;
  };
  const strip = (html) => html.replace(/<[^>]+>/g, "");
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

  const icons = {
    download: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3v12"/><path d="m7 10 5 5 5-5"/><path d="M5 21h14"/></svg>',
    arrow: '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14"/><path d="m13 6 6 6-6 6"/></svg>'
  };

  /* ---------- Header ---------- */
  const header = $(".site-header");
  const onScroll = () => header && header.classList.toggle("scrolled", window.scrollY > 10);
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });

  const toggle = $(".menu-toggle");
  const nav = $(".main-nav");
  if (toggle && nav) {
    toggle.addEventListener("click", () => {
      const open = nav.classList.toggle("open");
      toggle.setAttribute("aria-expanded", String(open));
      if (open) header.classList.add("scrolled"); else onScroll();
    });
    $$("a", nav).forEach((a) => a.addEventListener("click", () => { nav.classList.remove("open"); toggle.setAttribute("aria-expanded", "false"); }));
  }

  /* ---------- Nyheter: startsidan ---------- */
  const latest = $("#latest-news");
  if (latest) {
    latest.innerHTML = data.news.slice(0, 3).map((n) => `
      <a class="news-card reveal" href="nyheter.html#${n.id}">
        <time datetime="${n.date}">${fmtDate(n.date)}</time>
        <h3>${esc(n.title)}</h3>
        <p>${esc(n.excerpt)}</p>
        <span class="more">Läs mer →</span>
      </a>`).join("");
  }

  /* ---------- Nyheter: arkivsidan ---------- */
  const list = $("#news-list");
  if (list) {
    list.innerHTML = data.news.map((n) => `
      <article class="post" id="${n.id}" data-month="${n.date.slice(0, 7)}">
        <div class="post-meta"><time datetime="${n.date}">${fmtDate(n.date)}</time><span>${esc(n.author || "Styrelsen")}</span></div>
        <h2>${esc(n.title)}</h2>
        ${n.body.map((p) => `<p>${p}</p>`).join("")}
        <p class="signature">Med vänliga hälsningar,<br>${esc(n.author || "Styrelsen")}</p>
      </article>`).join("");

    const counts = {};
    data.news.forEach((n) => { const k = n.date.slice(0, 7); counts[k] = (counts[k] || 0) + 1; });
    const archive = $("#news-archive");
    if (archive) {
      archive.innerHTML = `<li><a href="#" data-month="" class="active">Alla nyheter <small>${data.news.length}</small></a></li>` +
        Object.keys(counts).map((k) => {
          const [y, m] = k.split("-").map(Number);
          const label = months[m - 1].charAt(0).toUpperCase() + months[m - 1].slice(1) + " " + y;
          return `<li><a href="#" data-month="${k}">${label} <small>${counts[k]}</small></a></li>`;
        }).join("");
      archive.addEventListener("click", (e) => {
        const a = e.target.closest("a"); if (!a) return;
        e.preventDefault();
        $$("a", archive).forEach((x) => x.classList.toggle("active", x === a));
        const m = a.dataset.month;
        $$(".post", list).forEach((p) => { p.hidden = m && p.dataset.month !== m; });
        list.scrollIntoView({ behavior: "smooth", block: "start" });
      });
    }
    if (location.hash) { const t = document.getElementById(location.hash.slice(1)); if (t) setTimeout(() => t.scrollIntoView(), 50); }
  }

  /* ---------- Dokumentlistor ---------- */
  const docRow = (d) => `
    <li><a class="doc" href="${d.file}" target="_blank" rel="noopener">
      <span class="doc-icon">PDF</span>
      <span><span class="doc-title">${esc(d.title)}</span>${d.desc ? `<span class="doc-desc">${esc(d.desc)}</span>` : ""}</span>
      <span class="doc-dl">${icons.download}<span>Öppna</span></span>
    </a></li>`;
  const newcomer = $("#newcomer-docs");
  if (newcomer) newcomer.innerHTML = data.newcomerDocs.map(docRow).join("");

  const forms = $("#forms");
  if (forms) {
    forms.innerHTML = data.forms.map((f) => `
      <article class="form-card reveal">
        <span class="tag">${esc(f.tag)}</span>
        <h3>${esc(f.title)}</h3>
        <p>${esc(f.desc)}</p>
        <a class="btn btn-dark" href="${f.file}" target="_blank" rel="noopener">${icons.download} Ladda ner PDF</a>
      </article>`).join("");
  }

  /* ---------- Galleri med ljuslåda ---------- */
  const gallery = $(".gallery");
  if (gallery) {
    const items = $$("button", gallery);
    const lb = document.createElement("div");
    lb.className = "lightbox";
    lb.setAttribute("role", "dialog");
    lb.setAttribute("aria-modal", "true");
    lb.setAttribute("aria-label", "Bildvisning");
    lb.innerHTML = `
      <img alt="">
      <button class="lb-close" aria-label="Stäng"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M6 6l12 12M18 6 6 18"/></svg></button>
      <button class="lb-prev" aria-label="Föregående bild"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="m15 6-6 6 6 6"/></svg></button>
      <button class="lb-next" aria-label="Nästa bild"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="m9 6 6 6-6 6"/></svg></button>`;
    document.body.appendChild(lb);
    const img = $("img", lb);
    let idx = 0;
    const show = (i) => {
      idx = (i + items.length) % items.length;
      const src = $("img", items[idx]);
      img.src = src.currentSrc || src.src;
      img.alt = src.alt;
    };
    const close = () => { lb.classList.remove("open"); items[idx].focus(); };
    items.forEach((b, i) => b.addEventListener("click", () => { show(i); lb.classList.add("open"); $(".lb-close", lb).focus(); }));
    $(".lb-close", lb).addEventListener("click", close);
    $(".lb-prev", lb).addEventListener("click", () => show(idx - 1));
    $(".lb-next", lb).addEventListener("click", () => show(idx + 1));
    lb.addEventListener("click", (e) => { if (e.target === lb) close(); });
    document.addEventListener("keydown", (e) => {
      if (!lb.classList.contains("open")) return;
      if (e.key === "Escape") close();
      if (e.key === "ArrowLeft") show(idx - 1);
      if (e.key === "ArrowRight") show(idx + 1);
    });
  }

  /* ---------- Sök ---------- */
  const index = [
    ...data.pages.map((p) => ({ type: "Sida", title: p.title, url: p.url, text: p.text, snip: "" })),
    ...data.news.map((n) => ({ type: "Nyhet · " + fmtDate(n.date), title: n.title, url: "nyheter.html#" + n.id, text: strip(n.body.join(" ")), snip: n.excerpt })),
    ...data.newcomerDocs.map((d) => ({ type: "Dokument", title: d.title, url: d.file, text: d.desc, snip: d.desc, ext: true })),
    ...data.forms.map((f) => ({ type: "Blankett", title: f.title, url: f.file, text: f.desc + " " + f.tag, snip: f.desc, ext: true })),
    { type: "Dokument", title: "Stadgar", url: "dokument/Stadgar.pdf", text: "stadgar föreningens regler", snip: "Föreningens stadgar som PDF", ext: true }
  ];
  const norm = (s) => s.toLowerCase().normalize("NFC");

  const dialog = document.createElement("div");
  dialog.className = "search-dialog";
  dialog.setAttribute("role", "dialog");
  dialog.setAttribute("aria-modal", "true");
  dialog.setAttribute("aria-label", "Sök på webbplatsen");
  dialog.innerHTML = `
    <div class="search-panel">
      <label class="search-field">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg>
        <span class="sr-only" style="position:absolute;left:-9999px">Sök</span>
        <input type="search" placeholder="Sök nyheter, blanketter, dokument…" autocomplete="off">
        <kbd>Esc</kbd>
      </label>
      <ul class="search-results"></ul>
    </div>`;
  document.body.appendChild(dialog);
  const input = $("input", dialog);
  const results = $(".search-results", dialog);
  let active = -1;

  const render = () => {
    const q = norm(input.value.trim());
    active = -1;
    if (!q) {
      results.innerHTML = '<li class="search-empty">Skriv för att söka, t.ex. "tvättstuga" eller "andrahand".</li>';
      return;
    }
    const terms = q.split(/\s+/);
    const hits = index
      .map((it) => {
        const t = norm(it.title), b = norm(it.text);
        let score = 0;
        for (const term of terms) {
          if (t.includes(term)) score += 3;
          else if (b.includes(term)) score += 1;
          else return null;
        }
        return { it, score };
      })
      .filter(Boolean)
      .sort((a, b) => b.score - a.score)
      .slice(0, 10);
    results.innerHTML = hits.length
      ? hits.map(({ it }) => `<li><a href="${it.url}"${it.ext ? ' target="_blank" rel="noopener"' : ""}><span class="type">${esc(it.type)}</span><span class="title">${esc(it.title)}</span>${it.snip ? `<span class="snip">${esc(it.snip)}</span>` : ""}</a></li>`).join("")
      : `<li class="search-empty">Inga träffar för "${esc(input.value)}".</li>`;
  };
  const openSearch = () => { dialog.classList.add("open"); input.value = ""; render(); setTimeout(() => input.focus(), 10); };
  const closeSearch = () => dialog.classList.remove("open");

  $$("[data-search]").forEach((b) => b.addEventListener("click", openSearch));
  input.addEventListener("input", render);
  dialog.addEventListener("click", (e) => { if (e.target === dialog) closeSearch(); });
  results.addEventListener("click", (e) => { if (e.target.closest("a")) closeSearch(); });
  document.addEventListener("keydown", (e) => {
    const typing = /input|textarea|select/i.test(document.activeElement.tagName);
    if ((e.key === "/" && !typing) || ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k")) { e.preventDefault(); openSearch(); }
    if (!dialog.classList.contains("open")) return;
    if (e.key === "Escape") closeSearch();
    const links = $$("a", results);
    if (!links.length) return;
    if (e.key === "ArrowDown" || e.key === "ArrowUp") {
      e.preventDefault();
      active = (active + (e.key === "ArrowDown" ? 1 : -1) + links.length) % links.length;
      links.forEach((l, i) => l.classList.toggle("active", i === active));
      links[active].scrollIntoView({ block: "nearest" });
    }
    if (e.key === "Enter" && document.activeElement === input) {
      e.preventDefault();
      (links[active] || links[0]).click();
    }
  });

  /* ---------- Kontaktformulär (Formspree via fetch) ---------- */
  const cform = $("#contact-form");
  if (cform) {
    const status = $(".form-status", cform);
    const btn = $("button[type=submit]", cform);
    const btnLabel = $("span", btn);
    const msgs = {
      namn: "Skriv ditt namn.",
      email: "Skriv en giltig e-postadress.",
      message: "Skriv ett meddelande.",
      samtycke: "Du behöver godkänna att vi sparar dina uppgifter."
    };
    const setErr = (name, text) => {
      const el = cform.elements[name];
      const box = $(`[data-error-for="${name}"]`, cform);
      if (el) el.setAttribute("aria-invalid", text ? "true" : "false");
      if (box) box.textContent = text || "";
    };
    const validate = () => {
      let first = null;
      Object.keys(msgs).forEach((name) => {
        const el = cform.elements[name];
        const bad = el.type === "checkbox" ? !el.checked : !el.value.trim() || !el.checkValidity();
        setErr(name, bad ? msgs[name] : "");
        if (bad && !first) first = el;
      });
      if (first) first.focus();
      return !first;
    };
    Object.keys(msgs).forEach((name) => {
      const el = cform.elements[name];
      el.addEventListener(el.type === "checkbox" ? "change" : "input", () => {
        if (el.getAttribute("aria-invalid") === "true") setErr(name, "");
      });
    });

    cform.addEventListener("submit", async (e) => {
      e.preventDefault();
      status.className = "form-status"; status.textContent = "";
      if (!validate()) return;
      btn.disabled = true; btnLabel.textContent = "Skickar…";
      try {
        const res = await fetch(cform.action, { method: "POST", body: new FormData(cform), headers: { Accept: "application/json" } });
        if (res.ok) {
          const name = esc(cform.elements.namn.value.trim().split(" ")[0]);
          cform.innerHTML = `<div class="form-sent" role="status">
            <div class="ok-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12.5 10 17 19 7"/></svg></div>
            <h3>Tack ${name}!</h3>
            <p>Ditt meddelande har skickats till styrelsen. Vi återkommer till dig via e-post.</p>
          </div>`;
          return;
        }
        const data = await res.json().catch(() => ({}));
        if (data.errors && data.errors.length) {
          data.errors.forEach((er) => { if (er.field && msgs[er.field]) setErr(er.field, msgs[er.field]); });
        }
        throw new Error();
      } catch (_) {
        status.className = "form-status err";
        status.innerHTML = 'Något gick fel och meddelandet kunde inte skickas. Försök igen eller mejla <a href="mailto:styrelsen@brfglasbruksgatan.se">styrelsen@brfglasbruksgatan.se</a>.';
        btn.disabled = false; btnLabel.textContent = "Skicka meddelande";
      }
    });
  }

  /* ---------- Karta laddas först vid klick (GDPR) ---------- */
  $$("[data-load-map]").forEach((btn) => btn.addEventListener("click", () => {
    const frame = btn.closest("[data-map-src]");
    const ifr = document.createElement("iframe");
    ifr.src = frame.dataset.mapSrc;
    ifr.title = "Karta över Glasbruksgatan 2B i Limhamn";
    ifr.referrerPolicy = "no-referrer-when-downgrade";
    frame.innerHTML = "";
    frame.appendChild(ifr);
  }));

  /* ---------- Bilder som saknas: dölj snyggt ---------- */
  $$("img[data-optional]").forEach((im) => {
    const hide = () => { im.style.visibility = "hidden"; };
    if (im.complete && im.naturalWidth === 0) hide();
    im.addEventListener("error", hide);
  });

  /* ---------- Årtal i sidfot ---------- */
  $$("[data-year]").forEach((el) => { el.textContent = new Date().getFullYear(); });

  /* ---------- Mjuk inglidning ---------- */
  const revealEls = $$(".reveal");
  if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((en) => { if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); } });
    }, { rootMargin: "0px 0px -8% 0px" });
    revealEls.forEach((el) => io.observe(el));
  } else revealEls.forEach((el) => el.classList.add("in"));
})();
