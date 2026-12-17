# Andon · Guide d’impression et de montage

[English](README.md) · [香港粵語](README.yue-HK.md) · [繁體中文](README.zh-HK.md) · [简体中文](README.zh-CN.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [Español](README.es.md) · **Français** · [Deutsch](README.de.md)

[Ouvrir le créateur](https://ondondon.github.io/design-soul-lamps/?v=24&lang=fr#JcJVRUsKUeAhaM1lA) · [Montage](https://ondondon.github.io/design-soul-lamps/?v=24&lang=fr#build) · [README](../README.fr.md) · [▶ Montage 3D · Modèle par défaut](https://ondondon.github.io/design-soul-lamps/assembly/?v=22&lang=fr)

[▶ LED · 120 × 120 mm](https://ondondon.github.io/design-soul-lamps/assembly/?v=22&lang=fr&step=seat#JcJVRUsKUeAhaM1lA) · [▶ LED · 160 × 130 mm](https://ondondon.github.io/design-soul-lamps/assembly/?v=22&lang=fr&step=seat#JcJFfaNkI2uhaM1Ct) · [LED 120 · STL](../docs/samples/andon-led-under-120.zip)

[▶ E27 · 160 × 130 mm](https://ondondon.github.io/design-soul-lamps/assembly/?v=22&lang=fr#JcKFfsf2hq-v2T7alld) · [▶ E14 · 160 × 130 mm](https://ondondon.github.io/design-soul-lamps/assembly/?v=22&lang=fr#JcLFf6fgP60Xp7m3l5a)

[♫ Treillis en musique · 40 s](https://ondondon.github.io/design-soul-lamps/showcase/?v=22&lang=fr) · [Échantillons du cadre · STL](https://ondondon.github.io/design-soul-lamps/samples/wood-v19.zip?lang=fr) · [錦鯉躍龍門 V8 · STL + SVG](https://ondondon.github.io/design-soul-lamps/samples/dragon-gate-v8.zip?lang=fr)

**V17 · Montants, pieds et chapiteaux de 11 × 11 mm alignés. Remplacez les traverses, les montants rainurés et le couvercle en option de la V16. Les panneaux et les treillis restent compatibles. Le lin est simulé à l’écran.**

> [!WARNING]
> Montage à blanc uniquement, hors tension. Aucune impression physique ni aucun essai de stabilité, de charge, de résistance thermique ou de sécurité électrique. La maquette ne comporte ni passage de câble, ni fixation électrique, ni verrou. Soutenez le socle lors du déplacement.

La réinitialisation rétablit quatre panneaux lisses sans couvercle, des grilles noir d’encre à angles espacés et un support Bambu LED. Le cadre mesure 120 × 120 × 256 mm. Avec un dépassement de 13.8 mm à chaque extrémité, l’ensemble mesure **144 × 144 × 280 mm**.

Par défaut, le cadre comporte des veines gravées de 0,4 mm de profondeur maximale en STL et 3MF. Choisissez « Lisse » pour les retirer. Le STEP reste lisse et les dimensions des assemblages restent identiques. Les veines suivent la longueur de chaque traverse et de chaque montant. Veines sur le dessus et cernes sur les chapeaux. Respectez le fichier, encoche X en haut et encoche Y avec veines en bas. Soutenez les encoches inférieures depuis le plateau et vérifiez les ponts des chapeaux et du cadre supérieur.

[Veines gravées](https://ondondon.github.io/design-soul-lamps/?v=24&lang=fr#JcJVRUsKUeAhaM1lA) · [Lisse](https://ondondon.github.io/design-soul-lamps/?v=24&lang=fr#FJcJVRUsKUeAhaM1_c)

**Échantillons du cadre · ↑** Cadre seul. Seule la face du dessus est gravée. Gardez cette orientation et ajoutez des supports depuis le plateau sous les montants rainurés. Vérifiez les ponts des mortaises et orientez le décor vers l’extérieur au montage.

<p align="center">
<img src="../images/andon-ink-build.jpg" alt="Pièces" width="45%">
<img src="../images/andon-ink-inside.jpg" alt="Support de lampe" width="45%">
</p>

## 1 · Vérifier le jeu

Réglez les dimensions et la distance entre le dessus du socle et le bas de l’abat-jour. Réservez au moins 24 mm de hauteur à l’abat-jour. Téléchargez d’abord les éprouvettes. Gardez le même jeu partout, **0,1 mm par côté** par défaut, réglable de −0,1 à 0,5 mm. Un montant de 9 mm entre dans un logement de 9,2 mm.

> ⚠ Gardez 0,1 mm par côté. Une valeur négative crée une interférence, zéro supprime le jeu et un jeu excessif risque de desserrer les pièces. Testez un échantillon.

### Traverses saillantes

V19 · `cross-rail-x.stl` × 1 · `cross-rail-y.stl` × 1 · `foot.stl` × 1 · `top-cap.stl` × 1 · `square-key.stl` × 1

Imprimez deux traverses d’essai, deux embouts et une cheville carrée. Insérez la cheville dans un pied, croisez X encoche vers le haut et Y encoche vers le bas, puis coiffez le tout du second embout. Les pièces doivent se séparer sans torsion.

### Simple

`socket.stl` · `short-post.stl`

Imprimez le logement vers le haut et le montant court à plat. Testez l’emboîtement sur 4 mm de profondeur. Cadre supérieur veiné, logements en bas. Lisse, en haut.

### Quatre panneaux

`dual-track-post.stl` · `shade-strip.stl` · `grille-strip.stl`

Testez le montant court avec la bande d’abat-jour dans la rainure intérieure et celle de grille dans la rainure extérieure.

## 2 · Pièces · 49

Dépliez « Durée d’impression estimée » pour voir le détail. Chaque ligne de montage inclut tous les exemplaires. [PrusaSlicer ↗](print-time.md)

Le tableau indique le total par fichier pour le modèle initial. Après une modification, suivez la liste du nouveau ZIP. Les pièces d’essai sont en supplément.

| Pièces | Fichier | Quantité |
|---|---|---:|
| Traverse avant et arrière | `beam-x-print-6.stl` | 6 |
| Traverse latérale | `beam-y-print-6.stl` | 6 |
| Pied | `foot-print-4.stl` | 4 |
| Chapeau | `top-cap-print-4.stl` | 4 |
| Montant court | `short-post-print-4.stl` | 4 |
| Montant rainuré | `guide-post-print-4.stl` | 4 |
| Cheville carrée | `square-key-print-8.stl` | 8 |
| Cheville carrée | `middle-pin-21.4-print-4.stl` | 4 |
| Panneau avant | `shade-front.stl` | 1 |
| Panneau droit | `shade-right.stl` | 1 |
| Panneau arrière | `shade-back.stl` | 1 |
| Panneau gauche | `shade-left.stl` | 1 |
| Grille avant et arrière | `grille-front-print-2.stl` | 2 |
| Grille latérale | `grille-side-print-2.stl` | 2 |
| Plateau sous traverses | `adapter-bambu.stl` | 1 |

Veines sur le dessus et cernes sur les chapeaux. Respectez le fichier, encoche X en haut et encoche Y avec veines en bas. Soutenez les encoches inférieures depuis le plateau et vérifiez les ponts des chapeaux et du cadre supérieur.

## 3 · Abat-jour et couvercle

### Quatre panneaux

Imprimez les quatre panneaux séparément, face lisse dessous. Utilisez les montants à deux rainures.

Bambou · Shoji · Losanges · Cannelé · Stries · Uni · [Tissage](https://ondondon.github.io/design-soul-lamps/?v=24&lang=fr#JcJVRYRiWwp7MC-dz6nOof)

Les fils alternent en relief de 0,4 mm. Imprimez le dos plat contre le plateau. En passant du modèle uni au tissage, utilisez les montants à rainures élargies. [▶ 3D](https://ondondon.github.io/design-soul-lamps/assembly/?v=24&lang=fr#JcJVRYRiWwp7MC-dz6nOof) · [40 × 40 mm · STL](../docs/samples/andon-weave-40.zip)

Testez un panneau court. La face intérieure reste plane. Les trois espacements conservent des motifs entiers. Une paroi de 1 mm atteint 1,4 mm au sommet du relief. Si l’épaisseur totale change, réimprimez les montants adaptés.

### [Vase en spirale](https://ondondon.github.io/design-soul-lamps/?v=24&lang=fr#vase)

Bambu Studio · `shade-vase-test-10mm-spiral-only.stl` → `shade-vase-spiral-only.stl`

Testez l’anneau de 10 mm seul sur un plateau avec les mêmes réglages de spirale que l’abat-jour. Placez uniquement le STL plein shade-vase debout sur un plateau. Activez le mode vase en spirale, 1 paroi, 0 couche en haut et en bas, 0 % de remplissage et aucun support. Largeur de ligne externe 0.45 mm. Vérifiez que le tube est continu et ouvert aux deux bouts. Imprimez le reste en mode normal.

Utilisez les montants à rainure unique. Descendez le tube entre les montants et réservez les rainures aux grilles. À dimensions égales, le cadre et le support restent utilisables. Imprimez le couvercle en mode normal, face lisse en bas. Posez-le en dernier, rebord vers le bas. Il ajoute 1,2 mm.

## 4 · Support de lampe

[Bambu LED](https://ondondon.github.io/design-soul-lamps/?v=24&lang=fr#bambu) · [E27](https://ondondon.github.io/design-soul-lamps/?v=24&lang=fr#e27) · [E14](https://ondondon.github.io/design-soul-lamps/?v=24&lang=fr#e14)

Le socle reste ouvert. Le support suit le bord inférieur de l’abat-jour, indiqué en pointillé dans la vue intérieure. Essayez d’abord la bague seule puis remplacez-la par le support complet.

### [Bambu LED Lamp Kit 001](https://ondondon.github.io/design-soul-lamps/?v=24&lang=fr#claws) · [MH001 CAD](https://cdn.shopify.com/s/files/1/0584/7236/6216/files/MH001_3d_model.zip?v=1936767539)

`bambu-4claw-test-only.stl` → `adapter-bambu.stl`

**LED · Plateau sous traverses**　Montant court 9.4 mm × 4 → Cheville carrée 21.4 mm × 4 → Plateau sous traverses 2.4 mm · Griffes vers le haut, enfiler les quatre trous carrés sur les chevilles du milieu avant les quatre traverses. Essayer la LED hors tension. Le disque LED de 8 mm arrive 3 mm sous le haut des traverses. Utiliser les montants courts et les chevilles du même ZIP.

Bague à 4 griffes · LED Ø59.6 × 8 mm · Entre griffes Ø59.80 mm · Trou Ø51.6 mm · Imprimez à plat, griffes en haut. Mesurez le diamètre extérieur et la hauteur du bord depuis le dessous. Essayez hors tension avec le câble entre deux griffes. Arrêtez si ça force ou pince le câble.

### Creative Cables · [E27](https://www.creative-cables.com/products/kit-socket-e27-in-thermoplastic-with-double-ring-for-lampshade-white) · [E14](https://www.creative-cables.co.uk/products/socket-kit-e14-in-thermoplastic-with-double-ring-for-lampshade-white)

Sur les cadres à tenons et panneaux, les bras et pieds A suivent la largeur, la profondeur, la section des montants et le vide inférieur. Le diamètre et la hausse de 60 mm restent fixes. Le bouton A fournit les STL sur mesure. Les kits ci-dessous sont réservés au cadre standard de 120 × 120 mm.

**A · 160 × 130 mm**　[E27](https://ondondon.github.io/design-soul-lamps/?v=24&view=fixture&lang=fr#JcKFfsf2hq-v2T7alld) · [E14](https://ondondon.github.io/design-soul-lamps/?v=24&view=fixture&lang=fr#JcLFf6fgP60Xp7m3l5a)

**A · 120 × 120 mm · +60 mm · 2.4 mm**　[E27 Ø40.2](https://ondondon.github.io/design-soul-lamps/?v=24&view=fixture&lang=fr#JcKVRaXrtC4w2T7alFI) · [E14 Ø28.2](https://ondondon.github.io/design-soul-lamps/?v=24&view=fixture&lang=fr#JcLVRQWF_i6Xp7m3lDP)

Imprimer la bague et les quatre bras en une pièce retournée. Placer les quatre pieds sous les traverses sur les chevilles de 21,4 mm. Insérer les bras sur 7,6 mm. Sans verrou. Essai hors tension.

[E27 STL + 3MF](../docs/samples/andon-a60-e27.zip) · [E14 STL + 3MF](../docs/samples/andon-a60-e14.zip)

#### Cadres affleurants, mode vase et anciens diamètres

Posez les quatre bras diagonaux du support rond sur les appuis des montants. Essai à blanc hors tension uniquement.

Imprimez les supports surélevés à quatre bras à l’envers. La plaque de 3 mm présente des ouvertures indicatives de 40,5 mm pour E27 et de 29,5 mm pour E14. Mesurez du bord de la douille au sommet de l’ampoule. L’aperçu suppose respectivement 60 et 44 mm. Les 2 mm de marge servent au seul contrôle géométrique. Mesurez les composants réels, absents des fichiers.

## 5 · Grilles

[Porte du dragon](https://ondondon.github.io/design-soul-lamps/?v=24&lang=fr#P14JclBQAy-M9F1.j0.k0.l0.m06N) · [Fuji au clair de lune](https://ondondon.github.io/design-soul-lamps/?v=24&lang=fr#P24JclBQAy-M9F1.10.10Zc)

Modifiez chaque face séparément. La carte estime les traits fins, les fentes et les pièces isolées. Touchez pour créer un essai à taille réelle avec bord de 2 mm. Le mode nuit utilise quatre panneaux plats avec 0,4 mm de relief. Testez la transmission lumineuse.

[Vagues](https://ondondon.github.io/design-soul-lamps/?v=24&lang=fr#S5JclBQUsKUeAhaM16M) · [Fleurs et vagues](https://ondondon.github.io/design-soul-lamps/?v=24&lang=fr#SaJclBQUsKUeAhaM1Ad) · [Cerisiers](https://ondondon.github.io/design-soul-lamps/?v=24&lang=fr#SfJclBQUsKUeAhaM1iP) · [Angles](https://ondondon.github.io/design-soul-lamps/?v=24&lang=fr#lattice) · [Asanoha](https://ondondon.github.io/design-soul-lamps/?v=24&lang=fr#K8759mz)

[01 Koï](https://ondondon.github.io/design-soul-lamps/?v=9&lang=fr#W9JclBQUsKUeAhaM1US) · [02 Dragon](https://ondondon.github.io/design-soul-lamps/?v=9&lang=fr#WiJclBQUsKUeAhaM1Aq) · [03 Tigre](https://ondondon.github.io/design-soul-lamps/?v=9&lang=fr#WrJclBQUsKUeAhaM192) · [04 Hannya](https://ondondon.github.io/design-soul-lamps/?v=9&lang=fr#WAJclBQUsKUeAhaM1Gc) · [05 Phénix](https://ondondon.github.io/design-soul-lamps/?v=9&lang=fr#WJJclBQUsKUeAhaM1-e) · [06 Serpent blanc](https://ondondon.github.io/design-soul-lamps/?v=9&lang=fr#WSJclBQUsKUeAhaM1Yp) · [07 Renard à neuf queues](https://ondondon.github.io/design-soul-lamps/?v=9&lang=fr#W_JclBQUsKUeAhaM1uB)

**Wabori · Proportions fixes. La hauteur détermine la largeur ou la profondeur. 97.4 ∶ 215.9** · Ces motifs ignorent les réglages d’espacement et de largeur des barreaux. Après réduction, vérifiez les traits fins dans le trancheur.

Réglez les quatre faces ensemble ou par paires avant/arrière et gauche/droite. Reprenez la teinte du cadre, changez de couleur ou retirez la grille. Chaque grille fait 2 mm d’épaisseur. La largeur commune des baguettes varie de 1,2 à 4,8 mm et reste limitée sur les panneaux bas. Pour Asanoha, touchez les triangles et enregistrez le lien avant de changer le nombre de cellules.

Imprimez chaque grille deux fois à plat par étage. Traits des feuilles à 60 % de la largeur.

Examinez les raccords des pétales, branches et vagues dans le trancheur. Les courbes ont une largeur nominale minimale d’environ 1 mm. Les fibres et la lumière sont simulés. Le relief et les ajours font partie du modèle.

## 6 · Montage

### Traverses saillantes

Chaque cadre comporte deux traverses X, deux Y et quatre chevilles. Les étages voisins partagent un cadre. Chaque étage reprend la même grille.

**LED · 120 × 120 mm**

1. Insérez les chevilles dans les pieds. Posez X encoches vers le haut puis Y encoches vers le bas.
2. Montant court 9.4 mm × 4 → Cheville carrée 21.4 mm × 4 → Plateau sous traverses 2.4 mm · Griffes vers le haut, enfiler les quatre trous carrés sur les chevilles du milieu avant les quatre traverses. Essayer la LED hors tension.
3. X × 2 ↑ → Y × 2 ↓ → Bague à 4 griffes · LED Ø59.6 × 8 mm · Entre griffes Ø59.80 mm · Trou Ø51.6 mm · Imprimez à plat, griffes en haut. Mesurez le diamètre extérieur et la hauteur du bord depuis le dessous. Essayez hors tension avec le câble entre deux griffes. Arrêtez si ça force ou pince le câble.
4. Montant rainuré × 4
5. Glissez les quatre panneaux dans les rainures intérieures, relief vers l’extérieur. Gardez les autres pour les grilles.
6. Alignez chaque grille sur les rainures et faites-la descendre jusqu’en bas.
7. Répétez en haut et posez les quatre embouts. Démontez par le haut.
8. **Couvercle en option** · `shade-lid.stl` · Posez le couvercle, rebord en bas.

### Par étages

[Exemples · 201 × 201 × 616 mm](https://ondondon.github.io/design-soul-lamps/?v=24&lang=fr#M37VK87nTVvHoBK2tU) · [136 × 136 × 256 mm](https://ondondon.github.io/design-soul-lamps/?v=24&lang=fr#K8759mz)

Déduisez la bordure d’adhérence et les pinces. La hauteur du cadre, jusqu’à 960 mm, est divisée en sections égales. Les traverses restent entières et doivent tenir sur les deux axes avec 7.8–17.8 mm de dépassement à chaque extrémité.

étages · Répétez traverses, chevilles, montants et panneaux depuis le bas. Support au premier étage seulement. Vérifiez la stabilité à chaque étape.

Le modèle de 616 mm utilise 250 mm d’espace utile. Les quatre cadres commencent à 8, 104,8, 350,4 et 596 mm au-dessus de la table. Chaque montant rainuré mesure 233,6 mm.

### [Simple](https://ondondon.github.io/design-soul-lamps/?v=24&lang=fr#AA1uN)

1. Orientez les logements du socle vers le haut. Le centre reste ouvert, sans lampe.
2. Insérez le bout court de chaque montant dans le socle, appuis vers l’intérieur et longues rainures vers le haut.
3. Glissez les quatre panneaux dans les rainures intérieures, relief vers l’extérieur. Gardez les autres pour les grilles.
4. Posez les quatre bras diagonaux du support rond sur les appuis des montants. Essai à blanc hors tension uniquement.
5. Alignez chaque grille sur les rainures et faites-la descendre jusqu’en bas.
6. Emboîtez le cadre haut sur les quatre montants, logements vers le bas. Démontez dans l’ordre inverse.

## 7 · Fichiers et tranchage

Tranchez chaque STL dans le sens fourni. Le 3MF montre l’assemblage et les couleurs de référence sans profil d’impression. Vérifiez les filaments attribués. Le lot STEP + SVG de Sculta en ligne comprend le cadre, les montants et le support choisi. Le HTML local calcule la géométrie en interne.

[HTML](../docs/index.html) · [Sculta](../docs/sculta/README.md) · [MIT](../LICENSE) · [CC BY 4.0](../LICENSE-DESIGNS.md)
