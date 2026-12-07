// Seentown: shared page behaviour (header, menu, clock, contact links)
(function () {
  // Set this once the mailbox exists, e.g. "hello@seentown.com".
  // While it is empty, contact buttons go to the contact section on the home page.
  var CONTACT_EMAIL = "";

  var onHome = location.pathname === "/" || location.pathname === "/index.html";
  document.querySelectorAll("[data-contact]").forEach(function (a) {
    if (CONTACT_EMAIL) a.href = "mailto:" + CONTACT_EMAIL + "?subject=" + encodeURIComponent("Free site check") + "&body=" + encodeURIComponent("My website (or business name): ");
    else if (!onHome) a.href = "/#contact";
  });
  var mail = document.querySelector("[data-mail]");
  if (mail && CONTACT_EMAIL) { mail.textContent = CONTACT_EMAIL; mail.hidden = false; }

  document.querySelectorAll("[data-year]").forEach(function (e) { e.textContent = new Date().getFullYear(); });

  // Sydney time in the header
  var clocks = document.querySelectorAll("[data-clock]");
  if (clocks.length) {
    var fmt = new Intl.DateTimeFormat("en-AU", { timeZone: "Australia/Sydney", hour: "numeric", minute: "2-digit" });
    var tick = function () { var s = fmt.format(new Date()); clocks.forEach(function (c) { c.textContent = s; }); };
    tick(); setInterval(tick, 20000);
  }

  // header turns solid once you scroll past the top
  var top = document.getElementById("top");
  if (top && !top.classList.contains("always")) {
    var solid = function () { top.classList.toggle("solid", scrollY > 8); };
    addEventListener("scroll", solid, { passive: true }); solid();
  }

  // menu on small screens
  var drawer = document.getElementById("drawer"), open = document.querySelector("[data-menu]");
  if (drawer && open) {
    var close = function () { drawer.classList.remove("open"); open.setAttribute("aria-expanded", "false"); document.body.style.overflow = ""; };
    open.addEventListener("click", function () { drawer.classList.add("open"); open.setAttribute("aria-expanded", "true"); document.body.style.overflow = "hidden"; var f = drawer.querySelector("a,button"); f && f.focus(); });
    drawer.querySelector("[data-close]").addEventListener("click", function () { close(); open.focus(); });
    drawer.querySelectorAll("a").forEach(function (a) { a.addEventListener("click", close); });
    addEventListener("keydown", function (e) { if (e.key === "Escape" && drawer.classList.contains("open")) { close(); open.focus(); } });
  }
})();
