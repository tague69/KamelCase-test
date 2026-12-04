// 1. Suite de touches pour activer le thème synthwave
const secretCode = [
  "ArrowUp",
  "ArrowUp",
  "ArrowDown",
  "ArrowDown",
  "ArrowLeft",
  "ArrowRight",
  "ArrowLeft",
  "ArrowRight",
  "b",
  "a"
];
let userInput = [];
const themeQueryParameter = "vice-city";
const returnToBaseButton = document.querySelector("#mode-base");
const fontSizeInput = document.querySelector("#font-size");
const fontSizeOutput = document.querySelector("#font-size-value");
const dyslexiaFontInput = document.querySelector("#dyslexia-font");
const highContrastInput = document.querySelector("#high-contrast");
const urlParameters = new URLSearchParams(window.location.search);
const requestedFontSize = Number(urlParameters.get("font-size"));

if (
  fontSizeInput &&
  Number.isInteger(requestedFontSize) &&
  requestedFontSize >= 80 &&
  requestedFontSize <= 180 &&
  (requestedFontSize - 80) % 10 === 0
) {
  fontSizeInput.value = String(requestedFontSize);
}
if (dyslexiaFontInput) {
  dyslexiaFontInput.checked = urlParameters.get("dyslexia-font") === "on";
}
if (highContrastInput) {
  highContrastInput.checked = urlParameters.get("high-contrast") === "on";
}

document.body.classList.toggle(
  "secret-mode",
  urlParameters.get(themeQueryParameter) === "on"
);
if (returnToBaseButton) {
  returnToBaseButton.hidden = !document.body.classList.contains("secret-mode");
}

function setBooleanParameter(url, name, isEnabled) {
  if (isEnabled) {
    url.searchParams.set(name, "on");
  } else {
    url.searchParams.delete(name);
  }
}

function applyPreferencesToUrl(url) {
  setBooleanParameter(
    url,
    themeQueryParameter,
    document.body.classList.contains("secret-mode")
  );
  setBooleanParameter(url, "dyslexia-font", dyslexiaFontInput?.checked);
  setBooleanParameter(url, "high-contrast", highContrastInput?.checked);

  const fontSize = Number(fontSizeInput?.value || 100);
  if (fontSize === 100) {
    url.searchParams.delete("font-size");
  } else {
    url.searchParams.set("font-size", String(fontSize));
  }
}

function synchronizeSitePreferences() {
  const currentUrl = new URL(window.location.href);
  applyPreferencesToUrl(currentUrl);
  window.history.replaceState(window.history.state, "", currentUrl.href);

  document.querySelectorAll("a[href]").forEach((link) => {
    const destination = new URL(link.href, window.location.href);
    if (
      destination.protocol !== window.location.protocol ||
      destination.host !== window.location.host
    ) {
      return;
    }

    applyPreferencesToUrl(destination);
    link.href = destination.href;
  });
}

function applyAccessibilityPreferences() {
  const fontSize = Number(fontSizeInput?.value || 100);
  document.documentElement.style.setProperty("--font-scale", `${fontSize}%`);
  if (fontSizeOutput) {
    fontSizeOutput.textContent = `${fontSize}%`;
  }
  document.body.classList.toggle("dyslexia-font", dyslexiaFontInput?.checked || false);
  document.body.classList.toggle("high-contrast", highContrastInput?.checked || false);
  synchronizeSitePreferences();
}

function setSecretMode(isActive) {
  document.body.classList.toggle("secret-mode", isActive);
  if (returnToBaseButton) {
    returnToBaseButton.hidden = !isActive;
  }
  synchronizeSitePreferences();
}

applyAccessibilityPreferences();

fontSizeInput?.addEventListener("input", applyAccessibilityPreferences);
dyslexiaFontInput?.addEventListener("change", applyAccessibilityPreferences);
highContrastInput?.addEventListener("change", applyAccessibilityPreferences);
returnToBaseButton?.addEventListener("click", () => setSecretMode(false));

document.addEventListener("keydown", (event) => {
  const target = event.target;
  if (
    target instanceof HTMLElement &&
    (target.isContentEditable || ["INPUT", "TEXTAREA", "SELECT"].includes(target.tagName))
  ) {
    return;
  }

  const key = event.key.length === 1 ? event.key.toLowerCase() : event.key;
  userInput.push(key);

  userInput = userInput.slice(-secretCode.length);

  if (userInput.join("") === secretCode.join("")) {
    activerModeSecret();
    userInput = [];
  }
});

function activerModeSecret() {
  setSecretMode(!document.body.classList.contains("secret-mode"));
}

// 2. Récupération des éléments du DOM
const titreExpo = document.getElementById("titre-exposition");
const descExpo = document.getElementById("description-exposition");
const etatChargement = document.getElementById("etat-chargement");
const blocSelectionJson = document.getElementById("selection-json");
const inputJson = document.getElementById("input-json");
const grilleSalles = document.getElementById("salles-grid");

// 3. Fonction principale d'affichage des données
function afficherExposition(donnees) {
  etatChargement.hidden = true;
  blocSelectionJson.hidden = true;
  grilleSalles.innerHTML = "";

  if (donnees.titre) titreExpo.textContent = donnees.titre;
  if (donnees.description) descExpo.textContent = donnees.description;

  if (!donnees.salles || donnees.salles.length === 0) {
    etatChargement.textContent = "Aucune salle disponible pour cette exposition.";
    etatChargement.hidden = false;
    return;
  }

  donnees.salles.forEach((salle) => {
    const articleSalle = document.createElement("section");
    articleSalle.className = "salle";

    const titreSalle = document.createElement("h2");
    titreSalle.textContent = salle.titre;
    articleSalle.appendChild(titreSalle);

    if (salle.intro) {
      const introSalle = document.createElement("p");
      introSalle.className = "intro-salle";
      introSalle.textContent = salle.intro;
      articleSalle.appendChild(introSalle);
    }

    const conteneurOeuvres = document.createElement("div");
    conteneurOeuvres.className = "oeuvres";

    (salle.oeuvres || []).forEach((oeuvre) => {
      const carteOeuvre = document.createElement("article");
      carteOeuvre.className = "oeuvre";

      if (oeuvre.annee) {
        const annee = document.createElement("p");
        annee.className = "annee";
        annee.textContent = oeuvre.annee;
        carteOeuvre.appendChild(annee);
      }

      const titreOeuvre = document.createElement("h3");
      titreOeuvre.textContent = oeuvre.titre;
      carteOeuvre.appendChild(titreOeuvre);

      if (oeuvre.description) {
        const desc = document.createElement("p");
        desc.textContent = oeuvre.description;
        carteOeuvre.appendChild(desc);
      }

      if (oeuvre.anecdote) {
        const anecdote = document.createElement("p");
        anecdote.className = "anecdote";
        anecdote.textContent = oeuvre.anecdote;
        carteOeuvre.appendChild(anecdote);
      }

      conteneurOeuvres.appendChild(carteOeuvre);
    });

    articleSalle.appendChild(conteneurOeuvres);
    grilleSalles.appendChild(articleSalle);
  });
}

// 4. Chargement automatique du fichier JSON
async function chargerDonnees() {
  try {
    const reponse = await fetch("vice-city.json");
    if (!reponse.ok) throw new Error("Erreur HTTP");
    const donnees = await reponse.json();
    afficherExposition(donnees);
  } catch (erreur) {
    // Active le sélecteur manuel prévu dans affichage.css si ouvert sans serveur local
    etatChargement.textContent = "En attente de sélection du fichier JSON.";
    blocSelectionJson.hidden = false;
  }
}

// 5. Gestion de l'import manuel via <input type="file">
if (titreExpo && descExpo && etatChargement && blocSelectionJson && inputJson && grilleSalles) {
  inputJson.addEventListener("change", (event) => {
    const fichier = event.target.files[0];
    if (!fichier) return;

    const lecteur = new FileReader();
    lecteur.onload = (e) => {
      try {
        const donnees = JSON.parse(e.target.result);
        afficherExposition(donnees);
      } catch (err) {
        etatChargement.textContent = "Le fichier sélectionné n'est pas un JSON valide.";
        etatChargement.hidden = false;
      }
    };
    lecteur.readAsText(fichier);
  });

  // Lancement au chargement du contenu exposition
  chargerDonnees();
}
