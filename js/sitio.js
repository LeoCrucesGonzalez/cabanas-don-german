// Lógica común del sitio. Los textos editables están en js/datos.js;
// cabañas, eventos y galería en data/*.json (se editan desde admin.html).
document.documentElement.classList.add("js");
(() => {
  // Si otra web muestra esta página dentro de un marco (para hacerse pasar por ella), no se muestra el contenido
  try { if (window.top !== window.self && window.top.location.host !== location.host) throw 0; } catch (e) {
    const a = document.createElement("a"); a.href = location.href; a.target = "_top"; a.rel = "noopener"; a.textContent = "Abrir Cabañas Don Germán en su dirección oficial";
    const p = document.createElement("p"); p.textContent = "Esta página solo se muestra en su dirección oficial. ";
    document.body.replaceChildren(p, a); document.body.style.padding = "24px"; return;
  }
  const S = window.SITIO;
  const PAGE = document.body.dataset.page;
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const T = window.PLANTILLAS(S);
  const {I, esc, url, webp, img, CT, TODOS, atiende, waTo, telTo, waA, telA, HI, cabMsg, cabCard, placeholder, people} = T;
  const setWa = (a, ids, t) => { a.href = waTo(ids[0], t); a.dataset.cto = ids.join(","); a.dataset.text = t; a.target = "_blank"; a.rel = "noopener"; };
  // Contenido que generar_paginas.js ya dejó escrito en la página: no se vuelve a dibujar
  const vacio = el => el && !el.firstElementChild;
  const getJSON = async p => { try { const r = await fetch(p, {cache: "no-cache"}); if (!r.ok) throw r.status; return await r.json(); } catch (e) { console.warn("No se pudo cargar", p, e); return null; } };
  const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const MESES = ["enero","febrero","marzo","abril","mayo","junio","julio","agosto","septiembre","octubre","noviembre","diciembre"];
  const parseD = s => { if (!s) return null; const [y, m, d] = s.split("-").map(Number); return new Date(y, m - 1, d || 1); };
  const today = () => { const t = new Date(); t.setHours(0, 0, 0, 0); return t; };
  const isoToday = () => { const t = new Date(), p = x => String(x).padStart(2, "0"); return `${t.getFullYear()}-${p(t.getMonth() + 1)}-${p(t.getDate())}`; };

  // ---------- cabecera y pie ----------
  const cur = PAGE === "cabana" ? "cabanas" : PAGE;
  const head = $("#cabecera");
  if (head) {
    head.className = "nav";
    if (vacio(head)) head.innerHTML = T.cabecera(cur);
    const b = $("#burger"), m = $("#menu");
    const setMenu = o => { m.classList.toggle("open", o); document.body.classList.toggle("menu-open", o); b.setAttribute("aria-expanded", o); b.setAttribute("aria-label", o ? "Cerrar menú" : "Abrir menú"); b.innerHTML = I(o ? "i-x" : "i-menu"); };
    b.onclick = () => setMenu(!m.classList.contains("open"));
    m.addEventListener("click", e => { if (e.target.closest("a")) setMenu(false); });
    addEventListener("keydown", e => { if (e.key === "Escape" && m.classList.contains("open")) { setMenu(false); b.focus(); } });
    matchMedia("(min-width: 1021px)").addEventListener("change", e => { if (e.matches) setMenu(false); });
  }
  // Barra fija inferior en el celular: lo esencial siempre a un toque
  document.body.insertAdjacentHTML("beforeend", `<nav class="mbar" aria-label="Acciones rápidas">
    <a ${telA}>${I("i-phone")}<span>Llamar</span></a>
    <a class="mbar-wa js-wa" href="contacto.html">${I("i-wa")}<span>WhatsApp</span></a>
    <a href="${PAGE === "contacto" ? "#reservar" : "contacto.html#reservar"}">${I("i-cal")}<span>Consultar fechas</span></a>
    <a href="${S.googleMaps}" target="_blank" rel="noopener">${I("i-map")}<span>Cómo llegar</span></a>
  </nav>`);
  const foot = $("#pie");
  if (foot) { foot.className = "foot"; if (vacio(foot)) foot.innerHTML = T.pie(); }
  document.body.insertAdjacentHTML("beforeend", `<a class="fab js-wa" href="contacto.html" aria-label="Escribir por WhatsApp">${I("i-wa")}</a>`);
  const wire = (root = document) => {
    $$(".js-wa", root).forEach(a => { if (!a.dataset.msg) setWa(a, TODOS, HI); });
  };

  // ---------- aparición suave ----------
  const rio = "IntersectionObserver" in window ? new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add("in"); rio.unobserve(e.target); } }), {threshold: .1, rootMargin: "0px 0px -30px 0px"}) : null;
  // las tarjetas de una misma grilla aparecen en cascada, una tras otra
  const reveal = (root = document) => $$(".rv:not(.in)", root).forEach(el => {
    const sib = el.parentElement ? [...el.parentElement.children].filter(x => x.classList.contains("rv")) : [];
    const i = sib.indexOf(el);
    if (sib.length > 1 && i > 0) el.style.transitionDelay = Math.min(i, 6) * 70 + "ms";
    rio ? rio.observe(el) : el.classList.add("in");
  });

  // ---------- movimiento al desplazarse ----------
  const nav = $(".nav");
  const setNavH = () => document.documentElement.style.setProperty("--navh", (nav ? nav.offsetHeight : 60) + "px");
  setNavH(); addEventListener("resize", setNavH);
  document.body.insertAdjacentHTML("beforeend", `<div class="progress" aria-hidden="true"></div><button class="to-top" type="button" aria-label="Volver arriba">${I("i-arrow")}</button>`);
  const bar = $(".progress"), top = $(".to-top");
  top.onclick = () => scrollTo({top: 0, behavior: calm ? "auto" : "smooth"});
  const hasHero = !!$(".hero");
  let lastY = scrollY, ticking = false;
  const PAR = calm ? [] : $$(".hero picture, .head-bg");
  const WORDS = $$(".js-words");
  const onScroll = () => {
    ticking = false;
    const y = scrollY, H = innerHeight, max = document.documentElement.scrollHeight - H;
    bar.style.transform = `scaleX(${max > 0 ? y / max : 0})`;
    top.classList.toggle("on", y > H * 1.2);
    if (nav) {
      nav.classList.toggle("over", hasHero && y < 40);
      const menuOpen = document.body.classList.contains("menu-open");
      nav.classList.toggle("hide", !menuOpen && y > 320 && y > lastY + 2);
      if (y < lastY - 2 || y < 320) nav.classList.remove("hide");
    }
    lastY = y;
    // fotos de fondo que se mueven más lento que la página (parallax suave)
    PAR.forEach(el => {
      const box = el.parentElement.getBoundingClientRect();
      if (box.bottom < 0 || box.top > H) return;
      const k = el.tagName === "PICTURE" ? -box.top * 0.18 : (box.top + box.height / 2 - H / 2) * -0.08;
      el.style.transform = `translate3d(0,${k.toFixed(1)}px,0)`;
    });
    // frase que se ilumina palabra por palabra
    WORDS.forEach(el => {
      const r = el.getBoundingClientRect();
      const p = Math.min(1, Math.max(0, (H * 0.85 - r.top) / (r.height + H * 0.35)));
      const n = Math.round(p * el._w.length);
      el._w.forEach((w, i) => w.classList.toggle("lit", calm || i < n));
    });
  };
  WORDS.forEach(el => {
    el._w = [];
    el.innerHTML = el.textContent.trim().split(/\s+/).map(w => `<span>${esc(w)}</span>`).join(" ");
    el._w = $$("span", el);
  });
  // título de portada: palabras que suben una a una
  $$(".js-split").forEach(el => {
    el.innerHTML = el.textContent.trim().split(/\s+/).map((w, i) => `<span class="w" style="--i:${i}"><span>${esc(w)}</span></span>`).join(" ");
  });
  addEventListener("scroll", () => { if (!ticking) { ticking = true; requestAnimationFrame(onScroll); } }, {passive: true});
  addEventListener("resize", onScroll);
  onScroll();

  // contadores que suben al aparecer
  const cio = "IntersectionObserver" in window ? new IntersectionObserver(es => es.forEach(e => {
    if (!e.isIntersecting) return; cio.unobserve(e.target);
    const el = e.target, to = +el.dataset.to, dec = +(el.dataset.dec || 0), pre = el.dataset.pre || "", suf = el.dataset.suf || "";
    const out = v => pre + v.toFixed(dec).replace(".", ",") + suf;
    if (calm) return;
    const t0 = performance.now();
    const tick = now => { const k = Math.min(1, (now - t0) / 1500), ease = 1 - (1 - k) ** 3; el.textContent = out(to * ease); if (k < 1) requestAnimationFrame(tick); };
    requestAnimationFrame(tick);
  }), {threshold: .6}) : null;
  if (cio) $$(".js-count").forEach(el => cio.observe(el));

  // ---------- visor de fotos ----------
  let lbList = [], lbCur = 0, lb;
  const lbShow = i => { lbCur = (i + lbList.length) % lbList.length; const f = lbList[lbCur]; $("#lbImg").srcset = webp(f.src); $("#lbImg").sizes = "100vw"; $("#lbImg").src = url(f.src); $("#lbImg").alt = f.titulo || ""; $("#lbCap").textContent = `${f.titulo ? f.titulo + " · " : ""}${lbCur + 1} de ${lbList.length}`; };
  const openLB = (list, i = 0) => {
    if (!lb) {
      document.body.insertAdjacentHTML("beforeend", `<dialog class="lb" id="lb" aria-label="Fotos"><button class="lb-x" type="button" aria-label="Cerrar">${I("i-x")}</button><button class="lb-p" type="button" aria-label="Anterior">${I("i-left")}</button><figure><img id="lbImg" alt=""><figcaption id="lbCap"></figcaption></figure><button class="lb-n" type="button" aria-label="Siguiente">${I("i-right")}</button></dialog>`);
      lb = $("#lb");
      $(".lb-x", lb).onclick = () => lb.close(); $(".lb-p", lb).onclick = () => lbShow(lbCur - 1); $(".lb-n", lb).onclick = () => lbShow(lbCur + 1);
      lb.addEventListener("click", e => { if (e.target === lb) lb.close(); });
      lb.addEventListener("keydown", e => { if (e.key === "ArrowLeft") lbShow(lbCur - 1); if (e.key === "ArrowRight") lbShow(lbCur + 1); });
      let tx = null;
      lb.addEventListener("touchstart", e => tx = e.touches[0].clientX, {passive: true});
      lb.addEventListener("touchend", e => { if (tx === null) return; const d = e.changedTouches[0].clientX - tx; if (Math.abs(d) > 50) lbShow(lbCur + (d < 0 ? 1 : -1)); tx = null; });
    }
    lbList = list; lbShow(i); lb.showModal ? lb.showModal() : lb.setAttribute("open", "");
  };

  // ---------- piezas reutilizables ----------
  const tile = T.tile;
  const fmtRange = e => {
    const a = parseD(e.inicio), b = parseD(e.fin);
    if (e.porConfirmar) return `${MESES[a.getMonth()][0].toUpperCase() + MESES[a.getMonth()].slice(1)} ${a.getFullYear()} · fecha por confirmar`;
    const f = d => `${d.getDate()} de ${MESES[d.getMonth()]}`;
    if (!b || +a === +b) return `${f(a)} de ${a.getFullYear()}`;
    return `${f(a)} al ${f(b)} de ${b.getFullYear()}`;
  };
  const evCard = (e, past) => {
    const a = parseD(e.inicio);
    const dist = Number(e.distanciaKm) ? ` · A ~${e.distanciaKm} km` : "";
    return `<article class="ev card rv${past ? " past" : ""}">
      <div class="date"><span class="m">${MESES[a.getMonth()].slice(0, 3)}</span><span class="d">${e.porConfirmar ? "–" : a.getDate()}</span><span class="y">${e.porConfirmar ? "por confirmar" : a.getFullYear()}</span></div>
      <div>
        <h3>${esc(e.titulo)}</h3>
        <div class="meta"><span>${I("i-cal")}${esc(fmtRange(e))}${e.hora ? " · " + esc(e.hora) : ""}</span><span>${I("i-map")}${esc(e.lugar)}${dist}</span>${e.categoria ? `<span>${I("i-ticket")}${esc(e.categoria)}</span>` : ""}</div>
        ${e.imagen ? img(e.imagen, "(max-width: 620px) 92vw, 600px", 'alt="" loading="lazy"') : ""}
        <p>${esc(e.descripcion)}</p>
        <div class="ev-acts">
          ${past ? "" : `<a class="btn wa sm" data-msg="1" ${waA(TODOS, `Hola, queremos ir a "${e.titulo}" (${fmtRange(e)}). ¿Tienen cabañas disponibles para esas fechas?`)}>${I("i-wa")}Consultar alojamiento</a>`}
          ${url(e.enlace) ? `<a class="more" href="${esc(url(e.enlace))}" target="_blank" rel="noopener">Más información<span class="sr"> sobre ${esc(e.titulo)}</span> ${I("i-link")}</a>` : ""}
        </div>
      </div>
    </article>`;
  };
  const splitEvents = data => {
    const radio = data?.radioKm || 30, t = today();
    const key = e => e.inicio.slice(0, 7) + (e.porConfirmar ? "1" : "0") + e.inicio;
    const list = (data?.eventos || []).filter(e => e.inicio && (Number(e.distanciaKm) || 0) <= radio)
      .sort((x, y) => key(x).localeCompare(key(y)));
    const end = e => parseD(e.fin || e.inicio);
    return {radio, up: list.filter(e => end(e) >= t), past: list.filter(e => end(e) < t).reverse()};
  };
  // cinta de fotos que avanza lento (se detiene al pasar el mouse)
  const strip = (el, fotos) => {
    const item = (g, i, dup) => `<button type="button" data-i="${i}"${dup ? ' aria-hidden="true" tabindex="-1"' : ` aria-label="Ver foto: ${esc(g.titulo)}"`}>${img(g.src, "(max-width: 620px) 60vw, 320px", 'alt="" loading="lazy"')}<span>${esc(g.titulo)}</span></button>`;
    el.innerHTML = `<div class="strip-track">${fotos.map((g, i) => item(g, i)).join("")}${fotos.map((g, i) => item(g, i, true)).join("")}</div>`;
    el.style.setProperty("--dur", fotos.length * 6 + "s");
    el.onclick = e => { const b = e.target.closest("button"); if (b) openLB(fotos, +b.dataset.i); };
  };
  const mosaic = (el, fotos) => {
    const N = 5;
    el.innerHTML = fotos.slice(0, N).map((g, i) => `<button type="button" data-i="${i}" aria-label="Ver foto: ${esc(g.titulo)}">${img(g.src, "thumb", `alt="${esc(g.titulo)}" loading="lazy"`)}${i === N - 1 && fotos.length > N ? `<span class="more">+${fotos.length - N} fotos</span>` : ""}</button>`).join("");
    el.onclick = e => { const b = e.target.closest("button"); if (b) openLB(fotos, +b.dataset.i); };
  };
  const reviews = el => {
    const AV = ["#c0602f", "#2f4a3a", "#6b4226", "#2c7c84"];
    el.innerHTML = S.resenas.map((r, i) => `<figure class="rev card rv"><div class="st" aria-label="${r.s} de 5 estrellas">${"★".repeat(r.s)}</div><blockquote>${esc(r.t)}</blockquote><figcaption class="who"><span class="av" style="background:${AV[i % AV.length]}">${esc(r.a.trim()[0].toUpperCase())}</span><div><b>${esc(r.a)}</b><span>${esc(r.d)} · Google</span></div></figcaption></figure>`).join("");
  };
  const scoreAnim = () => {
    const cnt = $("#cnt"), fill = $("#fill"), nrev = $("#nrev"); if (!cnt) return;
    cnt.textContent = String(S.nota).replace(".", ","); nrev.textContent = S.opiniones;
    const go = () => {
      fill.style.width = (S.nota / 5 * 100) + "%"; if (calm) return;
      const t0 = performance.now();
      const tick = now => { const k = Math.min(1, (now - t0) / 1400), e = 1 - (1 - k) ** 3; cnt.textContent = (S.nota * e).toFixed(1).replace(".", ","); nrev.textContent = Math.round(S.opiniones * e); if (k < 1) requestAnimationFrame(tick); };
      requestAnimationFrame(tick);
    };
    const io = new IntersectionObserver(es => { if (es.some(e => e.isIntersecting)) { go(); io.disconnect(); } }, {threshold: .4}); io.observe(cnt);
  };
  const dateMins = pairs => { const t = isoToday(); pairs.forEach(([a, b]) => { $(a).min = t; $(b).min = t; $(a).addEventListener("change", () => { $(b).min = $(a).value || t; if ($(b).value && $(b).value <= $(a).value) $(b).value = ""; }); }); };
  const hours = () => $$(".js-horarios").forEach(el => { if (vacio(el)) el.innerHTML = T.horarios(); });

  // ---------- ¿Desde dónde vienes? (tiempo aproximado de viaje) ----------
  const norm = t => t.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9 ]/g, "").trim();
  const minutos = km => Math.round(km <= 60 ? km * 0.95 + 6 : km / 92 * 60 + 12);
  const fmtMin = m => { if (m < 60) return m + " min"; const h = Math.floor(m / 60), r = Math.round(m % 60 / 5) * 5; return r === 60 ? `${h + 1} h` : r ? `${h} h ${r} min` : `${h} h`; };
  const DEST = "-37.2191312,-72.3863672";
  const tripMsg = m => m <= 45 ? "¡Estás muy cerca! Una escapada perfecta, incluso de un día para otro."
    : m <= 120 ? "Ideal para un fin de semana de descanso junto al río."
    : m <= 240 ? "Sales en la mañana y a la hora del check-in (14:00) ya estás descansando junto al río."
    : "Estamos en la ex Ruta 5 Sur: perfecto para cortar el viaje al sur o para unas vacaciones junto al río Laja.";
  const trips = () => $$(".js-viaje").forEach((el, n) => {
    const dl = "ciudades-" + n;
    el.innerHTML = `<div class="trip">
      <div class="trip-head"><div class="ico b">${I("i-car")}</div><div><b>¿Desde dónde vienes?</b><span>Calcula cuánto tardas en llegar</span></div></div>
      <form class="trip-form"><input list="${dl}" placeholder="Ej: Concepción, Santiago, Temuco" aria-label="Tu ciudad" autocomplete="address-level2"><button class="btn wood" type="submit">Calcular</button></form>
      <datalist id="${dl}">${S.ciudades.map(c => `<option value="${esc(c[0])}">`).join("")}</datalist>
      <button class="trip-geo" type="button">${I("i-map")}Usar mi ubicación</button>
      <div class="trip-out" aria-live="polite" hidden></div>
    </div>`;
    const out = $(".trip-out", el), input = $("input", el);
    const show = (desde, km, origen, aprox) => {
      const m = minutos(km);
      const maps = `https://www.google.com/maps/dir/?api=1&origin=${encodeURIComponent(origen)}&destination=${DEST}&travelmode=driving`;
      out.innerHTML = `<div class="trip-time"><b>≈ ${fmtMin(m)}</b><span>${km} km ${aprox ? "aprox. en línea de ruta" : "aprox. por carretera"} desde ${esc(desde)}</span></div>
        <div class="trip-road" style="--p:${Math.min(1, km / 600)}"><span>${esc(desde)}</span><i><b>${I("i-car")}</b></i><span>Don Germán</span></div>
        <p class="trip-msg">${tripMsg(m)}</p>
        <div class="trip-acts"><a class="btn line sm" href="${maps}" target="_blank" rel="noopener">${I("i-map")}Ver ruta exacta</a><a class="btn wa sm" ${waA(TODOS, `Hola, venimos desde ${desde} y queremos consultar precios y disponibilidad.`)}>${I("i-wa")}Consultar fechas</a></div>`;
      out.hidden = false; out.classList.remove("go"); void out.offsetWidth; out.classList.add("go");
    };
    $("form", el).onsubmit = e => {
      e.preventDefault();
      const q = norm(input.value); if (!q) { input.focus(); return; }
      const c = S.ciudades.find(c => norm(c[0]) === q) || S.ciudades.find(c => norm(c[0]).startsWith(q)) || S.ciudades.find(c => norm(c[0]).includes(q));
      if (c) { input.value = c[0]; return show(c[0], c[1], c[0] + ", Chile"); }
      out.hidden = false;
      out.innerHTML = `<p class="trip-msg">No tenemos "${esc(input.value)}" en la lista, pero puedes ver la ruta exacta:</p><div class="trip-acts"><a class="btn line sm" href="https://www.google.com/maps/dir/?api=1&origin=${encodeURIComponent(input.value + ", Chile")}&destination=${DEST}&travelmode=driving" target="_blank" rel="noopener">${I("i-map")}Ver ruta en Google Maps</a></div>`;
    };
    $(".trip-geo", el).onclick = () => {
      if (!navigator.geolocation) return;
      $(".trip-geo", el).textContent = "Buscando tu ubicación…";
      navigator.geolocation.getCurrentPosition(p => {
        const [la, lo] = DEST.split(",").map(Number), R = 6371, r = x => x * Math.PI / 180;
        const d = 2 * R * Math.asin(Math.sqrt(Math.sin(r(p.coords.latitude - la) / 2) ** 2 + Math.cos(r(la)) * Math.cos(r(p.coords.latitude)) * Math.sin(r(p.coords.longitude - lo) / 2) ** 2));
        $(".trip-geo", el).innerHTML = `${I("i-map")}Usar mi ubicación`;
        show("tu ubicación", Math.max(1, Math.round(d * 1.25)), `${p.coords.latitude},${p.coords.longitude}`, true);
      }, () => { $(".trip-geo", el).innerHTML = `${I("i-map")}No pudimos obtener tu ubicación`; }, {timeout: 10000});
    };
  });
  // créditos de las fotos de la cascada (licencia libre): se agregan solos al pie si la página las usa
  const credits = () => {
    const used = S.creditos.filter(c => document.querySelector(`img[src$="img/saltos/${c[0]}"]`));
    const box = $(".foot .copy");
    if (!used.length || !box) return;
    const seen = new Set();
    box.insertAdjacentHTML("afterend", `<p class="wrap credits">Fotos de la cascada: ${used.filter(c => !seen.has(c[1] + c[2]) && seen.add(c[1] + c[2])).map(c => `<a href="${esc(url(c[3]))}" target="_blank" rel="noopener">${esc(c[1])}</a> (${esc(c[2])})`).join(", ")}, vía Wikimedia Commons.</p>`);
  };

  // ---------- cuadro para elegir a quién escribir o llamar ----------
  let cabsP;
  const cabsData = () => cabsP || (cabsP = getJSON("data/cabanas.json"));
  const atiendeTxt = async () => T.atiendeTxt((await cabsData())?.cabanas || []);
  document.body.insertAdjacentHTML("beforeend", `<dialog class="pick" aria-labelledby="pick-t">
    <form method="dialog"><button class="pick-x" aria-label="Cerrar">${I("i-x")}</button></form>
    <h2 id="pick-t"></h2><p class="pick-s"></p><div class="pick-l"></div>${T.reservaNota("res-nota pick-r")}</dialog>`);
  const dlg = $("dialog.pick");
  const openPick = (ids, text, tel) => {
    const todos = ids.length === TODOS.length;
    $("#pick-t").textContent = tel ? "¿A quién llamas?" : "¿A quién le escribes?";
    $(".pick-s", dlg).textContent = todos ? "Cada uno atiende sus propias cabañas." : "Cualquiera de los dos te atiende.";
    const opt = (id, det) => `<a class="pick-o" href="${esc(tel ? telTo(id) : waTo(id, text))}"${tel ? "" : ' target="_blank" rel="noopener"'}>${I(tel ? "i-phone" : "i-wa")}<span><b>${tel ? "Llamar" : "Escribir"} a ${esc(CT[id].nombre)}</b><small>${esc(CT[id].visible)}${det ? " · Atiende " + esc(det) : ""}</small></span></a>`;
    const draw = det => $(".pick-l", dlg).innerHTML = ids.map((id, i) => opt(id, det && det[TODOS.indexOf(id)])).join("");
    draw(null);
    if (todos) atiendeTxt().then(draw);
    dlg.showModal();
  };
  document.addEventListener("click", e => {
    const a = e.target.closest("a[data-cto]"); if (!a) return;
    const ids = a.dataset.cto.split(",").filter(id => CT[id]);
    if (ids.length < 2) return;
    e.preventDefault(); openPick(ids, a.dataset.text || HI, a.dataset.tel === "1");
  });
  dlg.addEventListener("click", e => { if (e.target === dlg || e.target.closest(".pick-o, .res-nota a")) dlg.close(); });

  // ---------- piscina y tinajas: dos áreas con mosaico de fotos (data/espacios.json, se editan en el panel) ----------
  const espacios = (el, data, cabs) => {
    if (!el) return;
    const L = data?.espacios || [];
    if (vacio(el)) el.innerHTML = T.espacios(L, cabs?.cabanas);
    el.onclick = e => {
      const b = e.target.closest("button[data-k]"); if (!b) return;
      const s = L[+b.dataset.k]; if (s) openLB(s.fotos.map(src => ({src, titulo: s.titulo})), +(b.dataset.i || 0));
    };
    reveal(el);
  };

  // ---------- páginas ----------
  const pages = {
    async inicio() {
      $("#h-nota").textContent = String(S.nota).replace(".", ","); $("#h-op").textContent = S.opiniones;
      if (vacio($("#hl"))) $("#hl").innerHTML = T.destacados();
      if (!$("#quick-ppl").options.length) $("#quick-ppl").innerHTML = people(12, 4);
      dateMins([["#quick-in", "#quick-out"]]);
      $("#quick").addEventListener("submit", e => {
        e.preventDefault();
        const q = new URLSearchParams({in: $("#quick-in").value, out: $("#quick-out").value, p: $("#quick-ppl").value});
        if ($("#quick-cab").value) q.set("cab", $("#quick-cab").value);
        location.href = "contacto.html?" + q + "#reservar";
      });
      if (vacio($("#razones-mini"))) $("#razones-mini").innerHTML = S.razones.slice(0, 4).map(tile).join("");
      reviews($("#rlist")); scoreAnim();
      const [cab, ev, gal, esp] = await Promise.all([cabsData(), getJSON("data/eventos.json"), getJSON("data/galeria.json"), getJSON("data/espacios.json")]);
      if (cab) {
        if (vacio($("#cabs-preview"))) $("#cabs-preview").innerHTML = cab.cabanas.slice(0, 4).map(cabCard).join("");
        if ($("#quick-cab").options.length < 2) $("#quick-cab").innerHTML = T.cabOpciones(cab.cabanas, "Cualquiera");
      }
      espacios($("#esp-grid"), esp, cab);
      if (gal) strip($("#strip"), gal.fotos);
      const {up} = splitEvents(ev);
      const pick = [...up.filter(e => !e.porConfirmar), ...up.filter(e => e.porConfirmar)].slice(0, 3);
      $("#ev-mini").innerHTML = pick.length ? pick.map(e => evCard(e)).join("") : `<div class="empty">Pronto publicaremos los próximos eventos de la zona.</div>`;
    },
    async cabanas() {
      const grid = $("#cabs-all"), f = $("#cab-filters");
      if (vacio(grid)) {
        const data = await cabsData(); if (!data) return;
        grid.innerHTML = data.cabanas.map(cabCard).join(""); f.innerHTML = T.cabFiltros(data.cabanas);
      }
      // filtrar = mostrar u ocultar las tarjetas que ya están en la página
      const ok = {todas: () => true, cabana: c => c.dataset.tipo === "cabana", habitacion: c => c.dataset.tipo === "habitacion", tinaja: c => c.dataset.tin === "si"};
      f.onclick = e => {
        const b = e.target.closest("button"); if (!b) return;
        $$("button", f).forEach(x => x.setAttribute("aria-pressed", x === b));
        $$(".cab", grid).forEach(c => { c.hidden = !(ok[b.dataset.k] || ok.todas)(c); });
        reveal(grid);
      };
    },
    async cabana() {
      const data = await cabsData(); if (!data) return;
      const c = data.cabanas.find(x => x.id === document.body.dataset.cab); if (!c) return;
      const fotos = (c.fotos || []).map(src => ({src, titulo: c.nombre}));
      if (fotos.length) {
        let ci = 0;
        $("#v-main").onclick = () => openLB(fotos, ci);
        const th = $("#viewer .thumbs");
        if (th) th.onclick = e => { const b = e.target.closest("button"); if (!b) return; ci = +b.dataset.i; $("#v-main").srcset = webp(fotos[ci].src); $("#v-main").src = url(fotos[ci].src); $("#v-main").alt = T.altCab(c, ci, fotos.length); $$("button", th).forEach(x => x.setAttribute("aria-current", x === b)); };
      }
      dateMins([["#c-in", "#c-out"]]);
      const fmt = s => s ? s.split("-").reverse().join("-") : "";
      const upd = () => {
        const m = [cabMsg(c).replace(".", ":"), $("#c-in").value && `Llegada: ${fmt($("#c-in").value)}`, $("#c-out").value && `Salida: ${fmt($("#c-out").value)}`, `Personas: ${$("#c-ppl").value}`].filter(Boolean).join("\n");
        setWa($("#c-send"), atiende(c), m);
      };
      $("#c-form").addEventListener("input", upd); $("#c-form").addEventListener("change", upd); upd();
    },
    saltos() {
      if (vacio($("#razones"))) $("#razones").innerHTML = S.razones.map(tile).join("");
      if (vacio($("#senderos"))) $("#senderos").innerHTML = T.senderos();
      if (vacio($("#cam-tips"))) $("#cam-tips").innerHTML = T.consejos();
      if (vacio($("#fuentes"))) $("#fuentes").innerHTML = T.fuentes();
    },
    async eventos() {
      const data = await getJSON("data/eventos.json");
      const {radio, up, past} = splitEvents(data);
      $("#radio").textContent = radio;
      const list = $("#ev-list"), f = $("#ev-filters");
      const t = today(), m = t.getMonth(), y = t.getFullYear();
      const thisMonth = e => { const a = parseD(e.inicio), b = parseD(e.fin || e.inicio); return a <= new Date(y, m + 1, 0) && b >= new Date(y, m, 1); };
      const sets = {proximos: up, mes: up.filter(thisMonth), cerca: up.filter(e => (Number(e.distanciaKm) || 0) <= 40), pasados: past};
      if (data?.actualizado) { const d = parseD(data.actualizado); $("#ev-upd").textContent = `Actualizado el ${d.getDate()} de ${MESES[d.getMonth()]} de ${d.getFullYear()}`; }
      const draw = k => {
        const L = sets[k];
        let last = "";
        list.innerHTML = L.length ? L.map(e => {
          const d = parseD(e.inicio), mk = MESES[d.getMonth()] + " " + d.getFullYear();
          const sep = k !== "pasados" && mk !== last ? `<h2 class="ev-month">${mk}</h2>` : "";
          last = mk; return sep + evCard(e, k === "pasados");
        }).join("") : `<div class="empty">${k === "pasados" ? "Aún no hay eventos pasados." : "No hay eventos publicados para este período. ¡Vuelve pronto!"}</div>`;
        reveal(list);
      };
      f.onclick = e => { const b = e.target.closest("button"); if (!b) return; $$("button", f).forEach(x => x.setAttribute("aria-pressed", x === b)); draw(b.dataset.k); };
      draw("proximos");
    },
    async galeria() {
      const [gal, cab, esp] = await Promise.all([getJSON("data/galeria.json"), cabsData(), getJSON("data/espacios.json")]);
      const fotos = T.fotosGaleria(gal?.fotos, esp?.espacios, cab?.cabanas);
      const CATS = T.galFiltros(fotos);
      let vis = fotos;
      const draw = k => {
        vis = k === "todas" ? fotos : fotos.filter(f => f.cat === k);
        $("#grid").innerHTML = vis.map(T.galBoton).join("");
        reveal($("#grid"));
      };
      if (CATS.length > 2 && !$("#gal-filters")) {
        $("#grid").insertAdjacentHTML("beforebegin", `<div class="filters" id="gal-filters" role="group" aria-label="Filtrar fotos">${CATS.map(([k, t], i) => `<button type="button" data-k="${k}" aria-pressed="${!i}">${t} <span class="n">(${k === "todas" ? fotos.length : fotos.filter(f => f.cat === k).length})</span></button>`).join("")}</div>`);
      }
      if ($("#gal-filters")) $("#gal-filters").onclick = e => { const b = e.target.closest("button"); if (!b) return; $$("#gal-filters button").forEach(x => x.setAttribute("aria-pressed", x === b)); draw(b.dataset.k); };
      $("#grid").onclick = e => { const b = e.target.closest("button"); if (b) openLB(vis, +b.dataset.i); };
      $("#count").textContent = fotos.length;
      if (vacio($("#grid"))) draw("todas");
      // galeria.html#piscina, #tinajas, #cabanas o #lugar: abre con ese filtro
      const pre = $(`#gal-filters button[data-k="${CSS.escape(location.hash.slice(1))}"]`);
      if (pre && location.hash.length > 1) { pre.click(); $("#gal-filters").scrollIntoView({block: "start"}); }
    },
    async contacto() {
      if (!$("#ppl").options.length) $("#ppl").innerHTML = people(12, 4);
      dateMins([["#in", "#out"]]);
      const map = $("#map");
      const cargaMapa = () => { if (!map.src) map.src = S.mapaEmbed; };
      if ("IntersectionObserver" in window) { const mo = new IntersectionObserver(es => { if (es.some(e => e.isIntersecting)) { cargaMapa(); mo.disconnect(); } }, {rootMargin: "300px"}); mo.observe(map); } else cargaMapa();
      $("#gmaps").href = S.googleMaps;
      $("#dir").textContent = S.direccion; $("#hor").textContent = S.horario;
      if (vacio($("#faq"))) $("#faq").innerHTML = T.faq();
      const data = await cabsData();
      if (vacio($("#ctos"))) $("#ctos").innerHTML = T.contactos(data?.cabanas || []);
      if ($("#cab").options.length < 2) $("#cab").innerHTML = T.cabOpciones(data?.cabanas || [], "Cualquiera disponible");
      const q = new URLSearchParams(location.search);
      if (q.get("in")) $("#in").value = q.get("in");
      if (q.get("out")) $("#out").value = q.get("out");
      if (q.get("p")) $("#ppl").value = q.get("p");
      if (q.get("cab")) $("#cab").value = q.get("cab");
      const fmt = s => s ? s.split("-").reverse().join("-") : "";
      const msg = () => [
        "Hola, quiero consultar precios y disponibilidad en Cabañas Don Germán.",
        $("#name").value.trim() && `Nombre: ${$("#name").value.trim()}`,
        $("#in").value && `Llegada: ${fmt($("#in").value)}`,
        $("#out").value && `Salida: ${fmt($("#out").value)}`,
        `Personas: ${$("#ppl").value}`,
        `Alojamiento: ${$("#cab").selectedOptions[0]?.text || "Cualquiera disponible"}`,
        $("#tinaja").checked && "Me interesa la tinaja (servicio aparte).",
        $("#coment").value.trim() && `Comentario: ${$("#coment").value.trim()}`
      ].filter(Boolean).join("\n");
      const elegida = () => (data?.cabanas || []).find(c => c.id === $("#cab").value);
      const upd = () => { const m = msg(); $("#preview").textContent = m; setWa($("#send"), elegida() ? atiende(elegida()) : TODOS, m); };
      $("#f").addEventListener("input", upd); $("#f").addEventListener("change", upd);
      $("#f").addEventListener("submit", e => e.preventDefault()); upd();
    }
  };

  (async () => {
    hours(); trips();
    if (pages[PAGE]) await pages[PAGE]();
    credits();
    wire(); reveal();
  })();
})();
