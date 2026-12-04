function creerElement(balise, classe, texte) {
  const element = document.createElement(balise);
  element.className = classe;
  if (texte) element.textContent = texte;
  return element;
}

function creerBoutonDiapo(classe, texte, nom, action) {
  const bouton = creerElement("button", classe, texte);
  bouton.type = "button";
  if (nom) bouton.setAttribute("aria-label", nom);
  bouton.addEventListener("click", action);
  return bouton;
}

function enDiapos(conteneur) {
  if (conteneur.dataset.diapos) return;
  const cartes = [...conteneur.children];
  if (cartes.length < 2) return;
  conteneur.dataset.diapos = "oui";

  let courant = 0;
  const points = cartes.map((carte, i) =>
    creerBoutonDiapo("point", "", `Œuvre ${i + 1} sur ${cartes.length}`, () => montrer(i)));

  function montrer(n) {
    courant = (n + cartes.length) % cartes.length;
    cartes.forEach((carte, i) => (carte.hidden = i !== courant));
    points.forEach((point, i) => point.setAttribute("aria-current", String(i === courant)));
  }

  const commandes = creerElement("div", "commandes");
  commandes.append(
    creerBoutonDiapo("fleche", "←", "Œuvre précédente", () => montrer(courant - 1)),
    ...points,
    creerBoutonDiapo("fleche", "→", "Œuvre suivante", () => montrer(courant + 1))
  );
  conteneur.after(commandes);
  montrer(0);
}

// Salles thématiques (index.html)
const salleMusee = document.querySelector("#main");
if (salleMusee) {
  const preparer = () => {
    const oeuvres = salleMusee.querySelector(".oeuvres");
    if (!oeuvres) return;
    enDiapos(oeuvres);
    if (salleMusee.querySelector(".salle-suivante")) return;
    const liens = [...document.querySelectorAll("#nav a")];
    const ici = liens.findIndex((lien) => lien.hasAttribute("aria-current"));
    const suivante = liens[(ici + 1) % liens.length];
    if (!suivante) return;
    const paragraphe = creerElement("p", "salle-suivante");
    const lien = creerElement("a", "", `Salle suivante : ${suivante.textContent.trim()} →`);
    lien.href = suivante.getAttribute("href");
    paragraphe.append(lien);
    salleMusee.append(paragraphe);
  };
  new MutationObserver(preparer).observe(salleMusee, { childList: true });
  preparer();
}

// Visites guidées (visites.html) : une salle à la fois
const grille = document.querySelector("#salles");
if (grille) {
  const preparer = () => {
    document.querySelector(".onglets-salles")?.remove();
    const salles = [...grille.querySelectorAll(".salle")];
    if (!salles.length) return;
    const onglets = creerElement("div", "onglets-salles");
    onglets.setAttribute("role", "group");
    onglets.setAttribute("aria-label", "Choisir une salle");
    const montrer = (n) => {
      salles.forEach((salle, i) => (salle.hidden = i !== n));
      [...onglets.children].forEach((b, i) => b.setAttribute("aria-pressed", String(i === n)));
    };
    salles.forEach((salle, i) => {
      onglets.append(creerBoutonDiapo("onglet", salle.querySelector("h2").textContent.trim(), "", () => montrer(i)));
      const oeuvres = salle.querySelector(".oeuvres");
      if (oeuvres) enDiapos(oeuvres);
    });
    grille.before(onglets);
    montrer(0);
    document.querySelector("#etat-chargement").classList.add("discret");
  };
  new MutationObserver(preparer).observe(grille, { childList: true });
  preparer();
}
