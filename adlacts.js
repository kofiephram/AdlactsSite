document.addEventListener("DOMContentLoaded", () => {
  const faqSearch = document.querySelector("#faq-search");
  if (faqSearch) {
    faqSearch.addEventListener("input", () => {
      const query = faqSearch.value.trim().toLowerCase();
      document.querySelectorAll(".adlacts-faq").forEach((faq) => {
        faq.hidden = query !== "" && !faq.textContent.toLowerCase().includes(query);
      });
    });
  }

  const backToTop = document.createElement("button");
  backToTop.className = "back-to-top";
  backToTop.type = "button";
  backToTop.setAttribute("aria-label", "Back to top");
  backToTop.innerHTML = "&#8593;";
  backToTop.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
  document.body.appendChild(backToTop);

  const updateBackToTop = () => {
    backToTop.classList.toggle("visible", window.scrollY > 500);
  };
  window.addEventListener("scroll", updateBackToTop, { passive: true });
  updateBackToTop();

  const revealTargets = document.querySelectorAll(
    ".gallery, .adlacts-card, .adlacts-help-card, .adlacts-faq, .adlacts-highlight"
  );

  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );

    revealTargets.forEach((target) => {
      target.classList.add("reveal");
      observer.observe(target);
    });
  }
});
