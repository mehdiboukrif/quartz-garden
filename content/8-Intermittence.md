# 8 Modélisation de l'intermittence

>   Données d'entrée
> - Type de bâtiment
> - Type de chauffage (divisé, central)
> - Type de régulation (par pièce ou non)
> - Equipement d'intermittence (absent, central sans minimum de température, ...)
> - Type d'émetteur (air soufflé, convecteurs, ...)
> - Présence d'un comptage
> - Hauteur moyenne sous plafond

Le facteur d'intermittence traduit les baisses temporaires de température, réalisées pour différentes raisons, absence, ralenti de nuit et éventuellement de façon inégale dans les pièces.

Il est égal au rapport entre les besoins réels, compte tenu d'un comportement moyen des occupants, et les besoins théoriques. Le facteur d'intermittence est donné par la formule :

$$
INT = \frac{Io}{1 + 0{,}1 \times (G - 1)}
$$

Avec :

$$
G = \frac{GV}{Hsp \times Sh}
$$

- GV : déperditions annuelles de l'enveloppe (W/K) (déterminé en [[3-Déperditions GV]])
- Sh : surface habitable (m²)
- Hsp : hauteur moyenne sous plafond (m)

## Facteur I0 - maisons individuelles (chauffage individuel)

**Équipements d'intermittence**

### Inertie légère ou moyenne

==Dans les tableaux ci-dessous, « min. » signifie « minimum de température », « détection » signifie « détection de présence » et « Régulation prédictive » désigne un chauffage piloté par un algorithme de régulation prédictif.==

%% Arrêté du 7 décembre 2026 (partie 8, V, 1°) : tableau remplacé par le tableau 1 de l'annexe II. %%

> [!maj2027] Modifié au 1er janvier 2027 : tableau remplacé (annexe II de l'arrêté) ; colonne « Régulation prédictive » ajoutée

| Chauffage | Régulation par pièce | Émetteur | Absent | Central sans min. | Central avec min. | Par pièce avec min. | Par pièce avec min. + détection | ==Régulation prédictive== |
| --- | --- | --- | :---: | :---: | :---: | :---: | :---: | :---: |
| Divisé | Oui | Air soufflé | 0,84 | 0,83 | 0,81 | 0,77 | 0,75 | ==0,73== |
| Divisé | Oui | Radiateur / Convecteur | 0,84 | 0,83 | 0,81 | 0,77 | 0,75 | ==0,73== |
| Divisé | Oui | Plafond chauffant | 0,84 | 0,83 | 0,81 | 0,77 | 0,75 | ==0,73== |
| Divisé | Oui | Plancher chauffant | 0,90 | 0,89 | 0,88 | 0,86 | - | ==0,82== |
| Central | Oui | Air soufflé | 0,86 | 0,85 | 0,83 | 0,79 | 0,77 | ==0,75== |
| Central | Oui | Radiateur | 0,88 | 0,87 | 0,85 | 0,82 | 0,80 | ==0,78== |
| Central | Oui | Plafond chauffant | 0,88 | 0,87 | 0,85 | 0,82 | 0,80 | ==0,78== |
| Central | Oui | Plancher chauffant | 0,90 | 0,89 | 0,88 | 0,86 | - | ==0,82== |
| Central | Non | Air soufflé | 0,90 | 0,89 | 0,87 | - | - | ==-== |
| Central | Non | Radiateur | 0,91 | 0,90 | 0,88 | - | - | ==-== |
| Central | Non | Plafond chauffant | 0,91 | 0,90 | 0,88 | - | - | ==-== |
| Central | Non | Plancher chauffant | 0,92 | 0,91 | 0,90 | - | - | ==-== |

### Inertie lourde ou très lourde

%% Arrêté du 7 décembre 2026 (partie 8, V, 2°) : tableau 2 de l'annexe II inséré. %%

> [!maj2027] Modifié au 1er janvier 2027 : tableau remplacé (annexe II de l'arrêté) ; colonne « Régulation prédictive » ajoutée

| Chauffage | Régulation par pièce | Émetteur | Absent | Central sans min. | Central avec min. | Par pièce avec min. | Par pièce avec min. + détection | ==Régulation prédictive== |
| --- | --- | --- | :---: | :---: | :---: | :---: | :---: | :---: |
| Divisé | Oui | Air soufflé | 0,86 | 0,85 | 0,83 | 0,80 | 0,78 | ==0,76== |
| Divisé | Oui | Radiateur / Convecteur | 0,86 | 0,85 | 0,83 | 0,80 | 0,78 | ==0,76== |
| Divisé | Oui | Plafond chauffant | 0,86 | 0,85 | 0,83 | 0,80 | 0,78 | ==0,76== |
| Divisé | Oui | Plancher chauffant | 0,92 | 0,91 | 0,90 | 0,88 | - | ==0,84== |
| Central | Oui | Air soufflé | 0,88 | 0,87 | 0,85 | 0,82 | 0,80 | ==0,78== |
| Central | Oui | Radiateur | 0,90 | 0,89 | 0,87 | 0,85 | 0,82 | ==0,81== |
| Central | Oui | Plafond chauffant | 0,90 | 0,89 | 0,87 | 0,85 | 0,82 | ==0,81== |
| Central | Oui | Plancher chauffant | 0,92 | 0,91 | 0,90 | 0,88 | - | ==0,84== |
| Central | Non | Air soufflé | 0,91 | 0,91 | 0,89 | - | - | ==-== |
| Central | Non | Radiateur | 0,93 | 0,92 | 0,90 | - | - | ==-== |
| Central | Non | Plafond chauffant | 0,93 | 0,92 | 0,90 | - | - | ==-== |
| Central | Non | Plancher chauffant | 0,94 | 0,93 | 0,92 | - | - | ==-== |

Une maison individuelle branchée sur un réseau collectif de fourniture d'énergie pour le chauffage sera traitée comme une maison individuelle avec un chauffage individuel central.

## Facteur I0 - immeubles collectifs avec chauffage individuel

%% Arrêté du 7 décembre 2026 (partie 8, V, 3°) : tableau remplacé par le tableau 3 de l'annexe II. %%

> [!maj2027] Modifié au 1er janvier 2027 : tableau remplacé (annexe II de l'arrêté) ; colonne « Régulation prédictive » ajoutée

| Chauffage | Régulation par pièce | Émetteur | Absent | Central sans min. | Central avec min. | Par pièce avec min. | Par pièce avec min. + détection | ==Régulation prédictive== |
| --- | --- | --- | :---: | :---: | :---: | :---: | :---: | :---: |
| Divisé | Oui | Air soufflé | 0,90 | 0,89 | 0,88 | 0,86 | 0,83 | ==0,82== |
| Divisé | Oui | Radiateur / Convecteur | 0,90 | 0,89 | 0,88 | 0,86 | 0,83 | ==0,82== |
| Divisé | Oui | Plafond chauffant | 0,90 | 0,89 | 0,88 | 0,86 | 0,83 | ==0,82== |
| Divisé | Oui | Plancher chauffant | 0,95 | 0,94 | 0,93 | 0,91 | - | ==0,86== |
| Central | Oui | Air soufflé | 0,91 | 0,90 | 0,89 | 0,87 | 0,84 | ==0,83== |
| Central | Oui | Radiateur | 0,93 | 0,92 | 0,91 | 0,89 | 0,86 | ==0,85== |
| Central | Oui | Plafond chauffant | 0,93 | 0,92 | 0,91 | 0,89 | 0,86 | ==0,85== |
| Central | Oui | Plancher chauffant | 0,95 | 0,94 | 0,93 | 0,91 | - | ==0,86== |
| Central | Non | Air soufflé | 0,95 | 0,94 | 0,93 | - | - | ==-== |
| Central | Non | Radiateur | 0,96 | 0,95 | 0,94 | - | - | ==-== |
| Central | Non | Plafond chauffant | 0,96 | 0,95 | 0,94 | - | - | ==-== |
| Central | Non | Plancher chauffant | 0,97 | 0,96 | 0,95 | - | - | ==-== |

## Facteur I0 - immeubles collectifs avec chauffage collectif

### Absence de comptage individuel

%% Arrêté du 7 décembre 2026 (partie 8, V, 4°) : tableau remplacé par le tableau 4 de l'annexe II (partie « Absence de comptage individuel »). %%

> [!maj2027] Modifié au 1er janvier 2027 : tableau remplacé (annexe II de l'arrêté) ; colonne « Régulation prédictive » ajoutée

| Chauffage | Régulation par pièce | Émetteur | Absent | Central collectif | Central collectif + détection | ==Régulation prédictive== |
| --- | --- | --- | :---: | :---: | :---: | :---: |
| Central | Oui | Air soufflé | 1,01 | 0,99 | 0,96 | ==0,94== |
| Central | Oui | Radiateur | 1,03 | 1,01 | 0,98 | ==0,96== |
| Central | Oui | Plafond chauffant | 1,03 | 1,01 | 0,98 | ==0,96== |
| Central | Oui | Plancher chauffant | 1,05 | 1,03 | - | ==0,98== |
| Central | Non | Air soufflé | 1,03 | 1,01 | - | ==0,96== |
| Central | Non | Radiateur | 1,05 | 1,03 | - | ==0,98== |
| Central | Non | Plafond chauffant | 1,05 | 1,03 | - | ==0,98== |
| Central | Non | Plancher chauffant | 1,07 | 1,05 | - | ==1,00== |

### Présence d'un comptage individuel

%% Arrêté du 7 décembre 2026 (partie 8, V, 4°) : tableau remplacé par le tableau 4 de l'annexe II (partie « Présence d'un comptage individuel »). %%

> [!maj2027] Modifié au 1er janvier 2027 : tableau remplacé (annexe II de l'arrêté) ; colonne « Régulation prédictive » ajoutée

| Chauffage | Régulation par pièce | Émetteur | Absent | Central collectif | Central collectif + détection | ==Régulation prédictive== |
| --- | --- | --- | :---: | :---: | :---: | :---: |
| Central | Oui | Air soufflé | 0,93 | 0,91 | 0,88 | ==0,86== |
| Central | Oui | Radiateur | 0,95 | 0,93 | 0,90 | ==0,88== |
| Central | Oui | Plafond chauffant | 0,95 | 0,93 | 0,90 | ==0,88== |
| Central | Oui | Plancher chauffant | 0,97 | 0,95 | - | ==0,90== |
| Central | Non | Air soufflé | 0,95 | 0,93 | - | ==0,88== |
| Central | Non | Radiateur | 0,97 | 0,95 | - | ==0,90== |
| Central | Non | Plafond chauffant | 0,97 | 0,95 | - | ==0,90== |
| Central | Non | Plancher chauffant | 0,99 | 0,97 | - | ==0,92== |

En immeuble collectif, le chauffage mixte, c'est-à-dire dont une partie est facturée collectivement et une autre individuellement, est traité au niveau de l'intermittence comme un système collectif avec comptage individuel.

Seule l'intermittence de l'appoint est prise en compte sur les installations base + appoint. Une régulation zonale peut être considérée comme une régulation pièce par pièce.

%% Arrêté du 7 décembre 2026 (partie 8, V, 5° et 6°) : ajout de la puce « Piloté par un algorithme de régulation prédictif du chauffage » à la fin des sous-listes « En chauffage individuel » et « En chauffage collectif ». %%
L'équipement d'intermittence peut être :

- En chauffage individuel
	- Absent : pas d'équipement permettant de programmer des réduits de température ;
	- Central sans minimum de température : équipements permettant une programmation seulement de la fonction marche arrêt et donc ne garantissant pas un minimum de température ;
	- Central avec un minimum de température : équipement pouvant assurer :
		- Centralement un ralenti ou un abaissement de température fixe, non modifiable par l'occupant, ainsi que la fonction hors gel ;
		- Centralement un ralenti ou un abaissement de température au choix de l'occupant ;
	- Pièce par pièce avec minimum de température : équipement permettant d'obtenir par pièce un ralenti ou un abaissement de température fixe, non modifiable par l'occupant.
	- ==Piloté par un algorithme de régulation prédictif du chauffage : équipement de contrôle adaptatif de l'activation. Une fonction d'anticipation permettant d'activer le chauffage de façon optimale pour atteindre la température de consigne de la zone au moment souhaité. Cet équipement est capable d'adapter la consommation de chauffage du logement en fonction des prévisions météo.==

- En chauffage collectif
	- Absent : pas de réduit de nuit ;
	- Central collectif : possibilité de ralenti de nuit.
	- ==Piloté par un algorithme de régulation prédictif du chauffage : équipement de contrôle adaptatif de l'activation. Une fonction d'anticipation permettant d'activer le chauffage de façon optimale pour atteindre la température de consigne de la zone au moment souhaité. Cet équipement est capable d'adapter la consommation de chauffage du logement en fonction des prévisions météo.==

Un plancher chauffant avec une régulation zone jour/zone nuit peut être associée à une régulation pièce par pièce.

Un poêle sera modélisé comme un radiateur/convecteur pour la détermination de l'intermittence.

Un système de chauffage divisé est un système pour lequel la génération et l'émission sont confondues. C'est le cas des convecteurs électriques, planchers chauffants électriques, ...

Un système de chauffage central comporte un générateur central, individuel ou collectif, et une distribution par fluide chauffant : air ou eau.

**Partie suivante** [[9-Consommation de chauffage (Cch)]]