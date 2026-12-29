# Bailora, site vitrine

Landing page et pages légales de l'application mobile Bailora, publiées sur **bailora-app.fr** par GitHub Pages. Site statique : aucun backend, aucun cookie, aucune donnée collectée, aucune requête vers un tiers.

## Commandes

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # dist/ : tsc, vite, puis scripts/postbuild.mjs (404.html, une copie par route, sitemap, robots)
npm run preview    # servir dist/ en local
npm run lint
npm run typecheck
```

## Les mentions légales

L'éditeur est **BAILORA, SARL au capital de 1 000 €** (SIREN 131 157 885, RCS Paris, siège au 66 avenue des Champs-Élysées, 75008 Paris), gérant Sofiane Moussaoui. Relevé au registre le 19 octobre 2026 et rangé dans `src/config/site.ts`, avec le SIRET et le numéro de TVA.

Une valeur vidée un jour s'affiche **en jaune** sur la page Mentions légales et dans le pied de page. Pour une société, le capital, la ville du RCS et le numéro de TVA sont obligatoires en plus du SIREN, du SIRET et de l'adresse : la règle vit dans `src/lib/editeur.ts`, elle n'est pas recopiée dans les pages. Tant qu'un repère jaune subsiste, **le site n'est pas publiable** : une page de mentions légales trouée dit à Apple qu'il n'y a rien derrière ce domaine.

## Où changer quoi

- **Tout ce qui varie** : nom, accroche, e-mail, éditeur légal, liens des stores : `src/config/site.ts`. Le jour où l'app est publiée, coller `stores.appStore` et `stores.googlePlay` suffit : les boutons « Bientôt disponible » deviennent de vrais boutons de téléchargement.
- **Le domaine** : `public/CNAME`, et rien d'autre. `vite.config.ts` le lit et le donne à `index.html` (`%VITE_SITE_URL%`), aux pages (`SITE_URL`) et au sitemap. La seule autre occurrence est la valeur de repli de `SITE_URL`, qui ne sert jamais en pratique.
- **Les pages** : `src/pages/`. Une page ajoutée se déclare aussi dans `src/App.tsx` et dans `src/config/routes.json` : c'est ce dernier que le build lit pour rendre la page ouvrable en URL directe et pour le sitemap.
- **Le titre et la description de chaque page** : le hook `src/lib/usePageMeta.ts`, appelé par chaque page. Il déplace aussi le **lien canonique**, qui suit donc la route affichée. Sans lui, les cinq pages légales serviraient le titre et le canonique de l'accueil, alors que le sitemap du même build les pousse vers Google.
- **La charte** : `src/index.css`, bloc `@theme`, recopiée de la maquette `landing-page/src/bailora-mockups.css`. Les jetons portent des noms de RÔLE : l'accent s'appelle `--color-accent`, jamais `--color-bordeaux`. Une seule ambiance, la claire : la maquette n'en a pas d'autre.
- **Le logo** : `src/components/Mark.tsx`, le « toit-clé » copié de la maquette, tracés identiques. Icônes PNG et image de partage dans `public/`, engendrées depuis le même tracé SVG.
- **L'image de partage** (`public/og-image.jpg`, 1200 × 630) : JPEG **de base, avec en-tête JFIF, sans EXIF, non progressif**. Ces quatre mots comptent, parce qu'aucun encodeur ne les donne tous les quatre du premier coup : `sharp` n'écrit pas d'APP0, son `withMetadata()` ajoute de l'EXIF dont une orientation qui peut faire pivoter l'image, `mozjpeg` sort du progressif que plusieurs robots de prévisualisation refusent, et `sips` ajoute de l'EXIF aussi. On garde donc la sortie de base et on insère les 18 octets de l'APP0 juste après le marqueur de début. Jamais de WebP ici : plusieurs aperçus de réseaux sociaux ne savent pas le lire.
- **Les écrans** : `src/assets/screens/*.webp`, capturés sur `https://noecalmes.fr/maquette/bailora/` à ×3, **sans le châssis** : le téléphone est dessiné en CSS (`.phone` dans `index.css`, `src/components/PhoneFrame.tsx`), donc net sur tout écran. Pour les refaire, trois gestes à la capture :
  1. `border-radius: 0` sur `.blr-phone` et `.blr-screen`, pour un rectangle net (le cadre CSS arrondit ensuite) ;
  2. `width: 326px` sur `.blr-phone` (et 352 sur `.blr-phone-export`), plus `min-height: 705px` sur `.blr-content`, **plancher `tall` compris**. Ces deux nombres vont ensemble : voir la règle sur la silhouette, plus bas ;
  3. masquer dans le tableau de bord la ligne « Assurance à renouveler », qui le faisait dépasser à 747 ;
  4. masquer dans le suivi des loyers les trois locataires en trop, pour n'en garder que deux : Mehdi (en retard) et Sarah (payé). Trois visages de figurants en moins, et la note du bas parle justement de Sarah.

  Puis capturer `.blr-phone` et enregistrer en WebP (qualité 82). Le script de capture vit dans le bloc-notes de la session, il n'a pas sa place dans le dépôt.

## Cinq règles qui ne se discutent pas

- **Aucun tiret cadratin** dans un texte du site, titre d'onglet compris. Le séparateur est le point médian « · », celui de la maquette. Contrôle : `grep -rn "—" src/ index.html`.
- **Aucun prix, aucune offre**, nulle part, alors que la maquette en affiche : une page web se met à jour moins souvent qu'un écran d'application. L'abonnement n'est mentionné que comme principe, et le prix affiché dans l'app fait foi.
- **Une seule ambiance** sur tout le site, pages légales comprises. Elle se change dans `@theme`, et tout suit.
- **Le hero montre le premier écran de l'app** (l'ouverture), la galerie montre les suivants, jamais deux fois le même. Les quatre partagent le même écran, **326 × 705**, ce qui aligne la rangée au pixel.
- **La silhouette est celle d'un iPhone, et ces deux nombres ne se changent pas séparément.** Un iPhone a un écran logique de 390 × 844, soit un rapport de 0,4621. La maquette rend le sien à 304 de large, ce qui est déjà plus allongé qu'un vrai téléphone ; en ramenant les écrans à une hauteur commune de 705 pour aligner la galerie, on tombait à 0,4318, et le téléphone paraissait étiré. Le remède n'est pas de raccourcir, ce qui couperait du contenu, mais d'**élargir** : à 326 de large, l'écran le plus haut (le tableau de bord) tient tout juste dans les 705 px qu'exige le rapport. Mesuré dans la page : **0,4624**, à 0,06 % près. La maquette est capturée à cette largeur, l'image n'est jamais déformée après coup. Changer la hauteur oblige donc à recalculer la largeur, et à recapturer.
- **Les écrans montrent encore quatre visages de figurants** (le service pravatar, dans la maquette) : deux locataires dans le suivi des loyers, et l'avatar du compte en haut du tableau de bord et du suivi. Ce sont des photographies de personnes réelles servant de bouche-trou : acceptables dans une maquette privée, discutables sur un site public. Pour les faire disparaître entièrement, masquer `.blr-avatar img` à la capture : le cercle beige de la maquette reste, et c'est exactement ce qu'affiche l'app pour un locataire sans photo.
- **Aucune modification n'est faite dans la maquette.** Tout ce que le site retire (la ligne « Assurance », les trois locataires) est masqué au moment de la capture. `landing-page/src/BailoraMockups.jsx` reste intact : c'est le livrable du client.
- **Icône et libellé sur la même ligne.** Une icône SVG est un bloc qui ne rétrécit pas (règle globale d'`index.css`), donc centrée par construction. Le calage `.cale` vaut `0em` parce qu'Inter a l'axe optique équilibré : mesuré dans le navigateur, l'écart entre le centre des capitales et le centre de l'icône est de **0,04 px**. Changer de police se fera en changeant ce seul nombre.

## L'accueil depuis le 26 décembre 2026

Refait avec Noé. Ce qu'il a demandé : les **codes d'une page d'application** (ceux des sites de Plouff Habitudes et de WakeUp Alarme : on propose de télécharger en haut, on le redemande en bas, l'en-tête et le pied de page ne bougent pas), **très peu de texte**, dans la charte de Bailora. Une première idée, un immeuble dessiné étage par étage, était originale mais ne servait pas à faire télécharger : elle a été retirée.

- **À qui le site parle** : à quiconque loue un logement, pas seulement à ceux qui ont une SCI (Noé : « c'est l'app qui manque pour les gens qui ont des logements et des SCI »). La promesse est donc **« L'app qui manquait à vos locations. »** (`app.accroche`, qui fait aussi le titre de l'onglet ; `index.html` porte la même phrase), et le sous-titre dit à qui elle parle et ce qu'elle fait : « Vous louez des logements, peut-être avec une SCI ? Tout est réuni dans Bailora. » Deux phrases courtes, sans liste : Noé a trouvé la liste trop longue. ⚠️ L'image de partage `public/og-image.jpg` dit encore « Vos SCI, enfin simples. » : à refaire en suivant la règle du JPEG plus haut.
- **Le haut de page** (`src/components/Histoire.tsx`, refait le 29 décembre 2026 à la demande de Noé) : la promesse, une phrase, les deux boutons des boutiques, puis **le film du pack de lancement** (`src/components/Film.tsx`, `film.css`) ; sur téléphone, pas de phrase sous le titre (le film commence par la même) et le film passe avant les boutons, qui tiennent sur une ligne (« Bientôt sur » puis le nom du store). Il part tout seul au premier défilement, avec le son si le navigateur l'accepte, sinon muet avec « Activer le son » ; il joue une fois, puis propose « Revoir la vidéo ». La maison et le téléphone sont partis : le film dit déjà tout ça. Fichiers dans `public/video/` (1080 pour ordinateur, 720 pour téléphone et tablette, affiche tirée du film), servis par le site, aucune requête vers un tiers. Rien au-dessus du titre, pas de « Faites défiler », pas de bouton dans l'en-tête. Sur téléphone, le menu (le hamburger) se termine par « Télécharger l'application » (Noé, 28/12/2026), qui descend au bloc de téléchargement de la fin de l'accueil (`#telecharger`, `src/components/Fin.tsx`) ; depuis une autre page, il ramène à l'accueil et descend.
- **« Vous gagnez du temps »** (`src/components/Gains.tsx`) : quatre lignes le long d'un trait à points (dès la tablette ; empilées sur téléphone), un grand mot chacune (1 geste, 7 courriers, 1 question, 0 calcul), un titre, une phrase, un écran. Trois écrans sont de vraies captures, jamais celle du haut de page ; l'assistant est un dessin, avec la question et la réponse du film. L'assistant est donc montré, maintenant qu'il est dans l'application.
- **La fin** (`src/components/Fin.tsx`) : le carton de fin du film (dégradé de marque, signe, « Reprenez la main sur vos locations. ») et, de nouveau, les deux boutons des boutiques.
- **Ce que le site affirme est à l'écran**, dans la capture d'à côté. Aucun prix de l'application, aucune offre, aucun essai gratuit, dans les TEXTES du site. Le film, lui, dit « 30 jours gratuits, sans carte bancaire » (l'offre des CGU, article 3) : si l'offre change, refaire le film.
- **Ce qui ne sert plus mais reste dans le dépôt** : `Hero.tsx`, `Features.tsx`, `Screenshots.tsx`, `Cta.tsx`, `PhoneFrame.tsx` et `src/assets/screens/` (les écrans de la maquette). Les sections plus bas qui les décrivent valent pour eux ; pour revenir en arrière, il suffit de les remettre dans `src/pages/Home.tsx`.
- Les animations s'éteignent avec le réglage « réduire les animations » du visiteur.

## Ce que le site ne dit pas

Le site promet moins que l'application ne fera, jamais l'inverse. L'assistant vocal et la lecture automatique des justificatifs existent au cahier des charges et dans la maquette, mais ne figurent pas parmi les six fonctionnalités affichées : six cartes est le maximum lisible. Ils s'ajouteront quand l'app sortira.

## Pourquoi le pied de page nomme l'éditeur

Le site sert aussi de site officiel de l'entreprise pour l'inscription au programme Apple Developer en organisation : Apple veut un site public, avec du vrai contenu, dont le domaine est associé à l'entité légale, et une adresse e-mail sur ce domaine. Le domaine porte le nom de l'app et non celui de l'entité, ce qui est normal : c'est le site qui fait le lien, par la ligne d'éditeur du pied de page et par les mentions légales.

**Les liens du pied de page et du menu (Noé, 26 décembre 2026)** : pas de « La société » ; « Supprimer mon compte » est dans le pied de page (retiré puis remis le même jour). La page de la société (`/societe`) existe toujours et s'ouvre depuis les Mentions légales et les CGU ; la ligne « Bailora est une application éditée par… » a été retirée du pied de page le même jour : il reste le copyright au nom de l'éditeur, « Application et site web développés par Noé Calmes », et le lien « Mentions légales », qui porte toute l'identité de l'éditeur. La page de suppression du compte garde son adresse (`/supprimer-compte`, celle à donner à Google Play) et s'ouvre depuis Support, les CGU et la Confidentialité : ne pas la renommer.

**Le médiateur de la consommation** : les CGU disent seulement que le consommateur a le droit d'y recourir, sans repère « à compléter » (Noé n'en veut plus à l'écran). Quand l'éditeur aura choisi son médiateur, écrire son nom et son adresse dans l'article 12 des CGU.

## Publier

1. **GitHub** → Settings → Pages : Source « GitHub Actions », Custom domain `bailora-app.fr`, puis cocher « Enforce HTTPS » quand la vérification DNS est passée. ⚠️ Activer Pages **avant** le premier push : sur un dépôt neuf, le déploiement échoue tant que la case n'est pas cochée. Le workflow `.github/workflows/deploy.yml` construit et déploie à chaque push sur `main`.
2. **Zone DNS** (chez le registrar) :

   | Type  | Sous-domaine | Cible |
   |-------|--------------|-------|
   | A     | *(vide)*     | `185.199.108.153` |
   | A     | *(vide)*     | `185.199.109.153` |
   | A     | *(vide)*     | `185.199.110.153` |
   | A     | *(vide)*     | `185.199.111.153` |
   | A     | `www`        | les quatre mêmes adresses |

3. **Boîte mail** sur le domaine : `contact@bailora-app.fr`. C'est le client qui la crée ; son guide lui fait porter le nom de sa boîte plutôt que « contact ». L'adresse qu'il renverra peut donc différer : la coller dans `contact.email` de `src/config/site.ts` la change partout.
4. Propagation DNS : 1 à 2 h. Vérifier `https://bailora-app.fr` et `https://www.bailora-app.fr`.

⚠️ **Le domaine personnalisé ne se lit PAS dans `public/CNAME`** quand le déploiement passe par GitHub Actions, contrairement au déploiement par branche. Il faut le déclarer une fois, dans Settings → Pages → Custom domain, ou par l'API :

```bash
echo '{"cname":"bailora-app.fr"}' | gh api repos/NoeCalmes-App/bailora-site/pages -X PUT --input -
```

Envoyer `https_enforced` dans le même appel le fait échouer avec « The certificate does not exist yet » : le certificat n'existe pas encore au moment où on nomme le domaine. Poser le domaine seul, attendre que `https_certificate.state` passe à `approved` (deux à trois minutes), puis renvoyer le même appel avec `"https_enforced": true`.
