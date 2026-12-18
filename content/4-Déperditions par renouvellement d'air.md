# 4-Déperditions par renouvellement d'air 

```
Données d'entrée :
- Type de bâtiment
- Surface des parois déperditives hors plancher bas
- Surface habitable
- Nombre de niveaux
- Hauteur moyenne sous plafond
- Type de ventilation
- Année de construction ou de l'installation
- Zone climatique
```

Les déperditions DR par renouvellement d'air par degré d'écart entre l'intérieur et l'extérieur (W/K) sont données par la formule suivante :

$$
DR = Hvent + Hperm
$$

### Hvent
Hvent : Déperdition thermique par renouvellement d'air due au système de ventilation par degré d'écart entre l'intérieur et l'extérieur (W/K) :

$$
Hvent = 0{,}34 \times Qvarep_{conv} \times Sh
$$

- $Qvarep_{conv}$ : débit d'air extrait conventionnel par unité de surface habitable (m³/(h.m²)) (voir tableau par type de ventilation ci-après)
- Sh : surface habitable (m²)
- 0,34 : chaleur volumique de l'air (Wh/(m³.K))

### Hperm
Hperm : déperdition thermique par renouvellement d'air due au vent ==et à l'aération== par degré d'écart entre l'intérieur et l'extérieur (W/K) :

$$
Hperm = 0{,}34 \times Qvinf
$$

- **Qvinf : débit d'air dû aux infiltrations liées au vent (m³/h) :**

> [!maj2027] Modifié au 1er janvier 2027 : formule de Qvinf (ajout de l'aération)
> $$
> Qvinf = \frac{Hsp \times Sref \times n_{50} \times e}{1 + \dfrac{f}{e} \times \left( \dfrac{Qvasouf_{conv} - (Qvarep_{conv} + Qvaerat_{conv})}{Hsp \times n_{50}} \right)^{2}} + Qvaerat_{conv} \times Sref
> $$

%% Arrêté du 7 décembre 2026 (partie 4, 2°) : nouvelle formule de Qvinf, qui ajoute l'aération. L'arrêté écrit Sref (surface de référence) là où la méthode de 2021 écrivait Sh. %%

- Hsp : hauteur moyenne sous plafond (m)
- Sh : surface habitable (m²)
- $Qvasouf_{conv}$ : débit volumique conventionnel à souffler (m³/(h.m²)) (voir tableau par type de ventilation ci-après)
- $Qvarep_{conv}$ : débit volumique conventionnel à reprendre (m³/(h.m²)) (voir tableau par type de ventilation ci-après)
- ==$Qvaerat_{conv}$ : débit volumique conventionnel d'aération (m³/(h.m²)) (voir tableau par type de ventilation ci-après)==
- e et f sont des coefficients de protection prenant les valeurs tabulées ci-dessous :

| Coefficient | Plusieurs façades exposées | Une seule façade exposée |
| :---------: | :------------------------: | :----------------------: |
|      e      |            0,07            |           0,02           |
|      f      |             15             |            20            |

Une façade exposée est une façade donnant sur l'extérieur.

- **$n_{50}$ : Renouvellement d'air sous 50 Pascals (h⁻¹) :**

$$
n_{50} = \frac{Q_{4Pa}}{\left( \dfrac{4}{50} \right)^{\frac{2}{3}} \times Hsp \times Sh}
$$

- **$Q_{4Pa}$ : perméabilité sous 4 Pa de la zone (m³/h) :**

$$
Q_{4Pa} = Q_{4Paenv} + 0{,}45 \times Smea_{conv} \times Sh
$$

- $Smea_{conv}$ : somme des modules d'entrée d'air sous 20 Pa par unité de surface habitable (m³/(h.m²)) (voir tableau par type de ventilation ci-après)

- **$Q_{4Paenv}$ : perméabilité de l'enveloppe (m³/h) :**

$$
Q_{4Paenv} = Q_{4Paconv/m^{2}} \times Sdep
$$

- Sdep : surface des parois déperditives hors plancher bas (m²)

- $Q_{4Paconv/m^{2}}$ : valeur conventionnelle de la perméabilité sous 4 Pa (m³/(h.m²)) :

| $Q_{4Paconv/m^{2}}$  | Avant <br> 1948 | 1948-<br> 1974 | 1975-<br> 2005 | 2006-<br> 2012 | >2012 |
| :-------------------------------: | :-------------: | :------------: | :------------: | :------------: | :---: |
|       Appartement/Immeuble        |       4,6       |       2        |      1,5       |      1,5       |   1   |
|              Maison               |       3,3       |      2,2       |      1,9       |      1,3       |  0,6  |

Pour les bâtiments qui ont fait l'objet d'une mesure d'étanchéité à l'air moins de deux ans avant le diagnostic, la valeur mesurée de $Q_{4Paconv/m^{2}}$ peut être saisie.

Pour les bâtiments ou logements construits avant 1948 avec une isolation des murs et/ou du plafond (isolation de plus de 50 % des surfaces), $Q_{4Paconv/m^{2}} = 2$ m³/(h.m²)

Pour les bâtiments ou logements construits entre 1948 et 1974 avec une isolation des murs et/ou du plafond (isolation de plus de 50 % des surfaces), $Q_{4Paconv/m^{2}} = 1{,}9$ m³/(h.m²)

Pour les bâtiments ou logements construits avant 1948 et dont les menuiseries possèdent des joints, $Q_{4Paconv/m^{2}} = 2{,}5$ m³/(h.m²). On considère cette condition respectée si les menuiseries représentant plus de 50 % de la surface totale possèdent des joints.

> [!NOTE] Étanchéité à l'air
> - Seule  la  mesure  réalisée  moins  de  2  ans  avant  le  diagnostic,  par  un  opérateur  autorisé  est acceptée. L’annuaire disponible sur le site du ministère ou de Qualibat fait foi ;

|                       Type de ventilation                       | $Qvarep_{conv}$ (m³/(h.m²)) | ==$Qvaerat_{conv}$ (m³/(h.m²))== | $Qvasouf_{conv}$ (m³/(h.m²)) | $Smea_{conv}$ (m³/(h.m²)) |
| :-------------------------------------------------------------: | :-------------------------------------------------------------------------------------------: |:---:| :--------------------------------------------------------------------------------------------: | :-----------------------------------------------------------------------------------------: |
| ==Aération par ouverture des fenêtres== | ==0== | ==1,2== |                                              1,2                                               |                                              0                                              |
|         Ventilation par entrées d'air hautes et basses          |                                             2,23                                              | ==0== |                                               0                                                |                                              4                                              |
|                  VMC SF Auto réglable < 1982                   |                                             1,97                                              | ==0== |                                               0                                                |                                              2                                              |
|               VMC SF Auto réglable de 1982 à 2000               |                                             1,65                                              | ==0== |                                               0                                                |                                              2                                              |
|               VMC SF Auto réglable de 2001 à 2012               |                                             1,50                                              | ==0== |                                               0                                                |                                              2                                              |
|                 VMC SF Auto réglable après 2012                 |                                             1,32                                              | ==0== |                                               0                                                |                                              2                                              |
|                      VMC SF Hygro A < 2001                      |                                             1,50                                              | ==0== |                                               0                                                |                                              2                                              |
|                  VMC SF Hygro A de 2001 à 2012                  |                                             1,44                                              | ==0== |                                               0                                                |                                              2                                              |
|                    VMC SF Hygro A après 2012                    |                                             1,16                                              | ==0== |                                               0                                                |                                              2                                              |
|                        VMC SF Gaz < 2001                        |                                             1,59                                              | ==0== |                                               0                                                |                                              2                                              |
|                    VMC SF Gaz de 2001 à 2012                    |                                             1,53                                              | ==0== |                                               0                                                |                                              2                                              |
|                      VMC SF Gaz après 2012                      |                                             1,22                                              | ==0== |                                               0                                                |                                              2                                              |
|                      VMC SF Hygro B < 2001                      |                                             1,36                                              | ==0== |                                               0                                                |                                             1,5                                             |
|                  VMC SF Hygro B de 2001 à 2012                  |                                             1,24                                              | ==0== |                                               0                                                |                                             1,5                                             |
|                    VMC SF Hygro B après 2012                    |                                             1,09                                              | ==0== |                                               0                                                |                                             1,5                                             |
|                VMC Basse pression Auto-réglable                 |                                             1,97                                              | ==0== |                                               0                                                |                                              2                                              |
|                   VMC Basse pression Hygro A                    |                                             1,30                                              | ==0== |                                               0                                                |                                              2                                              |
|                   VMC Basse pression Hygro B                    |                                             1,24                                              | ==0== |                                               0                                                |                                             1,5                                             |
|         VMC DF individuelle avec échangeur ≤ 2012          |                                             0,60                                              | ==0== |                                              0,6                                               |                                              0                                              |
|          VMC DF individuelle avec échangeur après 2012          |                                             0,26                                              | ==0== |                                              0,26                                              |                                              0                                              |
|          VMC DF collective avec échangeur ≤ 2012           |                                             0,75                                              | ==0== |                                              0,75                                              |                                              0                                              |
|           VMC DF collective avec échangeur après 2012           |                                             0,46                                              | ==0== |                                              0,46                                              |                                              0                                              |
|                VMC DF sans échangeur ≤ 2012                |                                             1,65                                              | ==0== |                                              1,65                                              |                                              0                                              |
|                VMC DF sans échangeur après 2012                 |                                             1,32                                              | ==0== |                                              1,32                                              |                                              0                                              |
|                Ventilation naturelle par conduit                |                                             2,23                                              | ==0== |                                               0                                                |                                              4                                              |
|                   Ventilation hybride < 2001                   |                                             1,52                                              | ==0== |                                               0                                                |                                              3                                              |
|               Ventilation hybride de 2001 à 2012                |                                             1,33                                              | ==0== |                                               0                                                |                                              3                                              |
|                 Ventilation hybride après 2012                  |                                             1,17                                              | ==0== |                                               0                                                |                                              3                                              |
|       Ventilation hybride avec entrées d'air hygro < 2001       |                                             1,52                                              | ==0== |                                               0                                                |                                              2                                              |
|     Ventilation hybride avec entrées d'air hygro de 2001 à 2012 |                                             1,33                                              | ==0== |                                               0                                                |                                              2                                              |
|     Ventilation hybride avec entrées d'air hygro après 2012     |                                             1,17                                              | ==0== |                                               0                                                |                                              2                                              |
|     Ventilation mécanique sur conduit existant ≤ 2012      |                                             2,24                                              | ==0== |                                               0                                                |                                              4                                              |
|      Ventilation mécanique sur conduit existant après 2012      |                                             1,97                                              | ==0== |                                               0                                                |                                              4                                              |
| Ventilation naturelle par conduit avec entrées d'air <br> hygro |                                             2,23                                              | ==0== |                                               0                                                |                                              3                                              |
|           Puits climatique sans échangeur ≤ 2012           |                                             0,99                                              | ==0== |                                              0,99                                              |                                              0                                              |
|           Puits climatique sans échangeur après 2012            |                                             0,79                                              | ==0== |                                              0,79                                              |                                              0                                              |
|           Puits climatique avec échangeur ≤ 2012           |                                             0,36                                              | ==0== |                                              0,36                                              |                                              0                                              |
|           Puits climatique avec échangeur après 2012            |                                             0,16                                              | ==0== |                                              0,16                                              |                                              0                                              |

### Cas des VMC par insufflation :

Les VMC par insufflation sont traitées comme des VMC simple flux autoréglables et avec les mêmes caractéristiques selon les années d'installation.

### Cas des puits climatiques (intégrés au tableau ci-dessus) :

Le puits climatique est considéré comme une VMC double flux faisant rentrer dans le logement de l'air à une température proche de celle du sol.

Par hypothèse la température moyenne en sortie du puits canadien est de 12 °C. La température moyenne extérieure d'Octobre à Avril est de 8 °C.

La modélisation du puits climatique est donc comparable à une celle d'une VMC double flux avec une correction sur les températures → $correction = \dfrac{Tint - 12}{Tint - 8} = 0{,}6$ appliquée pour obtenir les valeurs présentes dans le tableau.

%% Faire un graphe avec les qvarep_conv sur flourish ? Voir aussi dans l'idéal un petit bout de no code pour calculer les déperditions par la ventilation%%

**Partie suivante  [[5-Consommations d'auxiliaires de ventilation]]**