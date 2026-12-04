# Portfolio — Yanis Abbar

Portfolio de Yanis Abbar, Product Manager / Product Owner en alternance en Île-de-France.

Une page unique racontée au scroll : accueil, projets en anneau 3D, compétences, méthode, parcours, présentation et contact.

## Stack

- HTML, CSS et JavaScript, sans framework ni étape de build
- [GSAP](https://gsap.com/) et ScrollTrigger pour les animations liées au scroll
- [Lenis](https://lenis.darkroom.engineering/) pour le défilement fluide
- [Three.js](https://threejs.org/) pour les objets 3D en arrière-plan

Les bibliothèques sont chargées depuis un CDN. Sans elles, la page reste lisible et complète, sans animations.

## Structure

```
index.html            la page
assets/css/style.css  les styles
assets/js/main.js     les données des projets, l'anneau 3D, les études de cas et les animations
design/               pistes de direction artistique explorées
```

## Lancer en local

Le site est statique : il suffit d'un petit serveur depuis la racine du projet.

```bash
python3 -m http.server 5173
```

Puis ouvrir http://localhost:5173.

## Modifier le contenu

- **Projets** : tableau `projects` en haut de `assets/js/main.js` (titre, chiffre clé, problème, étapes, décision clé…).
- **Visuel d'un projet** : fonction `mock()` dans `assets/js/main.js`.
- **Compétences, méthode, parcours, contact** : directement dans `index.html`.

Les chiffres des projets décrivent leur périmètre ou leurs livrables, pas un impact mesuré en production.
