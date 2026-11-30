/* ============================================================
   Founder page — all editable details live in FOUNDER below.
   No passwords, API keys or admin settings belong in this file.
   ============================================================ */
const FOUNDER = {
  phone: "+91 90928 95442",
  email: "shaturshacupunctureclinic@gmail.com",
  // WhatsApp numbers, digits only with country code.
  // TODO: put the pet shop's own number in `pet` if it differs.
  whatsapp: { heal: "919092895442", pet: "919092895442" },
  whatsappMsg: {
    heal: "Hello Dr. Nithin! I would like to book an appointment at Shatursh Healthcare Centre.",
    pet: "Hello! I would like to know more about NK Pet Paradise & Aquarium.",
  },
  // TODO: add the pet shop's Instagram link when available.
  instagram: {
    heal: "https://www.instagram.com/dr_nithin_acu?igsh=MWUwZWRmMTFuNHpiNQ==",
    pet: "https://www.instagram.com/dr_nithin_acu?igsh=MWUwZWRmMTFuNHpiNQ==",
  },
  // TODO: full URL of the live clinic website. Links are hidden while empty.
  clinicUrl: "",
  roles: ["Founder & Entrepreneur", "Acupuncture Practitioner", "Pet & Aquarium Business Owner"],
};

(function () {
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];

  // --- contact links
  $$("[data-wa]").forEach((a) => {
    const k = a.dataset.wa;
    a.href = `https://wa.me/${FOUNDER.whatsapp[k]}?text=${encodeURIComponent(FOUNDER.whatsappMsg[k])}`;
  });
  $$("[data-ig]").forEach((a) => (a.href = FOUNDER.instagram[a.dataset.ig]));
  $$("[data-clinic]").forEach((a) => {
    if (FOUNDER.clinicUrl) { a.href = FOUNDER.clinicUrl; a.target = "_blank"; a.rel = "noopener"; }
    else a.hidden = true;
  });
  $("#mailCard").href = `mailto:${FOUNDER.email}`;
  $("#mailText").textContent = FOUNDER.email;
  $("#phoneText").textContent = FOUNDER.phone;
  $("#year").textContent = new Date().getFullYear();

  // --- remote image fallbacks
  function withFallback(img, className, text) {
    const swap = () => img.replaceWith(Object.assign(document.createElement("span"), { className, textContent: text }));
    img.addEventListener("error", swap, { once: true });
    if (img.complete && img.naturalWidth === 0) swap(); // already failed before this ran
  }
  withFallback($("#portrait"), "portrait__fallback", "NR");
  withFallback($("#venture-heal .venture__media img"), "media__fallback", "Shatursh");
  withFallback($("#heroLogoHeal"), "media__fallback", "Shatursh");

  // --- scroll progress bar
  const bar = $("#progress");
  const onProgress = () => {
    const h = document.documentElement;
    bar.style.transform = `scaleX(${h.scrollTop / Math.max(1, h.scrollHeight - h.clientHeight)})`;
  };
  onProgress();
  window.addEventListener("scroll", onProgress, { passive: true });

  // --- nav
  const nav = $("#nav"), burger = $("#burger"), links = $("#navLinks");
  const onScroll = () => nav.classList.toggle("is-solid", window.scrollY > 40);
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });
  burger.addEventListener("click", () => {
    const open = links.classList.toggle("is-open");
    burger.setAttribute("aria-expanded", open);
  });
  links.addEventListener("click", (e) => {
    if (e.target.tagName === "A") { links.classList.remove("is-open"); burger.setAttribute("aria-expanded", false); }
  });

  // --- hero worlds: hover/focus expands one side; tap on touch
  const hero = $(".hero");
  $$(".hero__world").forEach((w) => {
    const set = () => (hero.dataset.focus = w.dataset.world);
    w.addEventListener("mouseenter", set);
    w.addEventListener("focus", set);
    w.addEventListener("click", set);
  });
  hero.addEventListener("mouseleave", () => delete hero.dataset.focus);

  // --- rotating role text
  const role = $("#roleText");
  let ri = 0;
  setInterval(() => {
    role.classList.add("is-out");
    setTimeout(() => {
      ri = (ri + 1) % FOUNDER.roles.length;
      role.textContent = FOUNDER.roles[ri];
      role.classList.remove("is-out");
    }, 300);
  }, 2800);

  // --- venture tabs (also opened from hero links)
  function showVenture(key) {
    $$(".tab").forEach((t) => {
      const on = t.dataset.tab === key;
      t.classList.toggle("is-active", on);
      t.setAttribute("aria-selected", on);
    });
    $$(".venture").forEach((v) => {
      const on = v.id === "venture-" + key;
      v.hidden = !on;
      v.classList.toggle("is-active", on);
    });
  }
  $$(".tab").forEach((t) => t.addEventListener("click", () => showVenture(t.dataset.tab)));
  $$('.hero a[href^="#venture-"]').forEach((a) =>
    a.addEventListener("click", () => showVenture(a.getAttribute("href").replace("#venture-", "")))
  );

  // --- reveal + counters
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  function count(el) {
    const end = +el.dataset.count, suf = el.dataset.suffix || "";
    if (reduce) { el.textContent = end + suf; return; }
    const t0 = performance.now(), dur = 1200;
    (function step(t) {
      const p = Math.min((t - t0) / dur, 1);
      el.textContent = Math.round(end * (1 - Math.pow(1 - p, 3))) + suf;
      if (p < 1) requestAnimationFrame(step);
    })(t0);
  }
  const io = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      if (!e.isIntersecting) return;
      e.target.classList.add("is-in");
      const n = $("[data-count]", e.target);
      if (n) count(n);
      io.unobserve(e.target);
    });
  }, { threshold: 0.2 });
  $$(".reveal").forEach((el) => io.observe(el));
})();
