/* ==========================================================================
   KiKiT — Kind in Kracht Integratieve Therapie
   main.js — mobiel menu, sticky header, subtiele animaties en formulier
   ========================================================================== */

(function () {
  "use strict";

  var html = document.documentElement;
  html.classList.add("js-ready");

  /* ------------------------------------------------------------------
     Mobiel menu (hamburger)
     ------------------------------------------------------------------ */
  var navToggle = document.querySelector("[data-nav-toggle]");
  var siteNav = document.querySelector("[data-site-nav]");
  var navOverlay = document.querySelector("[data-nav-overlay]");

  function openNav() {
    siteNav.classList.add("is-open");
    navOverlay.classList.add("is-visible");
    navToggle.setAttribute("aria-expanded", "true");
    document.body.style.overflow = "hidden";
  }

  function closeNav() {
    siteNav.classList.remove("is-open");
    navOverlay.classList.remove("is-visible");
    navToggle.setAttribute("aria-expanded", "false");
    document.body.style.overflow = "";
  }

  if (navToggle && siteNav && navOverlay) {
    navToggle.addEventListener("click", function () {
      var expanded = navToggle.getAttribute("aria-expanded") === "true";
      if (expanded) {
        closeNav();
      } else {
        openNav();
      }
    });

    navOverlay.addEventListener("click", closeNav);

    siteNav.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", closeNav);
    });

    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape" && navToggle.getAttribute("aria-expanded") === "true") {
        closeNav();
        navToggle.focus();
      }
    });
  }

  /* ------------------------------------------------------------------
     Header krijgt een achtergrond zodra er gescrold wordt
     ------------------------------------------------------------------ */
  var siteHeader = document.querySelector("[data-site-header]");

  function updateHeaderState() {
    if (!siteHeader) {
      return;
    }
    if (window.scrollY > 12) {
      siteHeader.classList.add("is-scrolled");
    } else {
      siteHeader.classList.remove("is-scrolled");
    }
  }

  updateHeaderState();
  window.addEventListener("scroll", updateHeaderState, { passive: true });

  /* ------------------------------------------------------------------
     Markeer de huidige pagina in de navigatie
     ------------------------------------------------------------------ */
  var currentPath = window.location.pathname.split("/").pop() || "index.html";

  document.querySelectorAll("[data-site-nav] a[href]").forEach(function (link) {
    var linkPath = link.getAttribute("href").split("/").pop();
    if (linkPath === currentPath) {
      link.setAttribute("aria-current", "page");
    }
  });

  /* ------------------------------------------------------------------
     Subtiele "in beeld komen" animatie voor secties
     ------------------------------------------------------------------ */
  var revealItems = document.querySelectorAll(".reveal");

  if ("IntersectionObserver" in window && revealItems.length) {
    var revealObserver = new IntersectionObserver(
      function (entries, observer) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15, rootMargin: "0px 0px -60px 0px" }
    );

    revealItems.forEach(function (item) {
      revealObserver.observe(item);
    });
  } else {
    revealItems.forEach(function (item) {
      item.classList.add("is-visible");
    });
  }

  /* ------------------------------------------------------------------
     Contactformulier
     Statische placeholder afhandeling: opent de mailclient van de
     bezoeker met de ingevulde gegevens. Vervang dit gerust later door
     een koppeling met een echte formulierverwerker.
     ------------------------------------------------------------------ */
  var contactForm = document.querySelector("[data-contact-form]");

  if (contactForm) {
    var statusBox = contactForm.querySelector("[data-form-status]");

    contactForm.addEventListener("submit", function (event) {
      event.preventDefault();

      var name = contactForm.querySelector("#naam");
      var email = contactForm.querySelector("#email");
      var message = contactForm.querySelector("#bericht");

      if (!name.value.trim() || !email.value.trim() || !message.value.trim()) {
        showStatus("Vul alstublieft uw naam, emailadres en bericht in.", false);
        return;
      }

      var subject = "Aanvraag via de website van " + name.value.trim();
      var body =
        "Naam: " + name.value.trim() + "\n" +
        "Emailadres: " + email.value.trim() + "\n\n" +
        message.value.trim();

      var mailtoLink =
        "mailto:anita@kik-it-kindertherapie.nl" +
        "?subject=" + encodeURIComponent(subject) +
        "&body=" + encodeURIComponent(body);

      window.location.href = mailtoLink;

      showStatus(
        "Uw emailprogramma wordt geopend met uw bericht klaar om te versturen. Liever direct bellen? Dat kan ook op 0299 647643.",
        true
      );
      contactForm.reset();
    });

    function showStatus(text, success) {
      if (!statusBox) {
        return;
      }
      statusBox.textContent = text;
      statusBox.classList.add("is-visible");
      statusBox.style.backgroundColor = success ? "" : "#F4C9A8";
      statusBox.style.color = success ? "" : "#C7622A";
    }
  }
})();
