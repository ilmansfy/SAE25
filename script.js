function setLanguage(lang) {
  localStorage.setItem("language", lang);

  const elements = document.querySelectorAll("[data-fr][data-en]");

  elements.forEach(element => {
    element.textContent = element.getAttribute(`data-${lang}`);
  });

  document.documentElement.lang = lang;
}

function filterProjects(category, clickedButton) {
  const cards = document.querySelectorAll(".project-card");
  const buttons = document.querySelectorAll(".filter-btn");

  buttons.forEach(button => {
    button.classList.remove("active");
  });

  clickedButton.classList.add("active");

  cards.forEach(card => {
    const cardCategory = card.getAttribute("data-category");

    if (category === "all" || cardCategory === category) {
      card.style.display = "block";
    } else {
      card.style.display = "none";
    }
  });
}

document.addEventListener("DOMContentLoaded", () => {
  const savedLanguage = localStorage.getItem("language") || "fr";
  setLanguage(savedLanguage);
});