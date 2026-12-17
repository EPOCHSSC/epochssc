const menuToggle = document.querySelector(".menu-toggle");
const mainNav = document.querySelector(".main-nav");

if (menuToggle && mainNav) {
  menuToggle.addEventListener("click", () => {
    const isOpen = mainNav.classList.toggle("open");
    menuToggle.setAttribute("aria-expanded", String(isOpen));
    menuToggle.setAttribute("aria-label", isOpen ? "Close navigation" : "Open navigation");
    menuToggle.textContent = isOpen ? "✕" : "☰";
  });

  mainNav.querySelectorAll("a").forEach(link => {
    link.addEventListener("click", () => {
      mainNav.classList.remove("open");
      menuToggle.setAttribute("aria-expanded", "false");
      menuToggle.textContent = "☰";
    });
  });
}

document.querySelectorAll(".quiz-option").forEach(option => {
  option.addEventListener("click", () => {
    const options = document.querySelectorAll(".quiz-option");
    options.forEach(item => {
      item.disabled = true;
      if (item.dataset.answer === "true") item.classList.add("correct");
    });

    const feedback = document.querySelector(".quiz-feedback");
    if (option.dataset.answer === "true") {
      feedback.textContent = "Correct! 25% = 1/4, so the number is 40 × 4 = 160.";
    } else {
      option.classList.add("incorrect");
      feedback.textContent = "Not quite. Correct answer: 160. Since 25% is one-fourth, 40 × 4 = 160.";
    }
  });
});

const year = document.querySelector("#year");
if (year) year.textContent = new Date().getFullYear();
