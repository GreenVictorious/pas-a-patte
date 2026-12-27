# Pas à patte

PWA de dressage canin en français : on décrit ses chiens (race, âge, objectifs), l'app donne la séance de chaque jour et le suivi. Pas d'étape de build : les fichiers sont servis tels quels.

- `data.js` : exercices, races, objectifs, conseils
- `plan.js` : création du plan et programme du jour
- `store.js` : données locales et partage du foyer
- `app.js`, `dog.js`, `style.css` : l'interface
- `sw.js` : fonctionnement sans réseau. **Changer le numéro `V` à chaque publication.**

## Brancher le partage du foyer (Firebase, gratuit)

1. Sur console.firebase.google.com, créer un projet (Analytics inutile).
2. Ouvrir « Realtime Database », créer une base en Belgique (europe-west1), en mode verrouillé.
3. Onglet « Règles » : coller le contenu de `database.rules.json`, puis publier.
4. Copier l'adresse de la base dans `config.js`, puis changer `V` dans `sw.js`.

L'adresse de la base est publique ; c'est le code du foyer (24 caractères au hasard) qui protège les données. Qui a le code peut lire et modifier le foyer.
