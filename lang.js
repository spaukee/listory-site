// Picks English or Ukrainian (from the visitor's choice or browser language)
// and shows the matching .en / .uk blocks.
(function () {
  var KEY = "listory-lang";
  var root = document.documentElement;

  function saved() {
    try {
      var v = localStorage.getItem(KEY);
      if (v === "en" || v === "uk") return v;
    } catch (e) {}
    return null;
  }

  function detect() {
    var langs = navigator.languages || [navigator.language || "en"];
    for (var i = 0; i < langs.length; i++) {
      if (String(langs[i]).toLowerCase().indexOf("uk") === 0) return "uk";
    }
    return "en";
  }

  function apply(lang) {
    root.setAttribute("data-lang", lang);
    root.setAttribute("lang", lang);
    var buttons = document.querySelectorAll("[data-set-lang]");
    for (var i = 0; i < buttons.length; i++) {
      buttons[i].setAttribute("aria-pressed", buttons[i].getAttribute("data-set-lang") === lang ? "true" : "false");
    }
    var title = document.querySelector('meta[name="title-' + lang + '"]');
    if (title) document.title = title.getAttribute("content");
  }

  var lang = saved() || detect();
  apply(lang);

  document.addEventListener("DOMContentLoaded", function () { apply(lang); });

  document.addEventListener("click", function (e) {
    var btn = e.target.closest ? e.target.closest("[data-set-lang]") : null;
    if (!btn) return;
    lang = btn.getAttribute("data-set-lang");
    try { localStorage.setItem(KEY, lang); } catch (err) {}
    apply(lang);
  });
})();
