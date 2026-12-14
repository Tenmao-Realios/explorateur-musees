// Palier 3 tests for project #1, task T6 (sort by name) — run them with: node --test projet-1-t6.defi.test.js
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

test('sortByName : de A à Z, dans l\'ordre du français', () => {
  const sortByName = need('sortByName');
  const names = sortByName(MUSEUMS, 'asc').map((museum) => museum.Nom_officiel);
  assert.equal(names[0], "écomusée d'Ouessant - Vivre sur une île");
  assert.equal(names.at(-1), 'port musée');
});

test('sortByName : de Z à A', () => {
  const sortByName = need('sortByName');
  const names = sortByName(MUSEUMS, 'desc').map((museum) => museum.Nom_officiel);
  assert.equal(names[0], 'port musée');
  assert.equal(names.length, 34);
});

test('sortByName : le tableau reçu n\'est pas modifié', () => {
  const sortByName = need('sortByName');
  const copy = [...MUSEUMS];
  sortByName(MUSEUMS, 'asc');
  assert.deepEqual(MUSEUMS, copy);
});
