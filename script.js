// Portfolio – Ingénieur Grâce : JavaScript simple (sans bibliothèque)
document.addEventListener("DOMContentLoaded", function () {

  // 1. Écran de bienvenue : affiché ~4 s puis fondu vers la page
  var welcome = document.getElementById("welcome");
  setTimeout(function () { welcome.classList.add("leave"); }, 4200);
  setTimeout(function () { welcome.remove(); }, 5200);

  // 2. Photos de profil : alternance automatique toutes les 5 secondes
  var photos = document.querySelectorAll("#photoFrame img");
  var current = 0;
  var DELAY = 5000; // modifiable (en millisecondes)
  var timer = setInterval(function () {
    photos[current].classList.remove("active");
    current = (current + 1) % photos.length;
    photos[current].classList.add("active");
  }, DELAY);
  window.addEventListener("pagehide", function () { clearInterval(timer); });

  // 3. Navigation : fond au défilement + menu hamburger
  var nav = document.getElementById("nav");
  var burger = document.getElementById("burger");
  var menu = document.getElementById("menu");
  var toTop = document.getElementById("toTop");

  function onScroll() {
    nav.classList.toggle("scrolled", window.scrollY > 30);
    toTop.classList.toggle("show", window.scrollY > 500);
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  function setMenu(open) {
    menu.classList.toggle("open", open);
    burger.setAttribute("aria-expanded", open);
    burger.textContent = open ? "✕" : "☰";
    nav.classList.toggle("scrolled", open || window.scrollY > 30);
  }
  burger.addEventListener("click", function () { setMenu(!menu.classList.contains("open")); });
  menu.addEventListener("click", function (e) { if (e.target.tagName === "A") setMenu(false); });

  // 4. Bouton « remonter en haut »
  toTop.addEventListener("click", function () { window.scrollTo({ top: 0, behavior: "smooth" }); });

  // 5. Animations au défilement
  var items = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) { entry.target.classList.add("visible"); observer.unobserve(entry.target); }
      });
    }, { threshold: 0.15 });
    items.forEach(function (el) { observer.observe(el); });
  } else {
    items.forEach(function (el) { el.classList.add("visible"); });
  }

  // 6. Formulaire de contact : validation
  var form = document.getElementById("contactForm");
  var status = document.getElementById("formStatus");
  var EMAIL = "lilombegrace5@gmail.com";

  function showError(id, message) {
    document.getElementById(id + "-err").textContent = message;
    document.getElementById(id).parentElement.classList.toggle("invalid", message !== "");
  }

  form.addEventListener("submit", function (e) {
    e.preventDefault();
    var nom = form.nom.value.trim();
    var email = form.email.value.trim();
    var sujet = form.sujet.value.trim();
    var message = form.message.value.trim();
    var ok = true;

    var checks = [
      ["nom", nom.length < 2, "Entrez votre nom (2 caractères minimum)."],
      ["email", !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email), "Entrez une adresse e-mail valide."],
      ["sujet", sujet.length < 3, "Entrez un sujet (3 caractères minimum)."],
      ["message", message.length < 10, "Votre message doit contenir au moins 10 caractères."]
    ];
    checks.forEach(function (c) {
      showError(c[0], c[1] ? c[2] : "");
      if (c[1]) ok = false;
    });
    if (!ok) { status.textContent = "Veuillez corriger les champs signalés."; return; }

    // Aucun serveur d'envoi : on ouvre l'application e-mail avec le message pré-rempli
    var body = message + "\n\nDe : " + nom + " (" + email + ")";
    window.location.href = "mailto:" + EMAIL + "?subject=" + encodeURIComponent(sujet) + "&body=" + encodeURIComponent(body);
    status.textContent = "Votre application e-mail s’est ouverte avec le message prêt à envoyer.";
    form.reset();
  });
});
