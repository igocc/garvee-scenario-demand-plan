(function () {
  "use strict";

  // Highlight the chapter currently in view in the sidebar table of contents.
  var links = Array.prototype.slice.call(document.querySelectorAll(".toc a[href^='#']"));
  var sections = links
    .map(function (a) { return document.getElementById(a.getAttribute("href").slice(1)); })
    .filter(Boolean);

  function setCurrent(id) {
    links.forEach(function (a) {
      if (a.getAttribute("href") === "#" + id) a.setAttribute("aria-current", "true");
      else a.removeAttribute("aria-current");
    });
  }

  if ("IntersectionObserver" in window && sections.length) {
    var visible = {};
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) { visible[e.target.id] = e.isIntersecting; });
      for (var i = 0; i < sections.length; i++) {
        if (visible[sections[i].id]) { setCurrent(sections[i].id); break; }
      }
    }, { rootMargin: "-10% 0px -70% 0px" });
    sections.forEach(function (s) { observer.observe(s); });
  }

  // Close the mobile table of contents after choosing a chapter.
  var mobileToc = document.querySelector(".mobile-toc");
  if (mobileToc) {
    mobileToc.addEventListener("click", function (e) {
      if (e.target.closest("a")) mobileToc.removeAttribute("open");
    });
  }

  // Filter optional tools by the gap they address. All cards stay visible without JS.
  var filter = document.querySelector(".tool-filter");
  var status = document.querySelector(".tool-status");
  var cards = Array.prototype.slice.call(document.querySelectorAll(".tool-catalog .card"));
  if (filter && cards.length) {
    filter.hidden = false;
    var buttons = Array.prototype.slice.call(filter.querySelectorAll("button"));
    filter.addEventListener("click", function (e) {
      var btn = e.target.closest("button");
      if (!btn) return;
      var gap = btn.getAttribute("data-gap");
      buttons.forEach(function (b) { b.setAttribute("aria-pressed", b === btn ? "true" : "false"); });
      var shown = 0;
      cards.forEach(function (card) {
        var match = gap === "all" || (card.getAttribute("data-gaps") || "").split(" ").indexOf(gap) !== -1;
        card.hidden = !match;
        if (match) shown++;
      });
      if (status) {
        status.textContent = gap === "all"
          ? "显示全部 " + shown + " 组工具"
          : "缺口“" + btn.textContent + "”：显示 " + shown + " 组工具";
      }
    });
  }

  var printBtn = document.querySelector("[data-print]");
  if (printBtn && window.print) {
    printBtn.hidden = false;
    printBtn.addEventListener("click", function () { window.print(); });
  }
})();
