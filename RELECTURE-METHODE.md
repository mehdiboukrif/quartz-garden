# Relecture de la méthode 3CL : bilan et points à trancher

_Relecture du 18 décembre 2026 : toutes les pages comparées au PDF officiel « Annexe 1 - Méthode de calcul 3CL-DPE 2021 » (`METHODE_calcul_3CL_oct2021.pdf`, Drive)._

## Bilan

- **Toutes les formules** sont en LaTeX propre et identiques à celles du PDF. Il ne reste aucune formule en image, aucune erreur de formule et aucun `$`, `\frac` ou `\_` affiché en clair.
- **Mise en forme** : gras et surlignages fermés, phrases collées séparées, puces et tableaux réparés, unités sorties des formules.
- **Images hébergées chez Mathpix** : les 5 images restantes (illustrations) sont copiées dans `content/assets/` ; aucun lien externe ne subsiste.
- **Chapitre 15** : pages en double supprimées, avec redirection de leurs anciennes adresses.

## Erreurs de fond corrigées d'après le PDF

| Page                    | Correction                                                                                                                                         | PDF        |
| ----------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------- | ---------- |
| 3.2.2 Upb               | Tableau terre-plein « avant 2001 » : 5 colonnes (3,4 / 1,5 / 0,85 / 0,59 / 0,46) au lieu de 7, dont deux colonnes en double et 0,6 au lieu de 0,59 | p. 19      |
| 3.2.3 Uph               | Tableau **Uph_tab** ajouté : il manquait                                                                                                           | p. 21      |
| 3.3.1 Vitrage           | Double vitrage horizontal, air sec : ligne 18 mm (2,9 / 1,5) ajoutée                                                                               | p. 24      |
| 3.3.1 Vitrage           | Triple vitrage vertical, air sec : ligne 16 mm ajoutée, valeurs 18 et 20 mm recalées                                                               | p. 25      |
| 4 Renouvellement d'air  | Q4Paconv/m², maison avant 1948 : **3,3** (et non 3,2)                                                                                              | p. 39      |
| 6.2.2 Fe                | « Omb : » manquant à l'étape 3                                                                                                                     | p. 49      |
| 13.2.1 Profil de charge | Formule manquante ajoutée : Tch_x_dim = min(Tch_x / Cdimref ; 1)                                                                                   | p. 80      |
| 13.2.2.4 Puissances     | GV_immeuble = GV_appartement × Sh_immeuble / **Sh_appartement** (le site divisait par Sh)                                                          | p. 90      |
| 13.2.2.4 Puissances     | Pecs semi-accumulation : 5 − 1,751 × (Vs − 20) **/ 65** (terme tronqué)                                                                            | p. 91      |
| 16.2 Électricité        | Ligne ajoutée : « En immeuble collectif : Ccom_ecl = 1,1 kWhef/(m².an) »                                                                           | p. 105     |
| 17.1 DPE immeuble       | Formule Q_gen_rec_j_immeuble (en image) convertie, indice « i » rétabli ; définition de Sh_moy_systeme_i (en image) rétablie                       | p. 109-111 |
| 18.1 Zones climatiques  | **18 départements manquaient** : 15, 18, 19, 24, 25, 26, 46, 49, 50, 56, 57, 58, 78, 81, 82, 88, 89, 90                                            | p. 120-121 |
| 18.3.3 Données > 800 m  | Nref (21 °C), octobre, H3 : « - » (le site affichait 720)                                                                                          | p. 143     |

Les 936 lignes des tableaux climatiques (18.2 à 18.5) ont été comparées une à une au PDF : elles sont maintenant toutes conformes.

## Erreurs probables du PDF lui-même, gardées telles quelles (à vous de trancher)

| Page             | Ce que dit le PDF                                                         | Correction probable                              |
| ---------------- | ------------------------------------------------------------------------- | ------------------------------------------------ |
| 3 GV (p. 7)      | « Umensuiserie »                                                          | Corrigé en « Umenuiserie » sur le site           |
| 4 (p. 39)        | Q₄pa (minuscule) au numérateur de n50                                     | Q4Pa : harmonisé sur le site                     |
| 6.1 (p. 44)      | « Ei » dans la formule de Asj, qui utilise E_j                            | E_j                                              |
| 6.3 (p. 52)      | « T : coefficient de transparence … (m²) »                                | sans unité                                       |
| 9.4 (p. 63)      | indices `Cch2_sbd1`, `Cch2_sbd2`                                          | `sdb1`, `sdb2` (salle de bains)                  |
| 9.10 (p. 67)     | « installation i associée à la surface Sh_j »                             | Sh_i                                             |
| 13.2.2.3 (p. 89) | Bois 2004-2012, Pn ≤ 70 : Qp0 tronqué « 0,085 * Pn.* »                    | 0,085 × Pn × Pn^-0,4 (comme les lignes voisines) |
| 15.2.3 (p. 101)  | Q_trac = Σ_j Q_col,vc,j + Q_col,hvc,j (sans parenthèses)                  | Σ_j (Q_col,vc,j + Q_col,hvc,j)                   |
| 17.1 (p. 109)    | Exemple : « 4/10 × 101 » logements pour l'installation B, qui en compte 6 | 6/10                                             |

## Choix de présentation

- 13.2.1 : le coefficient de pondération final est écrit avec une somme Σ (formule trop large pour l'écran sous sa forme développée).
- Les chiffres « collés » des variables (Cch1, Ich2, Sh1…) restent sur la ligne, comme dans le PDF.
- Mots soulignés du PDF (« Si … : ») rendus en **gras**.
- Cellules fusionnées du PDF : impossibles en Markdown, la valeur est répétée ou la cellule laissée vide.

## Encore à faire de votre côté

- **7 illustrations manquantes** : voir `IMAGES-MANQUANTES.md`.
- **3 liens vers des notes jamais publiées** : « Lexique - guide CEREMA juillet 2024 v3 » (depuis 3-Déperditions GV), « Dimensions des ponts thermiques » (depuis 3.4.5), « Étanchéité à l'air » (depuis 4). À publier, ou à retirer.
- Dans l'encadré « Guide DPE CEREMA » de « 9-Consommation de chauffage (Cch) », la phrase « Si vous ne pouvez pas obtenir de documentation et que vous ne pouvez pas accéder à certains équipements (en collectif notamment), » s'arrête net : la fin semble manquer.
