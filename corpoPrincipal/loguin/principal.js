// principal.js

window.addEventListener("load", () => {
  const companyName = document.querySelector(".company-name");

  // Reinicia a animação ao carregar a página
  companyName.style.animationPlayState = "running";

  // (Opcional) Se quiser que a animação possa ser repetida em refresh:
  companyName.classList.remove("animated");
  void companyName.offsetWidth; // força reflow
  companyName.classList.add("animated");
});

