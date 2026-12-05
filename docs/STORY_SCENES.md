# Story scenes for the 3D renders

One entry per story page. Each page is rendered to `assets/story-<id>-<n>.webp` (800 x 450) and shown by
`STORY3D` in `art.js` with a slow camera push and a pop-in overlay (label, numbers, marks).

## Rules for every render

- **Keep the top-left corner free.** The label sits at about x 230, y 58 and can be 460 px wide, so nothing
  important goes in the box from (0, 0) to (470, 110). Sky, a soft hill or a plain wall is fine there.
- Overlay marks (numbers, ticks, question marks) sit where each entry says. Keep those spots fairly plain so the marks read.
- Cast keys: `girl` = Selam, `boy` = Obsa, `boru` = Boru (Obsa's cousin in Borana), `mama` = Mama, `koko` = Grandma,
  `man` = Dad, `ruth` = Bontu, `lamb` = Tibo. Kedir (Obsa's friend, gebeta story) = `boy` model with a different
  shirt colour and a knitted cap, so he never looks like Obsa. Displayed names never use the asset keys.
- Prop keys: `gebeta`, `counters`, `eela`, `domeHut`, `kraal`, `mitad`, `mesob`, `jebena`, `coffee shrub`, `enset`,
  `camel`, `goats`, `lamb`.
- **Counters are natural objects in their true colours**, never coloured plastic: red haricot beans, yellow maize
  kernels, green peas, white pebbles, brown coffee beans, black noog seeds.
- Places: `highland` (round tukul with conical thatch, eucalyptus, teff fields), `farm` (coffee shrubs, enset,
  maize, a big shade tree), `borana` (red soil, dry grass, thorn bush, acacia, thorn-branch kraal, dome huts,
  white or grey humped cattle, goats, camels, the eela), `town`.
- No flags, emblems, writing on walls, church or mosque buildings, weapons, or pork. Things are passed with the
  right hand. Fathers help with children and food too.
- Positions: "left / centre / right" and "front / back" are as seen by the camera. x values are in the 800 px frame.

## gebeta: Grandma's Gebeta (6 pages)

Farm. Grandma teaches Selam, Obsa and his friend Kedir to play Gebeta under a big shade tree. She scoops
12 pits in the packed earth (2 rows of 6). Counters: brown coffee beans, 4 to a pit.

| Page | Place, time | Cast and where they stand | Props | Overlay spots |
|---|---|---|---|---|
| 1 | farm, day | Grandma kneels centre-right under the shade tree, scooping a pit with her hand. Selam stands right, Obsa and Kedir sit front-right, watching. | `gebeta` pits in packed earth, big shade tree (trunk right, canopy shading the board), `coffee shrub` row and `enset` behind, gourd bowl of `counters` (coffee beans) | Sparkles at the pits, about (520, 330) and (640, 300) |
| 2 | farm, day | Selam crouches behind the board, pointing at the pits one by one. Grandma sits right, smiling. Obsa and Kedir beside Selam. | 12 pits in two rows of 6 along the lower third (x 280 to 670, y about 400) | Numbers 1 to 6 under the front row at y 410 |
| 3 | farm, day | Obsa and Kedir lean over the board, each dropping coffee beans into a pit. Selam holds the bowl. Grandma right. | Board, coffee beans, 4 beans visible in the nearest pit | Numbers 1 to 4 float above that pit, x 460 to 640, y 200 |
| 4 | farm, day | Grandma demonstrates: scooping the beans from one pit and sowing one into each next pit, left to right. The three children kneel in front, watching. | Board, a trail of single beans in a row of pits | Arrow from (360, 300) to (560, 300) along the sowing row |
| 5 | farm, day | Tibo the lamb pushes his nose into a pit and munches a bean. Selam laughs, hands on cheeks. Obsa lifts Tibo gently. Kedir and Grandma laugh. | Board, scattered beans near Tibo, Tibo right of centre | Question mark at (690, 170), sparkle at (610, 220) |
| 6 | farm, sunset | Selam and Kedir sit at opposite ends of the board, each with an equal pile of beans; Obsa sits beside Grandma, waiting his turn. Grandma between them, hands open. Tibo lies calm. Dad brings a coffee tray in from the back left (below the label area). | Board, two equal bean piles, `jebena` and small cups on a tray, coffee shrubs and enset in warm light | Tick at (640, 160), sparkles at (560, 120) and (720, 110) |

## lost-calf: The Lost Calf (6 pages)

Borana, told from Boru's side: Boru is at home and leads; Obsa is the guest who learns. Prepositions: under,
behind, beside. The calf and its mother have the **same coat colour** (white or light grey, humped).

| Page | Place, time | Cast and where they stand | Props | Overlay spots |
|---|---|---|---|---|
| 1 | borana, day | Boru stands centre by the thorn-branch kraal, pointing to an empty spot; Obsa beside him, carrying a small travel bag. | `kraal` with 4 or 5 white and grey humped cows and a mother cow alone, `domeHut` (mana Booranaa) back right, red soil, dry grass | Question mark at (690, 170) |
| 2 | borana, day | Boru leads, bending to look under a wide acacia, centre-right. Obsa follows, copying him. Nothing under the tree. | Flat-topped acacia, shade on red soil, thorn bush, a few `goats` | Red cross at (520, 240) under the tree |
| 3 | borana, day | A `camel` stands right, smiling. Obsa peeks behind its legs; Boru watches, grinning. | Camel, dry grass, thorn bush, small rocks | Red cross at (560, 200) |
| 4 | borana, day | Both boys stop, hands to ears, facing right. Far right: the `eela`, a long ramp down into the ground with a chain of men passing water containers up hand to hand, mouths open in song. | Eela ramp, wooden troughs at the top, a few cattle waiting | Sparkles at (560, 140), (640, 110), (500, 90) above the well |
| 5 | borana, day | The calf stands beside the troughs, right. Boru runs in from the left, Obsa just behind, arms up. Dad (`man`) at the end of the chain smiles. | Eela, troughs, the calf (same coat as its mother) | Tick at (610, 150), sparkles at (690, 110) and (520, 100) |
| 6 | borana, sunset | Calf walks beside its mother, centre. Boys walk behind. Mama waits at the camp by the kraal gate and dome hut, right, holding a woven milk container. Not at the well. | Kraal, dome hut, woven milk container, sunset sky over red soil | Red sparkle at (420, 160) above calf and mother |

## basket-pattern: Grandma's Basket (5 pages)

Highland. Colour pattern red, yellow, red, yellow on a mesob border.

| Page | Place, time | Cast and where they stand | Props | Overlay spots |
|---|---|---|---|---|
| 1 | highland, day | Grandma sits on a low stool in the sun, centre-right, weaving a mesob. | Half-made `mesob` with red and yellow rings, bundle of grass and coloured fibre, tukul behind | Sparkles at (460, 190) and (360, 210) |
| 2 | highland, day | Close-up of Grandma's hands and the mesob, turning it. | Mesob filling the centre, clear red, yellow, red, yellow bands | Words "ROUND AND ROUND" at the bottom centre (400, 420): keep the bottom strip plain |
| 3 | highland, day | Tibo has jumped into the big mesob, only head and legs out. Grandma laughs, hands raised. Selam runs in from the right. | Mesob tipped slightly, fibres scattered | Sparkle at (520, 170) |
| 4 | highland, day | Selam kneels on a mat front-centre, laying `counters` in a row: red haricot bean, yellow maize kernel, red, yellow, copying the mesob border. Grandma watches. | Mat, small piles of red beans and yellow maize kernels, the mesob beside the mat | No marks: keep the counter row clear in the lower centre |
| 5 | highland, day | Selam pauses with a red bean in her fingers, thinking. Grandma leans in, asking. The row ends with yellow; an empty spot is next, right. | Bean and maize row, empty spot at the end, about (720, 300) | Question mark at (720, 300), sparkle at (680, 250) |

## teff-seed: The Tiny Teff Seed (6 pages)

Highland. Seed, shoot, teff, injera. Dad sows with Selam; Mama and Dad bake together.

| Page | Place, time | Cast and where they stand | Props | Overlay spots |
|---|---|---|---|---|
| 1 | highland, day | Close-up: Selam's open palm, centre, with tiny teff seeds next to an ant for size. | Palm, seeds, one ant | Arrow from (330, 150) to (390, 215) pointing at the seeds, sparkle at (440, 200) |
| 2 | highland, dawn | Dad and Selam walk along a soft ploughed field, scattering seed from a small basket. | Ploughed field, oxen resting far right, eucalyptus row behind | None |
| 3 | highland, day | Rain falling. A green shoot pops up front-centre. Selam watches from the tukul door, right, under the thatch. | Rain, wet dark soil, tukul | None |
| 4 | highland, day | Tall golden teff fills the frame. Dad, Mama and Selam cut and gather it, smiling. | Golden teff field, small sheaves, blue sky | Sparkles at (420, 90) and (540, 120) |
| 5 | highland, day | Cooking hut: a `mitad` (clay griddle) on three hearth stones over a low fire, a round injera on it. Mama pours batter; Dad lifts a finished injera onto a mesob lid. Selam sits back from the fire on a low stool, left of centre. | Mitad, three hearth stones, fire, injera, `jebena` on the side | Sparkle at (410, 200) over the injera |
| 6 | highland, sunset | A row of four things on a mat, left to right: teff seeds in a small bowl, a shoot in a pot, a teff bundle, a round injera. Selam and Obsa sit behind, pointing. A few white pebbles and seeds lie beside the mat. | The four items at x 160, 340, 520, 700 | Numbers 1 to 4 above the items at y 140: keep the band y 110 to 170 plain |
