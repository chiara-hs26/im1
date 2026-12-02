/* =========================================================
   B777 · CREW NOTES  –  script.js
   ========================================================= */
/* ---------- 1. Hell/Dunkel sofort setzen (bevor die Seite erscheint) ---------- */
if (localStorage.getItem("theme") === "dark") {
    document.documentElement.setAttribute("data-theme", "dark");
}

document.addEventListener("DOMContentLoaded", function () {
    /* ---------- 2. Light/Dark-Button ---------- */
    document.querySelectorAll(".theme-toggle").forEach(function (knopf) {
        knopf.addEventListener("click", function () {
            var html = document.documentElement;
            if (html.getAttribute("data-theme") === "dark") {
                html.removeAttribute("data-theme");
                localStorage.setItem("theme", "light");
            } else {
                html.setAttribute("data-theme", "dark");
                localStorage.setItem("theme", "dark");
            }
        });
    });

    /* ---------- 3. Mobile-Menü (☰ und ✕) ---------- */
    var menu = document.querySelector(".mobile-menu");
    var menuAuf = document.querySelector(".menu-btn");
    var menuZu = document.querySelector(".mobile-menu__close");
    if (menu && menuAuf && menuZu) {
        menuAuf.addEventListener("click", function () { menu.classList.add("open"); });
        menuZu.addEventListener("click", function () { menu.classList.remove("open"); });
    }

});
