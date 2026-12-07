# Audit EP – Éclairage public, terrain connecté

Application web (PWA) d'audit d'éclairage public : carte (Leaflet), points lumineux et armoires,
photos, mode hors-ligne, synchronisation avec une feuille Google Sheets.

Reconstruite à partir d'une copie enregistrée de la page. Le code de l'appli (`js/app.js`, `css/style.css`)
est celui d'origine, simplement sorti de la page HTML pour pouvoir être modifié fichier par fichier.

## Structure

| Fichier | Rôle |
|---|---|
| `index.html` | Écrans et structure de la page |
| `css/style.css` | Apparence |
| `js/app.js` | Toute la logique (carte, formulaires, photos, hors-ligne, synchronisation) |
| `js/config.js` | **Adresse du script Google (SCRIPT_URL)** : le seul fichier à adapter pour pointer l'appli vers un autre Sheet (test / officiel). `app.js` n'a plus jamais à être modifié à la main. |
| `js/auth.js` | Code d'accès à 4 chiffres par intervenant (pavé numérique, jeton, session expirée, connexion hors-ligne) |
| `sw.js` | Service worker : appli utilisable hors-ligne + fonds de carte téléchargés |
| `manifest.json` | Installation sur l'écran d'accueil |
| `icons/` | Icônes (recréées : l'original n'était pas dans l'archive, remplace-les si tu as les tiens) |
| `lib/` | Leaflet, MarkerCluster, proj4 (copiés en local, aucun CDN) |

⚠ **`js/config.js` est propre à chaque dépôt** (test, officiel) : ne l'écrasez pas quand vous mettez à jour les autres fichiers, sinon l'appli se connecterait au mauvais Sheet. Tant qu'il contient `COLLER-ICI…`, l'appli affiche une bande rouge qui le rappelle.

## ⚠️ Point important : la base de données (Google Sheet)

Les données (points, armoires, photos, chantiers) sont synchronisées avec un **script Google Apps Script**
relié à une feuille Google Sheets. Son adresse est dans `js/config.js`, constante `SCRIPT_URL`
(cherche ce mot avec Ctrl + F).

- Le code de ce script **n'est pas dans ce dépôt** : il vit dans le compte Google de la personne qui l'a créé.
- Tant que `SCRIPT_URL` pointe vers ce script, l'appli lit et écrit dans **cette feuille-là**.
- Pour en être vraiment propriétaire, il faut que **toi** tu possèdes ce Sheet et ce script
  (ouvre la feuille → *Extensions → Apps Script* : si tu y accèdes, c'est le tien).
  Sinon, il faut recréer un script sur ton compte (je peux le faire si tu me donnes la structure du Sheet),
  puis remplacer `SCRIPT_URL`.


## Accès par code et chantiers (onglets du Sheet)

Le script Apps Script (`AppsScript.gs`, à coller dans l'éditeur du Sheet) ajoute un menu **Audit EP** dans le Sheet.

| Onglet | Contenu |
|---|---|
| `Accès` | Un intervenant par ligne (code haché, jamais en clair). Géré par *Audit EP → Accès intervenants*. Aucune requête de l'appli ne peut le lire. |
| `Config` | **Une ligne par chantier** (colonne *Chantier*) : listes de choix, champs personnalisés, couleurs, ordre des champs. La ligne **★ MODÈLE** est la configuration copiée dans chaque *nouveau* chantier. La liste des chantiers de l'appli = les noms de cette colonne. |
| `Trames` | Chaque trame appartient à un chantier (colonne *Chantier*, liste déroulante). Un même nom de trame peut exister dans plusieurs chantiers. |
| `Points Lumineux`, `Armoires` | Colonne *Chantier* comme avant. |

**Mise en place (une seule fois, dans cet ordre)** : 1) coller le nouveau script et recharger le Sheet ; 2) menu *Audit EP → Chantiers → Migrer vers les chantiers* ; 3) mettre en ligne les fichiers de l'appli ; 4) *Audit EP → Accès intervenants → Code obligatoire* quand tout fonctionne.
Après la migration, l'ancienne version de l'appli (avant les chantiers) ne peut plus enregistrer les trames : mettre l'appli à jour pour tout le monde.

**Au quotidien**
- *Nouveau chantier* : depuis l'appli (écran de connexion, « ＋ Nouveau chantier… ») ou depuis le Sheet (*Audit EP → Chantiers → Nouveau chantier*). Il démarre avec la configuration du ★ MODÈLE ; ensuite il est modifié sans toucher aux autres.
- *Modèle* : c'est la configuration copiée dans chaque **nouveau** chantier. Il s'alimente **valeur par valeur** : étoile ☆ sur chaque valeur (Réglages → listes de choix des points et des armoires, valeurs des champs personnalisés). Un panneau montre les valeurs actuelles du modèle pour cette caractéristique, puis on choisit d'**ajouter** la valeur (nouveauté) ou de **remplacer** une valeur du modèle. L'étoile est pleine (jaune) quand la valeur est déjà dans le modèle. Les chantiers existants ne changent pas.
- *Trames du modèle et affectation de trames* : **uniquement depuis le Sheet**. Onglet Trames → sélectionner des lignes → *Audit EP → Chantiers → Copier les trames sélectionnées vers…* → cocher un ou plusieurs chantiers, ⭐ Modèle, ou TOUS. Une trame du même nom est remplacée dans la destination. Les trames dont la colonne *Chantier* vaut ★ MODÈLE sont copiées dans chaque nouveau chantier ; elles sont aussi visibles dans l'appli (Réglages → ⭐ Trames du modèle), où l'on peut les ajouter au chantier courant (une par une, ou toutes les manquantes ; ↻ remplace une trame déjà présente).
- *Carte* : à l'ouverture d'un chantier, la carte se centre automatiquement sur ses points et armoires (une seule fois, pour ne pas gêner si vous déplacez la carte).
- *Valeurs déjà saisies* : une valeur enregistrée sur un point ou une armoire n'est jamais modifiée ni effacée, même si elle a été retirée de la liste de choix depuis (elle reste visible dans la fiche).
- *Renommer* : *Audit EP → Chantiers → Renommer un chantier* (points, armoires, trames, config et dossier Drive). Synchroniser d'abord tous les appareils.
- *Retirer un chantier de la liste* : Réglages → « 🗑 Retirer ce chantier de la liste » (supprime seulement sa ligne Config ; points, armoires et trames restent dans le Sheet).

## Dépannage

- Sous le bouton de connexion, la ligne `v100 · app.js · auth.js ✓` confirme que chaque fichier de l'appli s'est chargé jusqu'au bout. Une bande rouge en bas de l'écran signale une erreur ; pour une erreur de syntaxe, elle indique aussi ce que le navigateur a reçu (taille, empreinte, ligne) et si cela diffère de ce que le serveur publie.
- Chaque version change les adresses des fichiers (`js/app.js?v=100`…) pour éviter qu'une ancienne copie du navigateur ne soit réutilisée : en cas de nouvelle version, augmenter ce numéro dans `index.html` (3 endroits) et `VERSION` dans `sw.js`.

## Mettre en ligne (GitHub Pages)

1. https://github.com/new → nom du dépôt : `AUDIT-PEEEPS`, **Public**, ne coche rien d'autre → *Create repository*.
2. **uploading an existing file** → glisse **le contenu** du dossier (pas le ZIP) → *Commit changes*.
3. **Settings → Pages** → *Deploy from a branch* → `main` / `/ (root)` → *Save*.
4. Après ~1 minute : `https://TON-PSEUDO.github.io/AUDIT-PEEEPS/`.

`index.html` doit être à la racine du dépôt.

## Après une modification

- Le service worker sert toujours la version la plus récente quand il y a du réseau.
  Pour forcer la mise à jour du cache hors-ligne, change `VERSION` dans `sw.js` (actuellement `'v8'`).
- Les données saisies restent dans le navigateur de chaque appareil (IndexedDB) tant qu'elles ne sont pas synchronisées.
  **Ne vide pas les données du site** sur un téléphone qui a des points non synchronisés.

## Limites connues

- Les fonds de carte (OpenStreetMap, Esri, IGN) et les polices Google viennent d'internet ; hors-ligne, seules
  les zones préchargées (bouton de téléchargement de la carte) s'affichent.
- Les photos déjà envoyées sont relues depuis Google Drive : elles dépendent des droits du script d'origine.
