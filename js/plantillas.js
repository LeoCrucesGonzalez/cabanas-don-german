// Plantillas HTML compartidas. Las usa el navegador (js/sitio.js) y también generar_paginas.js,
// que las escribe dentro de las páginas para que Google lea el contenido sin ejecutar JavaScript.
// Si cambias una plantilla aquí, cambia en los dos lados.
window.PLANTILLAS = S => {
  const I = id => `<svg aria-hidden="true"><use href="img/icons.svg#${id}"/></svg>`;
  const esc = s => String(s ?? "").replace(/[&<>"]/g, c => ({"&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;"})[c]);
  // Solo enlaces y rutas seguras (evita "javascript:" u otros esquemas si un dato se escribe mal)
  const url = u => { u = String(u ?? "").trim(); return /^(https?:\/\/|img\/|mailto:|tel:)/i.test(u) || /^[\w-]+\.html([?#][^"'<>]*)?$/.test(u) ? u : ""; };
  // Versiones WebP livianas (las crea optimizar_imagenes.py): el navegador elige el tamaño según la pantalla
  const SIZES = {full: "100vw", half: "(max-width: 860px) 100vw, 50vw", card: "(max-width: 620px) 88vw, (max-width: 1020px) 46vw, 370px", thumb: "(max-width: 620px) 50vw, 300px", tiny: "160px"};
  const webp = src => /^img\/.+\.jpe?g$/i.test(src) && !/(^|\/)(og|logo)\.jpe?g$/i.test(src) ? (b => `${b}-400.webp 400w, ${b}-800.webp 800w, ${b}.webp 1600w`)(src.replace(/\.jpe?g$/i, "")) : "";
  const ss = (src, size) => { const w = webp(src); return w ? ` srcset="${w}" sizes="${SIZES[size] || size}"` : ""; };
  const img = (src, size, attrs = "") => { const u = url(src); return u ? `<img src="${esc(u)}"${ss(u, size)} ${attrs}>` : ""; };

  // ---------- WhatsApp y teléfono según quién atiende cada cabaña ----------
  const CT = Object.fromEntries(S.contactos.map(c => [c.id, c]));
  const TODOS = S.contactos.map(c => c.id);
  const atiende = c => { const a = (c && Array.isArray(c.atiende) ? c.atiende : []).filter(id => CT[id]); return a.length ? a : TODOS; };
  const waTo = (id, t) => "https://wa.me/" + CT[id].tel + (t ? "?text=" + encodeURIComponent(t) : "");
  const telTo = id => "tel:+" + CT[id].tel;
  const waA = (ids, t) => `href="${esc(waTo(ids[0], t))}" data-cto="${ids.join(",")}" data-text="${esc(t)}" target="_blank" rel="noopener"`;
  // Botón para dejar una opinión en Google
  const opinar = (cls = "btn line sm") => `<a class="${cls}" href="${esc(S.googleOpinar)}" target="_blank" rel="noopener">${I("i-star")}Deja tu opinión</a>`;
  const telA = `href="${telTo(TODOS[0])}" data-cto="${TODOS.join(",")}" data-tel="1"`;
  const HI = "Hola, vi su página web y quiero consultar precios y disponibilidad en Cabañas Don Germán.";

  // ---------- alojamientos ----------
  // Dirección de la página de cada alojamiento (no cambia aunque cambie el nombre)
  const slug = c => String(c.slug || c.id).replace(/[^a-z0-9-]/g, "");
  const pagina = c => slug(c) + ".html";
  const esHab = c => c.tipo === "Habitación";
  const yLista = L => L.length < 2 ? L.join("") : L.slice(0, -1).join(", ") + " y " + L[L.length - 1];
  // "cabañas 3, 4 y Habitación": nombres de alojamientos en forma corta
  const alojTxt = L => {
    const nums = L.map(c => (c.nombre.match(/^Cabaña (\d+)$/) || [])[1]).filter(Boolean);
    const otros = L.filter(c => !/^Cabaña \d+$/.test(c.nombre)).map(c => c.nombre);
    return yLista([nums.length ? (nums.length > 1 ? "cabañas " : "cabaña ") + nums.join(", ") : "", ...otros].filter(Boolean));
  };
  const NUM = ["", "una", "dos", "tres", "cuatro", "cinco", "seis", "siete", "ocho", "nueve", "diez", "once", "doce"];
  // "10 cabañas y 2 habitaciones" (o en palabras: "Diez cabañas y dos habitaciones")
  const conteo = (L, palabras) => {
    const n = L.filter(c => !esHab(c)).length, h = L.filter(esHab).length;
    const w = x => palabras ? (NUM[x] || x) : x;
    const t = [n ? `${w(n)} ${n === 1 ? "cabaña" : "cabañas"}` : "", h ? `${h === 1 && palabras ? "una" : w(h)} ${h === 1 ? "habitación" : "habitaciones"}` : ""].filter(Boolean).join(" y ");
    return palabras ? t.charAt(0).toUpperCase() + t.slice(1) : t;
  };
  const cabMsg = c => `Hola, quiero consultar precio y disponibilidad de la ${c.nombre} en Cabañas Don Germán.`;
  const specList = c => {
    const s = [];
    if (c.capacidad) s.push(["i-users", `Hasta ${c.capacidad} personas`]);
    if (c.dormitorios) s.push(["i-bed", `${c.dormitorios} ${c.dormitorios == 1 ? "dormitorio" : "dormitorios"}`]);
    if (c.banos) s.push(["i-bath", `${c.banos} ${c.banos == 1 ? "baño" : "baños"}`]);
    return s;
  };
  const altCab = (c, i, n) => `${c.nombre} de Cabañas Don Germán en Saltos del Laja${n > 1 ? `, foto ${i + 1} de ${n}` : ""}`;
  // Mientras una cabaña no tenga fotos: foto del entorno desenfocada + número grande
  const AMBIENTE = ["04-cabanas-arboles", "09-jardin-piscina", "10-vegetacion-rio", "03-terraza-quincho", "11-entrada", "01-piscina"];
  const placeholder = c => {
    const n = (c.nombre.match(/\d+/) || [""])[0];
    const bg = esHab(c) ? "06-dormitorio-matrimonial" : AMBIENTE[(+n || 0) % AMBIENTE.length];
    return `<div class="ph-empty">${img(`img/galeria/${bg}.jpg`, "tiny", 'alt="" loading="lazy" aria-hidden="true"')}<div>${n ? `<b>${n}</b>` : I("i-bed")}<span>Fotos próximamente</span></div></div>`;
  };
  const cabCard = c => {
    const cover = (c.fotos || [])[0];
    const sp = specList(c);
    return `<article class="cab card rv" data-tipo="${esHab(c) ? "habitacion" : "cabana"}" data-tin="${c.tinaja === "si" ? "si" : "no"}">
      <a class="ph" href="${pagina(c)}" tabindex="-1" aria-hidden="true">
        ${cover ? `${img(cover, "card", `alt="${esc(altCab(c, 0, 1))}" loading="lazy" width="800" height="600"`)}` : placeholder(c)}
        <span class="num">${esc(c.nombre)}</span>
        ${c.tinaja === "si" ? `<span class="flag">${I("i-tub")}Con tinaja</span>` : ""}
      </a>
      <div class="cab-in">
        <h3><a href="${pagina(c)}">${esc(c.nombre)}</a></h3>
        ${c.destacado ? `<p class="destacado">${I("i-star")}<span>${esc(c.destacado)}</span></p>` : ""}
        <ul class="specs${sp.length ? "" : " none"}">${sp.length ? sp.map(x => `<li>${I(x[0])}${esc(x[1])}</li>`).join("") : `<li>${I("i-info")}Detalles próximamente</li>`}</ul>
        <div class="acts">
          <a class="btn line sm" href="${pagina(c)}" aria-label="Ver ${esc(c.nombre)}">Ver</a>
          <a class="btn wa sm" data-msg="1" ${waA(atiende(c), cabMsg(c))} aria-label="Consultar por ${esc(c.nombre)} en WhatsApp">${I("i-wa")}Consultar</a>
        </div>
      </div>
    </article>`;
  };
  // Botones para filtrar el listado de cabañas
  const cabFiltros = L => {
    const nHab = L.filter(esHab).length;
    const opts = [["todas", "Todas (" + L.length + ")"], ["cabana", "Cabañas"], ["habitacion", nHab > 1 ? "Habitaciones" : "Habitación"]];
    if (L.some(c => c.tinaja === "si")) opts.push(["tinaja", "Con tinaja"]);
    return opts.map((o, i) => `<button type="button" data-k="${o[0]}" aria-pressed="${!i}">${o[1]}</button>`).join("");
  };
  const people = (n, sel) => Array.from({length: n}, (_, i) => `<option value="${i + 1}"${i + 1 === +sel ? " selected" : ""}>${i + 1} ${i ? "personas" : "persona"}</option>`).join("");
  const cabOpciones = (L, vacio) => `<option value="">${esc(vacio)}</option>` + L.map(c => `<option value="${esc(c.id)}">${esc(c.nombre)}</option>`).join("");

  // ---------- cabecera y pie ----------
  const LINKS = [["index.html", "Inicio", "inicio", "i-home"], ["cabanas.html", "Cabañas", "cabanas", "i-bed"], ["saltos-del-laja.html", "Saltos del Laja", "saltos", "i-fall"], ["eventos.html", "Eventos", "eventos", "i-cal"], ["galeria.html", "Galería", "galeria", "i-photos"], ["contacto.html", "Contacto", "contacto", "i-map"]];
  // Letrero de madera con check-in, check-out y recepción
  const horarios = () => `
    <div><span class="k">${I("i-home")}Check-in</span><b>desde las ${esc(S.checkIn)}</b></div>
    <div><span class="k">${I("i-clock")}Check-out</span><b>hasta las ${esc(S.checkOut)}</b></div>
    <div><span class="k">${I("i-users")}Recepción</span><b>8:00 a 24:00</b></div>`;
  const cabecera = cur => `<div class="wrap">
      <a class="brand" href="index.html"><img src="img/logo.jpg" alt="" width="40" height="40"><span>Cabañas Don Germán</span></a>
      <nav class="menu" id="menu" aria-label="Principal">
        ${LINKS.map(l => `<a href="${l[0]}"${l[2] === cur ? ' aria-current="page"' : ""}>${I(l[3])}${l[1]}</a>`).join("")}
        <div class="menu-extra">
          <div class="hours js-horarios" role="group" aria-label="Horarios">${horarios()}</div>
          <a class="btn wa full js-wa" href="contacto.html">${I("i-wa")}Consultar por WhatsApp</a>
          <a class="btn light full" ${telA}>${I("i-phone")}Llamar</a>
        </div>
      </nav>
      <a class="btn wa sm js-wa head-wa" href="contacto.html">${I("i-wa")}<span>Consultar</span></a>
      <button class="burger" id="burger" type="button" aria-label="Abrir menú" aria-expanded="false" aria-controls="menu">${I("i-menu")}</button>
    </div>`;
  const pie = () => `<div class="wrap foot-grid">
      <div>
        <a class="brand" href="index.html"><img src="img/logo.jpg" alt="" width="40" height="40"><span>Cabañas Don Germán</span></a>
        <p>Cabañas equipadas en la ex Ruta 5 Sur, junto al río Laja y a pasos de la cascada principal del Salto del Laja. Piscina, tinajas y un lugar tranquilo para descansar.</p>
        <div class="social">
          <a href="https://www.instagram.com/${esc(S.instagram)}/" target="_blank" rel="noopener" aria-label="Instagram">${I("i-ig")}</a>
          <a href="${esc(S.facebook)}" target="_blank" rel="noopener" aria-label="Facebook">${I("i-fb")}</a>
          <a href="${esc(S.googleMaps)}" target="_blank" rel="noopener" aria-label="Google Maps">${I("i-map")}</a>
        </div>
      </div>
      <div><h2 class="foot-h">Contacto</h2><p>${S.contactos.map(c => `<a href="${esc(waTo(c.id, HI))}" target="_blank" rel="noopener">WhatsApp ${esc(c.nombre)}: ${esc(c.visible)}</a>`).join("<br>")}<br><a href="${esc(S.googleOpinar)}" target="_blank" rel="noopener">★ Deja tu opinión en Google</a><br>Recepción: ${esc(S.horario)}<br>Check-in: desde las ${esc(S.checkIn)}<br>Check-out: hasta las ${esc(S.checkOut)}<br>${esc(S.direccion)}</p></div>
      <div><h2 class="foot-h">Explora</h2><p>${LINKS.map(l => `<a href="${l[0]}">${l[1]}</a>`).join("<br>")}<br><a href="index.html#espacios">Piscina y tinajas</a><br><a href="contacto.html#sistema-reserva">Sistema de reserva</a></p></div>
    </div>
    <div class="wrap copy"><span>© Cabañas Don Germán · Saltos del Laja, Cabrero, Chile</span><span>@${esc(S.instagram)}</span></div>`;

  // ---------- piezas de contenido ----------
  const ICO_COLORS = ["", "g", "b", "h", ""];
  const tile = (d, i) => `<li class="card rv"><div class="ico ${ICO_COLORS[i % 5]}">${I(d[0])}</div><div><b>${esc(d[1])}</b><p>${esc(d[2])}</p></div></li>`;
  const destacados = () => S.destacados.map(d => `<li>${I(d[0])}<div>${esc(d[1])}<span>${esc(d[2])}</span></div></li>`).join("");
  // Sistema de reserva: bloque visible junto a cada botón para reservar. h = nivel del título.
  const reserva = (h = "h3", id = "sistema-reserva") => `<div class="reserva" id="${id}" role="note" aria-labelledby="${id}-t"><${h} class="reserva-t" id="${id}-t">${I("i-info")}Sistema de reserva</${h}><ul>${S.reserva.map(t => `<li>${esc(t)}</li>`).join("")}</ul></div>`;
  const reservaNota = (cls = "res-nota") => `<p class="${cls}">${I("i-info")}<span><b>Sistema de reserva:</b> ${esc(S.reservaCorta)} <a href="contacto.html#sistema-reserva">Ver condiciones</a></span></p>`;
  const preguntas = () => {
    const L = S.preguntas.map(q => [q[0], q[1].replace("{in}", S.checkIn).replace("{out}", S.checkOut)]);
    L.splice(1, 0, ["¿Cómo se reserva?", "Sistema de reserva: " + S.reserva.join(" ")]);
    return L;
  };
  const faq = () => preguntas().map((q, i) => `<details class="rv"${i === 0 ? " open" : ""}><summary>${esc(q[0])}</summary><p>${esc(q[1])}</p></details>`).join("");
  const senderos = () => S.senderos.map((k, i) => `<article class="trail card rv">
        <figure>${img(k.foto, "(max-width: 760px) 100vw, 50vw", `alt="${esc(k.alt)}" loading="lazy"`)}<span class="tag">${esc(k.etiqueta)}</span></figure>
        <div class="trail-in"><span class="trail-n">${i + 1}</span><h3>${esc(k.titulo)}</h3><p>${esc(k.texto)}</p>
        <ul class="ticks">${k.puntos.map(x => `<li>${I("i-check")}${esc(x)}</li>`).join("")}</ul></div></article>`).join("");
  const consejos = () => S.consejos.map(x => `<li>${I("i-info")}${esc(x)}</li>`).join("");
  const fuentes = () => S.fuentes.map(f => `<li><a href="${esc(url(f[1]))}" target="_blank" rel="noopener">${esc(f[0])}</a></li>`).join("");
  // Contactos de la página Contacto, con qué alojamientos atiende cada uno
  const atiendeTxt = L => S.contactos.map(ct => alojTxt(L.filter(c => Array.isArray(c.atiende) && c.atiende.includes(ct.id))));
  const contactos = L => { const q = atiendeTxt(L); return S.contactos.map((c, i) => `<a href="${esc(waTo(c.id, HI))}" target="_blank" rel="noopener">${esc(c.nombre)}: ${esc(c.visible)}</a>${q[i] ? `<small>Atiende ${esc(q[i])}</small>` : ""}`).join(""); };

  // ---------- piscina y tinajas: dos áreas con mosaico de fotos ----------
  const ESP_ICO = {piscina: "i-pool", tinajas: "i-tub"}, ESP_EYE = {piscina: "Para refrescarse", tinajas: "Para relajarse"};
  const espacios = (L, cabs) => L.map((s, k) => {
    const F = s.fotos || [], n = F.length, ico = ESP_ICO[s.id] || "i-photos";
    const alt = i => `${s.titulo} en Cabañas Don Germán, Saltos del Laja${n > 1 ? `, foto ${i + 1}` : ""}`;
    const mos = n
      ? `<div class="mosaic-esp m${Math.min(n, 5)}" style="--c:${Math.max(1, Math.min(n, 5) - 1)}">${F.slice(0, 5).map((src, i) => `<button type="button" data-k="${k}" data-i="${i}" aria-label="Ver foto ${i + 1} de ${esc(s.titulo)}">${img(src, i ? "thumb" : "(max-width: 860px) 100vw, 34vw", `alt="${esc(alt(i))}" loading="lazy"`)}${i === 4 && n > 5 ? `<span class="more">+${n - 5}</span>` : ""}</button>`).join("")}</div>`
      : `<div class="mosaic-esp m0"><div class="ph-empty">${img(`img/galeria/${s.id === "piscina" ? "01-piscina" : "10-vegetacion-rio"}.jpg`, "tiny", 'alt="" loading="lazy" aria-hidden="true"')}<div>${I(ico)}<span>Fotos próximamente</span></div></div></div>`;
    const pref = (s.preferencia || []).length ? alojTxt((cabs || []).filter(c => s.preferencia.includes(c.id))) : "";
    const nota = pref ? `<p class="pref">${I("i-star")}<span><b>Preferencia para huéspedes de las ${esc(pref)}.</b> ¿Te alojas en otra cabaña? Consulta disponibilidad.</span></p>` : "";
    const acts = (n ? `<button class="btn line sm area-ver" type="button" data-k="${k}">${I("i-photos")}Ver las ${n} fotos</button>` : "")
      + (s.id === "tinajas" ? `<a class="btn wa sm" data-msg="1" ${waA(TODOS, "Hola, quiero consultar disponibilidad de las tinajas frente al río.")}>${I("i-wa")}Consultar disponibilidad</a>` : "");
    return `<article class="area${k % 2 ? " flip" : ""} rv" id="${esc(s.id)}">${mos}<div class="area-in"><p class="hand">${I(ico)}${esc(ESP_EYE[s.id] || "Para disfrutar")}</p><h3>${esc(s.titulo)}</h3><p>${esc(s.texto)}</p>${nota}${acts ? `<div class="acts">${acts}</div>` : ""}</div></article>`;
  }).join("");

  // ---------- galería ----------
  // Todas las fotos: del lugar, de piscina y tinajas, y de cada alojamiento
  const fotosGaleria = (gal, esp, cabs) => {
    const fotos = (gal || []).map(g => ({src: g.src, titulo: g.titulo, cat: "lugar"}));
    (esp || []).forEach(s => (s.fotos || []).forEach(src => fotos.push({src, titulo: s.titulo, cat: s.id})));
    (cabs || []).forEach(c => (c.fotos || []).forEach(src => fotos.push({src, titulo: c.nombre, cat: "cabanas"})));
    return fotos;
  };
  const galFiltros = fotos => [["todas", "Todas"], ["piscina", "Piscina"], ["tinajas", "Tinajas"], ["cabanas", "Cabañas"], ["lugar", "El lugar"]]
    .filter(([k]) => k === "todas" || fotos.some(f => f.cat === k));
  const galBoton = (g, i) => `<button type="button" data-i="${i}" class="rv">${img(g.src, "thumb", `alt="${esc(g.titulo)}${g.cat === "lugar" ? "" : " en Cabañas Don Germán"}" loading="lazy"`)}<span class="cap">${esc(g.titulo)}</span></button>`;

  return {opinar, I, esc, url, webp, ss, img, CT, TODOS, atiende, waTo, telTo, waA, telA, HI, slug, pagina, esHab, yLista, alojTxt, conteo,
    cabMsg, specList, altCab, placeholder, cabCard, cabFiltros, people, cabOpciones, LINKS, horarios, cabecera, pie, tile, destacados,
    preguntas, faq, reserva, reservaNota, senderos, consejos, fuentes, atiendeTxt, contactos, espacios, fotosGaleria, galFiltros, galBoton};
};
