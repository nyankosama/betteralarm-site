(function () {
  "use strict";

  // Backward-compatible redirect for legacy ?lang= URLs (e.g. /?lang=zh-Hans -> /zh-hans/)
  // Uses zero cookies and zero localStorage.
  function redirectLegacyLangQuery() {
    try {
      var params = new URLSearchParams(window.location.search);
      var raw = params.get("lang");
      if (!raw) return;
      var lower = raw.trim().toLowerCase();
      var prefix = null;
      if (lower === "zh" || lower === "zh-cn" || lower === "zh-sg" || lower === "zh-hans") {
        prefix = "zh-hans";
      } else if (lower === "zh-tw" || lower === "zh-hk" || lower === "zh-mo" || lower === "zh-hant") {
        prefix = "zh-hant";
      } else if (lower.indexOf("ja") === 0) {
        prefix = "ja";
      } else if (lower.indexOf("ko") === 0) {
        prefix = "ko";
      }
      if (!prefix) return;
      var page = document.body.getAttribute("data-page") || "home";
      var root = document.body.getAttribute("data-site-root") || "./";
      var sub = page === "home" ? "" : page + "/";
      window.location.replace(root + prefix + "/" + sub);
    } catch (_) {
      // Ignore in restricted environments
    }
  }

  function getEffectiveTheme() {
    var explicit = document.documentElement.getAttribute("data-theme");
    if (explicit === "dark" || explicit === "light") return explicit;
    return window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
  }

  function updateThemeIcon() {
    var btn = document.querySelector("[data-theme-toggle]");
    if (!btn) return;
    var isDark = getEffectiveTheme() === "dark";
    btn.innerHTML = isDark
      ? '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"/></svg>'
      : '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>';
  }

  function init() {
    redirectLegacyLangQuery();
    updateThemeIcon();

    var themeBtn = document.querySelector("[data-theme-toggle]");
    if (themeBtn) {
      themeBtn.addEventListener("click", function () {
        var next = getEffectiveTheme() === "dark" ? "light" : "dark";
        document.documentElement.setAttribute("data-theme", next);
        updateThemeIcon();
      });
    }

    if (window.matchMedia) {
      var mq = window.matchMedia("(prefers-color-scheme: dark)");
      if (mq.addEventListener) {
        mq.addEventListener("change", updateThemeIcon);
      }
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
