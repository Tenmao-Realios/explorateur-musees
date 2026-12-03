// Project #1 — the display: it reads and writes the page. Checked in the browser, not by the tests.
// The two import lines are already written: they bring the data and the functions of logic.js
// (modules are explained in week 10). Open the page with Live Preview, never with a double click.
import { MUSEUMS } from "./data/musees-bretagne.js";
import { museumLabel, searchMuseums, findMuseum } from "./logic.js";

const summary = document.querySelector("#resume");
const list = document.querySelector("#liste");
const input = document.querySelector("#champ-recherche");

function initiateList(loadedList) {
  list.textContent = "";
  for (const museum of loadedList) {
    const item = document.createElement("li");

    item.textContent = museumLabel(museum);

    list.append(item);
  }

  summary.textContent = `${loadedList.length} musées`;
}

initiateList(MUSEUMS);

input.addEventListener("input", () => {
  const filtered = searchMuseums(MUSEUMS, input.value);
  initiateList(filtered);
});
