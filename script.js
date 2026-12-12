document.documentElement.style.setProperty("--detailsbg", `url('${CONFIG.detailsBg}')`);
document.documentElement.style.setProperty("--scratchbg", `url('${CONFIG.scratchBg}')`);
document.documentElement.style.setProperty("--bg", `url('${CONFIG.bgImage}')`);

const $ = s => document.querySelector(s);
const demoImg = i => { // built-in demo images (never broken)
  const c = [["#e4458f","#f6dc8e"],["#7a1448","#d9a441"],["#f08cb5","#fff4ec"],["#b0245f","#f6dc8e"],["#d9a441","#7a1448"],["#fff4ec","#e4458f"]][i % 6];
  const svg = `<svg xmlns='http://www.w3.org/2000/svg' width='600' height='750'><defs><linearGradient id='g' x2='1' y2='1'><stop stop-color='${c[0]}'/><stop offset='1' stop-color='${c[1]}'/></linearGradient></defs><rect width='600' height='750' fill='url(#g)'/><text x='300' y='390' font-size='120' text-anchor='middle'>💞</text><text x='300' y='480' font-size='34' fill='white' text-anchor='middle' font-family='serif'>Photo ${i + 1}</text></svg>`;
  return "data:image/svg+xml;utf8," + encodeURIComponent(svg);
};

/* ===== FILL CONTENT ===== */
$("#heroImg").src = CONFIG.heroImg || CONFIG.bgImage; $("#welcome").classList.add("pos-" + (CONFIG.heroText || "bottom"));
$("#groom").textContent = $("#fGroom").textContent = CONFIG.groom;
$("#bride").textContent = $("#fBride").textContent = CONFIG.bride;
$("#dateText").textContent = $("#dateText2").textContent = CONFIG.dateLabel;
$("#venueName").textContent = CONFIG.venue; $("#venueAddr").textContent = CONFIG.address;
const rm = $("#revealMsg"); rm.innerHTML = "<div><small></small><b></b><em></em></div>";
rm.querySelector("small").textContent = "Wedding Date"; rm.querySelector("b").textContent = CONFIG.dateLabel; rm.querySelector("em").textContent = CONFIG.message || "";
document.title = `${CONFIG.groom} & ${CONFIG.bride} – Wedding Invitation`;
const mediaItems = e => (e.items || (e.media ? (Array.isArray(e.media) ? e.media : [e.media]) : [])).map(m => { if (typeof m === "string") m = { src: m, type: e.mediaType }; const s = m.src || ""; return { ...m, type: m.type || (/^data:video|\.(mp4|webm|mov)(\?|$)/i.test(s) ? "video" : /^data:application\/pdf|\.pdf(\?|$)/i.test(s) ? "pdf" : "image") }; });
const escH = s => String(s || "").replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");
const mediaHTML = m => m.type === "video" ? `<div class="story"><video src="${m.src}" muted loop playsinline autoplay controls preload="metadata"></video></div>` : m.type === "pdf" ? `<a class="pdfcard" target="_blank" rel="noopener" href="${m.src.startsWith("data:") ? "#" : m.src}" ${m.src.startsWith("data:") ? `data-pdf="${m.src}"` : ""}>📄 ${escH(m.name) || "PDF"}<small>Open PDF</small></a>` : `<div class="story"><img src="${m.src}" alt=""></div>`;
{ const showT = CONFIG.showEventText === true, evs = CONFIG.events.map(e => ({ e, caps: [].concat(e.captions || e.caption || []).filter(c => c && String(c).trim()), media: mediaItems(e) })).filter(x => showT || x.caps.length || x.media.length);
  $("#eventList").innerHTML = evs.map(({ e, caps, media }) => `<div class="col-12 col-md-10 col-lg-7"><div class="ev ${showT ? "" : "mo"}">${showT ? `<div class="ic">${e.icon}</div><h3>${e.name}</h3><p>${e.date}</p><p>${e.time}</p>` : ""}${caps.map(c => `<p class="cap">${escH(c)}</p>`).join("")}${media.map(mediaHTML).join("")}</div></div>`).join("");
  if (!evs.length) $("#events").style.display = "none"; }
document.addEventListener("click", ev => { const a = ev.target.closest("[data-pdf]"); if (!a) return; ev.preventDefault(); const b = atob(a.dataset.pdf.split(",")[1]), u = new Uint8Array(b.length); for (let i = 0; i < b.length; i++) u[i] = b.charCodeAt(i); window.open(URL.createObjectURL(new Blob([u], { type: "application/pdf" })), "_blank"); });
document.addEventListener("click", ev => { const im = ev.target.closest(".story img"); if (!im) return; const lb = $("#lightbox"); lb.querySelector("img").src = im.src; lb.classList.add("on"); });
document.documentElement.style.setProperty("--frame", `url('${CONFIG.frameImg || "images/frame.webp"}')`);
document.documentElement.style.setProperty("--fmask", `url('${CONFIG.frameMask || "images/frame_mask.png"}')`);
document.documentElement.style.setProperty("--fratio", CONFIG.frameRatio || "2/3");
{ const fb = CONFIG.frameBox || [30.3, 24, 8.2, 24], R = document.documentElement.style; R.setProperty("--bt", fb[0] + "%"); R.setProperty("--br", fb[1] + "%"); R.setProperty("--bb", fb[2] + "%"); R.setProperty("--bl", fb[3] + "%"); }
{ const real = CONFIG.photos.map((p, i) => p ? { src: p, a: (CONFIG.photoAdj || [])[i] } : null).filter(Boolean), pool = real.length ? real : CONFIG.photos.map((p, i) => ({ src: demoImg(i) }));
  const fit = CONFIG.fitMode === "fit";
  const sty = a => { if (fit || !a) return ""; const p = (a.x * 100) + "% " + (a.y * 100) + "%"; return ` style="object-position:${p};transform-origin:${p};transform:scale(${a.z || 1})"`; };
  const cap = CONFIG.galleryCaption !== undefined ? CONFIG.galleryCaption : ((CONFIG.galleryCaps || [])[0] || ""), esc = s => String(s || "").replace(/&/g, "&amp;").replace(/</g, "&lt;");
  $("#galleryGrid").innerHTML = `<figure class="fr"><div class="frbox"><div class="win ${fit ? "fit" : ""}"><div class="trk">${pool.map(p => `<div class="sl"><img class="bg" src="${p.src}" alt=""><img class="fg" src="${p.src}" alt="Photo" draggable="false"${sty(p.a)}></div>`).join("")}</div></div><div class="frimg"></div></div>${pool.length > 1 ? `<div class="dots">${pool.map((_, i) => `<i data-d="${i}"></i>`).join("")}</div>` : ""}${cap ? `<figcaption class="frcap">${esc(cap)}</figcaption>` : ""}</figure>`;
  const win = $(".win"), trk = $(".trk"), n = pool.length, dots = [...document.querySelectorAll(".dots i")];
  let idx = 0, timer = null, sx = 0, dx = 0, drag = false, moved = false;
  const show = () => { trk.style.transform = `translateX(${-idx * 100}%)`; dots.forEach((d, i) => d.classList.toggle("on", i === idx)); };
  const go = i => { idx = (i + n) % n; trk.style.transition = "transform .55s ease"; show(); };
  const auto = () => { clearInterval(timer); if (n > 1) timer = setInterval(() => go(idx + 1), 3800); };
  const end = () => { if (!drag) return; drag = false; if (Math.abs(dx) > win.clientWidth * .15) go(idx + (dx < 0 ? 1 : -1)); else go(idx); auto(); };
  win.addEventListener("pointerdown", e => { drag = true; moved = false; sx = e.clientX; dx = 0; clearInterval(timer); trk.style.transition = "none"; try { win.setPointerCapture(e.pointerId); } catch (_) {} });
  win.addEventListener("pointermove", e => { if (!drag) return; dx = e.clientX - sx; if (Math.abs(dx) > 8) moved = true; trk.style.transform = `translateX(calc(${-idx * 100}% + ${dx}px))`; });
  win.addEventListener("pointerup", end); win.addEventListener("pointercancel", end);
  dots.forEach(d => d.onclick = () => { go(+d.dataset.d); auto(); });
  win.addEventListener("click", () => { if (moved) return; const im = win.querySelectorAll(".sl")[idx].querySelector(".fg"); $("#lightbox img").src = im.src; $("#lightbox").classList.add("on"); });
  show(); auto();
}
const q = encodeURIComponent(CONFIG.mapQuery);
$("#map").src = `https://maps.google.com/maps?q=${q}&output=embed`;
$("#dirBtn").href = `https://www.google.com/maps/dir/?api=1&destination=${q}`;


/* ===== COUNTDOWN ===== */
const target = new Date(CONFIG.date).getTime();
function tick() {
  let d = Math.max(0, target - Date.now()) / 1000;
  const v = [["Days", Math.floor(d / 86400)], ["Hours", Math.floor(d % 86400 / 3600)], ["Minutes", Math.floor(d % 3600 / 60)], ["Seconds", Math.floor(d % 60)]];
  $("#count").innerHTML = v.map(([l, n]) => `<div><b>${String(n).padStart(2, "0")}</b><span>${l}</span></div>`).join("");
}
tick(); setInterval(tick, 1000);

/* ===== MUSIC (generated soft raga-style pad; no file needed) ===== */
let ac, master, musicOn = false, loop;
let aud;
function startMusic() {
  if (CONFIG.music) { aud = aud || Object.assign(new Audio(CONFIG.music), { loop: true, volume: .6 }); aud.play().catch(() => {}); musicOn = true; $("#musicBtn").textContent = "🔊"; return; }
  ac = ac || new (window.AudioContext || window.webkitAudioContext)();
  ac.resume();
  if (!master) { master = ac.createGain(); master.connect(ac.destination); }
  master.gain.cancelScheduledValues(0); master.gain.setTargetAtTime(.12, ac.currentTime, .8);
  const scale = [196, 220, 246.9, 293.7, 329.6, 392, 440]; // sitar-like pentatonic feel
  const note = () => {
    const o = ac.createOscillator(), g = ac.createGain(), f = scale[Math.floor(Math.random() * scale.length)];
    o.type = "triangle"; o.frequency.value = f;
    g.gain.setValueAtTime(0, ac.currentTime); g.gain.linearRampToValueAtTime(.5, ac.currentTime + .05); g.gain.exponentialRampToValueAtTime(.001, ac.currentTime + 2.4);
    o.connect(g).connect(master); o.start(); o.stop(ac.currentTime + 2.5);
  };
  const drone = ac.createOscillator(), dg = ac.createGain(); drone.frequency.value = 98; drone.type = "sine"; dg.gain.value = .35; drone.connect(dg).connect(master); drone.start(); startMusic.drone = drone;
  note(); loop = setInterval(note, 900);
  musicOn = true; $("#musicBtn").textContent = "🔊";
}
function stopMusic() {
  if (aud) { aud.pause(); musicOn = false; $("#musicBtn").textContent = "🔇"; return; } clearInterval(loop); master && master.gain.setTargetAtTime(0, ac.currentTime, .3); try { startMusic.drone.stop(ac.currentTime + 1); } catch (e) {} musicOn = false; $("#musicBtn").textContent = "🔇"; }
$("#musicBtn").onclick = () => { if (opened && !revealed) { vid.muted = !vid.muted; $("#musicBtn").textContent = vid.muted ? "🔇" : "🔊"; } else musicOn ? stopMusic() : startMusic(); };

/* ===== VIDEO INTRO: tap -> video plays -> invitation appears ===== */
document.body.classList.add("lock");
const vid = $("#introVideo"); vid.src = CONFIG.introVideo; vid.poster = CONFIG.introPoster;
let opened = false, revealed = false;
function openDoors() {
  if (opened) return; opened = true;
  try { ac = ac || new (window.AudioContext || window.webkitAudioContext)(); ac.resume(); } catch (e) {}
  gsap.to("#openBtn", { opacity: 0, y: 20, duration: .4, onComplete: () => $("#openBtn").style.display = "none" });
  $("#skipBtn").style.display = "block"; $("#musicBtn").textContent = "🔊";
  vid.muted = false;
  vid.play().catch(() => { vid.muted = true; $("#musicBtn").textContent = "🔇"; vid.play().catch(reveal); });
}
vid.addEventListener("ended", () => reveal());
vid.addEventListener("error", () => { if (opened) reveal(); });
$("#openBtn").onclick = e => { e.stopPropagation(); openDoors(); };
$("#intro").onclick = openDoors;
$("#skipBtn").onclick = e => { e.stopPropagation(); vid.pause(); reveal(); };
function reveal() {
  if (revealed) return; revealed = true;
  startMusic();
  gsap.timeline().to("#intro", { opacity: 0, duration: .9 })
    .set("#intro", { display: "none" })
    .set("#site", { visibility: "visible" })
    .call(() => document.body.classList.remove("lock"))
    .to("#site", { opacity: 1, duration: .8 })
    .from(".hero-bg", { opacity: 0, duration: 1.4 }, "-=.4")
    .from(".hero .cin", { y: 30, opacity: 0, stagger: .2, duration: .8 }, "-=.4")
    .from("#groom", { x: -140, opacity: 0, duration: 1.2, ease: "back.out(1.4)" }, "<.2")
    .from("#bride", { x: 140, opacity: 0, duration: 1.2, ease: "back.out(1.4)" }, "<")
    .from(".names i", { scale: 0, rotation: 180, opacity: 0, duration: 1 }, "-=.6")
    .from(".hero .btn-gold", { y: 30, opacity: 0, duration: .8 }, "-=.3")
    .call(() => { ScrollTrigger.refresh(); initScroll(); });
}

/* ===== SCROLL ANIMATIONS ===== */
gsap.registerPlugin(ScrollTrigger);
function initScroll() {
  document.querySelectorAll("section:not(.hero) .h, .count div, .ev, .g, .card-wrap, .rsvp-box, .mapbox").forEach(el =>
    gsap.from(el, { y: 50, opacity: 0, duration: .9, ease: "power3.out", scrollTrigger: { trigger: el, start: "top 90%", once: true } }));
  gsap.from(".big", { scale: .6, opacity: 0, duration: 1.6, ease: "elastic.out(1,.6)", scrollTrigger: { trigger: "#final", start: "top 60%", once: true } });
}

/* ===== SCRATCH CARD ===== */
(function () {
  const c = $("#scratchCanvas"), x = c.getContext("2d"); let down = false, done = false, n = 0;
  function paint() {
    c.width = c.offsetWidth; c.height = c.offsetHeight;
    const g = x.createLinearGradient(0, 0, c.width, c.height);
    g.addColorStop(0, "#b8860b"); g.addColorStop(.3, "#f6dc8e"); g.addColorStop(.55, "#d9a441"); g.addColorStop(.8, "#fff1b8"); g.addColorStop(1, "#b8860b");
    x.globalCompositeOperation = "source-over"; x.fillStyle = g; x.fillRect(0, 0, c.width, c.height);
    x.fillStyle = "#7a144866"; x.font = "600 17px Cinzel, serif"; x.textAlign = "center"; x.fillText("♥ SCRATCH HERE ♥", c.width / 2, c.height / 2 + 8);
  }
  window.addEventListener("load", paint); window.addEventListener("resize", () => { if (!done) paint(); });
  const pos = e => { const r = c.getBoundingClientRect(); return [e.clientX - r.left, e.clientY - r.top]; };
  function scratch(e) {
    if (!down || done) return; const [px, py] = pos(e);
    x.globalCompositeOperation = "destination-out"; x.beginPath(); x.arc(px, py, 22, 0, 7); x.fill();
    sparkBurst(e.clientX, e.clientY, 2);
    if (++n % 12 === 0) check();
  }
  function check() {
    const d = x.getImageData(0, 0, c.width, c.height).data; let t = 0;
    for (let i = 3; i < d.length; i += 160) if (d[i] < 10) t++;
    if (t / (d.length / 160) > .3) { done = true; c.style.opacity = 0; c.style.pointerEvents = "none"; const r = c.getBoundingClientRect(); sparkBurst(r.left + r.width / 2, r.top + r.height / 2, 90); }
  }
  c.addEventListener("pointerdown", e => { down = true; c.setPointerCapture(e.pointerId); scratch(e); });
  c.addEventListener("pointermove", scratch);
  ["pointerup", "pointercancel"].forEach(ev => c.addEventListener(ev, () => down = false));
})();

/* ===== GALLERY: 3D hover tilt + full-screen preview ===== */
document.querySelectorAll(".g").forEach(g => {
  g.addEventListener("mousemove", e => { const r = g.getBoundingClientRect(); const px = (e.clientX - r.left) / r.width - .5, py = (e.clientY - r.top) / r.height - .5; g.style.transform = `rotateY(${px * 18}deg) rotateX(${-py * 18}deg) scale(1.04)`; });
  g.addEventListener("mouseleave", () => g.style.transform = "");
  g.addEventListener("click", () => { $("#lightbox img").src = g.querySelector("img").src; $("#lightbox").classList.add("on"); gsap.from("#lightbox img", { scale: .7, opacity: 0, duration: .4 }); });
});
$("#lightbox").onclick = () => $("#lightbox").classList.remove("on");
document.addEventListener("keydown", e => e.key === "Escape" && $("#lightbox").classList.remove("on"));

/* ===== RSVP → WHATSAPP ===== */
$("#waBtn").onclick = () => {
  const n = $("#gName").value.trim(), c = $("#gCount").value || 1;
  if (!n) { $("#rsvpErr").textContent = "Please enter your name."; $("#gName").focus(); return; }
  $("#rsvpErr").textContent = "";
  const t = `Namaste! I am ${n}. I am ${$("#gAttend").value} the wedding of ${CONFIG.groom} & ${CONFIG.bride} (${CONFIG.dateLabel}). Guests: ${c}.`;
  window.open(`https://wa.me/${CONFIG.whatsapp}?text=${encodeURIComponent(t)}`, "_blank");
};

/* ===== GOLD SPARKLE PARTICLES (canvas) ===== */
const cv = $("#sparkles"), cx = cv.getContext("2d"); let P = [];
function size() { cv.width = innerWidth; cv.height = innerHeight; } size(); addEventListener("resize", size);
function sparkBurst(x, y, k) { for (let i = 0; i < k; i++) P.push({ x, y, vx: (Math.random() - .5) * 5, vy: (Math.random() - .7) * 5, l: 1, s: 1 + Math.random() * 2.5 }); }
(function loopP() {
  if (Math.random() < .25) P.push({ x: Math.random() * cv.width, y: cv.height + 5, vx: (Math.random() - .5) * .5, vy: -.4 - Math.random() * .8, l: 1.6, s: 1 + Math.random() * 2 });
  cx.clearRect(0, 0, cv.width, cv.height);
  P = P.filter(p => p.l > 0);
  P.forEach(p => { p.x += p.vx; p.y += p.vy; p.l -= .012; cx.globalAlpha = Math.min(1, p.l); cx.fillStyle = "#f6dc8e"; cx.shadowColor = "#d9a441"; cx.shadowBlur = 10; cx.beginPath(); cx.arc(p.x, p.y, p.s, 0, 7); cx.fill(); });
  requestAnimationFrame(loopP);
})();

/* ===== FALLING PETALS (final screen) ===== */
$("#petals").innerHTML = Array.from({ length: 18 }, () => `<span class="petal" style="left:${Math.random() * 100}%;font-size:${14 + Math.random() * 20}px;animation-duration:${6 + Math.random() * 8}s;animation-delay:${-Math.random() * 10}s">${["🌸", "🌺", "🏵️"][Math.floor(Math.random() * 3)]}</span>`).join("");
