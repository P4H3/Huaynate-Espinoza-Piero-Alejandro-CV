
const languageButton = document.getElementById("language-btn");

let currentLanguage = "es";

function changeLanguage() {
  currentLanguage = currentLanguage === "es" ? "en" : "es";

  document.documentElement.lang = currentLanguage;

  document.querySelectorAll("[data-es][data-en]").forEach(element => {
    element.textContent = element.getAttribute(
      `data-${currentLanguage}`
    );
  });

  languageButton.textContent =
    currentLanguage === "es" ? "EN" : "ES";
}

languageButton.addEventListener("click", changeLanguage);

console.log("Portfolio successfully loaded!");
