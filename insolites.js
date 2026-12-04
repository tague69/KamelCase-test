const boutons = document.querySelectorAll("[data-filtre]");
const vitrines = document.querySelectorAll(".vitrine");
const resultat = document.querySelector("#resultat");

boutons.forEach((bouton) => {
  bouton.addEventListener("click", () => {
    const filtre = bouton.dataset.filtre;
    boutons.forEach((b) => b.setAttribute("aria-pressed", String(b === bouton)));
    let total = 0;
    vitrines.forEach((vitrine) => {
      vitrine.hidden = filtre !== "tout" && vitrine.dataset.categorie !== filtre;
      if (!vitrine.hidden) total++;
    });
    resultat.textContent = `${total} objets exposés`;
  });
});
