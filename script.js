const languageButton = document.getElementById("language-btn");

function setLanguage(lang) {
  document.documentElement.lang = lang;

  document.querySelectorAll("[data-es][data-en]").forEach(element => {
    element.textContent = element.getAttribute(`data-${lang}`);
  });

  languageButton.textContent = lang === "es" ? "EN" : "ES";

  try {
    localStorage.setItem("lang", lang);
  } catch (e) {
  }
}

languageButton.addEventListener("click", () => {
  setLanguage(document.documentElement.lang === "es" ? "en" : "es");
});

let savedLanguage = "es";
try {
  savedLanguage = localStorage.getItem("lang") || "es";
} catch (e) {}

if (savedLanguage === "en") setLanguage("en");
