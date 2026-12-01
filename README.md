# EcoChallenge — Plateforme de défis écologiques

Projet Web Frontend (**Sujet 06**) réalisé dans le cadre du module Web à **Polytechnique Sousse (Année universitaire 2026–2027, Dr Rim Zarrouk)**.

## 1. Présentation du site

**EcoChallenge** est une application web côté navigateur de sensibilisation à l’environnement. Elle permet aux étudiants de découvrir des défis écologiques réalisables au quotidien, de les ajouter à leur suivi personnel, de gagner des points fictifs, de débloquer des badges, de se situer dans un classement communautaire simulé et de tester leurs connaissances à travers un quiz interactif.

> **Avertissement simulation :** L’ensemble du site fonctionne exclusivement côté client (HTML5, CSS3, JavaScript) avec sauvegarde locale dans `LocalStorage`. Les statistiques globales, le classement des autres participants et l’envoi du formulaire de contact sont des **simulations locales** sans serveur, ni base de données distante, ni envoi réel d’e-mail.

---

## 2. Fonctionnalités implémentées

### Page d’accueil (`index.html`)
- En-tête responsive avec menu mobile accessible et compteur dynamique des défis en cours.
- Bannière avec **carrousel rotatif automatique et manuel** des défis à la une de la semaine.
- Affichage dynamique des **5 catégories** (`Énergie`, `Eau`, `Mobilité`, `Déchets`, `Consommation`) avec lien filtré vers le catalogue.
- Statistiques globales fictives clairement identifiées comme simulations.

### Catalogue des défis (`defis.html`)
- **18 défis fictifs** répartis sur les 5 domaines, avec titre, catégorie, difficulté, points, durée estimée et consignes détaillées.
- **Recherche instantanée par mot-clé** (insensible aux accents et à la casse), filtres combinés (`catégorie`, `difficulté`) et tri dynamique (`points`, `durée estimée`) via `Array.filter()` et `Array.sort()`.
- Compteur de résultats, état vide avec bouton de réinitialisation, modale de détails accessible et bouton **« Relever le défi »**.

### Mon parcours (`parcours.html`)
- Suivi complet par statut : **En cours**, **Terminés**, **Abandonnés**, avec filtres par onglets.
- Actions interactives : **Terminer** (crédite les points), **Abandonner** (avec modale de confirmation) et **Reprendre**.
- Barre de progression dynamique et **attribution automatique de 5 badges** à des seuils de points définis (`50`, `150`, `300`, `500`, `800` points).
- Jeu de démonstration initial chargé automatiquement au premier lancement (avec bouton **« Réinitialiser la démo »**).

### Classement (`classement.html`)
- Podium stylisé des **3 premiers participants** et tableau complet trié par ordre décroissant (`Array.sort()`).
- Intégration et mise en évidence du **profil local de l’utilisateur**, avec personnalisation du pseudo validée et sauvegardée dans `LocalStorage`.

### Conseils, Quiz et Contact (`conseils-contact.html`)
- **10 fiches conseils** filtrables par catégorie.
- **Quiz de sensibilisation en 5 questions** : vérification des réponses obligatoires, correction commentée question par question, score final sauvegardé localement et possibilité de recommencer.
- **Formulaire de contact** (`nom`, `email`, `sujet`, `message`) avec validation côté client, compteur de caractères, messages d’erreur accessibles et confirmation locale sans envoi serveur.

---

## 3. Structure du projet

```text
EcoChallenge/
├── index.html                  # Page 1 : Accueil, carrousel vedette, catégories, stats simulées
├── defis.html                  # Page 2 : Catalogue de 18 défis, recherche, filtres, tri, modale
├── parcours.html               # Page 3 : Suivi (en cours/terminés/abandonnés), points et badges
├── classement.html             # Page 4 : Podium Top 3, tableau classé, profil local
├── conseils-contact.html       # Page 5 : Conseils par catégorie, quiz 5 questions et contact
├── README.md                   # Documentation du projet et consignes d'exécution
├── assets/
│   ├── logo.svg                # Logo vectoriel de la plateforme
│   └── hero-eco.svg            # Illustration vectorielle de la bannière d'accueil
├── css/
│   ├── style.css               # Variables CSS, thème écologique, en-tête, composants, pied de page
│   └── pages.css               # Mises en page spécifiques (carrousel, grilles, podium, quiz, responsive)
└── js/
    ├── data.js                 # Tableaux d'objets JS : catégories, 18 défis, badges, participants, conseils, quiz
    ├── storage.js              # Gestion de LocalStorage, calcul des scores/badges et jeu de démo initial
    ├── common.js               # Navigation mobile, compteur live, notifications toast et utilitaires DOM
    ├── home.js                 # Contrôleur de la page d'accueil (carrousel, catégories, stats)
    ├── defis.js                # Contrôleur du catalogue (filtrage multicritère, tri, modale)
    ├── parcours.js             # Contrôleur de Mon parcours (changements de statut, badges, confirmation)
    ├── classement.js           # Contrôleur du classement (tri décroissant, rangs, podium, pseudo local)
    └── conseils-contact.js     # Contrôleur Conseils, Quiz et formulaire de contact validé
```

---

## 4. Consignes d’exécution

Le projet ne nécessite **aucune installation ni dépendance externe** (aucun framework ni serveur backend requis).

### Option A — Ouverture directe (recommandée pour test rapide)
1. Ouvrir le dossier `EcoChallenge`.
2. Double-cliquer sur `index.html` pour l’ouvrir dans votre navigateur (Chrome, Edge, Firefox).

### Option B — Via un serveur local (VS Code Live Server ou Python)
Depuis le dossier `EcoChallenge`, exécuter par exemple :
```bash
python -m http.server 8080
```
Puis ouvrir [http://localhost:8080/index.html](http://localhost:8080/index.html) dans le navigateur.

---

## 5. Jeu de données de démonstration

Lors de la première visite, `js/storage.js` initialise automatiquement `LocalStorage` avec :
- 2 défis déjà **terminés** (`80 points` acquis, badge **« Graine d’action »** débloqué) ;
- 2 défis **en cours** ;
- 1 défi **abandonné**.

Vous pouvez tester immédiatement l’impact sur la barre de progression, les badges et le classement en terminant un défi dans `parcours.html`, ou restaurer l’état initial à tout moment via le bouton **« Réinitialiser la démo »**.
