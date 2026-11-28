# L'AFRICANA · Site du restaurant

Restaurant africain et cuisines du monde · 103 rue Brancion, 75015 Paris · WhatsApp +33 6 18 36 49 47

Site statique (HTML, CSS, JavaScript), sans installation.

## Pages
- `index.html` Accueil
- `carte.html` La carte par rubriques (onglets), avec commande WhatsApp
- `emporter.html` Sandwichs et formules à emporter
- `bar.html` Cocktails, vins, champagnes, whiskys, jus
- `evenements.html` Salle privée et fêtes
- `ambiance.html` Photos de la salle
- `contact.html` Réservation et devis

## Mettre en ligne (GitHub Pages)
1. Créer le dépôt, par exemple `l-africana`.
2. Déposer tous les fichiers de ce dossier à la racine (y compris `.nojekyll` et le dossier `img/`).
3. Settings, Pages, Branch `main`, dossier `/ (root)`, Save.
4. Le site est en ligne sous 1 à 2 minutes : https://analyse-pays-civ.github.io/l-africana/

## Modifier un prix
Ouvrir `carte.html`, `emporter.html` ou `bar.html`, chercher le plat, changer le montant dans `<span class="prix">`.
Le panier WhatsApp lit les prix directement dans la page, rien d'autre à changer.

## Référencement
`sitemap.xml`, `robots.txt`, `og-image.jpg` (aperçu WhatsApp/Facebook) et `favicon.svg` sont inclus.
