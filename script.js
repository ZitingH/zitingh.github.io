// Copy-email button (Home page)
(function () {
  var btn = document.getElementById("copy-email");
  if (btn) {
    btn.addEventListener("click", function () {
      var done = function () { btn.textContent = "Copied"; setTimeout(function () { btn.textContent = "Copy email"; }, 1600); };
      var fallback = function () {
        var r = document.createRange(); r.selectNodeContents(document.getElementById("email-text"));
        var s = window.getSelection(); s.removeAllRanges(); s.addRange(r);
      };
      try { navigator.clipboard.writeText("zhuang51@jhu.edu").then(done, fallback); } catch (e) { fallback(); }
    });
  }

  // On the Home page, underline Home / Research / Education for the section in view
  if (document.body.getAttribute("data-page") !== "home") return;
  var links = Array.prototype.slice.call(document.querySelectorAll(".topnav nav a[data-sec]"));
  var ids = ["home", "research", "education"];
  function onScroll() {
    var y = window.scrollY + 90, current = "home";
    ids.forEach(function (id) { var el = document.getElementById(id); if (el && el.offsetTop <= y) current = id; });
    links.forEach(function (a) {
      var on = a.getAttribute("data-sec") === current;
      a.classList.toggle("on", on);
      if (on) a.setAttribute("aria-current", "page"); else a.removeAttribute("aria-current");
    });
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();
})();
