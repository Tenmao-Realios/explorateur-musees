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
  const search = query.trim().toLowerCase();
  for (const museum of museums) {
    if (
      museum.Ville.trim().toLowerCase().includes(search) ||
      museum.Nom_officiel.trim().toLowerCase().includes(search)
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

// T1 : le compteur, par exemple '12 musées sur 34'
export function resultSummary(shownCount, totalCount) {
  // Aucun musée : le message de US-2
  if (shownCount === 0) {
    // return renvoie le texte et arrete la fonction
    return "Aucun musée ne correspond.";
  }
  // Un seul musée : le singulier
  if (shownCount === 1) {
    // Gabarit de texte : le total se place dans le texte
    return `1 musée sur ${totalCount}`;
  }
  // Plusieurs musées : le pluriel
  return `${shownCount} musées sur ${totalCount}`;
}

//T3
export function filterByDepartment(museums, filter) {
  const array = [];
  if (filter === "") {
    return [...museums];
  } else for (const museum of museums)
      if (museum.Departement === filter) {
        array.push(museum);
      }

  return array;
}

// T5 : un nouveau tableau, avec ou sans cet identifiant
export function toggleFavorite(favorites, id) {
  // Déjà favori : on le retire (filter)
  if (favorites.includes(id)) {
    // Tous les favoris, sauf celui-ci
    return favorites.filter((favorite) => favorite !== id);
  }
  // Pas encore favori : on l'ajoute à la fin
  return [...favorites, id];
}

// T5 : le texte du compteur
export function favoritesLabel(count) {
  // Aucun favori
  if (count === 0) {
    return 'Aucun favori';
  }
  // Un seul, ou plusieurs
  return count === 1 ? '1 favori' : `${count} favoris`;
}

// Palier 3 — countByDepartment(museums) renvoie un objet : le nombre de musées par département.
// Exemple : { 'Finistère': 13, 'Morbihan': 10, … }. Un tableau vide donne {}.
export function countByDepartment(museums) {
  // TODO: replace the line below with your code.
  return {};
}


