# 15 Calcul des consommations d'auxiliaires des installations de chauffage (Caux_ch) et d'ECS (Caux_ecs)

Les consommations des auxiliaires des installations de chauffage, de refroidissement et d'ECS sont la somme des consommations des auxiliaires de génération et de distribution.

Consommation des auxiliaires des installations de chauffage :

$$
Caux\_ch = Caux\_gen\_ch + Caux\_dist\_ch
$$

Avec :
- Caux_gen_ch : consommation annuelle des auxiliaires de génération de l'installation de chauffage (Wh) :

$$
Caux\_gen\_ch = Qaux\_g\_ch
$$

- Qaux_g_ch : consommation annuelle des auxiliaires de génération de l'installation de chauffage (Wh)

- Caux_dist_ch : consommation annuelle des auxiliaires de distribution de l'installation de chauffage (Wh)

Consommation des auxiliaires des installations d'ECS :

$$
Caux\_ecs = Caux\_gen\_ecs + Caux\_dist\_ecs
$$

Avec :
- Caux_gen_ecs : consommation annuelle des auxiliaires de génération de l'installation d'ECS (Wh)

$$
Caux\_gen\_ecs = Qaux\_g\_ecs
$$

- Qaux_g_ecs : consommation annuelle des auxiliaires de génération de l'installation d'ECS (Wh)

- Caux_dist_ecs : consommation annuelle des auxiliaires de distribution de l'installation d'ECS (Wh) :

$$
Caux\_dist\_ecs = Qcir\_b + Qtrac
$$

- Qcir_b : consommation annuelle du circulateur de bouclage (Wh)
- Qtrac : consommation annuelle du traceur (Wh)

Les consommations des auxiliaires de distribution de chauffage et d'ECS sont prises nulles pour les installations individuelles en l'absence d'un circulateur externe au générateur.

Pour les installations de refroidissement, les consommations des auxiliaires de génération sont prises en compte dans le SEER (EER). Seules les consommations des auxiliaires de distribution sont donc à comptabiliser :

$$
Caux\_fr = Caux\_dist\_fr
$$

Avec :
- Caux_dist_fr : consommation annuelle des auxiliaires de distribution de l'installation de refroidissement (Wh)
