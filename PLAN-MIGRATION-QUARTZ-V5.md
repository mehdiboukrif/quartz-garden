# Plan de migration : Quartz v4 → Quartz v5 (www.methode3cl.com)

_Rédigé le 18 décembre 2026. État : **plan à valider**, rien n'a encore été modifié dans le site._

## 🎯 Objectif (goal)

Faire tourner www.methode3cl.com sur **la dernière version de Quartz (v5.5.0, publiée le 5 décembre 2026)** :

- tout s'affiche comme aujourd'hui (pas de régression visuelle) ;
- tout fonctionne comme aujourd'hui : navigation, recherche, graphe, sommaire, formules LaTeX, images, **commentaires HYVOR** ;
- **aucun commentaire HYVOR perdu ou détaché de sa page** ;
- les anciens liens (Google, favoris, liens partagés) continuent de marcher ;
- un **retour à la v4 possible en un clic** pendant toute la période de recette (plusieurs semaines si besoin).

---

## 1. État des lieux (constaté dans le dépôt)

### 1.1 Production

| Élément | Constat |
| --- | --- |
| Hébergement | GitHub Pages, dépôt `mehdiboukrif/quartz-garden`, branche `main` |
| Domaine | `methode3cl.com` → redirige vers `www.methode3cl.com` (domaine personnalisé réglé dans GitHub Pages, sans fichier `CNAME`) |
| Déploiement | `.github/workflows/deploy.yml` : chaque push sur `main` reconstruit et publie le site. Dernier déploiement : 8 avril 2026 |
| Version de Quartz | v4 (branche `v4` de l'amont, état du **9 décembre 2025**, juste après la v4.5.2) |
| Contenu | 160 fichiers dans `content/` (117 pages publiées, 42 images), ≈ 5 Mo |
| ⚠️ `baseUrl` | Vaut encore `mehdiboukrif.github.io/quartz-garden` : le sitemap, le flux RSS et les images de partage pointent vers cette adresse au lieu de `www.methode3cl.com` |

### 1.2 Écart entre Quartz v4 et v5

La v5 est une **refonte**, pas une simple mise à jour. Pour vous, cela change cinq choses :

1. **Configuration** : `quartz.config.ts` et `quartz.layout.ts` sont remplacés par un fichier unique `quartz.config.yaml` (+ `quartz.ts` pour les réglages avancés).
2. **Composants et plugins** : ils ne sont plus dans `quartz/components/`, ce sont des paquets npm (`@quartz-community/…`). **Les fichiers que vous aviez modifiés directement (Footer, Explorer, Comments…) n'existent plus** : chaque modification doit être refaite autrement (options, CSS ou composant local).
3. **Adresses des pages (URL)** : la v5 met toutes les URL **en minuscules**. Exemple : `/1-M%C3%A9thode` devient `/1-méthode`. Les 117 pages du site sont concernées.
4. **Rendu du Markdown** : un simple retour à la ligne devient un vrai saut de ligne (comme dans Obsidian) ; chaque paragraphe est enveloppé dans un `div` ; les callouts deviennent des `div` ; les identifiants de titres et d'ancres de blocs changent légèrement.
5. **Outils** : Node.js 22.22 minimum, une étape d'installation des plugins (`npx quartz plugin install`), un fichier `quartz.lock.json` à versionner.

L'historique de votre dépôt n'a **aucun lien git avec celui de Quartz** (fichiers déposés via « upload »). La commande `npx quartz upgrade` ne fonctionnera donc pas : on part d'une copie propre de la v5.5.0 et on y reporte vos personnalisations une à une.

### 1.3 Inventaire de vos personnalisations (12 fichiers + 2 fichiers de config)

Comparaison faite fichier par fichier avec la version d'origine de Quartz.

| # | Personnalisation (ticket) | Fichier v4 | Ce qu'on fait en v5 | Difficulté |
| --- | --- | --- | --- | --- |
| P1 | **Commentaires HYVOR** (`website-id` 11990, un fil par page, thème clair/sombre, correctif du support HYVOR `hyvorTalkStyles.stylesheet = undefined`) | `Comments.tsx`, `comments.hyvor_talk.inline.ts` | Le plugin officiel des commentaires v5 ne gère **que Giscus** (la PR #2219 que HYVOR avait proposée à Quartz a été fermée sans fusion en mai 2026). → On recrée un **composant local** dans le dépôt, branché via `quartz.ts`. Voir §4. | 🔴 Élevée |
| P2 | Pied de page « Slowtherm © année », sans crédit Quartz (T3, T16) | `Footer.tsx` | Option `message` du plugin Footer + `links: {}` + CSS pour masquer la ligne « Créé avec Quartz » | 🟢 Faible |
| P3 | Titre « Explorateur » supprimé, explorateur toujours visible (T7) | `Explorer.tsx` | CSS (masquer le bouton titre), sinon option `title` | 🟢 Faible |
| P4 | Clic sur un dossier = ouvre la page **et** déplie le dossier (T18) | `explorer.inline.ts` | À vérifier dans le plugin Explorer v5. Si le comportement n'existe pas : petit script local ou copie du plugin (§4 de la doc « Customizing components ») | 🟠 Moyenne |
| P5 | Dossiers repliés par défaut, pas de mémorisation, tri numérique (T13, T18) | `quartz.layout.ts` | Options natives : `folderDefaultState: collapsed`, `useSavedState: false`, tri naturel par défaut | 🟢 Faible |
| P6 | Style du menu latéral (tailles, graisses, couleurs, survol) (T4, T6) | `explorer.scss`, `custom.scss` | Report dans `custom.scss`, sélecteurs à revérifier | 🟠 Moyenne |
| P7 | Tailles des titres H1–H4, interligne des tableaux (T16, issue 21) | `base.scss` | Report dans `custom.scss` (en v5, il passe avant les styles de Quartz) | 🟢 Faible |
| P8 | Tableaux compacts avec grille (T10) | `custom.scss` | Report tel quel, à vérifier | 🟢 Faible |
| P9 | Callouts info/note neutres (T1) | `custom.scss` | Report ; les callouts sont maintenant des `div` → sélecteurs à vérifier | 🟠 Moyenne |
| P10 | Page d'accueil sans espace vide en haut (T23) | `custom.scss` | ⚠️ La règle `article > p:first-child` ne marchera plus (paragraphes enveloppés dans un `div`). À réécrire | 🟠 Moyenne |
| P11 | Dates masquées dans les pages de dossiers (T14) | `custom.scss` | Report ; les titres de liste passent de `h3` à `h2` → à vérifier | 🟢 Faible |
| P12 | Titre et métadonnées de page supprimés (T7) | `quartz.layout.ts` | Désactiver les plugins `article-title` et `content-meta` dans le YAML | 🟢 Faible |
| P13 | Graphe réglé (profondeur, forces, tags…) (T2) | `quartz.layout.ts` | Options du plugin Graph dans le YAML | 🟢 Faible |
| P14 | Tri des pages de dossiers par titre, numérique (T13) | `quartz.config.ts` | Option de tri du plugin FolderPage (à vérifier), sinon `quartz.ts` | 🟠 Moyenne |
| P15 | Thème : police Inter, couleurs, `fr-FR`, titre « 3CL 2021 » | `quartz.config.ts` | `configuration` du YAML (on garde vos couleurs, pas les nouvelles de la v5) | 🟢 Faible |
| P16 | Favicon « 3CL » (T 0d543ef) | `quartz/static/icon.png` | Copie du fichier | 🟢 Faible |
| P17 | LaTeX KaTeX (corrections de formules, sections 4, 9.10, 11.4, 15.2.3, 17.2) | contenu | Plugin `latex` (KaTeX) ; recontrôler chacune de ces pages | 🟠 Moyenne |
| P18 | Port 5000 / écoute `0.0.0.0` (Replit) | `cli/args.js`, `cli/handlers.js` | Plus utile si Replit est abandonné ; sinon option `--port` | 🟢 Faible |

À nettoyer au passage : `quartz/.quartz-cache/` versionné par erreur, fichiers Replit (`.replit`, `.upm`, `.local`, `replit.md`) si Replit n'est plus utilisé, `baseUrl` à corriger.

---

## 2. Stratégie de sauvegarde et de versions (pour pouvoir revenir en arrière)

Principe : **on ne touche jamais à `main` tant que la v5 n'est pas validée**, et la v4 reste re-déployable à tout moment.

| Filet de sécurité | Comment | Pour quoi |
| --- | --- | --- |
| **Tag** `v4-prod-final` | posé sur le commit actuellement en production (`4dbdc64`) | Point de retour exact, immuable |
| **Branche** `v4-stable` | copie de `main` avant bascule, protégée contre la suppression | Pouvoir corriger la v4 (contenu urgent) même après la bascule |
| **Release GitHub** `v4-prod-final` | avec en pièce jointe le site **déjà construit** (`public/` zippé) | Restaurer même si un jour la v4 ne se construit plus (dépendances npm disparues) |
| **Déploiement manuel d'une version** | ajouter au workflow un bouton « Run workflow » avec un champ « version à déployer » (`main`, `v4-prod-final`…) | **Retour arrière en un clic**, sans toucher à l'historique git |
| **Export HYVOR** | export des commentaires depuis la console HYVOR (avant bascule, puis chaque semaine pendant la recette) | Aucune perte de commentaires |
| **Référence visuelle** | captures d'écran automatiques des 117 pages (clair + sombre, ordinateur + mobile) sur la v4 | Comparer page par page avec la v5 |

Le **contenu** (`content/`) reste compatible avec les deux versions. Une page ajoutée pendant la recette peut donc être publiée en v4 comme en v5, à condition de ne pas utiliser de fonction propre à la v5.

---

## 3. Déroulé en phases

### Phase 0 : Sécuriser (½ journée, sans impact sur le site)
1. Créer le tag `v4-prod-final`, la branche `v4-stable` et la release avec le site construit.
2. Ajouter le déploiement manuel d'une version au workflow, puis tester un redéploiement de `v4-prod-final` (le site ne change pas, mais la procédure de retour arrière est prouvée).
3. Exporter les commentaires HYVOR et noter leur `page-id` actuel.
4. Prendre les captures de référence et la liste des 117 URL (sitemap).

### Phase 1 : Construire la v5 sur une branche à part (1 à 2 jours)
1. Branche `v5-migration` partant de la v5.5.0 officielle (sans lien avec `main`, comme le recommande la doc Quartz).
2. Copier `content/` et le favicon, rédiger `quartz.config.yaml` (P5, P12, P13, P15) et régler `baseUrl: www.methode3cl.com`.
3. Garder le rendu des retours à la ligne de la v4 (`strictLineBreaks: true`) pour ne pas changer la mise en page des 117 pages.
4. Premier build : corriger les erreurs (la v5 est stricte : frontmatter invalide = arrêt du build, liens cassés signalés).

### Phase 2 : Reporter les personnalisations (1 à 2 jours)
Dans l'ordre du tableau §1.3, **un commit par personnalisation** (avec le numéro de ticket), pour pouvoir annuler finement. Le composant HYVOR passe en premier, car c'est le plus risqué (§4).

### Phase 3 : Recette (2 à 6 semaines, à votre rythme)
1. Publier la v5 sur une **adresse de recette** séparée (voir question Q1), jamais sur www.methode3cl.com.
2. Contrôles automatiques : comparaison visuelle page par page avec la v4, vérification de toutes les anciennes URL (doivent rediriger), recherche, liens internes, formules.
3. Votre recette manuelle avec une checklist (§5). Chaque anomalie = un ticket, corrigé sur `v5-migration`.
4. Pendant ce temps, la production reste en v4. Si vous publiez du contenu, il est reporté sur les deux branches.

### Phase 4 : Bascule (1 heure)
1. Dernier export HYVOR.
2. Fusion de `v5-migration` dans `main` via une pull request (le workflow est mis à jour dans la même PR).
3. Déploiement, puis vérification immédiate : page d'accueil, 10 pages au hasard, anciennes URL, commentaires.

### Phase 5 : Surveillance et retour arrière possible (4 à 8 semaines)
- **Retour arrière** = lancer le workflow manuel avec `v4-prod-final` (ou `v4-stable`) : le site v4 revient en 2 à 3 minutes. Grâce aux `page-id` conservés (§4), les commentaires postés entre-temps restent visibles en v4.
- Suivi des erreurs 404 dans la Google Search Console.
- À la fin de la période : on garde le tag et la release, on peut archiver `v4-stable`.

---

## 4. Point critique : les commentaires HYVOR

**Risque** : aujourd'hui, chaque fil de commentaires est identifié par l'adresse de la page (`page-id = window.location.pathname`, par exemple `/1-M%C3%A9thode`). En v5 les adresses passent en minuscules (`/1-méthode`). Sans précaution, **tous les fils existants seraient détachés de leur page** et les nouveaux commentaires partiraient dans des fils vides. En cas de retour à la v4, ils seraient à nouveau invisibles.

**Solution proposée** :
1. Composant local `HyvorComments` dans le dépôt (reprise de votre script actuel et du correctif HYVOR), branché en `afterBody` via `quartz.ts`. Il réagit toujours à l'événement `nav` de la navigation SPA, qui existe toujours en v5.
2. Le `page-id` n'est **plus calculé à partir de l'URL affichée** : il est figé au moment du build à partir du chemin du fichier, selon la règle de la v4. Il reste donc identique en v4 et en v5, quelle que soit l'URL.
3. Test en recette : vérifier sur 5 pages qui ont déjà des commentaires que le bon fil s'affiche, après une navigation SPA et en revenant en arrière (A → B → A), en mode clair et en mode sombre.
4. En recette, les commentaires sont soit désactivés, soit envoyés vers un site HYVOR de test, pour ne pas polluer la production (question Q3).

Si un jour vous voulez des identifiants plus propres, HYVOR permet de modifier l'identifiant d'une page dans sa console. On pourra le faire plus tard, à froid.

---

## 5. Critères de validation (checklist de recette)

- [ ] Les 117 pages se construisent sans erreur ni avertissement bloquant
- [ ] Comparaison visuelle v4/v5 : aucun écart non voulu (clair, sombre, mobile, ordinateur)
- [ ] Chaque ancienne URL du sitemap v4 mène à la bonne page (directement ou par redirection)
- [ ] Le sitemap et le RSS utilisent `https://www.methode3cl.com/…`
- [ ] Formules LaTeX : pages 4, 9.10, 11.4, 15.2.3, 17.2 et un échantillon d'autres pages
- [ ] Les 42 images s'affichent
- [ ] Menu : dossiers repliés au départ, tri numérique (1, 2, … 10, 11), clic sur dossier = ouverture + dépliage, style et survol identiques
- [ ] Recherche, graphe local et global, sommaire, rétroliens, mode lecture, mode sombre
- [ ] Page d'accueil sans espace vide en haut, sans titre ni métadonnées
- [ ] Pages de dossiers : tri par titre, dates masquées
- [ ] Pied de page « Slowtherm © 2026 » seul
- [ ] HYVOR : bon fil par page, navigation SPA A → B → A, thème clair/sombre, pas d'erreur dans la console
- [ ] Favicon « 3CL »
- [ ] Retour arrière testé (Phase 0)

---

## 6. Questions à trancher avant de démarrer

- **Q1. Où héberger la recette ?** (a) un second dépôt GitHub `quartz-garden-recette` avec sa propre page GitHub (gratuit, même technologie que la prod) ; (b) Netlify (aperçu automatique à chaque commit). → Recommandation : (a), plus proche de la prod.
- **Q2. Nouvelles URL :** acceptez-vous le passage en minuscules (les anciennes URL redirigent automatiquement) ? Voulez-vous aussi **retirer les accents** des URL (`/1-methode` au lieu de `/1-méthode`), avec redirections également ? → Recommandation : oui aux minuscules (inévitable en v5), et retrait des accents (URL plus propres à partager). C'est le bon moment pour le faire, puisque les URL changent de toute façon.
- **Q3. Commentaires HYVOR :** y a-t-il de vrais commentaires de lecteurs en production, ou seulement des tests ? En recette, préférez-vous des commentaires désactivés ou un site HYVOR de test ?
- **Q4. Comment publiez-vous le contenu aujourd'hui ?** (Obsidian + git, interface GitHub, Claude…) Cela détermine comment on synchronise le contenu pendant la recette.
- **Q5. Retours à la ligne :** on garde le rendu actuel (recommandé), ou on adopte celui d'Obsidian (chaque retour à la ligne visible) ?
- **Q6. Durée de la période de retour arrière** après la bascule : 4 semaines ? 8 semaines ?
- **Q7. Replit :** l'utilisez-vous encore ? Sinon, on supprime les fichiers Replit et les réglages de port 5000.
