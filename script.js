const header = document.querySelector(".header");
const burger = document.querySelector(".header__burger");
const nav = document.querySelector(".header__nav");
const navLinks = document.querySelectorAll('.header__nav a[href^="#"]');
const revealElements = document.querySelectorAll(".reveal");

function closeMenu() {
  if (!burger || !nav) return;
  burger.setAttribute("aria-expanded", "false");
  nav.classList.remove("is-open");
}

if (burger && nav) {
  burger.addEventListener("click", () => {
    const isOpen = burger.getAttribute("aria-expanded") === "true";
    burger.setAttribute("aria-expanded", String(!isOpen));
    nav.classList.toggle("is-open", !isOpen);
  });
}

navLinks.forEach((link) => {
  link.addEventListener("click", closeMenu);
});

document.addEventListener("click", (event) => {
  if (!nav || !burger) return;
  const clickedInside = nav.contains(event.target) || burger.contains(event.target);
  if (!clickedInside) closeMenu();
});

window.addEventListener("scroll", () => {
  const active = window.scrollY > 14;
  header.classList.toggle("is-sticky", active);
});

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add("is-visible");
      observer.unobserve(entry.target);
    });
  },
  {
    threshold: 0.14,
    rootMargin: "0px 0px -20px 0px",
  }
);

revealElements.forEach((element) => observer.observe(element));
