// Project #1 — the display: it reads and writes the page. Checked in the browser, not by the tests.
// The two import lines are already written: they bring the data and the functions of logic.js
// (modules are explained in week 10). Open the page with Live Preview, never with a double click.
//import { MUSEUMS } from "./data/musees-bretagne.js";
import {
  museumLabel,
  searchMuseums,
  findMuseum,
  resultSummary,
  filterByDepartment,
} from "./logic.js";

async function getData() {
  const url =
    "https://tabular-api.data.gouv.fr/api/resources/5ccd6238-4fb0-4b2c-b14a-581909489320/data/?Region__exact=Bretagne&page_size=200";

  try {
    const response = await fetch(url);

    const result = await response.json();
    return result;
  } catch (error) {
    const errorMessage = document.querySelector("#erreur-recherche");
    errorMessage.textContent = `${error.name} : ${error.message}`;
  }
}

const museumData = await getData();
const MUSEUMS = museumData.data;

const summary = document.querySelector("#resume");
const list = document.querySelector("#liste");
const input = document.querySelector("#champ-recherche");
const error = document.querySelector("#erreur-recherche");
const search = document.querySelector("#recherche");
const selection = document.querySelector("#filtre-departement");

function initiateList(loadedList) {
  list.textContent = "";
  for (const museum of loadedList) {
    const item = document.createElement("li");
    const name = document.createElement("p");
    const button = document.createElement("button");

    item.classList.add("museum");
    button.id = museum.Identifiant;
    button.classList.add("info-button");
    button.type = "button";
    name.textContent = museumLabel(museum);

    list.append(item);
    item.append(name);
    item.append(button);
    console.log(item);
  }

  // T1 : le compteur, le nombre affiche sur le total
  summary.textContent = resultSummary(
    loadedList.length,
    filterByDepartment(MUSEUMS, selection.value).length,
  );
}

initiateList(MUSEUMS);

search.addEventListener("submit", (search) => {
  search.preventDefault();
  const filtered = searchMuseums(
    filterByDepartment(MUSEUMS, selection.value),
    input.value,
  );
  initiateList(filtered);
});

let currentMuseum = "";
const info = document.createElement("section");

list.addEventListener("click", (object) => {
  if (object.target.type === "button") {
    info.textContent = "";

    const postalCode = document.createElement("p");
    const phone = document.createElement("p");
    const link = document.createElement("p");

    currentMuseum = findMuseum(MUSEUMS, object.target.id);

    const selected = document.querySelector(`#${currentMuseum.Identifiant}`);

    postalCode.textContent = `Code Postal : ${currentMuseum.Code_postal}`;
    phone.textContent = `Téléphone : ${currentMuseum.Telephone}`;
    link.textContent = `Url : ${currentMuseum.URL}`;

    selected.closest(".museum").append(info);
    info.append(postalCode);
    info.append(phone);
    info.append(link);
  }
});

// T2 : le bouton qui efface la recherche
const clearButton = document.querySelector("#effacer");
// Au clic : on vide le champ et on affiche tout
clearButton.addEventListener("click", () => {
  // Le champ redevient vide
  input.value = "";
  // Plus de message d'erreur
  error.textContent = "";
  // La liste complete, comme au chargement
  initiateList(MUSEUMS);
});
