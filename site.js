// Language (EN / UA) and theme (light / dark) for listory.ink.
// Both follow the visitor's system until they choose, then remember the choice.
(function () {
  var root = document.documentElement;
  var LANG_KEY = "listory-lang";
  var THEME_KEY = "listory-theme";

  function load(key, allowed) {
    try {
      var v = localStorage.getItem(key);
      if (allowed.indexOf(v) !== -1) return v;
    } catch (e) {}
    return null;
  }
  function save(key, value) {
    try { localStorage.setItem(key, value); } catch (e) {}
  }

  // ---- Language
  function detectLang() {
    var langs = navigator.languages || [navigator.language || "en"];
    for (var i = 0; i < langs.length; i++) {
      if (String(langs[i]).toLowerCase().indexOf("uk") === 0) return "uk";
    }
    return "en";
  }
  // ?lang=uk or ?lang=en in the link (the app opens pages in its own language) wins for this visit.
  function langFromURL() {
    var match = /[?&]lang=(en|uk)(&|$)/.exec(window.location.search);
    return match ? match[1] : null;
  }
  var lang = langFromURL() || load(LANG_KEY, ["en", "uk"]) || detectLang();

  function applyLang() {
    root.setAttribute("data-lang", lang);
    root.setAttribute("lang", lang);
    var buttons = document.querySelectorAll("[data-set-lang]");
    for (var i = 0; i < buttons.length; i++) {
      buttons[i].setAttribute("aria-pressed", buttons[i].getAttribute("data-set-lang") === lang ? "true" : "false");
    }
    var title = document.querySelector('meta[name="title-' + lang + '"]');
    if (title) document.title = title.getAttribute("content");
  }

  // ---- Theme
  var theme = load(THEME_KEY, ["light", "dark"]); // null = follow the system
  function systemDark() {
    return !!(window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches);
  }
  function applyTheme() {
    if (theme) root.setAttribute("data-theme", theme);
    else root.removeAttribute("data-theme");
    var dark = theme ? theme === "dark" : systemDark();
    var label = dark
      ? (lang === "uk" ? "Світла тема" : "Light theme")
      : (lang === "uk" ? "Темна тема" : "Dark theme");
    var toggles = document.querySelectorAll("[data-toggle-theme]");
    for (var i = 0; i < toggles.length; i++) {
      toggles[i].setAttribute("aria-label", label);
      toggles[i].setAttribute("title", label);
    }
  }

  function applyAll() { applyLang(); applyTheme(); }
  applyAll(); // before first paint, so there's no flash
  document.addEventListener("DOMContentLoaded", applyAll);

  document.addEventListener("click", function (e) {
    var target = e.target.closest ? e.target : e.target.parentElement;
    var langBtn = target.closest("[data-set-lang]");
    if (langBtn) {
      lang = langBtn.getAttribute("data-set-lang");
      save(LANG_KEY, lang);
      applyAll();
      return;
    }
    if (target.closest("[data-toggle-theme]")) {
      var dark = theme ? theme === "dark" : systemDark();
      theme = dark ? "light" : "dark";
      save(THEME_KEY, theme);
      applyTheme();
    }
  });
})();
