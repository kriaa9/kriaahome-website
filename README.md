# KRIAAHOME — Site vitrine

Version statique de l’aperçu KRIAAHOME, avec les photos produit fournies.

## Ouvrir le site localement

Depuis ce dossier :

```bash
python -m http.server 8000
```

Ouvrir http://localhost:8000/ dans le navigateur.

## Structure

- 28 pages HTML, dont `index.html`
- `assets/images/` : photos WebP, logo et favicon
- `assets/css/site.css` : styles d’origine
- `assets/fonts/` : polices d’origine
- `assets/js/site.js` : navigation interactive, galeries, recherche, favoris et simulation du panier

Les boutons + ont été ajoutés aux cartes produit de la page d’accueil, suivant le design des cartes de la boutique.

Les 37 emplacements photographiques produit ont été associés aux fichiers fournis. Les photographies historiques et le logo sont conservés. Les images JPEG ont été converties en WebP pour alléger le site.

**Important :** il s’agit d'une version statique de l’aperçu. Les commandes restent désactivées comme dans le fichier original ; aucun paiement, stock Shopify ou service de commande n’est connecté. La directive noindex est conservée. Ne pas publier comme boutique transactionnelle sans intégrer une solution de commande réelle et vérifier les produits, prix, stocks et politiques.
