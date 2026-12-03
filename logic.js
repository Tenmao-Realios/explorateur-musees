// Project #1 — the logic: it computes, it never touches the page (no document here).
// Tested by projet-1.test.js (node --test projet-1.test.js).
// A museum is an object of the data set: { Identifiant, Nom_officiel, Ville, Departement, … }.

// US-1 — museumLabel(museum) renvoie « nom - ville » : 'musée de Dinan - Dinan'.
// Le tiret est le signe moins du clavier (-), entouré de deux espaces.
// Décomposition dans les paramètres : name et city
export function museumLabel({ Nom_officiel: name, Ville: city }) {
  // Le nom, un tiret, la ville
  return `${name} - ${city}`;
}

// US-2 — searchMuseums(museums, query) renvoie un NOUVEAU tableau : les musées dont le nom
// OU la ville contient query, sans tenir compte des majuscules ni des espaces autour.
// Une recherche vide ('' ou '   ') renvoie une copie de tous les musées.
export function searchMuseums(museums, query) {
  const array = [];
  for (const museum of museums) {
    if (
      museum.Ville.trim().toLowerCase().includes(query.trim().toLowerCase()) ===
        true ||
      museum.Nom_officiel.trim()
        .toLowerCase()
        .includes(query.trim().toLowerCase()) === true
    ) {
      array.push(museum);
    }
  }
  if (query.trim() === "") {
    return [...museums];
  }
  return array;
}

// US-3 — findMuseum(museums, id) renvoie le musée dont l'Identifiant vaut id, ou undefined.
export function findMuseum(museums, id) {
  return museums.find((museum) => museum.Identifiant === id);
}

// Palier 3 — countByDepartment(museums) renvoie un objet : le nombre de musées par département.
// Exemple : { 'Finistère': 13, 'Morbihan': 10, … }. Un tableau vide donne {}.
export function countByDepartment(museums) {
  // TODO: replace the line below with your code.
  return {};
}
