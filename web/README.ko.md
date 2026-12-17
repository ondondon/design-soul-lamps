# Andon · 출력·조립 가이드

[English](README.md) · [香港粵語](README.yue-HK.md) · [繁體中文](README.zh-HK.md) · [简体中文](README.zh-CN.md) · [日本語](README.ja.md) · **한국어** · [Español](README.es.md) · [Français](README.fr.md) · [Deutsch](README.de.md)

[디자이너 열기](https://ondondon.github.io/design-soul-lamps/?v=24&lang=ko#JcJVRUsKUeAhaM1lA) · [조립](https://ondondon.github.io/design-soul-lamps/?v=24&lang=ko#build) · [README](../README.ko.md) · [▶ 3D 조립 · 기본 모델](https://ondondon.github.io/design-soul-lamps/assembly/?v=22&lang=ko)

[▶ LED · 120 × 120 mm](https://ondondon.github.io/design-soul-lamps/assembly/?v=22&lang=ko&step=seat#JcJVRUsKUeAhaM1lA) · [▶ LED · 160 × 130 mm](https://ondondon.github.io/design-soul-lamps/assembly/?v=22&lang=ko&step=seat#JcJFfaNkI2uhaM1Ct) · [LED 120 · STL](../docs/samples/andon-led-under-120.zip)

[▶ E27 · 160 × 130 mm](https://ondondon.github.io/design-soul-lamps/assembly/?v=22&lang=ko#JcKFfsf2hq-v2T7alld) · [▶ E14 · 160 × 130 mm](https://ondondon.github.io/design-soul-lamps/assembly/?v=22&lang=ko#JcLFf6fgP60Xp7m3l5a)

[♫ 음악과 함께 보는 격자 · 40 s](https://ondondon.github.io/design-soul-lamps/showcase/?v=22&lang=ko) · [프레임 시험편 · STL](https://ondondon.github.io/design-soul-lamps/samples/wood-v19.zip?lang=ko) · [錦鯉躍龍門 V8 · STL + SVG](https://ondondon.github.io/design-soul-lamps/samples/dragon-gate-v8.zip?lang=ko)

**V17 · 11 × 11 mm 기둥과 발, 기둥 머리가 정렬됩니다. V16의 가로대와 홈 기둥, 선택형 덮개를 교체하세요. 갓과 격자는 그대로 사용 가능합니다. 천 무늬는 미리보기 전용입니다.**

> [!WARNING]
> 전원을 연결하지 않고 가조립하는 시제품입니다. 실제 출력, 안정성, 하중, 내열 및 전기 안전 시험을 거치지 않았습니다. 배선 홈이나 전기 부품 고정 장치, 잠금 장치가 없습니다. 옮길 때 바닥을 받치세요.

초기화하면 윗덮개 없이 무늬 없는 판 4장, 네 면에 간격이 넓은 먹색 모서리 격자와 Bambu LED 트레이가 적용됩니다. 틀은 120 × 120 × 256 mm이고 양끝이 각각 13.8 mm 돌출되어 전체 크기는 **144 × 144 × 280 mm**입니다.

기본 설정에서는 STL과 3MF의 프레임에 최대 0.4 mm 깊이의 나뭇결 홈이 생깁니다. 프레임 표면에서 평면을 선택하면 홈이 사라집니다. STEP은 평면이며 결합부 치수는 두 옵션이 같습니다. 나뭇결은 가로대와 기둥 각각의 길이 방향을 따릅니다. 가로대 윗면은 길이 방향 나뭇결이고 기둥 마개에는 나이테가 있습니다. 파일 방향대로 X 홈은 위로, 나뭇결이 있는 Y 홈은 아래로 인쇄하세요. 아래쪽 홈에 베드 지지대를 추가하고 마개와 상부 프레임 구멍의 브리지를 확인하세요.

[나뭇결 홈](https://ondondon.github.io/design-soul-lamps/?v=24&lang=ko#JcJVRUsKUeAhaM1lA) · [평면](https://ondondon.github.io/design-soul-lamps/?v=24&lang=ko#FJcJVRUsKUeAhaM1_c)

**프레임 시험편 · ↑** 프레임 전용입니다. 위쪽 한 면에만 무늬가 있습니다. 그대로 출력하고 홈이 있는 기둥 아래에 베드에서 시작하는 서포트를 추가하세요. 장부 구멍의 브리지를 확인하고 무늬가 밖을 향하게 조립하세요.

<p align="center">
<img src="../images/andon-ink-build.jpg" alt="부품 목록" width="45%">
<img src="../images/andon-ink-inside.jpg" alt="광원 트레이" width="45%">
</p>

## 1 · 끼워 맞춤 확인

너비, 깊이, 높이와 아래 틀 윗면에서 갓 하단까지의 간격을 정합니다. 갓 높이는 24 mm 이상 남기세요. 시험 세트부터 받으세요. 모든 부품의 여유는 기본 **한쪽당 0.1 mm**이며 −0.1–0.5 mm로 조절합니다. 예를 들어 9 mm 사각 기둥에는 9.2 mm 사각 구멍이 맞습니다.

> ⚠ 기본값은 한쪽당 0.1 mm입니다. 임의로 바꾸지 마세요. 음수는 간섭, 0은 여유 없음, 과도한 간격은 풀림을 유발합니다. 먼저 시험 출력하세요.

### 돌출 가로대

V19 · `cross-rail-x.stl` × 1 · `cross-rail-y.stl` × 1 · `foot.stl` × 1 · `top-cap.stl` × 1 · `square-key.stl` × 1

시험 가로대 2개, 끝 블록 2개와 사각 핀 1개를 출력합니다. 받침에 핀을 꽂고 X 홈은 위로, Y 홈은 아래로 교차시킨 뒤 나머지 블록을 덮습니다. 비틀지 않고 뺄 수 있는지 확인하세요.

### 기본

`socket.stl` · `short-post.stl`

구멍은 위로, 짧은 기둥은 눕혀 출력해 깊이 4 mm인 구멍에 끼워 봅니다. 상부 프레임 홈은 나뭇결이 있으면 아래로, 평면이면 위로.

### 판 4장

`dual-track-post.stl` · `shade-strip.stl` · `grille-strip.stl`

짧은 기둥의 안쪽 홈에 갓 시험편을, 바깥쪽 홈에 격자 시험편을 끼우세요.

## 2 · 부품 목록 · 49

예상 출력 시간을 열면 종류별 시간이 표시됩니다. 조립 목록의 각 행에는 해당 수량이 모두 포함됩니다. [PrusaSlicer ↗](print-time.md)

표는 기본 모델의 파일별 총 출력 수량입니다. 디자인을 변경하면 새 ZIP 안의 목록을 따르세요. 시험 조각은 별도입니다.

| 부품 목록 | 파일 | 수량 |
|---|---|---:|
| 앞뒤 가로대 | `beam-x-print-6.stl` | 6 |
| 옆 가로대 | `beam-y-print-6.stl` | 6 |
| 발 | `foot-print-4.stl` | 4 |
| 기둥 마개 | `top-cap-print-4.stl` | 4 |
| 하단 기둥 | `short-post-print-4.stl` | 4 |
| 홈 기둥 | `guide-post-print-4.stl` | 4 |
| 사각 핀 | `square-key-print-8.stl` | 8 |
| 사각 핀 | `middle-pin-21.4-print-4.stl` | 4 |
| 앞면 갓 | `shade-front.stl` | 1 |
| 오른쪽 갓 | `shade-right.stl` | 1 |
| 뒷면 갓 | `shade-back.stl` | 1 |
| 왼쪽 갓 | `shade-left.stl` | 1 |
| 앞뒤 격자 | `grille-front-print-2.stl` | 2 |
| 좌우 격자 | `grille-side-print-2.stl` | 2 |
| 가로대 아래 받침판 | `adapter-bambu.stl` | 1 |

가로대 윗면은 길이 방향 나뭇결이고 기둥 마개에는 나이테가 있습니다. 파일 방향대로 X 홈은 위로, 나뭇결이 있는 Y 홈은 아래로 인쇄하세요. 아래쪽 홈에 베드 지지대를 추가하고 마개와 상부 프레임 구멍의 브리지를 확인하세요.

## 3 · 갓과 윗덮개

### 판 4장

앞뒤와 좌우 갓 네 장은 매끄러운 면이 아래로 가도록 따로 출력하고 새 이중 홈 기둥과 함께 사용하세요.

대나무 발 · 쇼지 격자 · 마름모 · 세로 홈 · 가로 골 · 민무늬 · [직물 무늬](https://ondondon.github.io/design-soul-lamps/?v=24&lang=ko#JcJVRYRiWwp7MC-dz6nOof)

가로와 세로가 번갈아 0.4 mm 솟습니다. 평평한 뒷면을 아래로 놓고 민무늬에서 바꿀 때는 홈이 더 넓은 전용 기둥을 사용하세요. [▶ 3D](https://ondondon.github.io/design-soul-lamps/assembly/?v=24&lang=ko#JcJVRYRiWwp7MC-dz6nOof) · [40 × 40 mm · STL](../docs/samples/andon-weave-40.zip)

짧은 판으로 시험합니다. 안쪽은 평평하고 무늬 간격은 세 단계로 조절됩니다. 두께를 1 mm로 설정하면 양각 부분은 최대 1.4 mm입니다. 총 두께가 바뀌면 맞는 기둥도 다시 출력하세요.

### [나선형 화병](https://ondondon.github.io/design-soul-lamps/?v=24&lang=ko#vase)

Bambu Studio · `shade-vase-test-10mm-spiral-only.stl` → `shade-vase-spiral-only.stl`

높이 10 mm 시험 링은 갓과 같은 화병 설정으로 별도 플레이트에 출력하세요. 솔리드 형태의 shade-vase STL만 별도 플레이트에 세우고 나선형 화병 모드를 켜세요. 벽 1개, 상하단 0층, 채우기 0%, 지지대 없음, 외벽 선폭 0.45 mm. 미리보기에서 위아래가 열린 연속 벽을 확인하세요. 나머지는 일반 모드로 출력하세요.

홈이 하나인 전용 기둥 사이로 갓을 내립니다. 홈에는 격자만 넣습니다. 치수가 같으면 틀과 트레이를 다시 쓸 수 있습니다. 선택한 윗덮개는 매끄러운 면을 아래로 두고 일반 모드로 출력합니다. 마지막에 테두리를 아래로 끼우면 전체 높이가 1.2 mm 늘어납니다.

## 4 · 광원 트레이

[Bambu LED](https://ondondon.github.io/design-soul-lamps/?v=24&lang=ko#bambu) · [E27](https://ondondon.github.io/design-soul-lamps/?v=24&lang=ko#e27) · [E14](https://ondondon.github.io/design-soul-lamps/?v=24&lang=ko#e14)

바닥 가운데는 열린 상태이며 트레이는 갓 아래쪽을 따라 움직입니다. 내부 보기의 점선은 갓 가장자리입니다. 시험용 링을 먼저 확인한 뒤 조립할 때는 전체 트레이를 사용하세요.

### [Bambu LED Lamp Kit 001](https://ondondon.github.io/design-soul-lamps/?v=24&lang=ko#claws) · [MH001 CAD](https://cdn.shopify.com/s/files/1/0584/7236/6216/files/MH001_3d_model.zip?v=1936767539)

`bambu-4claw-test-only.stl` → `adapter-bambu.stl`

**LED · 가로대 아래 받침판**　하단 기둥 9.4 mm × 4 → 사각 핀 21.4 mm × 4 → 가로대 아래 받침판 2.4 mm · 클립을 위로 향하게 하고 네 모서리 구멍을 중간 핀에 끼운 뒤 가로대 4개를 설치하세요. LED는 전원을 끄고 시험하세요. 기본 8 mm LED 상단은 가로대보다 3 mm 낮습니다. 같은 ZIP의 짧은 기둥과 핀을 사용하세요.

4발 고정 링 · LED Ø59.6 × 8 mm · 클립 안쪽 폭 Ø59.80 mm · 중앙 구멍 Ø51.6 mm · 클립을 위로 두고 평평하게 출력하세요. 외경과 바닥부터 테두리까지의 높이를 재세요. 전원을 분리하고 선을 클립 사이에 놓으세요. 끼우기 어렵거나 선이 끼면 중단하세요.

### Creative Cables · [E27](https://www.creative-cables.com/products/kit-socket-e27-in-thermoplastic-with-double-ring-for-lampshade-white) · [E14](https://www.creative-cables.co.uk/products/socket-kit-e14-in-thermoplastic-with-double-ring-for-lampshade-white)

장부 결합 패널 프레임의 폭, 깊이, 기둥 두께와 하단 간격에 맞춰 A형 팔과 받침 위치가 바뀝니다. 구멍 지름과 60 mm 높이는 유지됩니다. 설계 화면의 A 버튼으로 맞춤 STL을 받으세요. 아래 키트는 기본 120 × 120 mm 프레임 전용입니다.

**A · 160 × 130 mm**　[E27](https://ondondon.github.io/design-soul-lamps/?v=24&view=fixture&lang=ko#JcKFfsf2hq-v2T7alld) · [E14](https://ondondon.github.io/design-soul-lamps/?v=24&view=fixture&lang=ko#JcLFf6fgP60Xp7m3l5a)

**A · 120 × 120 mm · +60 mm · 2.4 mm**　[E27 Ø40.2](https://ondondon.github.io/design-soul-lamps/?v=24&view=fixture&lang=ko#JcKVRaXrtC4w2T7alFI) · [E14 Ø28.2](https://ondondon.github.io/design-soul-lamps/?v=24&view=fixture&lang=ko#JcLVRQWF_i6Xp7m3lDP)

고리와 네 팔을 뒤집어 한 번에 출력하세요. 별도 출력한 받침 4개를 가로대 아래 21.4 mm 핀에 끼우고 팔을 7.6 mm 삽입하세요. 잠금장치 없음. 전원 없이 시험 조립만 하세요.

[E27 STL + 3MF](../docs/samples/andon-a60-e27.zip) · [E14 STL + 3MF](../docs/samples/andon-a60-e14.zip)

#### 평면 프레임, 꽃병 모드 및 기존 구멍

원형 받침의 대각선 지지대 네 개를 기둥 턱에 올리세요. 전원을 연결하지 않는 가조립 전용입니다.

다리가 네 개인 받침은 뒤집어 출력합니다. 판 두께는 3 mm이며 E27과 E14의 임시 구멍 지름은 각각 40.5 mm와 29.5 mm입니다. 소켓 입구에서 전구 끝까지 재세요. 미리보기는 각각 60 mm와 44 mm입니다. 위쪽 2 mm는 형상 확인용입니다. 출력 파일에 포함되지 않는 실제 부품을 측정하세요.

## 5 · 나무 격자

[등용문](https://ondondon.github.io/design-soul-lamps/?v=24&lang=ko#P14JclBQAy-M9F1.j0.k0.l0.m06N) · [달빛 후지산](https://ondondon.github.io/design-soul-lamps/?v=24&lang=ko#P24JclBQAy-M9F1.10.10Zc)

면을 눌러 개별 편집하세요. 가는 선, 좁은 틈, 분리된 부분의 표시는 추정치입니다. 위치를 눌러 테두리 2 mm가 있는 실물 크기 샘플을 저장하세요. 달빛 모드는 두께 차이 0.4 mm인 평판 4장을 사용합니다. 먼저 투광성을 시험하세요.

[청해파](https://ondondon.github.io/design-soul-lamps/?v=24&lang=ko#S5JclBQUsKUeAhaM16M) · [벚꽃 물결](https://ondondon.github.io/design-soul-lamps/?v=24&lang=ko#SaJclBQUsKUeAhaM1Ad) · [벚꽃 가지](https://ondondon.github.io/design-soul-lamps/?v=24&lang=ko#SfJclBQUsKUeAhaM1iP) · [모서리 장식](https://ondondon.github.io/design-soul-lamps/?v=24&lang=ko#lattice) · [아사노하](https://ondondon.github.io/design-soul-lamps/?v=24&lang=ko#K8759mz)

[01 비단잉어](https://ondondon.github.io/design-soul-lamps/?v=9&lang=ko#W9JclBQUsKUeAhaM1US) · [02 용](https://ondondon.github.io/design-soul-lamps/?v=9&lang=ko#WiJclBQUsKUeAhaM1Aq) · [03 호랑이](https://ondondon.github.io/design-soul-lamps/?v=9&lang=ko#WrJclBQUsKUeAhaM192) · [04 한냐](https://ondondon.github.io/design-soul-lamps/?v=9&lang=ko#WAJclBQUsKUeAhaM1Gc) · [05 봉황](https://ondondon.github.io/design-soul-lamps/?v=9&lang=ko#WJJclBQUsKUeAhaM1-e) · [06 백사](https://ondondon.github.io/design-soul-lamps/?v=9&lang=ko#WSJclBQUsKUeAhaM1Yp) · [07 구미호](https://ondondon.github.io/design-soul-lamps/?v=9&lang=ko#W_JclBQUsKUeAhaM1uB)

**이레즈미 · 격자 비율 고정. 높이에 따라 너비나 깊이가 조정됩니다. 97.4 ∶ 215.9** · 간격과 살 두께 설정은 이 무늬에 적용되지 않습니다. 축소 시 슬라이서에서 가는 선을 확인하세요.

네 면을 함께 또는 앞뒤와 좌우를 따로 설정합니다. 틀과 같은 색이나 다른 색을 고르거나 격자를 뺄 수 있습니다. 격자 두께는 2 mm, 공통 살 너비는 1.2–4.8 mm이며 짧은 갓은 상한이 낮아집니다. 아사노하는 삼각형을 눌러 편집하고 칸 수를 바꾸기 전에 링크를 저장하세요.

각 단마다 격자 파일별로 두 개씩 평평하게 출력하세요. 잎 무늬 선은 살 폭의 60%입니다.

슬라이서에서 꽃잎, 가지, 물결의 연결부를 확대하세요. 곡선의 최소 설계 폭은 약 1 mm입니다. 섬유와 빛은 미리보기 효과이며 양각과 격자 구멍은 실제 형상입니다.

## 6 · 조립

### 돌출 가로대

한 단의 틀에 X 가로대 2개, Y 가로대 2개와 사각 핀 4개를 씁니다. 두 단은 경계의 틀을 공유하고 격자 무늬는 반복됩니다.

**LED · 120 × 120 mm**

1. 발에 핀을 꽂고 X 홈은 위로, Y 홈은 아래로 끼우세요.
2. 하단 기둥 9.4 mm × 4 → 사각 핀 21.4 mm × 4 → 가로대 아래 받침판 2.4 mm · 클립을 위로 향하게 하고 네 모서리 구멍을 중간 핀에 끼운 뒤 가로대 4개를 설치하세요. LED는 전원을 끄고 시험하세요.
3. X × 2 ↑ → Y × 2 ↓ → 4발 고정 링 · LED Ø59.6 × 8 mm · 클립 안쪽 폭 Ø59.80 mm · 중앙 구멍 Ø51.6 mm · 클립을 위로 두고 평평하게 출력하세요. 외경과 바닥부터 테두리까지의 높이를 재세요. 전원을 분리하고 선을 클립 사이에 놓으세요. 끼우기 어렵거나 선이 끼면 중단하세요.
4. 홈 기둥 × 4
5. 갓 네 장을 무늬가 바깥쪽을 향하도록 안쪽 홈에 끼우세요. 바깥쪽 홈은 격자용입니다.
6. 격자를 기둥의 홈에 맞춘 뒤 위에서 끝까지 밀어 넣습니다.
7. 위에 같은 십자 이음을 만들고 마개를 씌우세요. 위에서 분해하세요.
8. **윗덮개 선택 시** · `shade-lid.stl` · 덮개 테두리를 아래로 놓으세요.

### 분할 출력

[예제 · 201 × 201 × 616 mm](https://ondondon.github.io/design-soul-lamps/?v=24&lang=ko#M37VK87nTVvHoBK2tU) · [136 × 136 × 256 mm](https://ondondon.github.io/design-soul-lamps/?v=24&lang=ko#K8759mz)

브림과 클립 공간을 뺀 출력 가능 크기를 선택하세요. 틀 높이는 최대 960 mm이며 동일한 높이로 나뉩니다. 가로대는 분할되지 않으므로 폭과 깊이에 각 끝의 돌출부 7.8–17.8 mm를 포함하세요.

단 · 아래부터 가로대, 핀, 기둥과 패널을 반복하세요. 트레이는 첫 단만. 매 단의 안정성을 확인하세요.

높이 616 mm 예제의 출력 가능 크기는 250 mm입니다. 네 틀의 아랫면은 탁자에서 8, 104.8, 350.4, 596 mm 높이에 있습니다. 홈 기둥 길이는 각각 233.6 mm입니다.

### [기본](https://ondondon.github.io/design-soul-lamps/?v=24&lang=ko#AA1uN)

1. 하부 프레임을 홈이 위로 오게 놓습니다. 가운데는 비워 두며 조명을 놓지 않습니다.
2. 기둥 네 개의 짧은 쪽을 하부 프레임에 끼웁니다. 받침턱은 안쪽, 긴 홈은 위쪽을 향하게 합니다.
3. 갓 네 장을 무늬가 바깥쪽을 향하도록 안쪽 홈에 끼우세요. 바깥쪽 홈은 격자용입니다.
4. 원형 받침의 대각선 지지대 네 개를 기둥 턱에 올리세요. 전원을 연결하지 않는 가조립 전용입니다.
5. 격자를 기둥의 홈에 맞춘 뒤 위에서 끝까지 밀어 넣습니다.
6. 상부 프레임을 홈이 아래로 오게 하여 네 기둥에 씌웁니다. 분해는 반대 순서로 합니다.

## 7 · 파일과 슬라이싱

STL은 지정된 방향으로 하나씩 슬라이스합니다. 3MF에는 조립 위치와 참고 색상이 있고 출력 설정은 없습니다. 필라멘트 배정을 확인하세요. 웹 버전의 Sculta STEP + SVG에는 틀, 기둥과 선택한 트레이가 들어 있습니다. 로컬 HTML은 내장 형상 계산을 사용합니다.

[HTML](../docs/index.html) · [Sculta](../docs/sculta/README.md) · [MIT](../LICENSE) · [CC BY 4.0](../LICENSE-DESIGNS.md)
