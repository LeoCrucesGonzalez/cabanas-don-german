// Lógica común del sitio. Los textos editables están en js/datos.js;
// cabañas, eventos y galería en data/*.json (se editan desde admin.html).
document.documentElement.classList.add("js");
(() => {
  const S = window.SITIO;
  const PAGE = document.body.dataset.page;
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const I = id => `<svg aria-hidden="true"><use href="img/icons.svg#${id}"/></svg>`;
  const esc = s => String(s ?? "").replace(/[&<>"]/g, c => ({"&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;"})[c]);
  const wa = t => "https://wa.me/" + S.telefono + (t ? "?text=" + encodeURIComponent(t) : "");
  const HI = "Hola, vi su página web y quiero consultar precios y disponibilidad en Cabañas Don Germán.";
  const getJSON = async p => { try { const r = await fetch(p, {cache: "no-cache"}); if (!r.ok) throw r.status; return await r.json(); } catch (e) { console.warn("No se pudo cargar", p, e); return null; } };
  const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const MESES = ["enero","febrero","marzo","abril","mayo","junio","julio","agosto","septiembre","octubre","noviembre","diciembre"];
  const parseD = s => { if (!s) return null; const [y, m, d] = s.split("-").map(Number); return new Date(y, m - 1, d || 1); };
  const today = () => { const t = new Date(); t.setHours(0, 0, 0, 0); return t; };
  const isoToday = () => { const t = new Date(), p = x => String(x).padStart(2, "0"); return `${t.getFullYear()}-${p(t.getMonth() + 1)}-${p(t.getDate())}`; };

  // ---------- cabecera y pie ----------
  const LINKS = [["index.html", "Inicio", "inicio", "i-home"], ["cabanas.html", "Cabañas", "cabanas", "i-bed"], ["saltos-del-laja.html", "Saltos del Laja", "saltos", "i-fall"], ["eventos.html", "Eventos", "eventos", "i-cal"], ["galeria.html", "Galería", "galeria", "i-photos"], ["contacto.html", "Contacto", "contacto", "i-map"]];
  const cur = PAGE === "cabana" ? "cabanas" : PAGE;
  const TEL = "tel:+" + S.telefono;
  const head = $("#cabecera");
  if (head) {
    head.className = "nav";
    head.innerHTML = `<div class="wrap">
      <a class="brand" href="index.html"><img src="img/logo.jpg" alt="" width="40" height="40"><span>Cabañas Don Germán</span></a>
      <nav class="menu" id="menu" aria-label="Principal">
        ${LINKS.map(l => `<a href="${l[0]}"${l[2] === cur ? ' aria-current="page"' : ""}>${I(l[3])}${l[1]}</a>`).join("")}
        <div class="menu-extra">
          <div class="hours js-horarios" role="group" aria-label="Horarios"></div>
          <a class="btn wa full js-wa" href="contacto.html">${I("i-wa")}Consultar por WhatsApp</a>
          <a class="btn light full" href="${TEL}">${I("i-phone")}Llamar <span class="js-tel"></span></a>
        </div>
      </nav>
      <a class="btn wa sm js-wa head-wa" href="contacto.html">${I("i-wa")}<span>Consultar</span></a>
      <button class="burger" id="burger" type="button" aria-label="Abrir menú" aria-expanded="false" aria-controls="menu">${I("i-menu")}</button>
    </div>`;
    const b = $("#burger"), m = $("#menu");
    const setMenu = o => { m.classList.toggle("open", o); document.body.classList.toggle("menu-open", o); b.setAttribute("aria-expanded", o); b.setAttribute("aria-label", o ? "Cerrar menú" : "Abrir menú"); b.innerHTML = I(o ? "i-x" : "i-menu"); };
    b.onclick = () => setMenu(!m.classList.contains("open"));
    m.addEventListener("click", e => { if (e.target.closest("a")) setMenu(false); });
    addEventListener("keydown", e => { if (e.key === "Escape" && m.classList.contains("open")) { setMenu(false); b.focus(); } });
    matchMedia("(min-width: 1021px)").addEventListener("change", e => { if (e.matches) setMenu(false); });
  }
  // Barra fija inferior en el celular: lo esencial siempre a un toque
  document.body.insertAdjacentHTML("beforeend", `<nav class="mbar" aria-label="Acciones rápidas">
    <a href="${TEL}">${I("i-phone")}<span>Llamar</span></a>
    <a class="mbar-wa js-wa" href="contacto.html">${I("i-wa")}<span>WhatsApp</span></a>
    <a href="${PAGE === "contacto" ? "#reservar" : "contacto.html#reservar"}">${I("i-cal")}<span>Consultar fechas</span></a>
    <a href="${S.googleMaps}" target="_blank" rel="noopener">${I("i-map")}<span>Cómo llegar</span></a>
  </nav>`);
  const foot = $("#pie");
  if (foot) {
    foot.className = "foot";
    foot.innerHTML = `<div class="wrap foot-grid">
      <div>
        <a class="brand" href="index.html"><img src="img/logo.jpg" alt="" width="40" height="40"><span>Cabañas Don Germán</span></a>
        <p>Cabañas familiares junto al río Laja, a pasos de la cascada principal del Salto del Laja. Ambiente tranquilo, piscina y cabañas con tinaja.</p>
        <div class="social">
          <a href="https://www.instagram.com/${S.instagram}/" target="_blank" rel="noopener" aria-label="Instagram">${I("i-ig")}</a>
          <a href="${S.facebook}" target="_blank" rel="noopener" aria-label="Facebook">${I("i-fb")}</a>
          <a href="${S.googleMaps}" target="_blank" rel="noopener" aria-label="Google Maps">${I("i-map")}</a>
        </div>
      </div>
      <div><h4>Contacto</h4><p><a class="js-wa" href="contacto.html">WhatsApp <span class="js-tel"></span></a><br>Recepción: ${esc(S.horario)}<br>Check-in: desde las ${esc(S.checkIn)}<br>Check-out: hasta las ${esc(S.checkOut)}<br>${esc(S.direccion)}</p></div>
      <div><h4>Explora</h4><p>${LINKS.map(l => `<a href="${l[0]}">${l[1]}</a>`).join("<br>")}</p></div>
    </div>
    <div class="wrap copy"><span>© Cabañas Don Germán · Saltos del Laja, Cabrero, Chile</span><span>@${esc(S.instagram)}</span></div>`;
  }
  document.body.insertAdjacentHTML("beforeend", `<a class="fab js-wa" href="contacto.html" aria-label="Escribir por WhatsApp">${I("i-wa")}</a>`);
  const wire = (root = document) => {
    $$(".js-wa", root).forEach(a => { if (!a.dataset.msg) { a.href = wa(HI); a.target = "_blank"; a.rel = "noopener"; } });
    $$(".js-tel", root).forEach(e => e.textContent = S.telefonoVisible);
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
  const lbShow = i => { lbCur = (i + lbList.length) % lbList.length; const f = lbList[lbCur]; $("#lbImg").src = f.src; $("#lbImg").alt = f.titulo || ""; $("#lbCap").textContent = `${f.titulo ? f.titulo + " · " : ""}${lbCur + 1} de ${lbList.length}`; };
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
  const ICO_COLORS = ["", "g", "b", "h", ""];
  const tile = (d, i) => `<li class="card rv"><div class="ico ${ICO_COLORS[i % 5]}">${I(d[0])}</div><div><b>${esc(d[1])}</b><p>${esc(d[2])}</p></div></li>`;
  const cabMsg = c => `Hola, quiero consultar precio y disponibilidad de la ${c.nombre} en Cabañas Don Germán.`;
  const specList = c => {
    const s = [];
    if (c.capacidad) s.push(["i-users", `Hasta ${c.capacidad} personas`]);
    if (c.dormitorios) s.push(["i-bed", `${c.dormitorios} ${c.dormitorios == 1 ? "dormitorio" : "dormitorios"}`]);
    if (c.banos) s.push(["i-bath", `${c.banos} ${c.banos == 1 ? "baño" : "baños"}`]);
    return s;
  };
  // Mientras una cabaña no tenga fotos: foto del entorno desenfocada + número grande
  const AMBIENTE = ["04-cabanas-arboles", "09-jardin-piscina", "10-vegetacion-rio", "03-terraza-quincho", "11-entrada", "01-piscina"];
  const placeholder = c => {
    const n = (c.nombre.match(/\d+/) || [""])[0];
    const bg = c.tipo === "Habitación" ? "06-dormitorio-matrimonial" : AMBIENTE[(+n || 0) % AMBIENTE.length];
    return `<div class="ph-empty"><img src="img/galeria/${bg}.jpg" alt="" loading="lazy" aria-hidden="true"><div>${n ? `<b>${n}</b>` : I("i-bed")}<span>Fotos próximamente</span></div></div>`;
  };
  const cabCard = c => {
    const cover = (c.fotos || [])[0];
    const sp = specList(c);
    return `<article class="cab card rv">
      <a class="ph" href="cabana.html?id=${encodeURIComponent(c.id)}" aria-label="Ver ${esc(c.nombre)}">
        ${cover ? `<img src="${esc(cover)}" alt="Foto de ${esc(c.nombre)}" loading="lazy" width="800" height="600">` : placeholder(c)}
        <span class="num">${esc(c.nombre)}</span>
        ${c.tinaja === "si" ? `<span class="flag">${I("i-tub")}Con tinaja</span>` : ""}
      </a>
      <div class="cab-in">
        <h3>${esc(c.nombre)}</h3>
        <ul class="specs${sp.length ? "" : " none"}">${sp.length ? sp.map(x => `<li>${I(x[0])}${esc(x[1])}</li>`).join("") : `<li>${I("i-info")}Detalles próximamente</li>`}</ul>
        <div class="acts">
          <a class="btn line sm" href="cabana.html?id=${encodeURIComponent(c.id)}">Ver</a>
          <a class="btn wa sm" data-msg="1" href="${wa(cabMsg(c))}" target="_blank" rel="noopener">${I("i-wa")}Consultar</a>
        </div>
      </div>
    </article>`;
  };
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
        ${e.imagen ? `<img src="${esc(e.imagen)}" alt="" loading="lazy">` : ""}
        <p>${esc(e.descripcion)}</p>
        <div class="ev-acts">
          ${past ? "" : `<a class="btn wa sm" data-msg="1" href="${wa(`Hola, queremos ir a "${e.titulo}" (${fmtRange(e)}). ¿Tienen cabañas disponibles para esas fechas?`)}" target="_blank" rel="noopener">${I("i-wa")}Consultar alojamiento</a>`}
          ${e.enlace ? `<a class="more" href="${esc(e.enlace)}" target="_blank" rel="noopener">Más información ${I("i-link")}</a>` : ""}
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
    const item = (g, i, dup) => `<button type="button" data-i="${i}"${dup ? ' aria-hidden="true" tabindex="-1"' : ` aria-label="Ver foto: ${esc(g.titulo)}"`}><img src="${esc(g.src)}" alt="" loading="lazy"><span>${esc(g.titulo)}</span></button>`;
    el.innerHTML = `<div class="strip-track">${fotos.map((g, i) => item(g, i)).join("")}${fotos.map((g, i) => item(g, i, true)).join("")}</div>`;
    el.style.setProperty("--dur", fotos.length * 6 + "s");
    el.onclick = e => { const b = e.target.closest("button"); if (b) openLB(fotos, +b.dataset.i); };
  };
  const mosaic = (el, fotos) => {
    const N = 5;
    el.innerHTML = fotos.slice(0, N).map((g, i) => `<button type="button" data-i="${i}" aria-label="Ver foto: ${esc(g.titulo)}"><img src="${esc(g.src)}" alt="${esc(g.titulo)}" loading="lazy">${i === N - 1 && fotos.length > N ? `<span class="more">+${fotos.length - N} fotos</span>` : ""}</button>`).join("");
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
  const people = n => Array.from({length: n}, (_, i) => `<option value="${i + 1}">${i + 1} ${i ? "personas" : "persona"}</option>`).join("");
  const dateMins = pairs => { const t = isoToday(); pairs.forEach(([a, b]) => { $(a).min = t; $(b).min = t; $(a).addEventListener("change", () => { $(b).min = $(a).value || t; if ($(b).value && $(b).value <= $(a).value) $(b).value = ""; }); }); };
  const faq = el => el.innerHTML = S.preguntas.map((q, i) => `<details class="rv"${i === 0 ? " open" : ""}><summary>${esc(q[0])}</summary><p>${esc(q[1].replace("{tel}", S.telefonoVisible).replace("{in}", S.checkIn).replace("{out}", S.checkOut))}</p></details>`).join("");
  // Letrero de madera con check-in, check-out y recepción
  const hours = () => $$(".js-horarios").forEach(el => el.innerHTML = `
    <div><span class="k">${I("i-home")}Check-in</span><b>desde las ${esc(S.checkIn)}</b></div>
    <div><span class="k">${I("i-clock")}Check-out</span><b>hasta las ${esc(S.checkOut)}</b></div>
    <div><span class="k">${I("i-users")}Recepción</span><b>8:00 a 24:00</b></div>`);

  // ---------- ¿Desde dónde vienes? (tiempo aproximado de viaje) ----------
  const norm = t => t.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9 ]/g, "").trim();
  const minutos = km => Math.round(km <= 60 ? km * 0.95 + 6 : km / 92 * 60 + 12);
  const fmtMin = m => { if (m < 60) return m + " min"; const h = Math.floor(m / 60), r = Math.round(m % 60 / 5) * 5; return r === 60 ? `${h + 1} h` : r ? `${h} h ${r} min` : `${h} h`; };
  const DEST = "-37.2191312,-72.3863672";
  const tripMsg = m => m <= 45 ? "¡Estás muy cerca! Una escapada perfecta, incluso de un día para otro."
    : m <= 120 ? "Ideal para un fin de semana de descanso junto al río."
    : m <= 240 ? "Sales en la mañana y a la hora del check-in (14:00) ya estás descansando junto al río."
    : "Estamos junto a la Ruta 5: perfecto para cortar el viaje al sur o para unas vacaciones junto al río Laja.";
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
        <div class="trip-acts"><a class="btn line sm" href="${maps}" target="_blank" rel="noopener">${I("i-map")}Ver ruta exacta</a><a class="btn wa sm" href="${wa(`Hola, venimos desde ${desde} y queremos consultar precios y disponibilidad.`)}" target="_blank" rel="noopener">${I("i-wa")}Consultar fechas</a></div>`;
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
    box.insertAdjacentHTML("afterend", `<p class="wrap credits">Fotos de la cascada: ${used.filter(c => !seen.has(c[1] + c[2]) && seen.add(c[1] + c[2])).map(c => `<a href="${c[3]}" target="_blank" rel="noopener">${esc(c[1])}</a> (${c[2]})`).join(", ")}, vía Wikimedia Commons.</p>`);
  };

  // ---------- páginas ----------
  const pages = {
    async inicio() {
      $("#hl").innerHTML = S.destacados.map((d, i) => `<li><div class="ico ${ICO_COLORS[i % 5]}">${I(d[0])}</div><div>${esc(d[1])}<span>${esc(d[2])}</span></div></li>`).join("");
      $("#quick-ppl").innerHTML = people(12); $("#quick-ppl").value = "4";
      dateMins([["#quick-in", "#quick-out"]]);
      $("#quick").addEventListener("submit", e => {
        e.preventDefault();
        const q = new URLSearchParams({in: $("#quick-in").value, out: $("#quick-out").value, p: $("#quick-ppl").value});
        location.href = "contacto.html?" + q + "#reservar";
      });
      $("#razones-mini").innerHTML = S.razones.slice(0, 4).map(tile).join("");
      reviews($("#rlist")); scoreAnim(); $("#g-leer").href = S.googleLeer;
      const [cab, ev, gal] = await Promise.all([getJSON("data/cabanas.json"), getJSON("data/eventos.json"), getJSON("data/galeria.json")]);
      if (cab) $("#cabs-preview").innerHTML = cab.cabanas.slice(0, 4).map(cabCard).join("");
      if (gal) strip($("#strip"), gal.fotos);
      const {up} = splitEvents(ev);
      const pick = [...up.filter(e => !e.porConfirmar), ...up.filter(e => e.porConfirmar)].slice(0, 3);
      $("#ev-mini").innerHTML = pick.length ? pick.map(e => evCard(e)).join("") : `<div class="empty">Pronto publicaremos los próximos eventos de la zona.</div>`;
    },
    async cabanas() {
      const data = await getJSON("data/cabanas.json"); if (!data) return;
      const all = data.cabanas, grid = $("#cabs-all"), f = $("#cab-filters");
      const opts = [["todas", "Todas (" + all.length + ")", () => true], ["cabanas", "Cabañas", c => c.tipo !== "Habitación"], ["habitacion", "Habitación", c => c.tipo === "Habitación"]];
      if (all.some(c => c.tinaja === "si")) opts.push(["tinaja", "Con tinaja", c => c.tinaja === "si"]);
      f.innerHTML = opts.map((o, i) => `<button type="button" data-k="${o[0]}" aria-pressed="${!i}">${o[1]}</button>`).join("");
      const draw = k => { grid.innerHTML = all.filter(opts.find(o => o[0] === k)[2]).map(cabCard).join(""); reveal(grid); };
      f.onclick = e => { const b = e.target.closest("button"); if (!b) return; $$("button", f).forEach(x => x.setAttribute("aria-pressed", x === b)); draw(b.dataset.k); };
      draw("todas");
    },
    async cabana() {
      const data = await getJSON("data/cabanas.json"); if (!data) return;
      const id = new URLSearchParams(location.search).get("id");
      const c = data.cabanas.find(x => x.id === id) || data.cabanas[0];
      document.title = `${c.nombre} · Cabañas Don Germán`;
      $("#c-name").textContent = c.nombre; $("#c-crumb").textContent = c.nombre;
      $("#c-sub").textContent = c.descripcion ? "" : "Muy pronto publicaremos fotos y el detalle de esta " + (c.tipo === "Habitación" ? "habitación" : "cabaña") + ". Mientras tanto, consúltanos por WhatsApp.";
      const fotos = (c.fotos || []).map(src => ({src, titulo: c.nombre}));
      const v = $("#viewer");
      if (fotos.length) {
        v.innerHTML = `<div class="main"><img id="v-main" src="${esc(fotos[0].src)}" alt="Foto de ${esc(c.nombre)}"></div>
          ${fotos.length > 1 ? `<div class="thumbs">${fotos.map((f, i) => `<button type="button" data-i="${i}" aria-current="${!i}" aria-label="Foto ${i + 1}"><img src="${esc(f.src)}" alt="" loading="lazy"></button>`).join("")}</div>` : ""}`;
        let ci = 0;
        $("#v-main").onclick = () => openLB(fotos, ci);
        const th = $(".thumbs", v);
        if (th) th.onclick = e => { const b = e.target.closest("button"); if (!b) return; ci = +b.dataset.i; $("#v-main").src = fotos[ci].src; $$("button", th).forEach(x => x.setAttribute("aria-current", x === b)); };
      } else {
        v.innerHTML = `<div class="main">${placeholder(c)}</div>`;
      }
      const P = `<span class="pending">Por publicar</span>`;
      const tin = {si: "Disponible (servicio aparte)", no: "No incluye"}[c.tinaja];
      $("#c-specs").innerHTML = `
        <dt>${I("i-users")}Capacidad</dt><dd>${c.capacidad ? `Hasta ${esc(c.capacidad)} personas` : P}</dd>
        <dt>${I("i-bed")}Dormitorios</dt><dd>${esc(c.dormitorios) || P}</dd>
        <dt>${I("i-bed")}Camas</dt><dd>${esc(c.camas) || P}</dd>
        <dt>${I("i-bath")}Baños</dt><dd>${esc(c.banos) || P}</dd>
        <dt>${I("i-tub")}Tinaja</dt><dd>${tin ? esc(tin) : P}</dd>`;
      $("#c-desc").innerHTML = c.descripcion ? esc(c.descripcion).replace(/\n/g, "<br>") : "";
      const feats = c.caracteristicas || [];
      $("#c-feats").innerHTML = feats.length ? feats.map(x => `<li>${I("i-check")}${esc(x)}</li>`).join("")
        : `<li class="feats-head">Todas nuestras cabañas comparten:</li>` + ["Entorno de árboles junto al río Laja", "Piscina rodeada de jardín", "Ambiente familiar y tranquilo", "La cascada principal a pocos minutos caminando"].map(x => `<li>${I("i-check")}${x}</li>`).join("");
      $("#c-ppl").innerHTML = people(12); $("#c-ppl").value = c.capacidad ? Math.min(12, +c.capacidad) : "2";
      dateMins([["#c-in", "#c-out"]]);
      const fmt = s => s ? s.split("-").reverse().join("-") : "";
      const upd = () => {
        const m = [cabMsg(c).replace(".", ":"), $("#c-in").value && `Llegada: ${fmt($("#c-in").value)}`, $("#c-out").value && `Salida: ${fmt($("#c-out").value)}`, `Personas: ${$("#c-ppl").value}`].filter(Boolean).join("\n");
        $("#c-send").href = wa(m);
      };
      $("#c-form").addEventListener("input", upd); $("#c-form").addEventListener("change", upd); upd();
      $("#c-others").innerHTML = data.cabanas.filter(x => x.id !== c.id).slice(0, 4).map(cabCard).join("");
    },
    saltos() {
      $("#razones").innerHTML = S.razones.map(tile).join("");
      $("#senderos").innerHTML = S.senderos.map((k, i) => `<article class="trail card rv">
        <figure><img src="${esc(k.foto)}" alt="${esc(k.alt)}" loading="lazy"><span class="tag">${esc(k.etiqueta)}</span></figure>
        <div class="trail-in"><span class="trail-n">${i + 1}</span><h3>${esc(k.titulo)}</h3><p>${esc(k.texto)}</p>
        <ul class="ticks">${k.puntos.map(x => `<li>${I("i-check")}${esc(x)}</li>`).join("")}</ul></div></article>`).join("");
      $("#cam-tips").innerHTML = S.consejos.map(x => `<li>${I("i-info")}${esc(x)}</li>`).join("");
      $("#fuentes").innerHTML = S.fuentes.map(f => `<li><a href="${esc(f[1])}" target="_blank" rel="noopener">${esc(f[0])}</a></li>`).join("");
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
          const sep = k !== "pasados" && mk !== last ? `<h3 class="ev-month">${mk}</h3>` : "";
          last = mk; return sep + evCard(e, k === "pasados");
        }).join("") : `<div class="empty">${k === "pasados" ? "Aún no hay eventos pasados." : "No hay eventos publicados para este período. ¡Vuelve pronto!"}</div>`;
        reveal(list);
      };
      f.onclick = e => { const b = e.target.closest("button"); if (!b) return; $$("button", f).forEach(x => x.setAttribute("aria-pressed", x === b)); draw(b.dataset.k); };
      draw("proximos");
    },
    async galeria() {
      const gal = await getJSON("data/galeria.json"), cab = await getJSON("data/cabanas.json");
      const fotos = [...(gal?.fotos || [])];
      (cab?.cabanas || []).forEach(c => (c.fotos || []).forEach(src => fotos.push({src, titulo: c.nombre})));
      $("#grid").innerHTML = fotos.map((g, i) => `<button type="button" data-i="${i}" class="rv"><img src="${esc(g.src)}" alt="${esc(g.titulo)}" loading="lazy"><span class="cap">${esc(g.titulo)}</span></button>`).join("");
      $("#grid").onclick = e => { const b = e.target.closest("button"); if (b) openLB(fotos, +b.dataset.i); };
      $("#count").textContent = fotos.length;
    },
    async contacto() {
      $("#ppl").innerHTML = people(12); $("#ppl").value = "4";
      dateMins([["#in", "#out"]]);
      $("#map").src = S.mapaEmbed; $("#gmaps").href = S.googleMaps;
      $("#dir").textContent = S.direccion; $("#hor").textContent = S.horario;
      faq($("#faq"));
      const data = await getJSON("data/cabanas.json");
      $("#cab").innerHTML = `<option value="">Cualquiera disponible</option>` + (data?.cabanas || []).map(c => `<option value="${esc(c.id)}">${esc(c.nombre)}</option>`).join("");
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
      const upd = () => { const m = msg(); $("#preview").textContent = m; $("#send").href = wa(m); };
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
