/* Jordan Connor's Christening — page logic. All words and settings live in config.js. */
(function () {
  "use strict";
  var C = window.INVITE;
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var esc = function (s) { return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); };

  /* ---------- colours ---------- */
  var map = { paper: "--paper", card: "--card", blue: "--blue", blueSoft: "--blue-soft", blueLine: "--blue-line", brown: "--brown", gold: "--gold" };
  Object.keys(map).forEach(function (k) { if (C.colors && C.colors[k]) document.documentElement.style.setProperty(map[k], C.colors[k]); });
  if (C.meta && C.meta.pageTitle) document.title = C.meta.pageTitle;

  /* ---------- small helpers ---------- */
  var HEART = '<div class="heart"><i></i><svg viewBox="0 0 24 22"><path d="M12 21s-9-5.6-9-12a5 5 0 0 1 9-3 5 5 0 0 1 9 3c0 6.4-9 12-9 12z"/></svg><i></i></div>';
  function title(t) { return '<h2 class="title reveal"><span class="s">' + esc(t.script) + '</span><span class="m">' + esc(t.main) + "</span></h2>" + HEART; }
  var IC = 'fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"';
  var SLASH = '<path d="M9 9l30 30" stroke="#b5654f" stroke-width="3" stroke-linecap="round"/><circle cx="24" cy="24" r="20"/>';
  var ICONS = {
    clothes: '<svg viewBox="0 0 48 48" ' + IC + '><path d="M17 6h14l10 7-4 7-5-3v14l-4 9h-2a4 4 0 0 0-4-3 4 4 0 0 0-4 3h-2l-4-9V17l-5 3-4-7z"/><path d="M19 6a5 5 0 0 0 10 0"/></svg>',
    toys: '<svg viewBox="0 0 48 48" ' + IC + '><rect x="6" y="24" width="17" height="17" rx="2"/><rect x="25" y="24" width="17" height="17" rx="2"/><rect x="15.5" y="6" width="17" height="17" rx="2"/><path d="M11 37l3.5-9 3.5 9M12.3 34h4.4"/><path d="M30 28h4a3 3 0 0 1 0 6h-4zM30 34h5a3 3 0 0 1 0 6h-5z" stroke-width="2"/><path d="M28 11a5 5 0 1 0 0 7"/></svg>',
    sanitize: '<svg viewBox="0 0 48 48" ' + IC + '><rect x="14" y="18" width="20" height="24" rx="4"/><path d="M20 18v-5h8v5M24 13V7h8"/><path d="M24 26c-3 4-3 7 0 8 3-1 3-4 0-8z"/></svg>',
    nosmoke: '<svg viewBox="0 0 48 48" ' + IC + '><rect x="8" y="24" width="30" height="7" rx="1.5"/><path d="M32 24v7M36 20c0-3 3-3 3-6M40 20c0-3 3-3 3-6"/>' + SLASH + "</svg>",
    nokiss: '<svg viewBox="0 0 48 48" ' + IC + '><path d="M10 25c4-6 9-7 14-4 5-3 10-2 14 4-4 6-9 8-14 8s-10-2-14-8z"/><path d="M10 25h28"/>' + SLASH + "</svg>",
    mask: '<svg viewBox="0 0 48 48" ' + IC + '><path d="M12 18c8-3 16-3 24 0v10c-3 6-8 9-12 9s-9-3-12-9z"/><path d="M12 21H6c0 6 3 8 7 8M36 21h6c0 6-3 8-7 8M17 23h14M17 28h14"/></svg>',
  };
  var PIN = '<svg viewBox="0 0 24 24"><path d="M12 2a7 7 0 0 0-7 7c0 5 7 13 7 13s7-8 7-13a7 7 0 0 0-7-7zm0 9.5A2.5 2.5 0 1 1 12 6.5a2.5 2.5 0 0 1 0 5z"/></svg>';

  /* ---------- envelope + cover text ---------- */
  $("#introTo").textContent = C.envelope.to;
  $("#introHint").textContent = C.envelope.hint;
  $("#sealLetter").textContent = C.envelope.monogram;
  $("#envCardName").textContent = C.child.firstNames;
  $("#envCardDate").textContent = C.event.dateLabel.toUpperCase();
  $("#coverInvited").textContent = C.cover.invitedLine;
  $("#coverEvent").textContent = C.cover.eventLine;
  var cp = $("#coverPhoto"); cp.src = C.child.coverPhoto; cp.alt = C.child.fullName;
  $("#coverName").innerHTML = C.child.firstNames.split(" ").map(function (w) { return "<span>" + esc(w) + "</span>"; }).join("");
  $("#coverName").setAttribute("aria-label", C.child.firstNames);
  $("#coverFull").textContent = C.child.fullName;
  $("#coverDate").innerHTML = esc(C.event.dayLabel) + "<b>" + esc(C.event.dateLabel) + "</b>" + esc(C.event.timeLabel);

  /* ---------- sections ---------- */
  var cd = C.countdown;
  $("#countdown").innerHTML = title(cd.title) + '<p class="lead big reveal">' + esc(cd.line) + '</p><div class="cd reveal" id="cd"></div><p class="label cd-note reveal">' + esc(cd.note) + "</p>";

  $("#verse").innerHTML = '<div class="card verse reveal"><svg class="cross" viewBox="0 0 26 36"><path d="M13 2v32M4 11h18" stroke="' + esc(C.colors.gold) + '" stroke-width="3.5" stroke-linecap="round"/></svg><p class="q">“' + esc(C.verse.text) + '”</p><p class="label ref">' + esc(C.verse.ref) + "</p></div>";

  var L = C.locations;
  function place(p) {
    return '<div class="card reveal"><p class="script">' + esc(p.heading) + '</p><p class="label">' + esc(p.time) + "</p>" + HEART +
      '<p class="place-name">' + esc(p.name) + '</p><p class="place-addr">' + esc(p.address) + '</p><a class="btn" href="' + esc(p.mapUrl) + '" target="_blank" rel="noopener">' + PIN + esc(L.mapButton) + "</a></div>";
  }
  $("#location").innerHTML = title(L.title) + '<div class="stack">' + place(L.ceremony) + place(L.reception) + "</div>";

  var D = C.dressCode;
  $("#dress").innerHTML = title(D.title) + '<p class="lead reveal">' + esc(D.line) + '</p><div class="stack dress">' +
    D.groups.map(function (g) {
      return '<div class="card reveal"><p class="label">' + esc(g.who) + "</p>" + HEART + "<p>" + esc(g.rule) + '</p><p class="script">' + esc(g.colorName) + '</p><div class="sw">' +
        g.swatches.map(function (s) { return '<span style="background:' + esc(s) + '" title="' + esc(s) + '"></span>'; }).join("") + "</div></div>";
    }).join("") + "</div>";

  var G = C.gifts;
  $("#gifts").innerHTML = title(G.title) + '<p class="lead big reveal" style="margin-bottom:4px">' + esc(G.line) + '</p><p class="lead reveal">' + esc(G.subline) + '</p><div class="grid2">' +
    G.items.map(function (it) {
      var top = it.image ? '<img src="' + esc(it.image) + '" alt="' + esc(it.detail || it.name) + '" loading="lazy">' : '<div class="icon-circle" style="color:' + esc(C.colors.blue) + '">' + (ICONS[it.icon] || "") + "</div>";
      return '<div class="card gift reveal">' + top + '<p class="label gname">' + esc(it.name) + "</p>" + (it.detail ? '<p class="gdet">' + esc(it.detail) + "</p>" : "") + "</div>";
    }).join("") + '</div><div class="card reveal" style="margin-top:14px"><p class="label">' + esc(G.monetaryTitle) + "</p>" + HEART + '<p style="font-size:17px">' + esc(G.monetaryLine) + '</p><div class="qr">' +
    (G.qrImage ? '<img src="' + esc(G.qrImage) + '" alt="QR code for monetary gifts">' : esc(G.qrPlaceholder)) + "</div></div>";

  var P = C.protocol;
  $("#protocol").innerHTML = title(P.title) + '<p class="lead reveal">' + esc(P.line) + '</p><div class="proto">' +
    P.items.map(function (it) { return '<div class="reveal" style="text-align:center"><div class="icon-circle" style="color:' + esc(C.colors.blue) + '">' + (ICONS[it.icon] || "") + "</div><p>" + esc(it.text) + "</p></div>"; }).join("") + "</div>";

  var GP = C.godparents;
  function names(t, sub, list, bear) {
    return '<div class="card reveal"><img class="bear" src="' + bear + '" alt="" aria-hidden="true"><p class="script">' + esc(t) + '</p><p class="label" style="font-size:12px">' + esc(sub) + "</p>" + HEART +
      "<ul>" + list.map(function (n) { return "<li>" + esc(n) + "</li>"; }).join("") + "</ul></div>";
  }
  $("#godparents").innerHTML = title(GP.title) + '<p class="lead reveal">' + esc(GP.line) + '</p><div class="gp">' +
    names(GP.ninongsTitle, GP.ninongsSub, GP.ninongs, "images/bear-right.jpg") + names(GP.ninangsTitle, GP.ninangsSub, GP.ninangs, "images/bear-left.jpg") + "</div>";

  /* ---------- gallery ---------- */
  var GA = C.gallery, slides = (GA.photos || []).filter(function (p) { return p && (p.file || p.placeholder); });
  var photos = slides.filter(function (p) { return p.file; });   // only real photos open in the lightbox
  var CAM = '<svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 16a3 3 0 0 1 3-3h6l3-4h12l3 4h6a3 3 0 0 1 3 3v20a3 3 0 0 1-3 3H9a3 3 0 0 1-3-3z"/><circle cx="24" cy="25" r="7"/><path d="M36 19h2"/></svg>';
  if (slides.length) {
    var pi = 0;
    $("#gallery").innerHTML = title(GA.title) + '<p class="lead reveal">' + esc(GA.line) + '</p><div class="gal reveal"><button class="gal-arrow l" type="button" aria-label="Previous photo">&#8249;</button><div class="gal-track" id="galTrack">' +
      slides.map(function (p, i) {
        if (!p.file) return '<figure class="gal-item ph" aria-label="' + esc(GA.placeholderText) + '"><div class="ph-frame"><span class="ph-icon">' + CAM + '</span><span class="ph-text">' + esc(GA.placeholderText) + "</span></div><figcaption>&nbsp;</figcaption></figure>";
        var k = pi++;
        return '<figure class="gal-item" data-p="' + k + '" role="button" tabindex="0" aria-label="Open photo ' + (k + 1) + '"><img src="' + esc(GA.folder + p.file) + '" alt="' + esc(p.caption || "Photo of Jordan") + '" loading="lazy">' + "<figcaption>" + (p.caption ? esc(p.caption) : "&nbsp;") + "</figcaption></figure>";
      }).join("") +
      '</div><button class="gal-arrow r" type="button" aria-label="Next photo">&#8250;</button><div class="gal-dots" id="galDots">' + slides.map(function (_, i) { return '<button type="button" aria-label="Slide ' + (i + 1) + '"></button>'; }).join("") + "</div></div>";
  } else { $("#gallery").remove(); }

  /* ---------- RSVP ---------- */
  var R = C.rsvp, rsvpOn = !!(R.rsvpUrl && /^https:\/\//.test(R.rsvpUrl));
  var dl = R.deadline ? '<p class="lead" style="margin-bottom:6px">Kindly RSVP on or before <b>' + esc(R.deadline) + "</b></p>" : "";
  var opts = ""; for (var g = 1; g <= (R.maxGuests || 10); g++) opts += "<option>" + g + "</option>";
  $("#rsvp").innerHTML = title(R.title) + '<div class="reveal">' + dl + '<p class="lead">' + esc(R.line) + '</p></div><div class="card reveal" id="rsvpCard">' +
    (rsvpOn ? "" : '<div class="soon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg><span>' + esc(R.openingSoon) + "</span></div>") +
    '<div class="rsvp-form' + (rsvpOn ? "" : " off") + '" id="rsvpForm">' +
    '<div class="field"><label for="rName">Your name</label><input type="text" id="rName" autocomplete="name" maxlength="120" placeholder="Full name"></div>' +
    '<div class="field"><fieldset><legend>Will you attend?</legend><div class="choices"><label><input type="radio" name="att" value="Yes"><span>Joyfully attending</span></label><label><input type="radio" name="att" value="No"><span>Sadly can’t make it</span></label></div></fieldset></div>' +
    '<div class="field" id="guestsField"><label for="rGuests">Number of guests (including you)</label><select id="rGuests">' + opts + "</select></div>" +
    '<div class="field"><fieldset><legend>You are a…</legend><div class="choices">' + R.roles.map(function (r) { return '<label><input type="radio" name="role" value="' + esc(r) + '"><span>' + esc(r) + "</span></label>"; }).join("") + "</div></fieldset></div>" +
    '<div class="field"><label for="rMsg">A message for ' + esc(C.child.shortName) + ' (optional)</label><textarea id="rMsg" maxlength="600" placeholder="Write a sweet note…"></textarea></div>' +
    '<p class="rsvp-err" id="rErr" role="alert"></p><button class="btn" type="button" id="rSend"' + (rsvpOn ? "" : " disabled") + ">" + (rsvpOn ? "Send RSVP" : "RSVP opening soon") + "</button></div></div>";

  if (!rsvpOn) $("#rsvpForm").querySelectorAll("input,select,textarea").forEach(function (el) { el.disabled = true; });
  document.querySelectorAll('input[name="att"]').forEach(function (el) {
    el.addEventListener("change", function () { $("#guestsField").style.display = el.value === "No" && el.checked ? "none" : ""; });
  });
  $("#rSend").addEventListener("click", function () {
    if (!rsvpOn) return;
    var err = $("#rErr"), name = $("#rName").value.trim(), att = $('input[name="att"]:checked'), role = $('input[name="role"]:checked');
    if (!name) { err.textContent = "Please enter your name."; $("#rName").focus(); return; }
    if (!att) { err.textContent = "Please let us know if you can attend."; return; }
    if (!role) { err.textContent = "Please choose Ninong, Ninang or Guest."; return; }
    err.textContent = "";
    var data = { name: name, attending: att.value, guests: att.value === "Yes" ? Number($("#rGuests").value) : 0, role: role.value, message: $("#rMsg").value.trim(), submittedAt: new Date().toISOString(), page: location.href };
    var btn = $("#rSend"); btn.disabled = true; btn.textContent = "Sending…";
    fetch(R.rsvpUrl, { method: "POST", mode: "no-cors", headers: { "Content-Type": "text/plain;charset=utf-8" }, body: JSON.stringify(data) })
      .then(function () { thanks(att.value === "Yes"); })
      .catch(function () { err.textContent = R.errorLine; btn.disabled = false; btn.textContent = "Send RSVP"; });
  });
  function thanks() {
    var card = $("#rsvpCard"), colors = [C.colors.blue, C.colors.gold, "#a9c8e8", "#e8c9a0", "#ffffff"], bits = "";
    for (var i = 0; i < (reduce ? 0 : 40); i++) bits += '<i style="left:' + Math.random() * 100 + "%;background:" + colors[i % colors.length] + ";animation-delay:" + (Math.random() * 0.6).toFixed(2) + "s;--dx:" + ((Math.random() - 0.5) * 120).toFixed(0) + 'px"></i>';
    card.innerHTML = '<div class="confetti">' + bits + '</div><div class="thanks"><svg class="big-heart" viewBox="0 0 24 22"><path d="M12 21s-9-5.6-9-12a5 5 0 0 1 9-3 5 5 0 0 1 9 3c0 6.4-9 12-9 12z" fill="' + esc(C.colors.blue) + '"/></svg><p class="script">' + esc(R.thankYouTitle) + "</p><p>" + esc(R.thankYouLine) + "</p></div>";
  }

  /* ---------- closing + footer ---------- */
  var K = C.closing;
  $("#closing").innerHTML = title(K.title) + '<p class="msg reveal">' + esc(K.message) + '</p><p class="reveal" style="text-align:center;font-style:italic">' + esc(K.signoff) + '</p><p class="sign reveal">' + esc(K.parents) + '</p><p class="label reveal" style="text-align:center">' + esc(K.parentsLabel) + '</p><img class="bears" src="images/bears.jpg" alt="" aria-hidden="true">';
  $("#foot").innerHTML = "<p>" + esc(C.music.credit) + ' <a href="' + esc(C.music.creditUrl) + '" target="_blank" rel="noopener">Source</a></p><p>Fonts: Great Vibes, Marcellus and Cormorant Garamond (SIL Open Font License).</p><p>Made with love for ' + esc(C.child.fullName) + "</p>";

  /* ---------- countdown with flipping digits ---------- */
  var target = new Date(C.event.dateTimeISO).getTime(), cdEl = $("#cd"), units = ["Days", "Hours", "Minutes", "Seconds"], last = [];
  cdEl.innerHTML = units.map(function (u, i) { return '<div class="cd-u' + (i === 3 ? " sec-u" : "") + '"><span class="cd-n">00</span><div class="cd-l">' + u + "</div></div>"; }).join("");
  var nums = cdEl.querySelectorAll(".cd-n");
  function tick() {
    var diff = Math.max(0, target - Date.now());
    if (diff === 0) { cdEl.outerHTML = '<p class="cd-today">' + esc(cd.todayLine) + "</p>"; clearInterval(timer); return; }
    var s = Math.floor(diff / 1000), v = [Math.floor(s / 86400), Math.floor((s % 86400) / 3600), Math.floor((s % 3600) / 60), s % 60];
    v.forEach(function (n, i) {
      var t = String(n).padStart(2, "0");
      if (last[i] !== t) { nums[i].textContent = t; if (!reduce && last[i] !== undefined) { nums[i].classList.remove("flip"); void nums[i].offsetWidth; nums[i].classList.add("flip"); } last[i] = t; }
    });
  }
  var timer = setInterval(tick, 1000); tick();

  /* ---------- floating sky ---------- */
  function svgCloud(w) { return '<svg width="' + w + '" viewBox="0 0 120 60"><path d="M30 52a18 18 0 0 1 0-36 24 24 0 0 1 45-6 20 20 0 0 1 27 18 14 14 0 0 1-2 24z" fill="#fff" opacity=".95"/><path d="M30 52a18 18 0 0 1 0-36 24 24 0 0 1 45-6 20 20 0 0 1 27 18 14 14 0 0 1-2 24z" fill="#dbe8f4" opacity=".35"/></svg>'; }
  function svgBalloon(c, w) { return '<svg width="' + w + '" viewBox="0 0 40 90"><path d="M20 50c-11 0-18-10-18-22S10 2 20 2s18 14 18 26-7 22-18 22z" fill="' + c + '"/><ellipse cx="13" cy="18" rx="4" ry="7" fill="#fff" opacity=".45"/><path d="M17 50h6l-3 4z" fill="' + c + '"/><path d="M20 54c-4 8 4 14 0 22s3 10 0 14" stroke="#b9c9d8" stroke-width="1" fill="none"/></svg>'; }
  function svgStar(c, w) { return '<svg width="' + w + '" viewBox="0 0 24 24"><path d="M12 2l2.9 6.6 7.1.6-5.4 4.7 1.6 7L12 17.3 5.8 20.9l1.6-7L2 9.2l7.1-.6z" fill="' + c + '"/></svg>'; }
  function svgSpark(w) { return '<svg width="' + w + '" viewBox="0 0 24 24"><path d="M12 0c1 7 5 11 12 12-7 1-11 5-12 12-1-7-5-11-12-12 7-1 11-5 12-12z" fill="#fff"/></svg>'; }
  function addSky(root, n) {
    var html = "", r = Math.random;
    if (!reduce) {
      for (var i = 0; i < 3; i++) html += '<div class="fl cloud" style="top:' + (8 + i * 30 + r() * 10) + "%;left:0;animation-duration:" + (60 + i * 25) + "s;animation-delay:-" + (r() * 60).toFixed(0) + 's">' + svgCloud(110 + r() * 70) + "</div>";
      var bc = ["#b9d4ee", "#d9e7f5", "#f1e6d2", "#a9c8e8"];
      for (var b = 0; b < n; b++) html += '<div class="fl balloon" style="left:' + (4 + r() * 88) + "%;animation-duration:" + (22 + r() * 14).toFixed(0) + "s;animation-delay:-" + (r() * 30).toFixed(0) + 's">' + svgBalloon(bc[b % 4], 26 + r() * 14) + "</div>";
    }
    for (var s = 0; s < 9; s++) html += '<div class="fl star" style="top:' + (r() * 95) + "%;left:" + (r() * 95) + "%;animation-duration:" + (2.5 + r() * 3).toFixed(1) + "s;animation-delay:-" + (r() * 4).toFixed(1) + 's">' + svgStar(s % 2 ? "#e2c88f" : "#bcd3ea", 10 + r() * 10) + "</div>";
    for (var k = 0; k < 6; k++) html += '<div class="fl spark" style="top:' + (r() * 95) + "%;left:" + (r() * 95) + "%;animation-duration:" + (2 + r() * 2.5).toFixed(1) + "s;animation-delay:-" + (r() * 3).toFixed(1) + 's">' + svgSpark(10 + r() * 8) + "</div>";
    root.innerHTML = html;
  }
  addSky($(".intro-sky"), 4);

  /* ---------- scroll reveal + parallax ---------- */
  function startReveal() {
    var els = document.querySelectorAll(".reveal");
    if (reduce || !("IntersectionObserver" in window)) { els.forEach(function (e) { e.classList.add("in"); }); return; }
    var io = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }); }, { rootMargin: "0px 0px -8% 0px", threshold: 0.08 });
    els.forEach(function (e, i) { e.style.transitionDelay = (e.closest(".cover") ? i * 0.12 : 0) + "s"; io.observe(e); });
  }
  var art = $(".cover-art"), ticking = false;
  if (!reduce) window.addEventListener("scroll", function () {
    if (ticking) return; ticking = true;
    requestAnimationFrame(function () { var y = window.scrollY; if (y < window.innerHeight * 1.2) art.style.transform = "translate3d(0," + (y * 0.35).toFixed(1) + "px,0)"; ticking = false; });
  }, { passive: true });

  /* ---------- music ---------- */
  var audio = $("#bgm"), mb = $("#musicBtn");
  audio.src = C.music.file; audio.volume = Math.min(1, Math.max(0, C.music.volume || 0.5));
  function setBtn() { var p = audio.paused; mb.classList.toggle("paused", p); mb.setAttribute("aria-label", p ? "Play music" : "Pause music"); }
  audio.addEventListener("play", setBtn); audio.addEventListener("pause", setBtn);
  mb.addEventListener("click", function () { if (audio.paused) audio.play().catch(function () {}); else audio.pause(); });

  /* ---------- open the envelope ---------- */
  var intro = $("#intro"), opened = false;
  function openEnvelope() {
    if (opened) return; opened = true;
    audio.play().catch(function () { setBtn(); });        // started inside the tap, so phones allow it
    intro.classList.add("open");
    var wait = reduce ? 50 : 1750;
    setTimeout(function () {
      document.body.classList.remove("locked");
      $("#site").classList.add("shown"); $("#site").removeAttribute("aria-hidden");
      intro.classList.add("gone"); mb.hidden = false; setBtn();
      addSky($("#sky"), 4); startReveal();
      setTimeout(function () { intro.remove(); }, 900);
    }, wait);
  }
  $("#envelope").addEventListener("click", openEnvelope);
  if (/[?&]open=1/.test(location.search)) openEnvelope();   // handy for testing: index.html?open=1

  /* ---------- gallery slider + lightbox ---------- */
  var track = $("#galTrack");
  if (track) {
    var items = track.querySelectorAll(".gal-item"), dots = $("#galDots").querySelectorAll("button"), cur = 0;
    var go = function (i) { i = (i + items.length) % items.length; track.scrollTo({ left: items[i].offsetLeft - (track.clientWidth - items[i].clientWidth) / 2, behavior: reduce ? "auto" : "smooth" }); };
    var mark = function () {
      var mid = track.scrollLeft + track.clientWidth / 2, best = 0, bd = 1e9;
      items.forEach(function (it, i) { var d = Math.abs(it.offsetLeft + it.clientWidth / 2 - mid); if (d < bd) { bd = d; best = i; } });
      cur = best; dots.forEach(function (d, i) { d.classList.toggle("on", i === best); });
      items.forEach(function (it, i) { it.style.transform = i === best ? "scale(1)" : "scale(.92)"; it.style.opacity = i === best ? "1" : ".75"; });
    };
    track.addEventListener("scroll", function () { requestAnimationFrame(mark); }, { passive: true }); mark();
    dots.forEach(function (d, i) { d.addEventListener("click", function () { go(i); }); });
    $(".gal-arrow.l").addEventListener("click", function () { go(cur - 1); });
    $(".gal-arrow.r").addEventListener("click", function () { go(cur + 1); });

    var lb = $("#lightbox"), lbImg = $("img", lb), lbCap = $("figcaption", lb), li = 0;
    var show = function (i) { li = (i + photos.length) % photos.length; lbImg.src = GA.folder + photos[li].file; lbImg.alt = photos[li].caption || "Photo of Jordan"; lbCap.textContent = photos[li].caption || ""; lbImg.style.animation = "none"; void lbImg.offsetWidth; lbImg.style.animation = ""; };
    $(".lb-prev").hidden = $(".lb-next").hidden = photos.length < 2;
    var openLb = function (i) { show(i); lb.hidden = false; document.body.style.overflow = "hidden"; $(".lb-close").focus(); };
    var closeLb = function () { lb.hidden = true; document.body.style.overflow = ""; };
    items.forEach(function (it) {
      if (!it.hasAttribute("data-p")) return;            // empty frames don't open
      var k = Number(it.getAttribute("data-p"));
      it.addEventListener("click", function () { openLb(k); });
      it.addEventListener("keydown", function (e) { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); openLb(k); } });
    });
    $(".lb-close").addEventListener("click", closeLb);
    $(".lb-prev").addEventListener("click", function () { show(li - 1); });
    $(".lb-next").addEventListener("click", function () { show(li + 1); });
    lb.addEventListener("click", function (e) { if (e.target === lb) closeLb(); });
    document.addEventListener("keydown", function (e) { if (lb.hidden) return; if (e.key === "Escape") closeLb(); if (e.key === "ArrowLeft") show(li - 1); if (e.key === "ArrowRight") show(li + 1); });
    var sx = null;
    lb.addEventListener("touchstart", function (e) { sx = e.touches[0].clientX; }, { passive: true });
    lb.addEventListener("touchend", function (e) { if (sx === null) return; var dx = e.changedTouches[0].clientX - sx; if (Math.abs(dx) > 45) show(li + (dx < 0 ? 1 : -1)); sx = null; });
  }
})();
