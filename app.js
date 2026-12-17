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
  toggleFavorite,
  favoritesLabel
} from "./logic.js";
import { FAVORITES_KEY, readFavorites } from "./favorites.js";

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

let favorites = readFavorites(localStorage.getItem(FAVORITES_KEY));

const museumData = await getData();
const MUSEUMS = museumData.data;

const summary = document.querySelector("#resume");
const list = document.querySelector("#liste");
const input = document.querySelector("#champ-recherche");
const error = document.querySelector("#erreur-recherche");
const search = document.querySelector("#recherche");
const selection = document.querySelector("#filtre-departement");
const favoritesText = document.querySelector('#favoris');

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

    // T5 : un second bouton, pour les favoris
    const favoriteButton = document.createElement('button');
    // type button : il n'envoie aucun formulaire
    favoriteButton.type = 'button';
    // Son texte dépend des favoris
    favoriteButton.textContent = favorites.includes(museum.Identifiant) ? 'Retirer des favoris' : 'Ajouter aux favoris';
    // Au clic : ajouter ou retirer, puis mettre à jour
    favoriteButton.addEventListener('click', () => {
      // Un nouveau tableau, avec ou sans ce musée
      favorites = toggleFavorite(favorites, museum.Identifiant);
      
      // US-7 : le tableau en JSON, rangé sous la clé du projet
      localStorage.setItem(FAVORITES_KEY, JSON.stringify(favorites));
      
      // Le texte du bouton change
      favoriteButton.textContent = favorites.includes(museum.Identifiant) ? 'Retirer des favoris' : 'Ajouter aux favoris';
      // Le compteur change
      favoritesText.textContent = favoritesLabel(favorites.length);
    });
    // Le bouton rejoint la ligne du musée
    item.append(favoriteButton);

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

favoritesText.textContent = favoritesLabel(favorites.length);