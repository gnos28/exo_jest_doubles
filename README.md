# Exercice Jest : Les 5 types de Doubles

Ce projet est un exercice pour apprendre à utiliser les différents types de "doubles" (doublures de test) avec Jest dans un environnement Node.js (TypeScript).

## Objectifs

Implémenter les 5 types de doubles pour tester le cas d'utilisation `registerUser` :

1.  **Dummy (L'Objet Fantôme) 👻** : Un objet passé juste pour remplir les paramètres obligatoires.
2.  **Stub (Le Bouchon) 🪵** : Renvoie une réponse fixe quelle que soit l'entrée.
3.  **Spy (L'Espion) 🕵️‍♂️** : Enregistre les interactions (arguments, nombre d'appels).
4.  **Mock (Le Scénariste) 🎭** : Un Spy programmable avec des attentes strictes.
5.  **Fake (Le Simulateur) 🏗️** : Une implémentation fonctionnelle mais simplifiée (ex: In-Memory DB).

## Structure du projet

- `src/domain` : Types et interfaces (ports).
- `src/usecases` : Logique métier.
- `src/usecases/registerUser.test.ts` : Fichier de test à compléter.

## Instructions

1.  Assurez-vous d'être sur la branche `main`.
2.  Installez les dépendances : `npm install`.
3.  Ouvrez `src/usecases/registerUser.test.ts` et complétez les tests en suivant les commentaires `TODO`.
4.  Lancez les tests avec `npm test`.

## Solution

La solution est disponible sur la branche `solution`.
```bash
git checkout solution
```
