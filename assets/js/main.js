/* KIKAMA TRADING LIMITED — shared behaviour */
(function () {
  "use strict";
  var WHATSAPP = "254725279833";
  var EMAIL = "kikamatradinglimited@gmail.com";

  // Mobile nav
  var toggle = document.querySelector(".nav-toggle");
  var nav = document.querySelector(".nav");
  if (toggle && nav) {
    toggle.addEventListener("click", function () {
      var open = nav.classList.toggle("is-open");
      toggle.setAttribute("aria-expanded", open);
    });
    nav.querySelectorAll("a").forEach(function (a) {
      a.addEventListener("click", function () { nav.classList.remove("is-open"); });
    });
  }

  // Hero "commercial" reel
  document.querySelectorAll(".reel").forEach(function (reel) {
    var slides = reel.querySelectorAll(".reel-slide");
    var dotsBox = reel.querySelector(".reel-dots");
    var caption = reel.querySelector(".reel-caption");
    if (!slides.length) return;
    var i = 0, timer;
    var dots = [];
    slides.forEach(function (s, n) {
      if (!dotsBox) return;
      var b = document.createElement("button");
      b.setAttribute("aria-label", "Show slide " + (n + 1));
      b.addEventListener("click", function () { go(n); });
      dotsBox.appendChild(b);
      dots.push(b);
    });
    function go(n) {
      slides[i].classList.remove("is-on");
      if (dots[i]) dots[i].classList.remove("is-on");
      i = (n + slides.length) % slides.length;
      slides[i].classList.add("is-on");
      if (dots[i]) { void dots[i].offsetWidth; dots[i].classList.add("is-on"); }
      if (caption) caption.textContent = slides[i].getAttribute("data-caption") || "";
      clearTimeout(timer);
      timer = setTimeout(function () { go(i + 1); }, 6000);
    }
    go(0);
  });

  // Gateway door slideshows
  document.querySelectorAll(".door-bg").forEach(function (box, k) {
    var imgs = box.querySelectorAll("img");
    if (imgs.length < 2) { if (imgs[0]) imgs[0].classList.add("is-on"); return; }
    var i = 0;
    imgs[0].classList.add("is-on");
    setTimeout(function () {
      setInterval(function () {
        imgs[i].classList.remove("is-on");
        i = (i + 1) % imgs.length;
        imgs[i].classList.add("is-on");
      }, 5000);
    }, k * 2500);
  });

  // Tabs
  document.querySelectorAll("[data-tabs]").forEach(function (box) {
    var btns = box.querySelectorAll(".tabs button");
    var panels = box.querySelectorAll(".panel");
    btns.forEach(function (b) {
      b.addEventListener("click", function () {
        btns.forEach(function (x) { x.classList.remove("is-on"); x.setAttribute("aria-selected", "false"); });
        panels.forEach(function (p) { p.classList.remove("is-on"); });
        b.classList.add("is-on");
        b.setAttribute("aria-selected", "true");
        var t = box.querySelector("#" + b.getAttribute("data-target"));
        if (t) t.classList.add("is-on");
      });
    });
  });

  // Lightbox for any figure inside .gallery or .thumbs
  var figs = Array.prototype.slice.call(document.querySelectorAll(".gallery figure, .thumbs figure"));
  if (figs.length) {
    var lb = document.createElement("div");
    lb.className = "lightbox";
    lb.innerHTML = '<button class="lb-close" aria-label="Close">×</button><button class="lb-prev" aria-label="Previous">‹</button><img alt=""><p></p><button class="lb-next" aria-label="Next">›</button>';
    document.body.appendChild(lb);
    var lbImg = lb.querySelector("img"), lbTxt = lb.querySelector("p"), cur = 0;
    function show(n) {
      cur = (n + figs.length) % figs.length;
      var img = figs[cur].querySelector("img"), cap = figs[cur].querySelector("figcaption");
      lbImg.src = img.src;
      lbImg.alt = img.alt;
      lbTxt.textContent = cap ? cap.textContent : img.alt;
      lb.classList.add("is-on");
    }
    figs.forEach(function (f, n) { f.addEventListener("click", function () { show(n); }); });
    lb.querySelector(".lb-close").onclick = function () { lb.classList.remove("is-on"); };
    lb.querySelector(".lb-prev").onclick = function (e) { e.stopPropagation(); show(cur - 1); };
    lb.querySelector(".lb-next").onclick = function (e) { e.stopPropagation(); show(cur + 1); };
    lb.addEventListener("click", function (e) { if (e.target === lb) lb.classList.remove("is-on"); });
    document.addEventListener("keydown", function (e) {
      if (!lb.classList.contains("is-on")) return;
      if (e.key === "Escape") lb.classList.remove("is-on");
      if (e.key === "ArrowLeft") show(cur - 1);
      if (e.key === "ArrowRight") show(cur + 1);
    });
  }

  // Reveal on scroll
  var els = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add("is-in"); io.unobserve(e.target); } });
    }, { threshold: .12 });
    els.forEach(function (el) { io.observe(el); });
  } else {
    els.forEach(function (el) { el.classList.add("is-in"); });
  }

  // Enquiry forms: build the message, send by WhatsApp or email
  document.querySelectorAll("form.quote").forEach(function (form) {
    function message() {
      var lines = [form.getAttribute("data-subject") || "Enquiry"];
      form.querySelectorAll("input, select, textarea").forEach(function (f) {
        if (f.value && f.name) lines.push(f.name + ": " + f.value);
      });
      return lines.join("\n");
    }
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      if (!form.reportValidity()) return;
      window.open("https://wa.me/" + WHATSAPP + "?text=" + encodeURIComponent(message()), "_blank", "noopener");
    });
    var mail = form.querySelector("[data-email]");
    if (mail) mail.addEventListener("click", function () {
      if (!form.reportValidity()) return;
      location.href = "mailto:" + EMAIL + "?subject=" + encodeURIComponent(form.getAttribute("data-subject") || "Enquiry") + "&body=" + encodeURIComponent(message());
    });
  });

  // "Hire a ..." links pre-select the machine in the hire form
  document.querySelectorAll("[data-hire]").forEach(function (a) {
    a.addEventListener("click", function () {
      var sel = document.querySelector('form.quote select[name="Machine"]');
      if (sel) sel.value = a.getAttribute("data-hire");
    });
  });

  // Year
  document.querySelectorAll("[data-year]").forEach(function (y) { y.textContent = new Date().getFullYear(); });
})();
