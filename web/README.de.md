# Andon · Druck- und Montageanleitung

[English](README.md) · [香港粵語](README.yue-HK.md) · [繁體中文](README.zh-HK.md) · [简体中文](README.zh-CN.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [Español](README.es.md) · [Français](README.fr.md) · **Deutsch**

[Designer öffnen](https://ondondon.github.io/design-soul-lamps/?v=24&lang=de#JcJVRUsKUeAhaM1lA) · [Montage](https://ondondon.github.io/design-soul-lamps/?v=24&lang=de#build) · [README](../README.de.md) · [▶ 3D-Aufbau · Standardmodell](https://ondondon.github.io/design-soul-lamps/assembly/?v=22&lang=de)

[▶ LED · 120 × 120 mm](https://ondondon.github.io/design-soul-lamps/assembly/?v=22&lang=de&step=seat#JcJVRUsKUeAhaM1lA) · [▶ LED · 160 × 130 mm](https://ondondon.github.io/design-soul-lamps/assembly/?v=22&lang=de&step=seat#JcJFfaNkI2uhaM1Ct) · [LED 120 · STL](../docs/samples/andon-led-under-120.zip)

[▶ E27 · 160 × 130 mm](https://ondondon.github.io/design-soul-lamps/assembly/?v=22&lang=de#JcKFfsf2hq-v2T7alld) · [▶ E14 · 160 × 130 mm](https://ondondon.github.io/design-soul-lamps/assembly/?v=22&lang=de#JcLFf6fgP60Xp7m3l5a)

[♫ Gitter mit Musik · 40 s](https://ondondon.github.io/design-soul-lamps/showcase/?v=22&lang=de) · [Rahmenproben · STL](https://ondondon.github.io/design-soul-lamps/samples/wood-v19.zip?lang=de) · [錦鯉躍龍門 V8 · STL + SVG](https://ondondon.github.io/design-soul-lamps/samples/dragon-gate-v8.zip?lang=de)

**V17 · Pfosten, Füße und Kappen mit 11 × 11 mm fluchten. Querhölzer, Nutpfosten und optionalen Deckel der V16 ersetzen. Schirm und Gitter passen weiterhin. Die Leinenstruktur ist nur in der Vorschau sichtbar.**

> [!WARNING]
> Nur zur stromlosen Passprobe. Probedrucke und Prüfungen auf Standsicherheit, Belastbarkeit, Wärmebeständigkeit und elektrische Sicherheit stehen aus. Kabelkanal, elektrische Befestigungen und Verriegelungen fehlen. Beim Tragen den Sockel stützen.

Nach dem Zurücksetzen hat die Leuchte vier glatte Platten, eine offene Oberseite, tintenschwarze Eckgitter mit weitem Abstand und einen Bambu-LED-Träger. Der Rahmen misst 120 × 120 × 256 mm. Mit 13.8 mm Überstand an jedem Ende ergeben sich **144 × 144 × 280 mm**.

STL und 3MF enthalten standardmäßig bis zu 0,4 mm tiefe Holzrillen am Rahmen. Für ebene Flächen „Glatt“ wählen. STEP bleibt glatt. Die Maße der Verbindungen bleiben gleich. Die Maserung verläuft längs der Querleisten und Pfosten. Maserung oben und Jahresringe auf den Pfostenkappen. Dateiausrichtung beibehalten, X-Kerbe oben, bei gemasertem Y unten. Kerben von der Druckplatte aus abstützen und Brücken an Kappen und Oberrahmen prüfen.

[Holzrillen](https://ondondon.github.io/design-soul-lamps/?v=24&lang=de#JcJVRUsKUeAhaM1lA) · [Glatt](https://ondondon.github.io/design-soul-lamps/?v=24&lang=de#FJcJVRUsKUeAhaM1_c)

**Rahmenproben · ↑** Nur Rahmen. Nur die Oberseite hat Maserung. Ausrichtung beibehalten. Geschlitzte Pfosten vom Druckbett aus abstützen. Brücken an den Zapfenlöchern prüfen und die Maserung nach außen richten.

<p align="center">
<img src="../images/andon-ink-build.jpg" alt="Bauteile" width="45%">
<img src="../images/andon-ink-inside.jpg" alt="Leuchtenträger" width="45%">
</p>

## 1 · Passung prüfen

Lege Breite, Tiefe, Höhe und den Abstand zwischen Sockeloberseite und Schirmunterkante fest. Lass mindestens 24 mm für die Schirmhöhe. Lade zuerst die Probestücke herunter. Verwende überall dasselbe Spiel, standardmäßig **0,1 mm je Seite**, einstellbar von −0,1 bis 0,5 mm. Ein 9-mm-Pfosten passt bei dieser Einstellung in eine 9,2-mm-Aufnahme.

> ⚠ Bei 0,1 mm je Seite bleiben. Negative Werte erzeugen Übermaß, null lässt kein Spiel und zu viel Spiel kann Teile lockern. Erst ein Probestück drucken.

### Überstand

V19 · `cross-rail-x.stl` × 1 · `cross-rail-y.stl` × 1 · `foot.stl` × 1 · `top-cap.stl` × 1 · `square-key.stl` × 1

Drucke zwei Probeleisten, zwei Endstücke und einen Vierkantstift. Stecke den Stift in einen Fuß, kreuze X mit der Kerbe nach oben und Y mit der Kerbe nach unten und setze das zweite Endstück auf. Die Teile sollten sich ohne Drehen trennen lassen.

### Bündig

`socket.stl` · `short-post.stl`

Drucke die Aufnahme mit der Öffnung nach oben und den kurzen Pfosten liegend. Prüfe die 4 mm tiefe Aufnahme. Oberrahmen mit Maserung mit Löchern nach unten, glatt nach oben.

### Vier Platten

`dual-track-post.stl` · `shade-strip.stl` · `grille-strip.stl`

Kurzen Pfosten mit dem Schirmstreifen in der inneren und dem Gitterstreifen in der äußeren Nut testen.

## 2 · Bauteile · 49

Unter „Geschätzte Druckzeit“ stehen die Zeiten pro Gruppe. Jede Zeile der Bauteilliste umfasst alle Exemplare. [PrusaSlicer ↗](print-time.md)

Die Tabelle zeigt die Gesamtmenge je Datei für das Standardmodell. Nach Änderungen gilt die Stückliste im neuen ZIP. Probestücke zählen extra.

| Bauteile | Datei | Stück |
|---|---|---:|
| Leiste vorn/hinten | `beam-x-print-6.stl` | 6 |
| Seitenleiste | `beam-y-print-6.stl` | 6 |
| Fuß | `foot-print-4.stl` | 4 |
| Pfostenkopf | `top-cap-print-4.stl` | 4 |
| Kurzpfosten | `short-post-print-4.stl` | 4 |
| Nutpfosten | `guide-post-print-4.stl` | 4 |
| Vierkantstift | `square-key-print-8.stl` | 8 |
| Vierkantstift | `middle-pin-21.4-print-4.stl` | 4 |
| Schirm vorn | `shade-front.stl` | 1 |
| Schirm rechts | `shade-right.stl` | 1 |
| Schirm hinten | `shade-back.stl` | 1 |
| Schirm links | `shade-left.stl` | 1 |
| Gitter vorn und hinten | `grille-front-print-2.stl` | 2 |
| Seitengitter | `grille-side-print-2.stl` | 2 |
| Träger unter den Leisten | `adapter-bambu.stl` | 1 |

Maserung oben und Jahresringe auf den Pfostenkappen. Dateiausrichtung beibehalten, X-Kerbe oben, bei gemasertem Y unten. Kerben von der Druckplatte aus abstützen und Brücken an Kappen und Oberrahmen prüfen.

## 3 · Schirm und Deckplatte

### Vier Platten

Die vier Schirmplatten einzeln mit der glatten Seite nach unten drucken. Pfosten mit Doppelnut verwenden.

Bambus · Shoji · Rauten · Rillen · Rippen · Glatt · [Gewebe](https://ondondon.github.io/design-soul-lamps/?v=24&lang=de#JcJVRYRiWwp7MC-dz6nOof)

Abwechselnde Längs- und Querfäden stehen 0,4 mm vor. Mit der flachen Rückseite nach unten drucken. Beim Wechsel von Glatt auf Gewebe die Pfosten mit breiteren Nuten verwenden. [▶ 3D](https://ondondon.github.io/design-soul-lamps/assembly/?v=24&lang=de#JcJVRYRiWwp7MC-dz6nOof) · [40 × 40 mm · STL](../docs/samples/andon-weave-40.zip)

Probiere zunächst eine kurze Platte. Die Innenseite bleibt glatt. Die drei Abstände lassen ganze Muster auf die Fläche passen. Bei 1 mm Wandstärke erreicht das Relief bis zu 1,4 mm. Ändert sich die Gesamtdicke, drucke die passenden Pfosten neu.

### [Spiralvase](https://ondondon.github.io/design-soul-lamps/?v=24&lang=de#vase)

Bambu Studio · `shade-vase-test-10mm-spiral-only.stl` → `shade-vase-spiral-only.stl`

Den 10-mm-Testring allein auf einer Platte mit den Spiraleinstellungen des Schirms drucken. Nur die massive STL shade-vase aufrecht auf einer eigenen Platte slicen. Spiralvasenmodus mit 1 Wand, 0 Deck- und Bodenschichten, 0 % Füllung und ohne Stützen wählen. Außenlinienbreite 0.45 mm. In der Vorschau muss ein durchgehendes, beidseitig offenes Rohr zu sehen sein. Alle anderen Teile normal drucken.

Verwende die Pfosten mit einer Nut. Senke den Schirm zwischen die Pfosten und nutze die Nuten nur für die Gitter. Bei gleichen Maßen passen Rahmen und Träger weiterhin. Drucke die Deckplatte im normalen Modus mit der glatten Seite nach unten. Setze sie zuletzt mit dem Rand nach unten ein. Sie erhöht die Leuchte um 1,2 mm.

## 4 · Leuchtenträger

[Bambu LED](https://ondondon.github.io/design-soul-lamps/?v=24&lang=de#bambu) · [E27](https://ondondon.github.io/design-soul-lamps/?v=24&lang=de#e27) · [E14](https://ondondon.github.io/design-soul-lamps/?v=24&lang=de#e14)

Der Sockel bleibt offen. Der Träger folgt der Schirmunterkante, die in der Innenansicht gestrichelt erscheint. Prüfe zuerst den einzelnen Ring und verwende für die Montage den vollständigen Träger.

### [Bambu LED Lamp Kit 001](https://ondondon.github.io/design-soul-lamps/?v=24&lang=de#claws) · [MH001 CAD](https://cdn.shopify.com/s/files/1/0584/7236/6216/files/MH001_3d_model.zip?v=1936767539)

`bambu-4claw-test-only.stl` → `adapter-bambu.stl`

**LED · Träger unter den Leisten**　Kurzpfosten 9.4 mm × 4 → Vierkantstift 21.4 mm × 4 → Träger unter den Leisten 2.4 mm · Die vier Vierkantlöcher mit den Krallen nach oben auf die mittleren Stifte stecken. Danach vier Leisten aufsetzen. LED stromlos testen. Die 8 mm starke LED endet 3 mm unter der Oberkante der Leisten. Kurzpfosten und Stifte aus derselben ZIP verwenden.

Vierkrallenring · LED Ø59.6 × 8 mm · Innenmaß Ø59.80 mm · Öffnung Ø51.6 mm · Flach mit Krallen nach oben drucken. Außendurchmesser und Randhöhe ab Unterseite messen. Stromlos mit Kabel zwischen zwei Krallen testen. Bei Widerstand oder gequetschtem Kabel stoppen.

### Creative Cables · [E27](https://www.creative-cables.com/products/kit-socket-e27-in-thermoplastic-with-double-ring-for-lampshade-white) · [E14](https://www.creative-cables.co.uk/products/socket-kit-e14-in-thermoplastic-with-double-ring-for-lampshade-white)

Bei Paneelrahmen mit Zapfen passen sich die Arme und Füße der Variante A an Breite, Tiefe, Pfostenstärke und unteren Abstand an. Bohrung und Erhöhung um 60 mm bleiben gleich. Die passenden STL-Dateien gibt es über die Schaltfläche A. Die folgenden Pakete gelten nur für den Standardrahmen mit 120 × 120 mm.

**A · 160 × 130 mm**　[E27](https://ondondon.github.io/design-soul-lamps/?v=24&view=fixture&lang=de#JcKFfsf2hq-v2T7alld) · [E14](https://ondondon.github.io/design-soul-lamps/?v=24&view=fixture&lang=de#JcLFf6fgP60Xp7m3l5a)

**A · 120 × 120 mm · +60 mm · 2.4 mm**　[E27 Ø40.2](https://ondondon.github.io/design-soul-lamps/?v=24&view=fixture&lang=de#JcKVRaXrtC4w2T7alFI) · [E14 Ø28.2](https://ondondon.github.io/design-soul-lamps/?v=24&view=fixture&lang=de#JcLVRQWF_i6Xp7m3lDP)

Ring und vier Arme zusammen kopfüber drucken. Vier separate Füße unter den Leisten auf die 21,4-mm-Stifte setzen. Arme 7,6 mm einstecken. Ohne Auszugssicherung. Nur stromlos testen.

[E27 STL + 3MF](../docs/samples/andon-a60-e27.zip) · [E14 STL + 3MF](../docs/samples/andon-a60-e14.zip)

#### Bündige Rahmen, Vasenmodus und bisherige Öffnungen

Alle vier Diagonalarme des runden Halters auf die Pfostenauflagen setzen. Nur stromlos anprobieren.

Drucke die erhöhten vierarmigen Träger kopfüber. Die 3 mm starke Platte hat vorläufige Öffnungen von 40,5 mm für E27 und 29,5 mm für E14. Miss vom Fassungsrand bis zur Lampenspitze. Die Vorschau nimmt 60 bzw. 44 mm an. Die 2 mm Reserve dienen nur der geometrischen Prüfung. Miss die tatsächlichen Bauteile nach. Sie sind in den Dateien nicht enthalten.

## 5 · Gitter

[Drachentor](https://ondondon.github.io/design-soul-lamps/?v=24&lang=de#P14JclBQAy-M9F1.j0.k0.l0.m06N) · [Fuji im Mondlicht](https://ondondon.github.io/design-soul-lamps/?v=24&lang=de#P24JclBQAy-M9F1.10.10Zc)

Jede Seite einzeln bearbeiten. Die Karte schätzt dünne Linien, enge Lücken und lose Teile. Antippen für eine Probe in Originalgröße mit 2 mm Rand. Das Mondmotiv nutzt vier flache Platten mit 0,4 mm Relief. Lichtdurchlässigkeit vorab testen.

[Wellen](https://ondondon.github.io/design-soul-lamps/?v=24&lang=de#S5JclBQUsKUeAhaM16M) · [Blütenwellen](https://ondondon.github.io/design-soul-lamps/?v=24&lang=de#SaJclBQUsKUeAhaM1Ad) · [Kirschzweig](https://ondondon.github.io/design-soul-lamps/?v=24&lang=de#SfJclBQUsKUeAhaM1iP) · [Ecken](https://ondondon.github.io/design-soul-lamps/?v=24&lang=de#lattice) · [Asanoha](https://ondondon.github.io/design-soul-lamps/?v=24&lang=de#K8759mz)

[01 Koi](https://ondondon.github.io/design-soul-lamps/?v=9&lang=de#W9JclBQUsKUeAhaM1US) · [02 Drache](https://ondondon.github.io/design-soul-lamps/?v=9&lang=de#WiJclBQUsKUeAhaM1Aq) · [03 Tiger](https://ondondon.github.io/design-soul-lamps/?v=9&lang=de#WrJclBQUsKUeAhaM192) · [04 Hannya](https://ondondon.github.io/design-soul-lamps/?v=9&lang=de#WAJclBQUsKUeAhaM1Gc) · [05 Phönix](https://ondondon.github.io/design-soul-lamps/?v=9&lang=de#WJJclBQUsKUeAhaM1-e) · [06 Weiße Schlange](https://ondondon.github.io/design-soul-lamps/?v=9&lang=de#WSJclBQUsKUeAhaM1Yp) · [07 Neunschwänziger Fuchs](https://ondondon.github.io/design-soul-lamps/?v=9&lang=de#W_JclBQUsKUeAhaM1uB)

**Wabori · Festes Verhältnis. Die Höhe bestimmt Breite oder Tiefe. 97.4 ∶ 215.9** · Abstand und Leistenbreite ändern diese Motive nicht. Nach dem Verkleinern feine Linien im Slicer prüfen.

Stelle alle vier Seiten zusammen oder Vorder- und Rückseite sowie links und rechts paarweise ein. Übernimm die Rahmenfarbe, wähle eine andere Farbe oder entferne das Gitter. Es ist 2 mm dick. Die gemeinsame Stabbreite beträgt 1,2–4,8 mm und ist bei kurzen Schirmen begrenzt. Tippe bei Asanoha auf Dreiecke und sichere vor Änderungen der Zellenzahl den Link.

Je Ebene zwei Exemplare pro Gitterdatei flach drucken. Blattlinien haben 60 % der Stabbreite.

Prüfe Blütenblätter, Zweige und Wellen im Slicer an den Verbindungen. Die kleinste vorgesehene Strichbreite liegt bei etwa 1 mm. Fasern und Licht sind Vorschau-Effekte. Relief und Gitteröffnungen gehören zum Modell.

## 6 · Montage

### Überstand

Jeder Rahmen besteht aus zwei X-Leisten, zwei Y-Leisten und vier Stiften. Benachbarte Ebenen teilen sich einen Rahmen. Das Gittermuster wiederholt sich.

**LED · 120 × 120 mm**

1. Stifte in die Füße stecken. X mit Kerben oben, dann Y mit Kerben unten aufsetzen.
2. Kurzpfosten 9.4 mm × 4 → Vierkantstift 21.4 mm × 4 → Träger unter den Leisten 2.4 mm · Die vier Vierkantlöcher mit den Krallen nach oben auf die mittleren Stifte stecken. Danach vier Leisten aufsetzen. LED stromlos testen.
3. X × 2 ↑ → Y × 2 ↓ → Vierkrallenring · LED Ø59.6 × 8 mm · Innenmaß Ø59.80 mm · Öffnung Ø51.6 mm · Flach mit Krallen nach oben drucken. Außendurchmesser und Randhöhe ab Unterseite messen. Stromlos mit Kabel zwischen zwei Krallen testen. Bei Widerstand oder gequetschtem Kabel stoppen.
4. Nutpfosten × 4
5. Alle vier Platten mit dem Muster nach außen in die inneren Nuten schieben. Die äußeren Nuten bleiben für die Gitter.
6. Gitter an den Nuten ausrichten und ganz nach unten schieben.
7. Oben wiederholen und vier Kappen aufsetzen. Von oben abbauen.
8. **Optionale Deckplatte** · `shade-lid.stl` · Deckel mit Rand nach unten auflegen.

### Segmente

[Beispiele · 201 × 201 × 616 mm](https://ondondon.github.io/design-soul-lamps/?v=24&lang=de#M37VK87nTVvHoBK2tU) · [136 × 136 × 256 mm](https://ondondon.github.io/design-soul-lamps/?v=24&lang=de#K8759mz)

Ziehe Platz für Brim und Klammern ab. Die Rahmenhöhe bis 960 mm wird gleichmäßig aufgeteilt. Die Leisten bleiben ganz und müssen mit 7.8–17.8 mm Überstand je Ende in beiden Richtungen auf das Druckbett passen.

Ebenen · Von unten Leisten, Stifte, Pfosten und Platten wiederholen. Halter nur unten. Jede Ebene auf Stand prüfen.

Das 616-mm-Beispiel nutzt 250 mm Druckraum. Die Unterseiten der vier Rahmen liegen 8, 104,8, 350,4 und 596 mm über dem Tisch. Jeder Nutpfosten ist 233,6 mm lang.

### [Bündig](https://ondondon.github.io/design-soul-lamps/?v=24&lang=de#AA1uN)

1. Bodenrahmen mit den Aufnahmen nach oben legen. Die Mitte bleibt frei.
2. Kurze Pfostenenden in den Bodenrahmen stecken. Auflagen nach innen und lange Nuten nach oben richten.
3. Alle vier Platten mit dem Muster nach außen in die inneren Nuten schieben. Die äußeren Nuten bleiben für die Gitter.
4. Alle vier Diagonalarme des runden Halters auf die Pfostenauflagen setzen. Nur stromlos anprobieren.
5. Gitter an den Nuten ausrichten und ganz nach unten schieben.
6. Deckrahmen mit den Aufnahmen nach unten auf die vier Pfosten setzen. In umgekehrter Reihenfolge zerlegen.

## 7 · Dateien und Slicing

Slice jede STL einzeln in der vorgegebenen Ausrichtung. Die 3MF zeigt Montage und Referenzfarben ohne Druckprofil. Prüfe die Filamentzuordnung. Das STEP- und SVG-Paket der Sculta-Webversion enthält Rahmen, Pfosten und den gewählten Träger. Die lokale HTML-Datei berechnet die Geometrie selbst.

[HTML](../docs/index.html) · [Sculta](../docs/sculta/README.md) · [MIT](../LICENSE) · [CC BY 4.0](../LICENSE-DESIGNS.md)
