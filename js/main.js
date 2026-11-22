/* ============================================================
   lpnetpy — interações
   Vanilla JS, sem dependências.
   ============================================================ */
(function () {
  "use strict";

  const prefersReducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches;

  /* ----------------------------------------------------------
     1. Reveals de scroll (Intersection Observer)
     ---------------------------------------------------------- */
  const reveals = document.querySelectorAll(".reveal");

  if (prefersReducedMotion || !("IntersectionObserver" in window)) {
    reveals.forEach((el) => el.classList.add("is-visible"));
  } else {
    const revealObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target); // anima uma vez só
          }
        });
      },
      { threshold: 0, rootMargin: "100000px 0px -8% 0px" } // margem no topo: o que ficou para cima conta como visto
    );
    reveals.forEach((el) => revealObserver.observe(el));
  }

  /* ----------------------------------------------------------
     2. Header ganha fundo ao rolar
     ---------------------------------------------------------- */
  const header = document.querySelector(".site-header");

  const onScroll = () => {
    header.classList.toggle("is-scrolled", window.scrollY > 24);
  };
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });

  /* ----------------------------------------------------------
     3. Menu mobile
     ---------------------------------------------------------- */
  const toggle = document.querySelector(".nav__toggle");
  const menu = document.getElementById("menu-principal");

  const closeMenu = () => {
    menu.classList.remove("is-open");
    toggle.setAttribute("aria-expanded", "false");
    toggle.setAttribute("aria-label", "Abrir menu");
  };

  toggle.addEventListener("click", () => {
    const isOpen = menu.classList.toggle("is-open");
    toggle.setAttribute("aria-expanded", String(isOpen));
    toggle.setAttribute("aria-label", isOpen ? "Fechar menu" : "Abrir menu");
  });

  // Fecha ao clicar em um link ou apertar Escape
  menu.addEventListener("click", (e) => {
    if (e.target.closest("a")) closeMenu();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && menu.classList.contains("is-open")) {
      closeMenu();
      toggle.focus();
    }
  });

  /* ----------------------------------------------------------
     4. Link ativo na navegação conforme a seção visível
     ---------------------------------------------------------- */
  const sections = document.querySelectorAll("main section[id]");
  const navLinks = document.querySelectorAll(".nav__link");

  if ("IntersectionObserver" in window) {
    const sectionObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          navLinks.forEach((link) => {
            link.classList.toggle(
              "is-active",
              link.getAttribute("href") === "#" + entry.target.id
            );
          });
        });
      },
      { rootMargin: "-40% 0px -55% 0px" }
    );
    sections.forEach((section) => sectionObserver.observe(section));
  }

  /* ----------------------------------------------------------
     5. Ano atual no rodapé
     ---------------------------------------------------------- */
  const ano = document.getElementById("ano");
  if (ano) ano.textContent = String(new Date().getFullYear());

  /* ----------------------------------------------------------
     6. Detalhes dos projetos: abre pelo card, pelo link e ao imprimir
     ---------------------------------------------------------- */
  const openProject = (hash) => {
    const target = hash.length > 1 ? document.getElementById(hash.slice(1)) : null;
    if (target && target.matches(".project-details")) target.open = true;
    return target;
  };
  document.querySelectorAll(".project-card").forEach((card) => {
    card.addEventListener("click", () => openProject(card.getAttribute("href")));
  });
  window.addEventListener("hashchange", () => openProject(location.hash));
  openProject(location.hash);

  let openedForPrint = [];
  window.addEventListener("beforeprint", () => {
    openedForPrint = Array.from(document.querySelectorAll(".project-details:not([open])"));
    openedForPrint.forEach((el) => { el.open = true; });
  });
  window.addEventListener("afterprint", () => {
    openedForPrint.forEach((el) => { el.open = false; });
  });

  window.siteReady = true; // lido pelo fallback no <head>
})();
