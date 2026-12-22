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
    /* ---------- 4. Overlay (dunkler Hintergrund hinter Fenstern) ---------- */
    var overlay = document.querySelector(".overlay");

    function allesSchliessen() {
        document.querySelectorAll(".popup.offen, .geschichte.offen").forEach(function (el) {
            el.classList.remove("offen");
        });
        document.querySelectorAll(".hotspot.aktiv").forEach(function (el) {
            el.classList.remove("aktiv");
        });
        if (overlay) overlay.classList.remove("offen");
    }

    if (overlay) overlay.addEventListener("click", allesSchliessen);
    document.querySelectorAll(".schliessen").forEach(function (knopf) {
        knopf.addEventListener("click", allesSchliessen);
    });
    /* ---------- 5. Geschichte-Fenster (Technik-Seite) ---------- */
    var geschichteKnopf = document.querySelector("[data-geschichte]");
    var geschichte = document.querySelector(".geschichte");
    if (geschichteKnopf && geschichte) {
        geschichteKnopf.addEventListener("click", function (e) {
            e.preventDefault();
            geschichte.classList.add("offen");
            overlay.classList.add("offen");
        });
    }
        /* ---------- 6. Rote Punkte am Flugzeug (Technik-Seite) ---------- */
        var flugzeug = document.querySelector(".flugzeug");
        var istMobile = function () { return window.innerWidth <= 700; };

        function popupZeigen(punkt) {
            var popup = document.getElementById(punkt.dataset.popup);
            if (!popup) return;

            // andere Popups zu
            document.querySelectorAll(".popup.offen").forEach(function (p) { p.classList.remove("offen"); });
            document.querySelectorAll(".hotspot.aktiv").forEach(function (h) { h.classList.remove("aktiv"); });

            punkt.classList.add("aktiv");
            popup.classList.add("offen");

            if (istMobile()) {
                overlay.classList.add("offen"); // auf dem Handy in der Mitte
                return;
            }

            // Desktop: Popup neben den Punkt setzen
            var breite = flugzeug.offsetWidth;
            var hoehe = flugzeug.offsetHeight;
            var x = punkt.offsetLeft;
            var y = punkt.offsetTop;
            var links = x < breite / 2 ? x + 40 : x - popup.offsetWidth - 20;
            var oben = y - 60;
            if (oben + popup.offsetHeight > hoehe) oben = hoehe - popup.offsetHeight;
            if (oben < 0) oben = 0;
            popup.style.left = links + "px";
            popup.style.top = oben + "px";
        }

        document.querySelectorAll(".hotspot").forEach(function (punkt) {
            // Maus darüber (Desktop)
            punkt.addEventListener("mouseenter", function () {
                if (!istMobile()) popupZeigen(punkt);
            });
            // Klicken / Antippen (Handy + Desktop)
            punkt.addEventListener("click", function () { popupZeigen(punkt); });
        });

        // Desktop: Popup schliesst, wenn die Maus das Flugzeug verlässt
        if (flugzeug) {
            flugzeug.addEventListener("mouseleave", function () {
                if (!istMobile()) allesSchliessen();
            });
        }
    // Klick ausserhalb: Popup schliesst
    document.addEventListener("click", function (e) {
        // Klick im Popup, auf einen roten Punkt oder im Geschichte-Fenster: nichts tun
        if (e.target.closest(".popup, .hotspot, .geschichte")) return;

        // Ist ein Popup offen? Dann schliessen
        if (document.querySelector(".popup.offen")) allesSchliessen();
    });
});
