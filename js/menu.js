// Mobile menu: the hamburger icon opens the link list, the X closes it.
(function () {
  const nav = document.querySelector(".site-nav");
  if (!nav) return;

  const toggle = nav.querySelector(".site-nav__toggle");
  const links = nav.querySelectorAll(".site-nav__link");
  const desktop = window.matchMedia("(min-width: 768px)");

  function setOpen(open) {
    nav.classList.toggle("is-open", open);
    toggle.setAttribute("aria-expanded", String(open));
  }

  toggle.addEventListener("click", function () {
    setOpen(!nav.classList.contains("is-open"));
  });

  // Close when a link is chosen
  links.forEach(function (link) {
    link.addEventListener("click", function () {
      setOpen(false);
    });
  });

  // Close with Escape and return focus to the button
  document.addEventListener("keydown", function (event) {
    if (event.key === "Escape" && nav.classList.contains("is-open")) {
      setOpen(false);
      toggle.focus();
    }
  });

  // Reset when the window grows to desktop size
  desktop.addEventListener("change", function (event) {
    if (event.matches) setOpen(false);
  });
})();
