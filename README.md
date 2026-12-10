# SubRosa — site vitrine

Site vitrine de [SubRosa](https://subrosa.florobart.fr), le gestionnaire de mots de passe libre et gratuit pour Android, compatible KeePass.
Construit avec [Astro](https://astro.build) : 100 % statique, quasiment sans JavaScript (seule la démonstration de la synchronisation en utilise, et elle reste lisible sans), sans cookie ni traceur.

C'est la même base que `econoris-vitrine` et `hollylist-vitrine` : même structure, même SEO, même image Docker durcie. Le style est propre à SubRosa : le bleu nuit et le rouge carmin de son logo.

Le site publie aussi la **politique de confidentialité de l'application** (`/confidentialite/`), dont l'adresse est compilée dans l'application (`lib/config/legal_links.dart` de `subrosa-app`) et déclarée dans les stores. La garder alignée sur `PRIVACY_POLICY.md` de `subrosa-app` à chaque changement de l'une ou de l'autre.

## Développement

```bash
npm install
npm run dev            # http://localhost:4321
npm run build          # génère dist/ (SITE_URL obligatoire, voir plus bas)
npm run preview        # sert dist/ en local
npm run og             # régénère public/og-image.png et l'icône Apple (si le logo ou le slogan change)
```

Avant de pousser, les vérifications de la CI :

```bash
npm run lint           # ESLint
npm run format:check   # Prettier (npm run format corrige)
npm run typecheck      # astro check
npm test               # Vitest
```

Les autres icônes (`public/favicon.ico`, `public/icons/`) viennent du script de la marque de l'application, pour que l'application et le site partagent les mêmes fichiers :

```bash
python3 ../subrosa-app/scripts/generate_brand_icons.py --vitrine .
```

## Docker

En production, `subrosa-wrapper` déploie l'image publiée (nginx durci non-root, conteneur en lecture seule) : rien n'est compilé sur le serveur, aucun port n'est publié, et le site passe uniquement par Traefik, sur le réseau interne `subrosa-vitrine-net`.

```bash
# Construire l'image de production en local : build Astro puis nginx durci
docker login dhi.io # une fois, avec un compte Docker Hub : les images dhi.io exigent une authentification
docker build -t florobart/subrosa-vitrine .
```

`SITE_URL` est utilisée **au build** de l'image (argument `SITE_URL` du `Dockerfile`) : changer de domaine impose de reconstruire et republier l'image.
La configuration nginx est dans `nginx/http-overrides.conf` (ajouts à la configuration de base de l'image), `nginx.conf` (cache, compression, 404) et `nginx/security-headers.conf` (CSP et en-têtes de sécurité).

## Structure

| Chemin                                   | Rôle                                                                                                                                                                                              |
| ---------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `src/config/site.ts`                     | **Toute la configuration** : liens GitHub, APK Android, F-Droid, auteur, hébergeur                                                                                                                |
| `src/pages/`                             | Pages (accueil, fonctionnalités, installer, FAQ, guides, à propos, confidentialité, mentions légales)                                                                                             |
| `src/content/guides/*.md`                | Guides SEO en Markdown (ajouter un fichier = nouvelle page)                                                                                                                                       |
| `src/data/faq.ts`                        | FAQ réutilisée sur l'accueil, la page FAQ, le JSON-LD et `llms.txt`                                                                                                                               |
| `src/components/VaultEnvelopeDemo.astro` | Démonstration de la synchronisation : le coffre ouvert sur le téléphone, et l'enveloppe chiffrée que reçoit le serveur                                                                            |
| `src/components/SafeDial.astro`          | Cadran de coffre-fort dessiné derrière le téléphone de l'accueil (décoratif)                                                                                                                      |
| `src/middleware.ts`                      | Au build, sur chaque page : espaces insécables de la typographie française (`src/lib/french-typography.ts`) et lien du premier « SubRosa » vers la page d'installation (`src/lib/brand-links.ts`) |
| `src/lib/screenshots.ts`                 | Captures d'écran de l'application (`src/assets/screenshots/`)                                                                                                                                     |
| `src/lib/schema.ts`                      | Données structurées schema.org (SoftwareApplication, FAQPage, Article…)                                                                                                                           |
| `src/lib/llms.ts`                        | Génère `/llms.txt` et `/llms-full.txt` pour les moteurs IA                                                                                                                                        |
| `src/pages/robots.txt.ts`                | `robots.txt` (autorise explicitement les robots IA)                                                                                                                                               |

## Captures d'écran

Les captures viennent de la fiche de l'application : `subrosa-app/fastlane/metadata/android/fr-FR/images/phoneScreenshots/`. Pour en ajouter une, déposer l'image dans `src/assets/screenshots/` sous le nom indiqué dans `src/lib/screenshots.ts` : tant que le fichier n'existe pas, la capture n'est simplement pas affichée.

## F-Droid

Tant que F-Droid n'a pas publié l'application, les pages proposent l'APK des GitHub Releases et annoncent F-Droid comme « bientôt ». Une fois l'application publiée, passer `SITE.android.fdroid.isPublished` à `true` dans `src/config/site.ts` : les pages renvoient alors vers F-Droid.

## Déploiement

L'URL publique du site **doit** être fournie au build (canonical, sitemap, Open Graph) :

```bash
SITE_URL=https://subrosa.florobart.fr npm run build
```

Sans variable, `astro.config.mjs` la lit dans `.env` (voir `.env.example`), sinon le build s'arrête (le serveur de développement utilise `http://localhost:4321`). Le dossier `dist/` se déploie tel quel sur n'importe quel hébergement statique.

En production, le site fait partie de l'écosystème :

- `subrosa-wrapper` l'inclut dans son `docker-compose.yml` et branche Traefik sur `subrosa-vitrine-net` ;
- `subrosa-proxy` sert `https://subrosa.florobart.fr` depuis `http://subrosa-vitrine:8080` (`dynamic/routes.yml`) ;
- en essai local du wrapper, il répond sur <http://localhost:26104>.

Changer de domaine demande de modifier ensemble l'argument `SITE_URL` du `Dockerfile` (puis publier une release), la route de `subrosa-proxy` et l'adresse de la politique de confidentialité dans `subrosa-app`. Le domaine doit pointer vers le serveur avant le premier démarrage, pour que Let's Encrypt délivre son certificat.

## SEO : ce qui est en place

- Balises title/description uniques par page, canonical, Open Graph, Twitter Card, `lang="fr"`.
- Sitemap automatique, `robots.txt`, `llms.txt` + `llms-full.txt`.
- JSON-LD : `Organization`, `WebSite`, `SoftwareApplication` (prix 0 €), `FAQPage`, `HowTo`, `Article`, `BreadcrumbList`.
- Contenu éditorial ciblant les recherches sur les mots de passe (« gestionnaire de mots de passe gratuit », « KeePass expliqué simplement », « mot de passe principal solide », « synchroniser sans confier ses mots de passe »), avec maillage interne vers la page d'installation.
- Réponses rédigées pour être citées telles quelles par les IA (phrase complète, « SubRosa est… »).
- Performance : HTML statique, polices auto-hébergées, images optimisées, CSS minimal.

## SEO : à faire après la mise en ligne

1. **Google Search Console** et **Bing Webmaster Tools** : ajouter le domaine, soumettre `sitemap-index.xml`.
2. **Liens entrants** : ajouter le lien du site dans les README GitHub, dans la fiche F-Droid (`WebSite`, déjà renseigné dans la recette de `subrosa-app`), sur florobart.github.io, et sur les sites d'Econoris et de HollyList.
3. **Annuaires et communautés** : AlternativeTo (en alternative à Bitwarden, KeePassDX, 1Password), Framalibre, Product Hunt, forums de sécurité et de logiciels libres.
4. **Publier régulièrement** un nouveau guide dans `src/content/guides/` (un fichier Markdown suffit).
