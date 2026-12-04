let enPause = false;

const barre = document.createElement("div");
barre.className = "barre-memoire";
const compteur = document.createElement("p");
const boutonPause = creerBouton("Mettre en pause l'effacement", () => {
  enPause = !enPause;
  boutonPause.textContent = enPause
    ? "Reprendre l'effacement"
    : "Mettre en pause l'effacement";
});
barre.append(compteur, boutonPause);
document.querySelector("header").append(barre);

const fenetre = document.createElement("dialog");
fenetre.className = "question";
document.body.append(fenetre);

function creerBouton(texte, action) {
  const bouton = document.createElement("button");
  bouton.type = "button";
  bouton.textContent = texte;
  bouton.addEventListener("click", action);
  return bouton;
}

function majCompteur() {
  const valeurs = Object.values(memoire);
  let total = 0;
  for (const valeur of valeurs) total += valeur;
  const moyenne = valeurs.length ? Math.round(total / valeurs.length) : 100;
  compteur.textContent = `Souvenirs restants : ${moyenne} %`;
}

const effacerDeBase = effacer;
effacer = function () {
  if (enPause) return;
  effacerDeBase();
  majCompteur();
};

function questionDeSecours(oeuvre) {
  const place = Math.floor(Math.random() * 3);
  return {
    question: `De quelle année date « ${oeuvre.title} » ?`,
    choix: [0, 1, 2].map((i) => String(oeuvre.year + (i - place) * 3)),
    reponse: place,
  };
}

function poserQuestion(id) {
  const oeuvre = DATA.works.find((w) => w.id === id);
  const q = oeuvre.question ? oeuvre : questionDeSecours(oeuvre);

  const enonce = document.createElement("p");
  enonce.textContent = q.question;
  const message = document.createElement("p");
  message.setAttribute("role", "status");
  fenetre.replaceChildren(enonce);

  q.choix.forEach((texte, i) => {
    fenetre.append(creerBouton(texte, () => {
      if (i !== q.reponse) {
        message.textContent = "Raté, essaie encore !";
        return;
      }
      memoire[id] = 100;
      majFloutage();
      majCompteur();
      fenetre.close();
    }));
  });

  fenetre.append(message, creerBouton("Fermer", () => fenetre.close()));
  fenetre.showModal();
}

document.addEventListener("click", (event) => {
  const bouton = event.target.closest("[data-restaurer]");
  if (!bouton) return;
  event.stopPropagation();
  poserQuestion(bouton.dataset.restaurer);
}, true);

window.addEventListener("hashchange", () => setTimeout(() => {
  majFloutage();
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  main.animate(
    [{ opacity: 0, transform: "translateY(12px)" }, { opacity: 1, transform: "none" }],
    { duration: 400, easing: "ease" }
  );
}));
majCompteur();
