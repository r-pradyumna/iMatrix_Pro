# SPNF five-layer block patterns for i-Matrix

Ready-to-import **block patterns** based on Subhash Palekar Natural Farming (SPNF) multi-layer models, in the `templates/` folder.

## The block geometry (read this first)

- One SPNF block is **36 × 36 ft**. At **4.5 ft** spacing that is **8 gaps = 9 planting lines** per side: 0, 4.5, 9, 13.5, 18, 22.5, 27, 31.5, 36 ft.
- **Line 9 (36 ft) is the next block's line 1.** Blocks placed side by side **share** that row or column on every side, so a corner coconut is shared by 4 blocks (1 per block) and an edge tree by 2 blocks.
- The block is **symmetric** about its centre (line 5, 18 ft): line k mirrors line 10 − k.
- The app tiles a pattern by its own size, with no overlap. So each pattern is stored as the **8 × 8 pitch** (lines 1–8). Line 9 appears automatically as the next block's line 1, and the far edge of a wing is closed with **+1 extra row and +1 extra column** in *Fill wing*.
- Wing size in the app = **8 × blocks + 1** nodes per side. **1 block = 9 × 9** (81 nodes). **2 × 2 blocks = 17 × 17** (289 nodes). At most 12 blocks per side (97 nodes) because a wing is limited to 99 rows / columns.
- **Plant spacing must be 4.5 ft.** The starter layout sets it. When you add patterns with the add-only `.imxtemplates` files, set Setup → plant spacing to 4.5 ft first. The designer should then say "8 × 8 plants · block ≈ 36 × 36 ft".

| File | Pattern |
|---|---|
| `iMatrix_Standard_Starter.imxlayout` | **new-farm starter**: catalogue + 5 patterns + 1 starter wing (17 × 17) |
| `SPNF_All_Patterns.imxtemplates` | all five patterns in one import (add-only) |
| `SPNF_Mango_5_Layer_36x36.imxtemplates` | Mango-led fruit orchard (Palekar Model I) |
| `SPNF_Sapota_5_Layer_36x36.imxtemplates` | Sapota-led fruit orchard with Banana / Papaya supports (Model I) |
| `SPNF_Coconut_5_Layer_36x36.imxtemplates` | Coconut + Areca nut + Banana + Cocoa + Pepper (Model II plantation) |
| `SPNF_Areca_Nut_5_Layer_36x36.imxtemplates` | Areca nut + Pepper + Banana + Coffee + Ginger floor (Model II, Karnataka farmer model) |
| `SPNF_Coffee_Shade_5_Layer_36x36.imxtemplates` | Shade coffee with Pepper-bearing shade trees, Citrus, Banana (Model II adaptation) |

## Which file to load (recommended)

| Situation | Load this | How | What happens |
|---|---|---|---|
| **New farm** (the standard setup) | `iMatrix_Standard_Starter.imxlayout` | Start new → Layout Matrix → **Import file…** | Adds the full crop and intercrop catalogue and all 5 patterns, sets 4.5 ft spacing, and creates one starter wing (`Wing 1`, 17 × 17, Mango pattern, 2 × 2 blocks with shared lines). **Replaces** the farm's current wings and patterns. A restore point is saved first. |
| **Existing farm** | `SPNF_All_Patterns.imxtemplates` (or one single-pattern file) | Setup → Design your block pattern → **Import templates…** | Only adds patterns, crops and intercrops. Wings, records and your own prices are untouched. Set spacing to 4.5 ft first. |

Do **not** distribute the starter as a farm data file through the Welcome screen's "Open data file…": that links the file as the farm's working file and Save writes back into it, which could overwrite your master copy.

What the starter does not set (each farm enters its own): farm name, weather location (PIN), owner PIN, irrigation schedules, Jeevamrutha cycles, map photo, real wings and plant counts.

For a new farm in a multi-farm install: Farms → Add farm → Start new → Layout Matrix → Import file… → rename / resize / refill Wing 1 with **Fill wing**.

## Filling a wing

1. Under **Fill a wing with blocks**, pick the wing and the pattern. Set *blocks across* and *blocks down* to the number of whole blocks.
2. Set **extra columns = 1** and **extra rows = 1** to close the far edge (the shared line at the end of the last block). The preview should read, for example, "17 rows × 17 columns".
3. **Close only the sides that are the field edge.** Two wings cannot share a line, so where another wing continues, leave the closing row / column off and let the next wing's first line be the shared one.
4. Fill before you enter records. With *only untouched nodes* ticked (the default), nodes you have edited are skipped on a refill. With it off, a refill overwrites each node's crop and intercrops.

Effect of the closing line on counts (1 acre ≈ 6 × 6 blocks): a closed 6 × 6 wing has 49 × 49 = 2,401 nodes instead of 48 × 48 = 2,304 (+4%), and 49 corner trees instead of 36. The edge effect is large for one block and fades as the wing grows.

Map note: the app draws its white block lines between node rows 8|9 and 16|17, not through the shared row. In a closed wing the last line cuts the closing row and column off as a thin strip. This is only a display effect.

Validation workbook: `docs/iMatrix_Standard_Starter_Validation.xlsx` lists every crop, intercrop, grid and per-acre count for review.

## How the patterns are built

- Layers: tall tree → medium tree → shrub / banana / papaya → climbers and bush crops → ground floor (ginger, turmeric, pineapple, pumpkin).
- Every node needs a main crop (an empty cell would fall back to the farm's first crop). **Biomass** nodes (count 0, no forecast) are support / ground positions: live mulch, shade or host trees, or open planting positions. They carry the ground and climbing intercrops.
- Climbers (Black Pepper, Beans) are hosted on the node they sit in.

## Patterns (closed 9 × 9 view; line 9 repeats line 1)

Legend: Mg Mango · Sp Sapota · Cn Coconut · Ar Areca nut · Cf Coffee · Gv Guava · Ct Citrus · Po Pomegranate · CA Custard Apple · Dr Drumstick · Bn Banana · Pp Papaya · Co Cocoa · ·· support / ground node (Biomass).

### SPNF Mango 5-Layer 36x36

Mango on the shared corners, Guava at the centre, Pomegranate / Custard Apple / Citrus shrubs, Drumstick on the edges, Castor + beans, vegetables and pulses on the ground (Palekar Model I).

Per block (shared lines counted once): Mango 1, Drumstick 4, Citrus 2, Pomegranate 4, Custard Apple 4, Guava 1, support / ground 48. Tree crops ≈ 538 per acre.

```
Mg ·· Dr ·· Ct ·· Dr ·· Mg
·· ·· ·· ·· ·· ·· ·· ·· ··
Dr ·· Po ·· CA ·· Po ·· Dr
·· ·· ·· ·· ·· ·· ·· ·· ··
Ct ·· CA ·· Gv ·· CA ·· Ct
·· ·· ·· ·· ·· ·· ·· ·· ··
Dr ·· Po ·· CA ·· Po ·· Dr
·· ·· ·· ·· ·· ·· ·· ·· ··
Mg ·· Dr ·· Ct ·· Dr ·· Mg
```

### SPNF Sapota 5-Layer 36x36

Sapota on the shared corners, Guava at the centre, Banana and Papaya as quick-income supports, Pomegranate, Citrus, Drumstick (Model I).

Per block (shared lines counted once): Sapota 1, Drumstick 4, Banana 2, Papaya 4, Pomegranate 2, Citrus 2, Guava 1, support / ground 48. Tree crops ≈ 538 per acre.

```
Sp ·· Dr ·· Bn ·· Dr ·· Sp
·· ·· ·· ·· ·· ·· ·· ·· ··
Dr ·· Pp ·· Po ·· Pp ·· Dr
·· ·· ·· ·· ·· ·· ·· ·· ··
Bn ·· Ct ·· Gv ·· Ct ·· Bn
·· ·· ·· ·· ·· ·· ·· ·· ··
Dr ·· Pp ·· Po ·· Pp ·· Dr
·· ·· ·· ·· ·· ·· ·· ·· ··
Sp ·· Dr ·· Bn ·· Dr ·· Sp
```

### SPNF Coconut 5-Layer 36x36

Coconut on the shared corners (36 ft), Areca nut on a staggered 9 ft lattice, Banana, Cocoa, Black Pepper on the palms, shade-loving ground crops (Model II).

Per block (shared lines counted once): Coconut 1, Areanut 8, Banana 8, Cocoa 8, support / ground 39. Tree crops ≈ 840 per acre.

```
Cn ·· Ar ·· ·· ·· Ar ·· Cn
·· Bn ·· Co ·· Co ·· Bn ··
Ar ·· ·· ·· Ar ·· ·· ·· Ar
·· Co ·· Bn ·· Bn ·· Co ··
·· ·· Ar ·· ·· ·· Ar ·· ··
·· Co ·· Bn ·· Bn ·· Co ··
Ar ·· ·· ·· Ar ·· ·· ·· Ar
·· Bn ·· Co ·· Co ·· Bn ··
Cn ·· Ar ·· ·· ·· Ar ·· Cn
```

### SPNF Areca Nut 5-Layer 36x36

Areca nut on a 9 ft lattice (the corners of each 9 × 9 ft cell), Banana and Coffee at the cell centres, Black Pepper on every areca, Biomass (gliricidia-type) on the cell edges, Ginger / Turmeric floor (Karnataka farmer model).

Per block (shared lines counted once): Areanut 16, Banana 8, Coffee 8, support / ground 32. Tree crops ≈ 1076 per acre.

```
Ar ·· Ar ·· Ar ·· Ar ·· Ar
·· Bn ·· Cf ·· Cf ·· Bn ··
Ar ·· Ar ·· Ar ·· Ar ·· Ar
·· Cf ·· Bn ·· Bn ·· Cf ··
Ar ·· Ar ·· Ar ·· Ar ·· Ar
·· Cf ·· Bn ·· Bn ·· Cf ··
Ar ·· Ar ·· Ar ·· Ar ·· Ar
·· Bn ·· Cf ·· Cf ·· Bn ··
Ar ·· Ar ·· Ar ·· Ar ·· Ar
```

### SPNF Coffee Shade 5-Layer 36x36

Biomass shade trees carrying Black Pepper on the corners, edge midpoints and centre, Coffee on a 9 ft lattice, Citrus and Banana, Ginger / Turmeric / Pineapple floor (adaptation).

Per block (shared lines counted once): Coffee 12, Banana 4, Citrus 4, support / ground 44. Tree crops ≈ 672 per acre.

```
·· ·· ·· ·· ·· ·· ·· ·· ··
·· Cf ·· Cf ·· Cf ·· Cf ··
·· ·· Bn ·· ·· ·· Bn ·· ··
·· Cf ·· Ct ·· Ct ·· Cf ··
·· ·· ·· ·· ·· ·· ·· ·· ··
·· Cf ·· Ct ·· Ct ·· Cf ··
·· ·· Bn ·· ·· ·· Bn ·· ··
·· Cf ·· Cf ·· Cf ·· Cf ··
·· ·· ·· ·· ·· ·· ·· ·· ··
```

## Sources and caveats

These patterns are **my adaptation to a 4.5 ft grid** of published descriptions of the SPNF models, not Palekar's own drawings. Check the plant counts and spacing against his books / training and your local advisers (for example your KVK) before planting.

- 36 × 36 ft block, shared corners and the five-layer concept: Palekar model as described by farmers and trainers, including the Karnataka farmer K. D. Gowda's five-layer farm (The Better India, Krishi Jagran, ICAR-CAFRI success stories).
- Model I (Mango / Sapota, Guava / Amla / Orange centre, Pomegranate / Custard apple / Lemon shrubs, Castor + beans, Drumstick, vegetables) and Model II (Coconut, Areca nut, Pepper, Cocoa, Coffee, Vanilla, Pineapple ...): blog write-ups of Palekar's Part I / Part II orchard models. The published plant counts per block (for example about 20 shrubs) are **not** reproduced exactly.
- Gowda's cell: areca at the corners of each 9 × 9 ft cell, banana at the centre, pepper on areca, coffee / cocoa, gliricidia, ginger. 9 ft is 2 nodes at 4.5 ft, so this layout fits the grid exactly.
- Densities to validate: the Areca template has about 1,076 tree crops per acre (areca 538, banana 269, coffee 269) against about 800 reported for Gowda's farm. The Coconut template keeps coconut at 1 per block (about 34 per acre), about half the usual coconut density, because the block carries other layers.
- Not included: Vanilla (hand-pollination, high risk) and crops the app has no crop type for (Cashew, Rubber, Oil palm).

## Regenerating or changing

`npm run build:templates` rewrites the files from `tools/make-spnf-templates.js`. Positions are written by distance from the shared lines, so the patterns stay symmetric. `npm test` checks structure, symmetry and the 4.5 ft geometry. `npm run test:e2e:spnf` and `npm run test:e2e:starter` import the files in a real browser and verify every node.
