const quotes = [
  "Composed training. Confident progress.",
  "Transforming Lives Through Health And Strength.",
  "Strength, cardio, mobility, and recovery.",
  "Quietly confident coaching in Arubari."
];

const motivationText = document.querySelector("#motivation-text");
let quoteIndex = 0;

if (motivationText) {
  window.setInterval(() => {
    quoteIndex = (quoteIndex + 1) % quotes.length;
    motivationText.classList.add("fade-out");

    window.setTimeout(() => {
      motivationText.textContent = quotes[quoteIndex];
      motivationText.classList.remove("fade-out");
    }, 180);
  }, 3200);
}

const revealElements = document.querySelectorAll(".reveal");

if ("IntersectionObserver" in window && revealElements.length > 0) {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.16 }
  );

  revealElements.forEach((element) => observer.observe(element));
} else {
  revealElements.forEach((element) => element.classList.add("is-visible"));
}

const siteHeader = document.querySelector("#site-header");
const navToggle = document.querySelector("#nav-toggle");
const mobileNav = document.querySelector("#mobile-nav");
const mobileNavClose = document.querySelector("#mobile-nav-close");
const mobileNavLinks = document.querySelectorAll(".mobile-nav-links a");

const closeMobileNav = () => {
  if (!mobileNav || !navToggle) {
    return;
  }

  mobileNav.classList.remove("is-open");
  mobileNav.setAttribute("aria-hidden", "true");
  navToggle.setAttribute("aria-expanded", "false");
  document.body.style.overflow = "";
};

if (navToggle && mobileNav && mobileNavClose) {
  navToggle.addEventListener("click", () => {
    mobileNav.classList.add("is-open");
    mobileNav.setAttribute("aria-hidden", "false");
    navToggle.setAttribute("aria-expanded", "true");
    document.body.style.overflow = "hidden";
  });

  mobileNavClose.addEventListener("click", closeMobileNav);
  mobileNavLinks.forEach((link) => link.addEventListener("click", closeMobileNav));

  mobileNav.addEventListener("click", (event) => {
    if (event.target === mobileNav) {
      closeMobileNav();
    }
  });

  window.addEventListener("resize", () => {
    if (window.innerWidth >= 768) {
      closeMobileNav();
    }
  });
}

if (siteHeader) {
  const updateHeaderState = () => {
    siteHeader.classList.toggle("is-scrolled", window.scrollY > 18);
  };

  updateHeaderState();
  window.addEventListener("scroll", updateHeaderState, { passive: true });
}
