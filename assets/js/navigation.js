(() => {
  const nav = document.getElementById("navbar");
  const toggle = nav.querySelector(".navbar-toggler");
  const menu = document.getElementById("navbarNav");
  const language = document.getElementById("language-toggle");
  const sectionLinks = Array.from(menu.querySelectorAll('a[href^="#"]')).filter((a) => document.getElementById(a.hash.slice(1)));
  const sections = sectionLinks.map((a) => document.getElementById(a.hash.slice(1)));
  let current = -1;

  function setMenu(open) {
    toggle.setAttribute("aria-expanded", String(open));
    toggle.classList.toggle("collapsed", !open);
    menu.classList.toggle("show", open);
  }

  toggle.addEventListener("click", () => {
    const open = !menu.classList.contains("show");
    setMenu(open);
    if (open) menu.querySelector("a")?.focus({ preventScroll: true });
  });
  menu.addEventListener("focusout", (event) => {
    if (event.relatedTarget && !menu.contains(event.relatedTarget) && event.relatedTarget !== toggle) setMenu(false);
  });
  document.addEventListener("click", (event) => {
    if (!toggle.contains(event.target) && !event.target.closest(".dropdown-toggle")) setMenu(false);
  });
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && menu.classList.contains("show")) {
      setMenu(false);
      toggle.focus();
    }
  });

  function updateNavigation() {
    nav.classList.toggle("compact", window.scrollY > 30);
    if (!sections.length) return;
    const atEnd = window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 1;
    let active = sections.length - 1;
    while (!atEnd && active >= 0 && sections[active].getBoundingClientRect().top >= window.innerHeight * 0.34) active--;
    if (active === current) return;
    sectionLinks[current]?.removeAttribute("aria-current");
    sectionLinks[active]?.setAttribute("aria-current", "location");
    current = active;
  }

  language?.addEventListener("click", () => {
    const html = document.documentElement;
    html.lang = html.lang === "en" ? "zh-Hans" : "en";
    try {
      sessionStorage.setItem("site-language", html.lang);
    } catch {
      // Switching the current page still works without browser storage.
    }
    updateNavigation();
  });
  window.addEventListener("scroll", updateNavigation, { passive: true });
  window.addEventListener("resize", updateNavigation);
  updateNavigation();
})();
