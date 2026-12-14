// Tests for project #1, task T5 (favourites, in memory) — run them with: node --test projet-1-t5.test.js
// This file works in two places: in the week folder (next to projet-1/) and at the root of your project.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

// Finds the folder of logic.js: projet-1/ in the week folder, or this folder in your project.
function projectFolder(base) {
  const inWeek = path.join(base, 'projet-1');
  return fs.existsSync(path.join(inWeek, 'logic.js')) ? inWeek : base;
}

const logicDir = projectFolder(process.env.EXERCISES_DIR || import.meta.dirname);
const dataDir = projectFolder(import.meta.dirname);
const logic = await import(pathToFileURL(path.join(logicDir, 'logic.js')).href);
const { MUSEUMS } = await import(pathToFileURL(path.join(dataDir, 'data', 'musees-bretagne.js')).href);

// Gives the function, or fails with the line to add in logic.js.
function need(name) {
  assert.equal(typeof logic[name], 'function', `Ajoutez dans logic.js : export function ${name}(...)`);
  return logic[name];
}

test('toggleFavorite : ajoute un musée absent, dans un nouveau tableau', () => {
  const toggleFavorite = need('toggleFavorite');
  const before = ['M0194'];
  const after = toggleFavorite(before, 'M0197');
  assert.deepEqual(after, ['M0194', 'M0197']);
  assert.deepEqual(before, ['M0194'], 'le tableau reçu n\'est pas modifié');
});

test('toggleFavorite : retire un musée déjà présent', () => {
  const toggleFavorite = need('toggleFavorite');
  assert.deepEqual(toggleFavorite(['M0194', 'M0197'], 'M0194'), ['M0197']);
});

test('toggleFavorite : deux clics sur le même musée, il ne reste rien', () => {
  const toggleFavorite = need('toggleFavorite');
  assert.deepEqual(toggleFavorite(toggleFavorite([], 'M0194'), 'M0194'), []);
});

test('favoritesLabel : aucun, un, plusieurs', () => {
  const favoritesLabel = need('favoritesLabel');
  assert.equal(favoritesLabel(0), 'Aucun favori');
  assert.equal(favoritesLabel(1), '1 favori');
  assert.equal(favoritesLabel(3), '3 favoris');
});
