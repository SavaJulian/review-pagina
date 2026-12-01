# Review pagina — France Eco Concept

Page de demande d’avis pour les clients de France Eco Concept.

- [Site France Eco Concept](https://avis.fecchantier.com/)
- [Statistiques Vercel](https://vercel.com/fec2/fec-avis/analytics)

Le projet `fec-avis` sur Vercel déploie la branche `main` de ce dépôt.

`index.html` contient la page principale. `config.js` contient les liens
Google pour Ors, Lille et Rennes. On peut présélectionner une agence avec
`?agence=ors`, `?agence=lille` ou `?agence=rennes`. Ors est l’agence
par défaut. `commentaire-prive.html` prépare un e-mail dans l’application
de messagerie du visiteur.

Pour lancer un aperçu local, exécuter `python3 -m http.server 8097` dans
ce dossier puis ouvrir `http://localhost:8097/`.
