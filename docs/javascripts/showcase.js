(function () {
  function initShowcase() {
    var tabs = Array.prototype.slice.call(document.querySelectorAll(".dh-tab[role='tab']"));
    if (tabs.length) {
      function activate(tab, updateHash) {
        tabs.forEach(function (t) {
          var active = t === tab;
          t.setAttribute("aria-selected", active ? "true" : "false");
          t.setAttribute("tabindex", active ? "0" : "-1");
          var panelId = t.getAttribute("aria-controls");
          var panel = panelId ? document.getElementById(panelId) : null;
          if (panel) panel.hidden = !active;
        });
        if (updateHash) {
          var slug = tab.getAttribute("data-tab");
          if (slug && history.replaceState) {
            history.replaceState(null, "", "#" + slug);
          }
        }
      }

      tabs.forEach(function (tab, idx) {
        tab.addEventListener("click", function () {
          activate(tab, true);
        });
        tab.addEventListener("keydown", function (e) {
          if (e.key === "ArrowRight") {
            e.preventDefault();
            var next = tabs[(idx + 1) % tabs.length];
            next.focus();
            activate(next, true);
          } else if (e.key === "ArrowLeft") {
            e.preventDefault();
            var prev = tabs[(idx - 1 + tabs.length) % tabs.length];
            prev.focus();
            activate(prev, true);
          } else if (e.key === "Home") {
            e.preventDefault();
            tabs[0].focus();
            activate(tabs[0], true);
          } else if (e.key === "End") {
            e.preventDefault();
            tabs[tabs.length - 1].focus();
            activate(tabs[tabs.length - 1], true);
          }
        });
      });

      var hash = (window.location.hash || "").replace(/^#/, "");
      if (hash) {
        var match = tabs.find(function (t) {
          return t.getAttribute("data-tab") === hash;
        });
        if (match) activate(match, false);
      }
    }

    var copyBtns = Array.prototype.slice.call(document.querySelectorAll(".dh-copy-btn[data-copy]"));
    copyBtns.forEach(function (btn) {
      btn.addEventListener("click", function () {
        var targetId = btn.getAttribute("data-copy");
        var el = targetId ? document.getElementById(targetId) : null;
        var text = el ? el.textContent : "";
        if (!text || !navigator.clipboard) return;
        navigator.clipboard.writeText(text.trim()).then(function () {
          var orig = btn.textContent;
          btn.textContent = "Copied ✓";
          setTimeout(function () {
            btn.textContent = orig;
          }, 1600);
        }).catch(function () {});
      });
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initShowcase);
  } else {
    initShowcase();
  }
})();
