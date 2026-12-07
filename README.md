# ItalianCoffeeMachines.com — V1

Site Astro statique, hébergé sur GitHub Pages (même méthode que domainforsale et flightticket).

## Mise en ligne (une seule fois)

1. Sur GitHub (compte MedAdelDomainer), créer un dépôt **public** nommé `italiancoffeemachines`.
2. Envoyer le contenu de ce dossier dans le dépôt (Upload files, ou `git push`) — sans `node_modules` ni `dist`.
3. Dépôt → **Settings → Pages → Source : GitHub Actions**. Le site se construit tout seul à chaque modification (onglet Actions).
4. **Settings → Pages → Custom domain** : `italiancoffeemachines.com`, puis cocher **Enforce HTTPS** quand c'est proposé.
5. DNS chez le registrar :
   - 4 enregistrements **A** sur `@` : `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153`
   - 1 **CNAME** `www` → `medadeldomainer.github.io`

## Réglages à remplir — un seul fichier : `src/config/site.ts`

| Réglage | Où l'obtenir | Effet |
|---|---|---|
| `web3formsKey` | web3forms.com, formulaire « ItalianCoffeeMachines.com » | Active contact, devis B2B et newsletter |
| `cloudflareAnalyticsToken` | Cloudflare → Web Analytics | Statistiques de visite |
| `googleSiteVerification` | Search Console → balise HTML | Vérification Google |
| `AFFILIATES.amazon.tag` + `enabled: true` | Amazon Associates | Boutons « Check price on Amazon » |
| `AFFILIATES.retailers.*.enabled` | Awin / ShareASale / CJ / Impact | Boutons des revendeurs |

Adresse `contact@italiancoffeemachines.com` : créer la redirection email vers medadeldomainer@gmail.com.

## Ajouter ou modifier du contenu

- **Machines** : `src/data/products.ts` — copier un bloc, changer les champs. Renseigner `amazonAsin` et `retailerLinks` quand les programmes sont validés. La page, la carte, le comparateur et le quiz se mettent à jour seuls.
- **Marques** : `src/data/brands.ts`
- **Catégories** : `src/data/categories.ts`
- **Guides** : un fichier `.md` dans `src/content/guides/` (copier un guide existant pour l'en-tête).
- **Photos** : `src/data/photos.ts` (Unsplash, licence libre, crédits automatiques sur /photo-credits/).

## Commandes

```
npm install
npm run dev     # aperçu local
npm run build   # génère dist/
```
