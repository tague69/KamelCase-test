const statusElement = document.querySelector("#etat-chargement");
const roomsElement = document.querySelector("#salles");
const filePickerPanel = document.querySelector("#selection-json");
const fileInput = document.querySelector("#fichier-json");

function addTextElement(parent, tagName, className, text) {
  const element = document.createElement(tagName);
  if (className) {
    element.className = className;
  }
  element.textContent = text;
  parent.append(element);
  return element;
}

function renderWork(work) {
  const article = document.createElement("article");
  article.className = "oeuvre";
  addTextElement(article, "p", "annee", String(work.year));
  addTextElement(article, "h3", "", work.title);
  addTextElement(article, "p", "", work.text);
  addTextElement(article, "p", "anecdote", `Le saviez-vous ? ${work.anecdote}`);
  return article;
}

function renderRoom(room, works) {
  const section = document.createElement("section");
  section.className = "salle";
  addTextElement(section, "h2", "", room.name);
  addTextElement(section, "p", "intro-salle", room.intro);

  const worksList = document.createElement("div");
  worksList.className = "oeuvres";
  works.filter((work) => work.room === room.id).forEach((work) => {
    worksList.append(renderWork(work));
  });
  section.append(worksList);
  return section;
}

function displayData(data) {
  if (
    !data ||
    typeof data !== "object" ||
    !Array.isArray(data.rooms) ||
    !Array.isArray(data.works) ||
    !data.rooms.every((room) =>
      room &&
      typeof room.id === "string" &&
      typeof room.name === "string" &&
      typeof room.intro === "string"
    ) ||
    !data.works.every((work) =>
      work &&
      typeof work.room === "string" &&
      typeof work.year === "number" &&
      typeof work.title === "string" &&
      typeof work.text === "string" &&
      typeof work.anecdote === "string"
    )
  ) {
    throw new Error("Le format de data.json ne correspond pas aux visites attendues.");
  }

  roomsElement.replaceChildren(
    ...data.rooms.map((room) => renderRoom(room, data.works))
  );
  filePickerPanel.hidden = true;
  statusElement.setAttribute("role", "status");
  statusElement.textContent = "Les visites guidées sont chargées.";
}

function showLoadError(message, error) {
  console.error(message, error);
  statusElement.setAttribute("role", "alert");
  statusElement.textContent = message;
  filePickerPanel.hidden = false;
}

async function loadVisits() {
  try {
    const response = await fetch("./data.json");
    if (!response.ok) {
      throw new Error(`Échec du chargement de data.json (${response.status}).`);
    }

    displayData(await response.json());
  } catch (error) {
    showLoadError(
      "Le chargement automatique a échoué. Choisis data.json ci-dessous ou ouvre le site avec Live Server.",
      error
    );
  }
}

fileInput.addEventListener("change", async () => {
  const file = fileInput.files[0];
  if (!file) {
    return;
  }

  try {
    displayData(JSON.parse(await file.text()));
  } catch (error) {
    showLoadError("Le fichier choisi est invalide ou ne contient pas les données attendues.", error);
  }
});

loadVisits();
