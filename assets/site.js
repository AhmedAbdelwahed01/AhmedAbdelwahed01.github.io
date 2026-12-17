/* Portfolio scripts: lazy-playing videos, media toggles and privacy-friendly analytics. */
(function () {
  // ---------- Analytics ----------
  // Cloudflare Web Analytics: cookie-free visit counts (visitors, countries, pages, referrers).
  var CF_TOKEN = "e961c392bb4249128e3bc4e91c0b26d2";
  if (CF_TOKEN) {
    var s = document.createElement("script");
    s.defer = true;
    s.src = "https://static.cloudflareinsights.com/beacon.min.js";
    s.setAttribute("data-cf-beacon", JSON.stringify({ token: CF_TOKEN }));
    document.head.appendChild(s);
  }

  // ---------- Videos: play only while visible ----------
  var vids = document.querySelectorAll("video[data-autoplay]");
  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        var v = en.target;
        if (en.isIntersecting) {
          if (v.preload === "none") v.preload = "auto";
          var p = v.play(); if (p && p.catch) p.catch(function () {});
        } else {
          v.pause();
        }
      });
    }, { threshold: 0.25 });
    vids.forEach(function (v) { io.observe(v); });
  } else {
    vids.forEach(function (v) { v.preload = "auto"; v.play(); });
  }

  // ---------- Media toggles (e.g. gameplay / design tool) ----------
  document.querySelectorAll("[data-toggle]").forEach(function (group) {
    var target = document.getElementById(group.getAttribute("data-toggle"));
    group.querySelectorAll("button").forEach(function (b) {
      b.addEventListener("click", function () {
        group.querySelectorAll("button").forEach(function (x) { x.setAttribute("aria-pressed", "false"); });
        b.setAttribute("aria-pressed", "true");
        target.poster = b.getAttribute("data-poster");
        target.src = b.getAttribute("data-src");
        target.load();
        var p = target.play(); if (p && p.catch) p.catch(function () {});
      });
    });
  });

  // ---------- Print button (Experience page) ----------
  var pr = document.getElementById("print");
  if (pr) pr.addEventListener("click", function () { window.print(); });
})();
