/* ==========================================================================
   Fantastic Boat Cruise (test-2) — Lightweight Interactive Layer
   ========================================================================== */
(function () {
  "use strict";
  const WA = "919539531294";

  // Header scroll shadow
  const header = document.querySelector(".site-header");
  if (header) {
    const sync = () => header.classList.toggle("is-scrolled", window.scrollY > 12);
    sync();
    window.addEventListener("scroll", sync, { passive: true });
  }

  // Mobile drawer
  const openBtn = document.querySelector(".mobile-menu-btn");
  const drawer = document.querySelector(".drawer");
  const scrim = document.querySelector(".drawer-scrim");
  const closeBtn = document.querySelector(".drawer-close");
  const setDrawer = (open) => {
    if (!drawer || !scrim) return;
    drawer.classList.toggle("is-open", open);
    scrim.classList.toggle("is-open", open);
    drawer.setAttribute("aria-hidden", String(!open));
    document.body.style.overflow = open ? "hidden" : "";
  };
  if (openBtn) openBtn.addEventListener("click", () => setDrawer(true));
  if (closeBtn) closeBtn.addEventListener("click", () => setDrawer(false));
  if (scrim) scrim.addEventListener("click", () => setDrawer(false));
  if (drawer) drawer.querySelectorAll("a").forEach((a) => a.addEventListener("click", () => setDrawer(false)));

  // Clean original photo hero slideshow (3 real unwatermarked shikaraboat.com photos)
  const slides = Array.from(document.querySelectorAll(".hero-slide"));
  const dots = Array.from(document.querySelectorAll(".hero-dot"));
  if (slides.length > 1) {
    let cur = 0;
    const go = (i) => {
      cur = (i + slides.length) % slides.length;
      slides.forEach((s, idx) => s.classList.toggle("is-active", idx === cur));
      dots.forEach((d, idx) => d.classList.toggle("is-active", idx === cur));
    };
    dots.forEach((d, idx) => d.addEventListener("click", () => go(idx)));
    setInterval(() => go(cur + 1), 6500);
  }

  // Route & Rate Tabs
  const tabs = Array.from(document.querySelectorAll(".route-tab"));
  const panels = Array.from(document.querySelectorAll(".route-panel"));
  function activateTab(id) {
    tabs.forEach((t) => t.setAttribute("aria-selected", String(t.getAttribute("data-tab") === id)));
    panels.forEach((p) => p.classList.toggle("is-active", p.getAttribute("data-panel") === id));
  }
  tabs.forEach((t) => t.addEventListener("click", () => activateTab(t.getAttribute("data-tab"))));

  // Photo Lightbox
  const lb = document.querySelector(".lightbox");
  const lbImg = lb ? lb.querySelector("img") : null;
  const lbCap = lb ? lb.querySelector(".lightbox-cap") : null;
  const lbClose = lb ? lb.querySelector(".lightbox-close") : null;
  const closeLb = () => {
    if (!lb) return;
    lb.classList.remove("is-open");
    document.body.style.overflow = "";
  };
  document.querySelectorAll("[data-photo]").forEach((el) => {
    el.addEventListener("click", () => {
      if (!lb || !lbImg || !lbCap) return;
      lbImg.src = el.getAttribute("data-photo") || "";
      lbImg.alt = el.getAttribute("data-cap") || "";
      lbCap.textContent = el.getAttribute("data-cap") || "";
      lb.classList.add("is-open");
      document.body.style.overflow = "hidden";
    });
  });
  if (lbClose) lbClose.addEventListener("click", closeLb);
  if (lb) lb.addEventListener("click", (e) => { if (e.target === lb) closeLb(); });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") { setDrawer(false); closeLb(); }
  });

  // Live Booking Estimate & WhatsApp Dispatch
  const form = document.querySelector("#booking-form");
  if (form) {
    const pkg = form.querySelector('[name="package"]');
    const drone = form.querySelector('[name="drone"]');
    const date = form.querySelector('[name="date"]');
    const totalEl = form.querySelector(".total-strip strong");
    const msgEl = form.querySelector(".form-msg");

    if (date) date.min = new Date().toISOString().split("T")[0];
    const q = new URLSearchParams(window.location.search).get("pkg");
    if (q && pkg && pkg.querySelector(`option[value="${q}"]`)) pkg.value = q;

    const updateTotal = () => {
      if (!pkg || !totalEl) return;
      const base = Number(pkg.options[pkg.selectedIndex].getAttribute("data-price") || 0);
      const extra = drone && drone.checked ? 500 : 0;
      totalEl.textContent = `₹${(base + extra).toLocaleString("en-IN")}`;
    };
    if (pkg) pkg.addEventListener("change", updateTotal);
    if (drone) drone.addEventListener("change", updateTotal);
    updateTotal();

    document.querySelectorAll("[data-pick-pkg]").forEach((btn) => {
      btn.addEventListener("click", (e) => {
        const val = btn.getAttribute("data-pick-pkg");
        if (pkg && val) {
          e.preventDefault();
          pkg.value = val;
          updateTotal();
          form.scrollIntoView({ behavior: "smooth", block: "start" });
        }
      });
    });

    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const d = new FormData(form);
      const pkgText = pkg ? pkg.options[pkg.selectedIndex].text : "";
      const hasDrone = drone && drone.checked;
      const base = pkg ? Number(pkg.options[pkg.selectedIndex].getAttribute("data-price") || 0) : 0;
      const total = base + (hasDrone ? 500 : 0);
      const lines = [
        "Hi Haneef (Fantastic Boat Cruise, Alleppey),",
        "I'd like to check availability for a private Shikara ride:",
        `• Route: ${pkgText}`,
        hasDrone ? "• Add-on: 10-min boating + 2-min drone status video (+₹500)" : "",
        `• Estimated Fare: ₹${total.toLocaleString("en-IN")}`,
        d.get("date") ? `• Date: ${d.get("date")}` : "",
        d.get("slot") ? `• Time: ${d.get("slot")}` : "",
        d.get("guests") ? `• Guests: ${d.get("guests")}` : "",
        d.get("name") ? `• Name: ${d.get("name")}` : "",
        d.get("phone") ? `• Phone: ${d.get("phone")}` : "",
        d.get("notes") ? `• Notes: ${d.get("notes")}` : "",
        "Please confirm slot availability."
      ].filter(Boolean);
      const url = `https://wa.me/${WA}?text=${encodeURIComponent(lines.join("\n"))}`;
      if (msgEl) {
        msgEl.innerHTML = `${form.getAttribute("data-ok") || "Opening WhatsApp..."} <a href="${url}" target="_blank" rel="noopener" style="font-weight:700;text-decoration:underline;margin-inline-start:6px;">WhatsApp ↗</a>`;
        msgEl.classList.add("is-open");
      }
      window.open(url, "_blank", "noopener");
    });
  }
})();
