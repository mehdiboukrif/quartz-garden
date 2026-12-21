# Plan : mise à jour de janvier 2027 (méthode 3CL, arrêté du 7 décembre 2026)

_Rédigé le 21 décembre 2026._

## Mise en production effectuée le 21 décembre 2026

La mise à jour de janvier 2027 est en ligne sur www.methode3cl.com depuis le 21 décembre 2026 (commit `351a6248` sur `main`), à la demande de l'auteur, avant l'entrée en vigueur du 1er janvier 2027 (l'encadré d'accueil et les mentions « Modifié au 1er janvier 2027 » l'indiquent).

**Retour à la version précédente** (méthode d'octobre 2021, site v5) : GitHub → Actions → « Deploy Quartz site to GitHub Pages » → Run workflow, champ `ref` = `bd45ad92`.

## Objectif

Publier sur www.methode3cl.com la méthode à jour au 1er janvier 2027, en rendant les changements **faciles à repérer** pendant plusieurs mois (surlignage jaune, encadrés, page « Modifications de janvier 2027 »), et communiquer dessus sur LinkedIn et Facebook.

## Ce qui est prêt (en recette depuis le 21 décembre 2026)

Recette : https://mehdiboukrif.github.io/quartz-garden-recette/

- Méthode à jour de l'arrêté du 7 décembre 2026 et de ses annexes (points I à XVIII).
- Surlignage **permanent** (plusieurs mois) des modifications, encadrés jaunes « Modifié au 1er janvier 2027 ».
- Page [Modifications de janvier 2027](https://mehdiboukrif.github.io/quartz-garden-recette/evolutions-et-suivi/modifications-de-janvier-2027) (ancienne page « temporaire », renommée et rendue permanente).
- Rubrique « Évolutions et suivi », liée **en tête du Sommaire** et depuis la **page d'accueil**.
- Page d'accueil : grand encadré jaune « Mise à jour de la méthode : janvier 2027 » en haut, image d'illustration retirée, coquille « de de » corrigée.
- Titre et description de la page d'accueil pour les aperçus de liens (LinkedIn, Facebook, Google) : « Méthode de calcul 3CL-DPE 2021 expliquée » (au lieu de « index »).
- Pied de page : « Mehdi Boukrif © année », lien vers https://www.linkedin.com/in/mehdi-boukrif-lille/.
- Recette **non indexée** par les moteurs de recherche (fichier robots.txt), pour ne pas concurrencer le site officiel.

## Implications vérifiées

| Sujet                 | Implication                                                                                                                                                                                                                                                  | Décision / action                                                                                                                                                                                                                                                             |
| --------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Date d'application    | La méthode modifiée s'applique au 1er janvier 2027. Avant cette date, le site officiel doit rester sur la méthode d'octobre 2021.                                                                                                                            | Mise en production le **1er janvier 2027** (ou le premier jour ouvré qui suit).                                                                                                                                                                                               |
| Liens partagés        | Les adresses de la recette (`…github.io/quartz-garden-recette/…`) ne sont pas celles du site officiel. Un lien de recette partagé aujourd'hui restera valable tant que la recette existe, mais n'apporte ni le référencement ni l'audience au site officiel. | Recommandé : publier sur LinkedIn/Facebook **après** la mise en production, avec les liens www.methode3cl.com. Variante : annonce « aperçu » maintenant avec le lien de recette, puis second post le 1er janvier.                                                             |
| Aperçu des liens      | LinkedIn et Facebook affichent le titre, la description et l'image d'aperçu de la page. Titre et description de l'accueil corrigés ; chaque page a déjà son image d'aperçu générée.                                                                          | Vérifier l'aperçu avec l'outil « Post Inspector » de LinkedIn et le « Débogueur de partage » de Facebook **après** la mise en production (ils gardent un cache).                                                                                                              |
| Commentaires HYVOR    | La recette et le site officiel utilisent le même compte et les mêmes identifiants de page : un commentaire posté en recette apparaîtra aussi sur le site officiel.                                                                                           | Ne pas laisser de commentaires de test en recette, ou les supprimer dans la console HYVOR.                                                                                                                                                                                    |
| Référencement         | Les adresses des pages ne changent pas avec cette mise à jour. Deux pages s'ajoutent (rubrique Évolutions).                                                                                                                                                  | Aucune action. Le sitemap est régénéré automatiquement.                                                                                                                                                                                                                       |
| Retour arrière        | Comme pour la bascule v5 : bouton « Run workflow » du déploiement, avec le champ `ref`.                                                                                                                                                                      | Noter le commit de `main` avant la mise en production (actuellement `bd45ad92`).                                                                                                                                                                                              |
| Durée du surlignage   | Le repérage jaune est utile plusieurs mois ; il deviendra du bruit quand une autre mise à jour arrivera.                                                                                                                                                     | Fixer une date de retrait (proposition : **30 juin 2027**) ou le retirer à la prochaine mise à jour de la méthode. Le retrait se fait par script (supprimer les `==`, défaire les encadrés `[!maj2027]`), la page « Modifications de janvier 2027 » restant comme historique. |
| Prochaines évolutions | DPEB (arrêté du 11 juin 2026) et PEF électricité (arrêté du 19 août 2026) touchent surtout l'affichage du DPE et les étiquettes.                                                                                                                             | Pages à développer dans « Évolutions et suivi » ; même mécanisme de repérage si la méthode est touchée.                                                                                                                                                                       |

## Calendrier proposé

| Date                       | Étape                                                                                                                  |
| -------------------------- | ---------------------------------------------------------------------------------------------------------------------- |
| 21-31 décembre 2026        | Relecture en recette (page « Modifications de janvier 2027 »). Corrections éventuelles en recette.                     |
| Avant le 1er janvier       | Préparer les posts LinkedIn et Facebook (texte + visuel), avec les liens du site officiel.                             |
| **1er janvier 2027**       | Mise en production : fusion de la branche dans `main` (publication automatique en 2-3 minutes). Vérification en ligne. |
| 1er-5 janvier 2027         | Vérifier les aperçus de liens (Post Inspector, Débogueur Facebook), puis publier les posts.                            |
| 30 juin 2027 (à confirmer) | Retrait du surlignage jaune ; la page « Modifications de janvier 2027 » reste.                                         |

## Liens à utiliser dans les publications (valables après la mise en production)

- Accueil : https://www.methode3cl.com/
- Ce qui a changé : https://www.methode3cl.com/evolutions-et-suivi/modifications-de-janvier-2027
- Synthèse de l'arrêté : https://www.methode3cl.com/evolutions-et-suivi/arrete-du-7-decembre-2026---nouvelles-technologies
