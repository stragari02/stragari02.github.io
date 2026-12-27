/* Portafolio · lógica interactiva (vanilla JS, sin dependencias). Bilingüe EN (defecto) / ES. */
(() => {
  "use strict";

  const P = window.PROFILE;
  const STR = window.I18N;
  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const get = (obj, path) => path.split(".").reduce((o, k) => (o == null ? o : o[k]), obj);
  const isMac = /Mac|iPhone|iPad/.test(navigator.platform || navigator.userAgent);

  /* ------------------------------------------------------------------ *
   * Idioma: ?lang=es|en > localStorage > inglés
   * ------------------------------------------------------------------ */
  const LANGS = ["en", "es"];
  let lang = (() => {
    const q = new URLSearchParams(location.search).get("lang");
    if (LANGS.includes(q)) return q;
    try { const s = localStorage.getItem("pref.lang"); if (LANGS.includes(s)) return s; } catch (_) {}
    return "en";
  })();

  const isT = (v) => v && typeof v === "object" && !Array.isArray(v) && "en" in v && "es" in v;
  /* Resuelve un valor traducible (o lo devuelve tal cual). */
  const L = (v) => (isT(v) ? v[lang] : v);
  /* Resuelve en profundidad (para el JSON de la consola API). */
  const deepL = (v) => isT(v) ? v[lang]
    : Array.isArray(v) ? v.map(deepL)
    : v && typeof v === "object" ? Object.fromEntries(Object.entries(v).map(([k, x]) => [k, deepL(x)]))
    : v;
  const tr = (key, ...args) => {
    const v = STR[lang][key] ?? STR.en[key] ?? key;
    return typeof v === "function" ? v(...args) : v;
  };
  const tagLabel = (t) => L(P.tags[t]) || t;
  const cvFile = P.links.cv.split("/").pop();
  /* Descarga directa del PDF (sin abrir pestaña ni visor) */
  function downloadCV() {
    const a = Object.assign(document.createElement("a"), { href: P.links.cv, download: cvFile });
    document.body.appendChild(a); a.click(); a.remove();
  }

  /* ------------------------------------------------------------------ *
   * Preferencias persistentes (contraste / lectura)
   * ------------------------------------------------------------------ */
  const prefs = {
    load() {
      try {
        const c = localStorage.getItem("pref.contrast");
        const r = localStorage.getItem("pref.reading");
        if (c) document.documentElement.dataset.contrast = c;
        if (r) document.documentElement.dataset.reading = r;
      } catch (_) { /* almacenamiento no disponible */ }
    },
    toggle(key, on, off) {
      const el = document.documentElement;
      const next = el.dataset[key] === on ? off : on;
      el.dataset[key] = next;
      try { localStorage.setItem(`pref.${key}`, next); } catch (_) {}
      return next === on;
    }
  };
  prefs.load();

  /* ------------------------------------------------------------------ *
   * Textos estáticos (data-i18n / data-i18n-attr / data-bind)
   * ------------------------------------------------------------------ */
  function applyStatic() {
    document.documentElement.lang = lang;
    document.title = tr("meta.title");
    const d = $('meta[name="description"]');
    if (d) d.content = tr("meta.desc");
    $$("[data-i18n]").forEach((el) => { el.textContent = tr(el.dataset.i18n); });
    $$("[data-i18n-attr]").forEach((el) => {
      el.dataset.i18nAttr.split(";").forEach((pair) => {
        const [attr, key] = pair.split(":");
        if (attr && key) el.setAttribute(attr.trim(), tr(key.trim()));
      });
    });
    $$("[data-bind]").forEach((el) => {
      const v = L(get(P, el.dataset.bind));
      if (v != null) el.textContent = v;
    });
    $$("[data-lang]").forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.lang === lang)));
  }
  /* ------------------------------------------------------------------ *
   * Navegación: popover en pantallas estrechas + sección actual
   * ------------------------------------------------------------------ */
  const navList = $("#site-nav");
  const navBtn = $(".nav-toggle");
  const narrowMQ = window.matchMedia("(max-width: 960px)");
  const hasPopover = Object.hasOwn(HTMLElement.prototype, "popover");
  function syncNav() {
    // setAttribute/removeAttribute en vez de la propiedad .popover (recomendado por la guía)
    const collapsed = narrowMQ.matches && hasPopover;
    if (collapsed) navList.setAttribute("popover", "auto");
    else navList.removeAttribute("popover");
    navBtn.hidden = !collapsed;
  }
  syncNav();
  narrowMQ.addEventListener("change", syncNav);
  navList.addEventListener("click", (e) => {
    if (hasPopover && e.target.closest("a") && navList.matches(":popover-open")) navList.hidePopover();
  });

  const navLinks = $$("a[href^='#']", navList);
  const spy = new IntersectionObserver((entries) => {
    entries.forEach((en) => {
      if (!en.isIntersecting) return;
      navLinks.forEach((a) => {
        if (a.hash === `#${en.target.id}`) a.setAttribute("aria-current", "true");
        else a.removeAttribute("aria-current");
      });
    });
  }, { rootMargin: "-45% 0px -50% 0px" });
  ["whoami", ...navLinks.map((a) => a.hash.slice(1))].forEach((id) => { const s = document.getElementById(id); if (s) spy.observe(s); });

  $$("[data-link]").forEach((el) => { el.href = P.links[el.dataset.link] || "#"; });
  $$("[data-modkey]").forEach((el) => { el.textContent = isMac ? "⌘" : "Ctrl"; });
  $("#year").textContent = new Date().getFullYear();

  /* Hora local (la usa el comando de consola remote --availability) */
  const clockFmt = () => new Intl.DateTimeFormat(lang === "es" ? "es-BO" : "en-US",
    { timeZone: P.timezone, hour: "2-digit", minute: "2-digit", hour12: false });

  /* ------------------------------------------------------------------ *
   * Toast + clipboard
   * ------------------------------------------------------------------ */
  const toastEl = $("#toast");
  let toastTimer;
  function toast(msg) {
    // El check es decorativo: aria-hidden para que el lector sólo anuncie el mensaje
    toastEl.innerHTML = `<span class="toast__icon" aria-hidden="true">✓</span> ${esc(msg)}`;
    toastEl.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => { toastEl.hidden = true; }, 2200);
  }
  async function copyEmail() {
    const email = P.links.email;
    try {
      await navigator.clipboard.writeText(email);
    } catch (_) {
      const ta = Object.assign(document.createElement("textarea"), { value: email });
      ta.style.position = "fixed"; ta.style.opacity = "0";
      document.body.appendChild(ta); ta.select();
      try { document.execCommand("copy"); } catch (__) {}
      ta.remove();
    }
    toast(tr("copy.toast", email));
  }
  $$("[data-copy-email]").forEach((b) => b.addEventListener("click", async () => {
    await copyEmail();
    const label = $("[data-copy-label]", b);
    if (!label) return;
    b.classList.add("is-copied");
    label.textContent = tr("copy.done");
    clearTimeout(b._t);
    b._t = setTimeout(() => { b.classList.remove("is-copied"); label.textContent = tr("copy.label"); }, 2000);
  }));

  const chip = (t, extra = "") =>
    `<button type="button" class="chip" data-tag="${esc(t)}" aria-pressed="false" ${extra}>${esc(tagLabel(t))}</button>`;

  /* ------------------------------------------------------------------ *
   * Métricas
   * ------------------------------------------------------------------ */
  function renderMetrics() {
    $("#metrics").innerHTML = P.hero.metrics.map((m) =>
      `<li><div class="metric__value">${esc(m.value)}</div><div class="metric__label">${esc(L(m.label))}</div></li>`).join("");
  }

  /* ------------------------------------------------------------------ *
   * Consola API del hero: GET /api/v1/aboutme/
   * Respuesta simulada en cliente a partir de PROFILE.aboutme.
   * ------------------------------------------------------------------ */
  const api = $("#api");
  const highlightJSON = (obj) =>
    JSON.stringify(obj, null, 2)
      .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
      .replace(/("(?:\\.|[^\\"])*")(\s*:)?|\b(true|false|null)\b|(-?\d+(?:\.\d+)?)|([{}\[\],])/g,
        (m, str, colon, bool, num, punc) => {
          if (str && colon) return `<span class="j-key">${str}</span><span class="j-punc">:</span>`;
          if (str) {
            const v = str.slice(1, -1);
            const href = /^https?:\/\//.test(v) ? v : /^[^@\s]+@[^@\s]+$/.test(v) ? `mailto:${v}` : null;
            return `<span class="j-str">${href ? `"<a href="${href}" target="_blank" rel="noopener">${v}</a>"` : str}</span>`;
          }
          if (bool) return `<span class="j-bool">${bool}</span>`;
          if (num) return `<span class="j-num">${num}</span>`;
          return `<span class="j-punc">${punc}</span>`;
        });

  function apiRespond() {
    const data = deepL(P.aboutme);
    const body = JSON.stringify(data);
    const size = new Blob([body]).size;
    const ms = 24 + Math.round(Math.random() * 40);
    $("#api-response").innerHTML = highlightJSON(data);
    $("#api-headers").innerHTML = [
      ["HTTP/1.1", "200 OK"],
      ["content-type", "application/json; charset=utf-8"],
      ["content-language", lang],
      ["content-length", size],
      ["cache-control", "no-store"],
      ["x-timezone", P.timezone],
      ["x-availability", "open-to-remote"],
      ["x-powered-by", "vanilla-js"]
    ].map(([k, v]) => `<span class="h-name">${esc(k)}${k.startsWith("HTTP") ? "" : ":"}</span> ${esc(v)}`).join("\n");
    $("#api-time").textContent = `${ms} ms · ${(size / 1024).toFixed(1)} KB`;
  }

  function apiSend() {
    const btn = $("#api-send"), status = $("#api-status");
    btn.disabled = true;
    api.classList.add("is-loading");
    status.classList.add("is-pending");
    status.lastChild.textContent = "pending…";
    setTimeout(() => {
      apiRespond();
      api.classList.remove("is-loading");
      status.classList.remove("is-pending");
      status.lastChild.textContent = "200 OK";
      btn.disabled = false;
    }, 280 + Math.random() * 220);
  }

  function apiTab(which) {
    ["response", "headers"].forEach((k) => {
      const on = k === which, tab = $(`#api-tab-${k}`);
      tab.setAttribute("aria-selected", String(on));
      tab.tabIndex = on ? 0 : -1;
      $(`#api-${k}`).hidden = !on;
    });
  }

  $("#api-send").addEventListener("click", apiSend);
  api.addEventListener("click", (e) => {
    const t = e.target.closest(".api__tab");
    if (t) apiTab(t.id.replace("api-tab-", ""));
  });
  api.addEventListener("keydown", (e) => {
    if (e.target.classList.contains("api__tab") && (e.key === "ArrowRight" || e.key === "ArrowLeft")) {
      const next = e.target.id === "api-tab-response" ? "headers" : "response";
      apiTab(next);
      $(`#api-tab-${next}`).focus();
    }
  });

  /* ------------------------------------------------------------------ *
   * Hero: al azar, consola API o mapa de componentes de un proyecto
   * destacado (mismos datos que el inspector; cada nodo abre el inspector).
   * ------------------------------------------------------------------ */
  const heroMap = $("#heromap");
  const featured = P.projects.filter((p) => p.featured && p.nodes && p.nodes.length);
  const heroProject = featured.length && Math.random() < 0.5
    ? featured[Math.floor(Math.random() * featured.length)] : null;
  let heroNode = heroProject ? heroProject.nodes[0].id : null;
  if (heroProject) { api.hidden = true; heroMap.hidden = false; }

  function renderHeroMap() {
    if (!heroProject) return;
    const p = heroProject;
    $("#heromap-project").textContent = L(p.title);
    const lines = p.edges.map(([a, b]) => {
      const A = p.nodes.find((n) => n.id === a), B = p.nodes.find((n) => n.id === b);
      return `<line data-edge="${a} ${b}" x1="${A.x}" y1="${A.y}" x2="${B.x}" y2="${B.y}" vector-effect="non-scaling-stroke"/>`;
    }).join("");
    $("#heromap-map").innerHTML = `<div class="archmap__stage"><svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">${lines}</svg>` +
      p.nodes.map((n) => `
        <button type="button" class="node" data-hero-node="${esc(n.id)}" style="left:${n.x}%;top:${n.y}%"
          aria-label="${esc(`${L(n.label)} · ${kindLabel[n.kind] || n.kind}. ${tr("proj.inspectAria", L(p.title))}`)}">
          <span class="node__kind">${esc(kindLabel[n.kind] || n.kind)}</span>${esc(L(n.label))}
        </button>`).join("") + `</div>`;
    $("#heromap-open").setAttribute("aria-label", tr("proj.inspectAria", L(p.title)));
    selectHeroNode(heroNode);
  }

  function selectHeroNode(id) {
    const n = heroProject.nodes.find((x) => x.id === id);
    if (!n) return;
    heroNode = id;
    $$(".node", heroMap).forEach((b) => b.classList.toggle("is-active", b.dataset.heroNode === id));
    $$("line[data-edge]", heroMap).forEach((l) => l.classList.toggle("is-active", l.dataset.edge.split(" ").includes(id)));
    $("#heromap-node").innerHTML = `<strong>${esc(L(n.label))}</strong> ${esc(L(n.role))}`;
  }

  heroMap.addEventListener("click", (e) => {
    const b = e.target.closest("[data-hero-node]");
    if (b) { openDrawer(heroProject.id, b); selectNode(b.dataset.heroNode); return; }
    if (e.target.closest("#heromap-open")) openDrawer(heroProject.id, e.target.closest("#heromap-open"));
  });
  const heroHover = (e) => { const b = e.target.closest("[data-hero-node]"); if (b) selectHeroNode(b.dataset.heroNode); };
  heroMap.addEventListener("mouseover", heroHover);
  heroMap.addEventListener("focusin", heroHover);

  /* ------------------------------------------------------------------ *
   * Render: experiencia, proyectos, stack
   * ------------------------------------------------------------------ */
  function renderExperience() {
    const [lead, ...rest] = P.experience;
    const total = (lead.team || []).reduce((s, t) => s + t.share, 0);
    const card = (e, cls) => `
      <article class="card exp ${cls}" data-tags="${esc(e.tags.join(" "))}" id="exp-${esc(e.id)}">
        <div class="exp__head">
          <h3 class="exp__role">${esc(L(e.role))}</h3>
          <span class="exp__meta mono">${esc(L(e.period))}</span>
        </div>
        <p class="exp__summary">${esc(L(e.summary))}</p>
        <ul class="exp__points">${e.points.map((p) => `<li>${esc(L(p))}</li>`).join("")}</ul>
        <div class="chips">${e.tags.map((t) => chip(t)).join("")}</div>
      </article>`;
    const team = lead.team ? `
      <aside class="card exp exp--team" aria-label="${esc(tr("team.aria"))}">
        <p class="eyebrow mono">team.topology</p>
        <div class="team">
          ${lead.team.map((t) => `
            <div class="team__row">
              <span>${esc(L(t.area))}</span><span class="mono muted">${t.share}</span>
              <div class="team__bar" aria-hidden="true"><span style="width:${(t.share / total) * 100}%"></span></div>
            </div>`).join("")}
        </div>
        <p class="team__total mono">${esc(tr("team.total", total))}</p>
      </aside>` : "";
    $("#experience").innerHTML = card(lead, "exp--lead") + team + rest.map((e) => card(e, "exp--wide")).join("");
  }

  /* Mini-mapa SVG para la tarjeta de proyecto */
  function miniMap(p) {
    const pos = Object.fromEntries(p.nodes.map((n) => [n.id, n]));
    const lines = p.edges.map(([a, b]) =>
      `<line x1="${pos[a].x}" y1="${pos[a].y}" x2="${pos[b].x}" y2="${pos[b].y}" stroke="#2E2E37" stroke-width="1" vector-effect="non-scaling-stroke"/>`).join("");
    const dots = p.nodes.map((n) =>
      `<rect x="${n.x - 5}" y="${n.y - 7}" width="10" height="14" rx="2" fill="#111115" stroke="${n.kind === "broker" ? "#F59E0B" : n.kind === "data" || n.kind === "planned" ? "#71717A" : "#10B981"}" stroke-width="1"${n.kind === "planned" ? ' stroke-dasharray="2 2"' : ""} vector-effect="non-scaling-stroke"/>`).join("");
    return `<svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">${lines}${dots}</svg>`;
  }

  function renderProjects() {
    $("#projects").innerHTML = P.projects.map((p) => {
      const title = L(p.title);
      return `
      <article class="card project ${p.featured ? "project--featured" : "project--regular"}" data-tags="${esc(p.tags.join(" "))}" data-project="${esc(p.id)}">
        <p class="project__kicker mono">${esc(p.kicker)}</p>
        <h3 class="project__title">${esc(title)}</h3>
        <p class="project__summary">${esc(L(p.summary))}</p>
        <div class="project__mini">${miniMap(p)}</div>
        <div class="chips">${p.tags.slice(0, 8).map((t) => chip(t)).join("")}${p.tags.length > 8 ? `<span class="chip">+${p.tags.length - 8}</span>` : ""}</div>
        <div class="project__foot">
          <span class="mono muted" style="font-size:0.72rem">${esc(tr("proj.meta", p.nodes.length, p.adrs.length))}</span>
          ${p.demo ? `<a class="project__demo mono" href="${esc(p.demo)}" target="_blank" rel="noopener" aria-label="${esc(tr("proj.demoAria", title))}">${esc(tr("proj.demo"))} ↗</a>` : ""}
          ${p.repo ? `<a class="project__repo mono" href="${esc(p.repo)}" target="_blank" rel="noopener" aria-label="${esc(tr("proj.repoAria", title))}">github ↗</a>` : ""}
          <button type="button" class="project__open" data-inspect="${esc(p.id)}" aria-label="${esc(tr("proj.inspectAria", title))}">inspect →</button>
        </div>
      </article>`;
    }).join("");
  }

  function renderStack() {
    const usage = (t) =>
      P.projects.filter((p) => p.tags.includes(t)).length + P.experience.filter((e) => e.tags.includes(t)).length;
    $("#stack-matrix").innerHTML = P.stack.map((g) => `
      <div class="card stack-group">
        <h3 class="stack-group__title"><span>${esc(L(g.group))}</span><span>${g.items.length}</span></h3>
        <div class="chips">${g.items.map((t) => chip(t, `title="${esc(tr("stack.usage", usage(t)))}"`)).join("")}</div>
      </div>`).join("");
  }

  /* ------------------------------------------------------------------ *
   * Filtro cruzado
   * ------------------------------------------------------------------ */
  let activeFilter = null;
  const mainEl = $("#main");

  /* toggle=true: pulsar el mismo tag lo desactiva. toggle=false: siempre lo aplica. */
  function setFilter(tag, { scroll = false, toggle = true } = {}) {
    activeFilter = tag && (!toggle || tag !== activeFilter) ? tag : null;
    mainEl.classList.toggle("is-filtering", !!activeFilter);
    let projects = 0, blocks = 0;
    $$("[data-tags]", mainEl).forEach((el) => {
      const match = !!activeFilter && el.dataset.tags.split(" ").includes(activeFilter);
      el.classList.toggle("is-match", match);
      if (match) el.dataset.project ? projects++ : blocks++;
    });
    $$(".chip[data-tag]").forEach((c) => c.setAttribute("aria-pressed", String(c.dataset.tag === activeFilter)));
    const bar = $("#filter-bar");
    bar.hidden = !activeFilter;
    if (activeFilter) {
      $("#filter-label").textContent = tagLabel(activeFilter);
      $("#filter-count").textContent = tr("filter.count", projects, blocks);
      if (scroll) $("#proyectos").scrollIntoView();
    }
    return { projects, blocks };
  }

  document.addEventListener("click", (e) => {
    const c = e.target.closest(".chip[data-tag]");
    if (c) {
      e.stopPropagation();
      // Dentro del drawer: cerrar y filtrar la página.
      if (c.closest("#drawer")) { closeDrawer(); setFilter(c.dataset.tag, { scroll: true }); return; }
      const r = setFilter(c.dataset.tag);
      if (activeFilter) toast(tr("filter.toast", tagLabel(activeFilter), r.projects, r.blocks));
      return;
    }
    if (e.target.closest("[data-clear-filter]")) { setFilter(null); return; }
    const card = e.target.closest("[data-project]");
    if (card && !e.target.closest("a")) openDrawer(card.dataset.project, e.target.closest("[data-inspect]") || card);
  });

  /* ------------------------------------------------------------------ *
   * Diálogos nativos (<dialog> + showModal): foco, Esc e inercia los da
   * el navegador. closedby="any" añade cerrar al pulsar fuera; donde no
   * existe (Safari) se emula midiendo el puntero, no event.target.
   * ------------------------------------------------------------------ */
  if (!("closedBy" in HTMLDialogElement.prototype)) {
    const outside = (e, d) => {
      const r = d.getBoundingClientRect();
      return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
    };
    $$('dialog[closedby="any"]').forEach((d) => {
      let pressedOutside = false;
      d.addEventListener("pointerdown", (e) => { pressedOutside = outside(e, d); });
      d.addEventListener("pointerup", (e) => { if (pressedOutside && outside(e, d)) d.close(); });
    });
  }

  /* ------------------------------------------------------------------ *
   * Inspector de arquitectura
   * ------------------------------------------------------------------ */
  const drawer = $("#drawer");
  let drawerReturn = null;
  let currentProject = null;
  let currentNode = null;

  const kindLabel = {
    frontend: "frontend", service: "service", broker: "event-broker", data: "persistence", core: "domain-core", infra: "platform",
    "ui-state": "ui-state", cli: "cli", tooling: "tooling", planned: "planned"
  };

  /* Pinta el contenido del drawer para el proyecto actual (también al cambiar de idioma). */
  function fillDrawer(p) {
    $("#drawer-kicker").textContent = p.kicker;
    $("#drawer-title").textContent = L(p.title);
    $("#drawer-summary").textContent = L(p.summary);
    const repo = $("#drawer-repo");
    repo.hidden = !p.repo;
    if (p.repo) { repo.href = p.repo; repo.textContent = `${p.repo.replace("https://", "")} ↗`; }

    const lines = p.edges.map(([a, b]) => {
      const A = p.nodes.find((n) => n.id === a), B = p.nodes.find((n) => n.id === b);
      return `<line data-edge="${a} ${b}" x1="${A.x}" y1="${A.y}" x2="${B.x}" y2="${B.y}" vector-effect="non-scaling-stroke"/>`;
    }).join("");
    $("#archmap").innerHTML = `<div class="archmap__stage"><svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">${lines}</svg>` +
      p.nodes.map((n) => `
        <button type="button" class="node" data-node="${esc(n.id)}" aria-pressed="false" style="left:${n.x}%;top:${n.y}%">
          <span class="node__kind">${esc(kindLabel[n.kind] || n.kind)}</span>${esc(L(n.label))}
        </button>`).join("") + `</div>`;

    $("#adr-list").innerHTML = p.adrs.map((a) => `
      <li class="adr">
        <h3 class="adr__title">${esc(L(a.title))}</h3>
        <dl>
          <div><dt>${esc(tr("adr.problem"))}</dt><dd>${esc(L(a.problem))}</dd></div>
          <div><dt>${esc(tr("adr.rejected"))}</dt><dd class="adr__rejected">${esc(L(a.rejected))}</dd></div>
          <div><dt>${esc(tr("adr.why"))}</dt><dd>${esc(L(a.why))}</dd></div>
        </dl>
      </li>`).join("");

    $("#drawer-tags").innerHTML = p.tags.map((t) => chip(t)).join("");
  }

  function openDrawer(id, returnTo) {
    const p = P.projects.find((x) => x.id === id);
    if (!p) return;
    closePalette();
    currentProject = p;
    drawerReturn = returnTo || document.activeElement;
    fillDrawer(p);
    selectTab("map");
    selectNode(p.nodes[0].id);
    if (!drawer.open) drawer.showModal(); // enfoca el botón con autofocus
    history.replaceState(null, "", `${location.search}#inspect/${p.id}`);
  }

  function closeDrawer() { if (drawer.open) drawer.close(); }
  /* "close" cubre todas las vías: botón, Esc, clic fuera y gesto atrás */
  drawer.addEventListener("close", () => {
    history.replaceState(null, "", location.pathname + location.search);
    if (drawerReturn && document.contains(drawerReturn)) drawerReturn.focus({ preventScroll: true });
  });

  function selectNode(id) {
    const p = currentProject;
    const n = p.nodes.find((x) => x.id === id);
    currentNode = id;
    $$(".node", drawer).forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.node === id)));
    $$("line[data-edge]", drawer).forEach((l) => l.classList.toggle("is-active", l.dataset.edge.split(" ").includes(id)));
    const links = p.edges.filter((e) => e.includes(id)).map((e) => e[0] === id ? e[1] : e[0])
      .map((x) => L(p.nodes.find((n2) => n2.id === x).label));
    $("#node-detail").innerHTML = `
      <h3>${esc(L(n.label))} <span class="mono muted" style="font-size:0.6875rem;font-weight:400">· ${esc(kindLabel[n.kind] || n.kind)}</span></h3>
      <div class="node-detail__row"><span class="node-detail__label">${esc(tr("node.role"))}</span>${esc(L(n.role))}</div>
      <div class="node-detail__row"><span class="node-detail__label">${esc(tr("node.protocols"))}</span><div class="chips">${n.protocols.map((x) => `<span class="chip">${esc(L(x))}</span>`).join("")}</div></div>
      <div class="node-detail__row"><span class="node-detail__label">${esc(tr("node.links"))}</span><span class="mono" style="font-size:0.78rem">${links.map(esc).join(" · ") || "—"}</span></div>
      <div class="node-detail__row"><span class="node-detail__label">${esc(tr("node.decision"))}</span><p class="node-detail__decision">${esc(L(n.decision))}</p></div>`;
  }

  function selectTab(which) {
    ["map", "adr"].forEach((k) => {
      const on = k === which;
      const tab = $(`#tab-${k}`);
      tab.setAttribute("aria-selected", String(on));
      tab.tabIndex = on ? 0 : -1;
      $(`#panel-${k}`).hidden = !on;
    });
  }

  drawer.addEventListener("click", (e) => {
    if (e.target.closest("[data-close-drawer]")) { closeDrawer(); return; }
    const node = e.target.closest("[data-node]");
    if (node) { selectNode(node.dataset.node); return; }
    const tab = e.target.closest('[role="tab"]');
    if (tab) selectTab(tab.id.replace("tab-", ""));
  });
  drawer.addEventListener("mouseover", (e) => {
    const node = e.target.closest("[data-node]");
    if (node && window.matchMedia("(hover: hover)").matches) selectNode(node.dataset.node);
  });
  drawer.addEventListener("keydown", (e) => {
    if (e.target.getAttribute("role") === "tab" && (e.key === "ArrowRight" || e.key === "ArrowLeft")) {
      const next = e.target.id === "tab-map" ? "adr" : "map";
      selectTab(next);
      $(`#tab-${next}`).focus();
    }
  });

  /* ------------------------------------------------------------------ *
   * Paleta de comandos
   * ------------------------------------------------------------------ */
  const palette = $("#palette");
  const pInput = $("#palette-input");
  const pList = $("#palette-list");
  let pItems = [];
  let pIndex = 0;
  let paletteReturn = null;

  const goto = (id) => () => { closePalette(); $(id).scrollIntoView(); };

  function commands() {
    const sections = [
      ["pg.about", "#whoami", "whoami about sobre mi inicio home"],
      ["pg.projects", "#proyectos", "proyectos projects case studies"],
      ["pg.experience", "#trayectoria", "experiencia trayectoria experience leadership scrum tech lead"],
      ["pg.stack", "#stack", "stack tecnologias skills"],
      ["pg.contact", "#contacto", "contact contacto consola console email"]
    ].map(([key, id, kw]) => ({ group: tr("pg.nav"), icon: "#", label: tr(key), kw, hint: id, run: goto(id) }));

    const projects = P.projects.map((p) => ({
      group: tr("pg.inspect"), icon: "◇", label: L(p.title), kw: `${p.kicker} ${p.tags.join(" ")} inspect`,
      hint: "inspect", run: () => openDrawer(p.id)
    }));

    const filterTags = Array.from(new Set(P.stack.flatMap((g) => g.items)));
    const filters = filterTags.map((t) => ({
      group: tr("pg.filter"), filter: true, icon: "⌥", label: `filter: ${tagLabel(t)}`, kw: `${t} filtrar filter`,
      hint: t, run: () => { closePalette(); setFilter(t, { scroll: true, toggle: false }); }
    }));

    const other = lang === "en" ? "es" : "en";
    const actions = [
      { label: tr("pg.copyEmail"), kw: "email correo copy contact", hint: P.links.email, icon: "@", run: () => { closePalette(); copyEmail(); } },
      { label: tr("pg.lang"), kw: "language idioma lang english español spanish ingles", hint: other.toUpperCase(), icon: "⇄",
        run: () => { closePalette(); setLang(other); toast(tr("toast.lang")); } },
      { label: tr("pg.download"), kw: "cv resume résumé curriculum pdf download descargar", hint: "PDF", icon: "↓", run: () => { closePalette(); downloadCV(); } },
      { label: tr("pg.github"), kw: "github repos", hint: "↗", icon: "↗", run: () => { closePalette(); window.open(P.links.github, "_blank", "noopener"); } },
      { label: tr("pg.linkedin"), kw: "linkedin", hint: "↗", icon: "↗", run: () => { closePalette(); window.open(P.links.linkedin, "_blank", "noopener"); } },
      { label: tr("pg.contrast"), kw: "contraste contrast accesibilidad a11y modo", hint: "toggle", icon: "◐",
        run: () => { const on = prefs.toggle("contrast", "high", "normal"); closePalette(); toast(tr("toast.contrast", on)); } },
      { label: tr("pg.reading"), kw: "lectura reading tamaño texto font modo", hint: "toggle", icon: "Aa",
        run: () => { const on = prefs.toggle("reading", "relaxed", "default"); closePalette(); toast(tr("toast.reading", on)); } },
      { label: tr("pg.clear"), kw: "clear reset limpiar", hint: "", icon: "×", run: () => { closePalette(); setFilter(null); } }
    ].map((a) => ({ group: tr("pg.actions"), ...a }));

    return [...sections, ...projects, ...actions, ...filters];
  }
  let ALL = [];

  function score(item, q) {
    if (!q) return item.filter ? 0 : 1;
    const hay = `${item.label} ${item.kw}`.toLowerCase();
    const terms = q.toLowerCase().split(/\s+/).filter(Boolean);
    let s = 0;
    for (const t of terms) {
      const i = hay.indexOf(t);
      if (i < 0) return 0;
      s += i === 0 ? 3 : hay.includes(` ${t}`) ? 2 : 1;
    }
    return s;
  }

  function renderPalette() {
    const q = pInput.value.trim();
    pItems = ALL.map((it) => ({ it, s: score(it, q) })).filter((x) => x.s > 0)
      .sort((a, b) => (q ? b.s - a.s : 0)).map((x) => x.it);
    if (!q) pItems = pItems.slice(0, 16);
    pIndex = Math.min(pIndex, Math.max(pItems.length - 1, 0));
    if (!pItems.length) {
      pList.innerHTML = `<li class="palette__empty">${tr("pg.empty", esc(q))}</li>`;
      pInput.removeAttribute("aria-activedescendant");
      return;
    }
    let html = "", lastGroup = null;
    pItems.forEach((it, i) => {
      if (it.group !== lastGroup) { html += `<li class="palette__group" role="presentation">${esc(it.group)}</li>`; lastGroup = it.group; }
      html += `<li class="palette__item" role="option" id="pi-${i}" data-i="${i}" aria-selected="${i === pIndex}">
        <span class="palette__icon" aria-hidden="true">${esc(it.icon)}</span><span>${esc(it.label)}</span>
        <span class="palette__hint">${esc(it.hint || "")}</span></li>`;
    });
    pList.innerHTML = html;
    pInput.setAttribute("aria-activedescendant", `pi-${pIndex}`);
  }

  function movePalette(d) {
    if (!pItems.length) return;
    pIndex = (pIndex + d + pItems.length) % pItems.length;
    $$(".palette__item", pList).forEach((el) => el.setAttribute("aria-selected", String(+el.dataset.i === pIndex)));
    pInput.setAttribute("aria-activedescendant", `pi-${pIndex}`);
    $(`#pi-${pIndex}`).scrollIntoView({ block: "nearest" });
  }

  function openPalette(prefill = "") {
    if (palette.open) return;
    paletteReturn = document.activeElement;
    pInput.value = prefill;
    pIndex = 0;
    renderPalette();
    palette.showModal(); // enfoca el input con autofocus
  }
  function closePalette() { if (palette.open) palette.close(); }
  palette.addEventListener("close", () => {
    if (paletteReturn && document.contains(paletteReturn) && !drawer.open) paletteReturn.focus({ preventScroll: true });
  });

  pInput.addEventListener("input", () => { pIndex = 0; renderPalette(); });
  pInput.addEventListener("keydown", (e) => {
    if (e.key === "ArrowDown") { e.preventDefault(); movePalette(1); }
    else if (e.key === "ArrowUp") { e.preventDefault(); movePalette(-1); }
    else if (e.key === "Enter") { e.preventDefault(); pItems[pIndex] && pItems[pIndex].run(); }
  });
  pList.addEventListener("click", (e) => {
    const li = e.target.closest(".palette__item");
    if (li) pItems[+li.dataset.i].run();
  });
  pList.addEventListener("mousemove", (e) => {
    const li = e.target.closest(".palette__item");
    if (li && +li.dataset.i !== pIndex) movePalette(+li.dataset.i - pIndex);
  });
  $$("[data-open-palette]").forEach((b) => b.addEventListener("click", () => openPalette()));

  document.addEventListener("keydown", (e) => {
    if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
      e.preventDefault();
      palette.open ? closePalette() : openPalette();
      return;
    }
    // Esc en un diálogo abierto lo cierra el navegador; aquí sólo limpia el filtro.
    if (e.key === "Escape") {
      if (!palette.open && !drawer.open && activeFilter) setFilter(null);
      return;
    }
    // "/" abre la paleta si no se está escribiendo
    if (e.key === "/" && !/input|textarea/i.test(document.activeElement.tagName) && !palette.open) {
      e.preventDefault();
      openPalette();
    }
  });

  /* ------------------------------------------------------------------ *
   * Consola interactiva
   * ------------------------------------------------------------------ */
  const out = $("#console-out");
  const cInput = $("#console-input");
  const history_ = [];
  let hIdx = -1;

  const leadExp = P.experience.find((x) => x.id === "tech-lead");
  const CMDS = {
    help: () => [
      tr("c.help"),
      ...Object.keys(CMDS).filter((k) => k !== "help").map((k) => `  <span class="key">${k}</span>`),
      `  <span class="key">filter &lt;tag&gt;</span>   · ${esc(tr("c.filterEx"))}`,
      `  <span class="key">inspect &lt;id&gt;</span>   · ${esc(tr("c.inspectEx"))}`,
      `  <span class="key">lang &lt;en|es&gt;</span>   · ${esc(tr("c.langEx"))}`,
      "  <span class=\"key\">clear</span>"
    ].join("\n"),
    "about --role": () =>
      `<span class="key">${esc(P.name)}</span>\n${esc(P.role)}\n${esc(L(P.hero.bio))}`,
    "experience --leadership": () => [
      `<span class="key">${esc(L(leadExp.role))}</span> · ${esc(L(leadExp.period))}`,
      esc(L(leadExp.summary)),
      ...leadExp.team.map((t) => `  ${esc(L(t.area).padEnd(16, " "))} ${"█".repeat(t.share)} ${t.share}`),
      ...leadExp.points.map((p) => `  › ${esc(L(p))}`)
    ].join("\n"),
    "stack --core": () => P.stack.map((g) =>
      `<span class="key">${esc(L(g.group).toLowerCase())}</span>\n  ${g.items.map((t) => esc(tagLabel(t))).join(" · ")}`).join("\n"),
    "remote --availability": () => [
      `status    <span class="ok">● ${esc(L(P.availability))}</span>`,
      `location  ${esc(P.location)}`,
      `timezone  ${esc(P.tzLabel)} · ${esc(tr("c.localTime"))} ${clockFmt().format(new Date())}`,
      `modality  ${esc(tr("c.modality"))}`,
      "roles     Senior Fullstack Engineer · Technical Lead · Backend/Frontend Architect"
    ].join("\n"),
    projects: () => P.projects.map((p) =>
      `  <span class="key">${esc(p.id.padEnd(16, " "))}</span> ${esc(L(p.title))}`).join("\n") + `\n${esc(tr("c.projectsHint"))}`,
    cv: () => { downloadCV(); return esc(tr("c.cv")); },
    contact: () => [
      `email     <a href="mailto:${esc(P.links.email)}">${esc(P.links.email)}</a>`,
      `linkedin  <a href="${esc(P.links.linkedin)}" target="_blank" rel="noopener">${esc(P.links.linkedin)}</a>`,
      `github    <a href="${esc(P.links.github)}" target="_blank" rel="noopener">${esc(P.links.github)}</a>`
    ].join("\n")
  };
  const SUGGESTED = ["about --role", "experience --leadership", "stack --core", "remote --availability", "projects", "cv", "contact"];

  function print(cmd, html) {
    out.insertAdjacentHTML("beforeend",
      `${cmd ? `<div class="cmd">${esc(cmd)}</div>` : ""}<div class="out">${html}</div>`);
    out.scrollTop = out.scrollHeight;
  }

  function run(raw) {
    const cmd = raw.trim().replace(/\s+/g, " ");
    if (!cmd) return;
    history_.push(cmd); hIdx = history_.length;
    if (cmd === "clear") { out.innerHTML = ""; return; }
    if (CMDS[cmd]) { print(cmd, CMDS[cmd]()); return; }
    const [head, arg] = cmd.split(" ");
    if (head === "filter" && arg) {
      const tag = arg.toLowerCase();
      if (!P.tags[tag]) { print(cmd, tr("c.unknownTag", esc(arg), Object.keys(P.tags).map(esc).join(", "))); return; }
      const r = setFilter(tag, { toggle: false });
      print(cmd, `<span class="ok">✓</span> ${tr("c.filtered", esc(tagLabel(tag)), r.projects, r.blocks)}`);
      return;
    }
    if (head === "inspect" && arg) {
      const p = P.projects.find((x) => x.id === arg);
      if (!p) { print(cmd, tr("c.noProject")); return; }
      print(cmd, esc(tr("c.opening", L(p.title))));
      openDrawer(p.id, cInput);
      return;
    }
    if (head === "lang" && LANGS.includes((arg || "").toLowerCase())) {
      setLang(arg.toLowerCase());
      print(cmd, `<span class="ok">✓</span> ${esc(tr("c.lang"))}`);
      return;
    }
    if (head === "contact" || head === "email") { print(cmd, CMDS.contact()); return; }
    print(cmd, tr("c.unknown", esc(cmd)));
  }

  $("#console-chips").innerHTML = SUGGESTED.map((c) =>
    `<button type="button" class="chip" data-run="${esc(c)}">${esc(c)}</button>`).join("");
  $("#console-chips").addEventListener("click", (e) => {
    const b = e.target.closest("[data-run]");
    if (b) run(b.dataset.run);
  });
  $("#console-form").addEventListener("submit", (e) => {
    e.preventDefault();
    run(cInput.value);
    cInput.value = "";
  });
  cInput.addEventListener("keydown", (e) => {
    if (e.key === "ArrowUp" && history_.length) { e.preventDefault(); hIdx = Math.max(0, hIdx - 1); cInput.value = history_[hIdx]; }
    else if (e.key === "ArrowDown" && history_.length) { e.preventDefault(); hIdx = Math.min(history_.length, hIdx + 1); cInput.value = history_[hIdx] || ""; }
    else if (e.key === "Tab" && cInput.value) {
      const m = [...Object.keys(CMDS), "filter ", "inspect ", "lang ", "clear"].find((k) => k.startsWith(cInput.value));
      if (m) { e.preventDefault(); cInput.value = m; }
    }
  });

  /* ------------------------------------------------------------------ *
   * Render completo + cambio de idioma
   * ------------------------------------------------------------------ */
  function renderAll() {
    applyStatic();
    renderMetrics();
    apiRespond();
    renderHeroMap();
    renderExperience();
    renderProjects();
    renderStack();
    ALL = commands();
    if (activeFilter) setFilter(activeFilter, { toggle: false });
    if (palette.open) renderPalette();
    if (drawer.open && currentProject) {
      const tab = $("#tab-adr").getAttribute("aria-selected") === "true" ? "adr" : "map";
      fillDrawer(currentProject);
      selectNode(currentNode || currentProject.nodes[0].id);
      selectTab(tab);
    }
  }

  function setLang(next) {
    if (!LANGS.includes(next) || next === lang) return;
    lang = next;
    try { localStorage.setItem("pref.lang", lang); } catch (_) {}
    // Si la URL trae ?lang=, se actualiza para que un enlace copiado conserve el idioma.
    const url = new URL(location.href);
    if (url.searchParams.has("lang")) { url.searchParams.set("lang", lang); history.replaceState(null, "", url); }
    renderAll();
  }

  $$("[data-lang]").forEach((b) => b.addEventListener("click", () => setLang(b.dataset.lang)));

  renderAll();
  print(null, tr("c.welcome"));

  /* ------------------------------------------------------------------ *
   * Deep link: #inspect/<id>
   * ------------------------------------------------------------------ */
  const deep = location.hash.match(/^#inspect\/([\w-]+)/);
  if (deep) openDrawer(deep[1]);
})();
