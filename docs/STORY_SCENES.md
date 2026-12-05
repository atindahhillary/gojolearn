# Story scenes for the 3D renders

One entry per story page. Each page is rendered to `assets/story-<id>-<n>.webp` (800 x 450) and shown by
`STORY3D` in `art.js` with a slow camera push and a pop-in overlay (label, numbers, marks).

## Rules for every render

- **Keep the top-left corner free.** The label sits at about x 230, y 58 and can be 460 px wide, so nothing
  important goes in the box from (0, 0) to (470, 110). Sky, a soft hill or a plain wall is fine there.
- Overlay marks (numbers, ticks, question marks) sit where each entry says. Leave those spots fairly plain so the marks read.
- Cast keys are the asset names: `girl` = Selam, `boy` = Obsa, `mama` = Mama, `koko` = Grandma, `man` = Dad,
  `ruth` = Bontu, `lamb` = Tibo. Displayed names never use the asset keys.
- Places: `highland` (round tukul with conical thatch, eucalyptus, teff fields), `farm` (coffee shrubs, enset,
  maize, a big shade tree), `borana` (dry savanna, acacia, zebu cattle, goats, camels, the singing well), `town`.
- No flags, emblems, writing on walls, church or mosque buildings, weapons, or pork. Elders are greeted politely;
  things are passed with the right hand. Fathers help with children and food too.
- Pupils in real photos are blurred, but these are 3D characters, so no blur is needed.
- Positions: "left / centre / right" and "front / back" are as seen by the camera. x values are in the 800 px frame.

## gebeta: Grandma's Gebeta (6 pages)

Grandma teaches Selam and Obsa to play Gebeta. She scoops 12 pits in the dirt (2 rows of 6). Seeds go 4 to a pit.
Optional swap on any page: an egg tray instead of dirt pits, same 2 x 6 layout.

| Page | Place, time | Cast and where they stand | Props | Overlay spots |
|---|---|---|---|---|
| 1 | highland, day | Grandma kneels centre-right, scooping a pit with her hand. Selam stands right, Obsa sits front-right, both watching. | Gebeta pits in packed dirt in front of the tukul, small heap of seeds in a gourd bowl, tukul back right, eucalyptus far right | Sparkles at the pits, about (520, 330) and (640, 300) |
| 2 | highland, day | Selam crouches behind the board, pointing at the pits one by one. Grandma sits right, smiling. Obsa beside Selam. | 12 pits in two rows of 6, running left to right along the lower third (x 280 to 670, y about 400) | Numbers 1 to 6 under the front row at y 410 |
| 3 | highland, day | Obsa leans over the board, dropping seeds from his fist into one pit. Selam holds the seed bowl. Grandma right. | Board, seeds (dried beans or small stones), 4 seeds visible in the pit Obsa fills | Numbers 1 to 4 float above the pit, x 460 to 640, y 200 |
| 4 | highland, day | Grandma demonstrates: hand scooping seeds from one pit, sowing one into each next pit, moving left to right. Children watch closely, kneeling front. | Board with seeds, a trail of single seeds in a row of pits | Arrow from (360, 300) to (560, 300) along the sowing row |
| 5 | highland, day | Tibo the lamb pushes his nose into a pit and munches a seed. Selam laughs, hands on cheeks. Obsa reaches to lift Tibo gently. Grandma laughs. | Board, scattered seeds near Tibo, Tibo right of centre | Question mark at (690, 170), sparkle at (610, 220) |
| 6 | highland, sunset | Selam and Obsa sit at opposite ends of the board, each with an equal pile of seeds, ready to play. Grandma between them, hands open. Tibo lies down, calm. Dad brings a coffee tray in the back left (below the label area). | Board, two equal seed piles, jebena and small cups on a tray, warm sunset light | Tick at (640, 160), sparkles at (560, 120) and (720, 110) |

## lost-calf: The Lost Calf (6 pages)

Obsa visits his cousin Boru in Borana. Prepositions: under, behind, beside. Boru uses the `boy` model with a
different shirt colour (or Obsa alone if a second boy is not available).

| Page | Place, time | Cast and where they stand | Props | Overlay spots |
|---|---|---|---|---|
| 1 | borana, day | Obsa and Boru stand centre by a thorn-branch cattle pen, looking around. | Pen with 4 or 5 zebu cows and a mother cow without her calf, acacia right | Question mark at (690, 170) |
| 2 | borana, day | Boys bend to look under a wide acacia, centre-right. Nothing under it. | Big flat-topped acacia, shade on the ground, a few goats | Red cross at (520, 240) under the tree |
| 3 | borana, day | A camel stands right, smiling. Boys peek behind its legs. | Camel, dry grass, small rocks | Red cross at (560, 200) |
| 4 | borana, day | Boys stop, hands to ears, facing right. Far right: the singing well with people (man, mama) passing water up, mouths open in song. | Singing well (eela): a ramp down into the ground, wooden troughs, water containers | Sparkles at (560, 140), (640, 110), (500, 90) above the well |
| 5 | borana, day | The calf stands beside the well, right. Boys run in from the left, arms up. Dad (`man`) at the trough smiles. | Well, troughs, the calf | Tick at (610, 150), sparkles at (690, 110) and (520, 100) |
| 6 | borana, sunset | Calf walks beside its mother cow, centre. Boys walk behind. Mama waits at the pen gate, right. | Pen, acacia, sunset sky | Red sparkle at (420, 160) above the calf and mother |

## basket-pattern: Grandma's Basket (5 pages)

Colour pattern red, yellow, red, yellow on a mesob.

| Page | Place, time | Cast and where they stand | Props | Overlay spots |
|---|---|---|---|---|
| 1 | highland, day | Grandma sits on a low stool in the sun, centre-right, weaving a mesob. | Half-made mesob with red and yellow rings, bundle of grass and coloured fibre, tukul behind | Sparkles at (460, 190) and (360, 210) |
| 2 | highland, day | Close-up of Grandma's hands and the mesob, turning it. | Mesob filling the centre, clear red, yellow, red, yellow bands | Words "ROUND AND ROUND" at the bottom centre (400, 420): keep the bottom strip plain |
| 3 | highland, day | Tibo has jumped into the big mesob, only head and legs out. Grandma laughs, hands raised. Selam runs in from the right. | Mesob tipped slightly, fibres scattered | Sparkle at (520, 170) |
| 4 | highland, day | Selam kneels on a mat front-centre, laying bottle caps in a row: red, yellow, red, yellow. Grandma watches. | Mat, coloured bottle caps (red and yellow), mesob behind | No marks: keep the cap row clear in the lower centre |
| 5 | highland, day | Selam pauses with a cap in her hand, thinking. Grandma leans in, asking. The row ends with yellow; an empty spot is next, right. | Cap row, empty spot at the end, about (720, 300) | Question mark at (720, 300), sparkle at (680, 250) |

## teff-seed: The Tiny Teff Seed (6 pages)

Seed, shoot, teff, injera. Dad sows with Selam; Mama and Dad bake together.

| Page | Place, time | Cast and where they stand | Props | Overlay spots |
|---|---|---|---|---|
| 1 | highland, day | Close-up: Selam's open palm, centre, with tiny teff seeds next to an ant for size. | Palm, seeds, one ant | Arrow from (330, 150) to (390, 215) pointing at the seeds, sparkle at (440, 200) |
| 2 | highland, dawn | Dad and Selam walk along a soft ploughed field, scattering seed from a small basket. | Ploughed field, oxen resting far right, eucalyptus row behind | None |
| 3 | highland, day | Rain falling. A green shoot pops up front-centre. Selam watches from the tukul door, right, under the thatch. | Rain, wet dark soil, tukul | None |
| 4 | highland, day | Tall golden teff fills the frame. Dad and Selam (and Mama) cut and gather it, smiling. | Golden teff field, small sheaves, blue sky | Sparkles at (420, 90) and (540, 120) |
| 5 | highland, day | Inside or by the cooking hut: Mama pours batter on the clay griddle (mitad); Dad lifts a finished round injera. Selam watches. | Mitad over a fire, injera on a mesob lid, jebena on the side | Sparkle at (410, 200) over the injera |
| 6 | highland, sunset | A row of four things from left to right on a mat: a seed in a palm or bowl, a shoot in a pot, a teff bundle, a round injera. Selam and Obsa sit behind, pointing. | The four items spaced at x 160, 340, 520, 700 | Numbers 1 to 4 above the items at y 140: keep the band y 110 to 170 plain |
