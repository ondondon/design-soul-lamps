# Andon · Guía de impresión y montaje

[English](README.md) · [香港粵語](README.yue-HK.md) · [繁體中文](README.zh-HK.md) · [简体中文](README.zh-CN.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · **Español** · [Français](README.fr.md) · [Deutsch](README.de.md)

[Abrir el diseñador](https://ondondon.github.io/design-soul-lamps/?v=24&lang=es#JcJVRUsKUeAhaM1lA) · [Montaje](https://ondondon.github.io/design-soul-lamps/?v=24&lang=es#build) · [README](../README.es.md) · [▶ Montaje 3D · Diseño inicial](https://ondondon.github.io/design-soul-lamps/assembly/?v=22&lang=es)

[▶ LED · 120 × 120 mm](https://ondondon.github.io/design-soul-lamps/assembly/?v=22&lang=es&step=seat#JcJVRUsKUeAhaM1lA) · [▶ LED · 160 × 130 mm](https://ondondon.github.io/design-soul-lamps/assembly/?v=22&lang=es&step=seat#JcJFfaNkI2uhaM1Ct) · [LED 120 · STL](../docs/samples/andon-led-under-120.zip)

[▶ E27 · 160 × 130 mm](https://ondondon.github.io/design-soul-lamps/assembly/?v=22&lang=es#JcKFfsf2hq-v2T7alld) · [▶ E14 · 160 × 130 mm](https://ondondon.github.io/design-soul-lamps/assembly/?v=22&lang=es#JcLFf6fgP60Xp7m3l5a)

[♫ Celosías con música · 40 s](https://ondondon.github.io/design-soul-lamps/showcase/?v=22&lang=es) · [Muestras del marco · STL](https://ondondon.github.io/design-soul-lamps/samples/wood-v19.zip?lang=es) · [錦鯉躍龍門 V8 · STL + SVG](https://ondondon.github.io/design-soul-lamps/samples/dragon-gate-v8.zip?lang=es)

**V17 · Pilares, patas y remates de 11 × 11 mm alineados. Sustituye los travesaños, los postes ranurados y la tapa opcional de V16. Los paneles y las celosías siguen encajando. El lino solo se ve en pantalla.**

> [!WARNING]
> Solo para comprobar el ajuste sin corriente. No se han hecho impresiones físicas ni ensayos de estabilidad, carga, calor o seguridad eléctrica. Faltan el canal de cableado, la fijación eléctrica y los cierres. Sujeta la base al mover la lámpara.

Al restablecer el diseño aparecen cuatro paneles lisos sin tapa, celosías de esquinas en negro tinta con separación amplia y un soporte Bambu LED. El marco mide 120 × 120 × 256 mm. Con 13.8 mm de saliente en cada extremo, el conjunto mide **144 × 144 × 280 mm**.

El marco incluye por defecto vetas grabadas de hasta 0,4 mm en STL y 3MF. Elige «Lisa» para omitirlas. STEP conserva las superficies lisas. Las uniones mantienen sus medidas. Las vetas siguen la longitud de cada travesaño y poste. Vetas en la cara superior y anillos en los remates. Respeta la orientación del archivo, muesca X arriba y muesca Y con vetas abajo. Apoya las muescas inferiores desde la base y comprueba los puentes de remates y marco superior.

[Vetas grabadas](https://ondondon.github.io/design-soul-lamps/?v=24&lang=es#JcJVRUsKUeAhaM1lA) · [Lisa](https://ondondon.github.io/design-soul-lamps/?v=24&lang=es#FJcJVRUsKUeAhaM1_c)

**Muestras del marco · ↑** Solo el marco. Únicamente la cara superior lleva vetas. Conserva la orientación. Usa soportes desde la base bajo los postes ranurados. Revisa los puentes de los encajes y monta las vetas hacia fuera.

<p align="center">
<img src="../images/andon-ink-build.jpg" alt="Piezas" width="45%">
<img src="../images/andon-ink-inside.jpg" alt="Soporte de luz" width="45%">
</p>

## 1 · Prueba de ajuste

Ajusta las dimensiones y el espacio entre la cara superior de la base y el borde inferior de la pantalla. Reserva 24 mm como mínimo para la pantalla. Descarga primero las probetas. Mantén la misma holgura en todo el conjunto, **0,1 mm por lado** por defecto, ajustable de −0,1 a 0,5 mm. Un poste de 9 mm entra en un alojamiento de 9,2 mm.

> ⚠ Conserva 0,1 mm por lado. Un valor negativo crea interferencia, cero no deja juego y un exceso puede aflojar las piezas. Prueba primero una muestra.

### Salientes

V19 · `cross-rail-x.stl` × 1 · `cross-rail-y.stl` × 1 · `foot.stl` × 1 · `top-cap.stl` × 1 · `square-key.stl` × 1

Imprime dos travesaños de prueba, dos bloques terminales y una espiga cuadrada. Inserta la espiga en un pie, cruza X con la muesca hacia arriba e Y con la muesca hacia abajo y coloca el segundo bloque. Debes poder separarlos sin girar.

### Liso

`socket.stl` · `short-post.stl`

Imprime el alojamiento hacia arriba y el poste corto tumbado. Prueba el encaje a 4 mm de profundidad. Marco superior con vetas, huecos abajo. Liso, arriba.

### Cuatro paneles

`dual-track-post.stl` · `shade-strip.stl` · `grille-strip.stl`

Prueba el poste corto con la tira de pantalla dentro y la de celosía fuera.

## 2 · Piezas · 49

Abre «Tiempo de impresión estimado» para ver el desglose. Cada fila de montaje incluye todas las copias. [PrusaSlicer ↗](print-time.md)

La tabla indica el total por archivo para el diseño inicial. Si cambias el diseño, sigue el inventario del nuevo ZIP. Las probetas se cuentan aparte.

| Piezas | Archivo | Cantidad |
|---|---|---:|
| Listón frontal y trasero | `beam-x-print-6.stl` | 6 |
| Listón lateral | `beam-y-print-6.stl` | 6 |
| Pie | `foot-print-4.stl` | 4 |
| Remate | `top-cap-print-4.stl` | 4 |
| Poste corto | `short-post-print-4.stl` | 4 |
| Poste ranurado | `guide-post-print-4.stl` | 4 |
| Espiga cuadrada | `square-key-print-8.stl` | 8 |
| Espiga cuadrada | `middle-pin-21.4-print-4.stl` | 4 |
| Panel frontal | `shade-front.stl` | 1 |
| Panel derecho | `shade-right.stl` | 1 |
| Panel trasero | `shade-back.stl` | 1 |
| Panel izquierdo | `shade-left.stl` | 1 |
| Celosía frontal y trasera | `grille-front-print-2.stl` | 2 |
| Celosía lateral | `grille-side-print-2.stl` | 2 |
| Bandeja bajo travesaños | `adapter-bambu.stl` | 1 |

Vetas en la cara superior y anillos en los remates. Respeta la orientación del archivo, muesca X arriba y muesca Y con vetas abajo. Apoya las muescas inferiores desde la base y comprueba los puentes de remates y marco superior.

## 3 · Pantalla y tapa

### Cuatro paneles

Imprime los cuatro paneles por separado, con la cara lisa hacia abajo. Usa los postes de doble ranura.

Bambú · Shoji · Rombos · Estrías · Nervios · Lisa · [Tejido](https://ondondon.github.io/design-soul-lamps/?v=24&lang=es#JcJVRYRiWwp7MC-dz6nOof)

Los hilos alternos sobresalen 0,4 mm. Imprime con el dorso plano hacia abajo. Al cambiar de la superficie lisa, usa los postes con ranuras más anchas. [▶ 3D](https://ondondon.github.io/design-soul-lamps/assembly/?v=24&lang=es#JcJVRYRiWwp7MC-dz6nOof) · [40 × 40 mm · STL](../docs/samples/andon-weave-40.zip)

Prueba primero un panel corto. La cara interior queda lisa. Hay tres separaciones para repetir motivos enteros. Con una pared de 1 mm el relieve llega a 1,4 mm. Si cambia el grosor total, vuelve a imprimir los postes correspondientes.

### [Jarrón en espiral](https://ondondon.github.io/design-soul-lamps/?v=24&lang=es#vase)

Bambu Studio · `shade-vase-test-10mm-spiral-only.stl` → `shade-vase-spiral-only.stl`

Prueba el aro de 10 mm en una placa aparte con los mismos ajustes de espiral que la pantalla. Coloca solo el STL macizo shade-vase de pie en una placa. Activa el modo jarrón en espiral, 1 pared, 0 capas superiores e inferiores, 0 % de relleno y sin soportes. Ancho de línea exterior 0.45 mm. Comprueba que sea un tubo continuo abierto por ambos extremos. Imprime el resto en modo normal.

Usa postes de una sola ranura. Baja el tubo entre los postes y reserva las ranuras para las celosías. Si las dimensiones coinciden puedes reutilizar el marco y el soporte. Imprime la tapa opcional en modo normal con la cara lisa hacia abajo. Colócala al final con el reborde hacia abajo. Añade 1,2 mm.

## 4 · Soporte de luz

[Bambu LED](https://ondondon.github.io/design-soul-lamps/?v=24&lang=es#bambu) · [E27](https://ondondon.github.io/design-soul-lamps/?v=24&lang=es#e27) · [E14](https://ondondon.github.io/design-soul-lamps/?v=24&lang=es#e14)

La base queda abierta. El soporte se desplaza con el borde inferior de la pantalla, señalado con una línea discontinua en la vista interior. Prueba primero el aro suelto y sustitúyelo por el soporte completo.

### [Bambu LED Lamp Kit 001](https://ondondon.github.io/design-soul-lamps/?v=24&lang=es#claws) · [MH001 CAD](https://cdn.shopify.com/s/files/1/0584/7236/6216/files/MH001_3d_model.zip?v=1936767539)

`bambu-4claw-test-only.stl` → `adapter-bambu.stl`

**LED · Bandeja bajo travesaños**　Poste corto 9.4 mm × 4 → Espiga cuadrada 21.4 mm × 4 → Bandeja bajo travesaños 2.4 mm · Con las pinzas hacia arriba, encaja los cuatro orificios en los pasadores centrales antes de montar los cuatro travesaños. Prueba el LED sin corriente. El LED de 8 mm queda 3 mm por debajo del borde superior de los travesaños. Usa los postes cortos y los pasadores del mismo ZIP.

Aro de 4 pinzas · LED Ø59.6 × 8 mm · Luz interior Ø59.80 mm · Orificio Ø51.6 mm · Imprime en plano con las pinzas hacia arriba. Mide el diámetro exterior y la altura del borde desde la base. Prueba sin corriente con el cable entre dos pinzas. No fuerces el encaje ni aprietes el cable.

### Creative Cables · [E27](https://www.creative-cables.com/products/kit-socket-e27-in-thermoplastic-with-double-ring-for-lampshade-white) · [E14](https://www.creative-cables.co.uk/products/socket-kit-e14-in-thermoplastic-with-double-ring-for-lampshade-white)

En marcos de paneles con espigas, los brazos y apoyos A se ajustan al ancho, fondo, grosor de poste y hueco inferior. El diámetro y la elevación de 60 mm se mantienen. Descarga los STL a medida con el botón A. Los kits siguientes son para el marco estándar de 120 × 120 mm.

**A · 160 × 130 mm**　[E27](https://ondondon.github.io/design-soul-lamps/?v=24&view=fixture&lang=es#JcKFfsf2hq-v2T7alld) · [E14](https://ondondon.github.io/design-soul-lamps/?v=24&view=fixture&lang=es#JcLFf6fgP60Xp7m3l5a)

**A · 120 × 120 mm · +60 mm · 2.4 mm**　[E27 Ø40.2](https://ondondon.github.io/design-soul-lamps/?v=24&view=fixture&lang=es#JcKVRaXrtC4w2T7alFI) · [E14 Ø28.2](https://ondondon.github.io/design-soul-lamps/?v=24&view=fixture&lang=es#JcLVRQWF_i6Xp7m3lDP)

Imprime el aro y los cuatro brazos juntos boca abajo. Coloca las cuatro bases bajo los travesaños en los pasadores de 21,4 mm. Inserta los brazos 7,6 mm. Sin bloqueo. Prueba sin corriente.

[E27 STL + 3MF](../docs/samples/andon-a60-e27.zip) · [E14 STL + 3MF](../docs/samples/andon-a60-e14.zip)

#### Marcos enrasados, modo jarrón y aberturas anteriores

Apoya los cuatro brazos diagonales del asiento redondo en los salientes de los postes. Prueba el ajuste sin corriente.

Imprime los soportes elevados de cuatro brazos boca abajo. La placa de 3 mm tiene aberturas provisionales de 40,5 mm para E27 y 29,5 mm para E14. Mide desde el borde del portalámparas hasta la punta de la bombilla. La vista previa supone 60 y 44 mm respectivamente. El margen de 2 mm solo comprueba la geometría. Mide los componentes reales, excluidos de los archivos.

## 5 · Celosías

[Puerta del dragón](https://ondondon.github.io/design-soul-lamps/?v=24&lang=es#P14JclBQAy-M9F1.j0.k0.l0.m06N) · [Fuji bajo la luna](https://ondondon.github.io/design-soul-lamps/?v=24&lang=es#P24JclBQAy-M9F1.10.10Zc)

Elige cada cara por separado. El mapa estima líneas finas, huecos y piezas sueltas. Toca para obtener una muestra a escala real con marco de 2 mm. El modo lunar usa cuatro paneles planos y 0,4 mm de relieve. Comprueba la transmisión de luz.

[Olas](https://ondondon.github.io/design-soul-lamps/?v=24&lang=es#S5JclBQUsKUeAhaM16M) · [Flor y ola](https://ondondon.github.io/design-soul-lamps/?v=24&lang=es#SaJclBQUsKUeAhaM1Ad) · [Cerezos](https://ondondon.github.io/design-soul-lamps/?v=24&lang=es#SfJclBQUsKUeAhaM1iP) · [Esquinas](https://ondondon.github.io/design-soul-lamps/?v=24&lang=es#lattice) · [Asanoha](https://ondondon.github.io/design-soul-lamps/?v=24&lang=es#K8759mz)

[01 Koi](https://ondondon.github.io/design-soul-lamps/?v=9&lang=es#W9JclBQUsKUeAhaM1US) · [02 Dragón](https://ondondon.github.io/design-soul-lamps/?v=9&lang=es#WiJclBQUsKUeAhaM1Aq) · [03 Tigre](https://ondondon.github.io/design-soul-lamps/?v=9&lang=es#WrJclBQUsKUeAhaM192) · [04 Hannya](https://ondondon.github.io/design-soul-lamps/?v=9&lang=es#WAJclBQUsKUeAhaM1Gc) · [05 Fénix](https://ondondon.github.io/design-soul-lamps/?v=9&lang=es#WJJclBQUsKUeAhaM1-e) · [06 Serpiente blanca](https://ondondon.github.io/design-soul-lamps/?v=9&lang=es#WSJclBQUsKUeAhaM1Yp) · [07 Zorro de nueve colas](https://ondondon.github.io/design-soul-lamps/?v=9&lang=es#W_JclBQUsKUeAhaM1uB)

**Wabori · Proporción fija. La altura determina el ancho o el fondo. 97.4 ∶ 215.9** · El espaciado y el ancho de los listones no afectan a estos dibujos. Al reducir el tamaño, comprueba los trazos finos en el laminador.

Configura las cuatro caras juntas o por pares, frontal y trasera, izquierda y derecha. Puedes igualar el marco, elegir otro color o quitar la celosía. Cada celosía mide 2 mm de grosor. Los listones comparten un ancho de 1,2–4,8 mm, limitado en paneles bajos. En Asanoha, toca los triángulos para editar y guarda el enlace antes de cambiar el número de celdas.

Imprime dos copias planas por archivo y nivel. Las hojas usan el 60 % del ancho.

Amplía las uniones de pétalos, ramas y olas en el laminador. El trazo mínimo nominal ronda 1 mm. Las fibras y la luz solo se ven en pantalla. El relieve y los huecos se imprimen.

## 6 · Montaje

### Salientes

Cada marco lleva dos travesaños X, dos Y y cuatro espigas. Dos niveles contiguos comparten un marco. Se repite la misma celosía.

**LED · 120 × 120 mm**

1. Inserta las espigas en los pies. Encaja X con muescas arriba y luego Y con muescas abajo.
2. Poste corto 9.4 mm × 4 → Espiga cuadrada 21.4 mm × 4 → Bandeja bajo travesaños 2.4 mm · Con las pinzas hacia arriba, encaja los cuatro orificios en los pasadores centrales antes de montar los cuatro travesaños. Prueba el LED sin corriente.
3. X × 2 ↑ → Y × 2 ↓ → Aro de 4 pinzas · LED Ø59.6 × 8 mm · Luz interior Ø59.80 mm · Orificio Ø51.6 mm · Imprime en plano con las pinzas hacia arriba. Mide el diámetro exterior y la altura del borde desde la base. Prueba sin corriente con el cable entre dos pinzas. No fuerces el encaje ni aprietes el cable.
4. Poste ranurado × 4
5. Desliza los cuatro paneles por las guías interiores, con el relieve hacia fuera. Reserva las exteriores para las celosías.
6. Alinea cada celosía con las guías y deslízala hasta el fondo.
7. Repite arriba y coloca los cuatro remates. Desmonta desde arriba.
8. **Tapa opcional** · `shade-lid.stl` · Coloca la tapa con el borde hacia abajo.

### Por tramos

[Ejemplos · 201 × 201 × 616 mm](https://ondondon.github.io/design-soul-lamps/?v=24&lang=es#M37VK87nTVvHoBK2tU) · [136 × 136 × 256 mm](https://ondondon.github.io/design-soul-lamps/?v=24&lang=es#K8759mz)

Descuenta el borde de adherencia y las pinzas. La altura del marco, hasta 960 mm, se divide en tramos iguales. Los travesaños se imprimen enteros y deben caber en ambos ejes incluidos los salientes de 7.8–17.8 mm por extremo.

niveles · Repite listones, espigas, postes y paneles desde abajo. Soporte solo en el primero. Comprueba la estabilidad de cada nivel.

El ejemplo de 616 mm usa 250 mm de espacio útil. Los cuatro marcos empiezan a 8, 104,8, 350,4 y 596 mm sobre la mesa. Cada poste ranurado mide 233,6 mm.

### [Liso](https://ondondon.github.io/design-soul-lamps/?v=24&lang=es#AA1uN)

1. Coloca la base con los alojamientos hacia arriba. El centro queda libre, sin luz.
2. Encaja el extremo corto de cada poste en la base, con los apoyos hacia dentro y las ranuras largas hacia arriba.
3. Desliza los cuatro paneles por las guías interiores, con el relieve hacia fuera. Reserva las exteriores para las celosías.
4. Apoya los cuatro brazos diagonales del asiento redondo en los salientes de los postes. Prueba el ajuste sin corriente.
5. Alinea cada celosía con las guías y deslízala hasta el fondo.
6. Encaja el marco superior sobre los cuatro postes, huecos hacia abajo. Desmonta en orden inverso.

## 7 · Archivos y laminado

Lamina cada STL en la orientación suministrada. El 3MF muestra el montaje y los colores de referencia sin perfil de impresión. Comprueba los filamentos asignados. El paquete STEP + SVG de Sculta en la web contiene el marco, los postes y el soporte elegido. El HTML local calcula la geometría internamente.

[HTML](../docs/index.html) · [Sculta](../docs/sculta/README.md) · [MIT](../LICENSE) · [CC BY 4.0](../LICENSE-DESIGNS.md)
