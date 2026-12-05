# Gojo Mana Play (V2) content spec

Gojo Mana Play is the Ethiopian version of Enkaji Play: Six Bricks play for children aged 3 to 8, their mothers and
facilitators. "Gojo" (ጎጆ) is Amharic for home (a round hut); "mana" is Afaan Oromoo for home.
Read `docs/BRIEF.md` first. It is the evidence base; this spec is the set of decisions taken from it.

## 1. Languages
- Three equal languages: Afaan Oromoo (`om`), Amharic (`am`), English (`en`). Always list them in that order (alphabetical by English name).
- Any text a person sees is either a plain string (same in all languages: names, digits) or `{ en, am, om }`. Read it with `T(x)`.
  Shared UI words live in `UI` in `lang.js` and are read with `tr('key')` or `tf('key', { n })`.
- Amharic: write gender-free. Use "let's" forms (እንጫወት, እንቁጠር, እንገንባ, እንሞክር), gender-free praise (ጎበዝ!, በጣም ጥሩ!),
  and plural/polite forms when speaking to adults (ይምረጡ, ያዳምጡ). Never ante/anchi singular forms to a child.
- Afaan Oromoo in Qubee. Watch long vowels and doubled consonants (they change meaning). Use plural/polite forms for elders.
- Digits: Arabic digits (1, 2, 3) in all maths. Ethiopic numerals (፩ ፪ ፫) only as a cultural extra, never for sums.
- Only English is read aloud (phone voice). Amharic and Afaan Oromoo are text on screen, plus any word Mama recorded
  herself (see WORDS). So every instruction must also be clear from pictures and the speech-bubble text.
- Keep sentences short for children (under 12 words). Adults' text can be longer.
- No em dashes or en dashes anywhere, in any language. Use commas, colons or full stops.
- Every Amharic and Afaan Oromoo string is a first draft for native-speaker review. Do not claim it is checked.

## 2. Places (S.setting)
Families pick where they live; content may be tagged with `where: [...]` (omit = fits everywhere).
- `highland`: Amhara highlands. Round tukul (gojo) with conical thatch, teff fields, eucalyptus, ox ploughing, cool mornings, netela shawls.
- `farm`: Oromo highland farms. Coffee shrubs, enset (false banana), maize, a big shade tree where people meet, mana (house).
- `borana`: Borana pastoralists, southern Oromia. Zebu cattle with humps, goats, camels, dry savanna with acacia, the singing wells (eela), milk containers.
- `town`: Addis Ababa or Adama. Market (gabaa / ገበያ), blue minibus and bajaj, small shops, school, apartment blocks next to compounds.

## 3. Cast (asset file names stay the same so the 3D pipeline is reused)
| Role | Name / label | Asset | Notes |
|---|---|---|---|
| Girl, 6 | Selam | av-girl, dance-girl | Lives in the highlands, speaks Amharic, learning Afaan Oromoo from Obsa |
| Boy, 7 | Obsa | av-boy, dance-boy | Family farm with coffee and enset; cousins in Borana. Speaks Afaan Oromoo and some Amharic |
| Mother (host) | `{ en: 'Mama', am: 'እማዬ', om: 'Aayyoo' }` | av-mama | Netela shawl. Host of the Mama games |
| Grandmother (host) | `{ en: 'Grandma', am: 'እማማ', om: 'Akkoo' }` | av-koko | Tells riddles (ቆቅልሽ / hibboo), keeps the coffee ceremony. Host of Copy the Model |
| Father | `{ en: 'Dad', am: 'አባዬ', om: 'Abbaa' }` | (no portrait yet) | Shown caring too: cooking, carrying the baby, playing |
| Market seller | Bontu | av-ruth | Young woman with a stall in town |
| Mascot | Tibo the lamb | kerri.webp | Name used in all languages |

The Enkaji names (Naserian, Lemayian, Koko, Ruth, Kerri, Sanau, Sekenani, Talek, Mara, Maasai, Maa, shuka, boma, enkang, shillings, Kiswahili) must not appear anywhere.

## 4. Do and do not (from the brief, section 5)
- No flags, emblems, maps, anthems, ethnic labels ("Amhara people", "Oromo people"), soldiers, weapons or politics.
- Festivals: either none, or a balanced set. Prefer everyday shared life: the coffee ceremony (buna; three rounds abol, tona, baraka), market day, harvest, a wedding dance.
- Religion: do not show one faith as the norm. No prayers, churches or mosques as settings.
- Food: no pork. Injera, bread (daabboo/ዳቦ), teff, maize, beans, milk, coffee, enset are fine.
- Pass things with the right hand. Greet elders politely.
- Fathers and boys also cook, carry water and look after little ones. Girls also herd, build and lead.
- Child work (herding, fetching water, firewood) is shown as ordinary family help, never as the main point, and never dangerous.
- Money: whole birr only. 1 birr coin; 5, 10, 50, 100 and 200 birr notes exist. Children's games use 1 birr coins and 5 and 10 birr notes. Prices 1 to 20 birr are fine for a game (say "play prices", do not claim real prices).
- Calendar note (optional): Ethiopia uses its own calendar (13 months) and counts hours from 6 am.

## 5. The 13 games (ids stay the same; content changes)
| id | Title idea | What changes |
|---|---|---|
| copy | Copy Grandma's Tower | Host Grandma |
| cattle | Count the Cattle | Borana zebu cattle; count in the chosen language with digits |
| beads | Basket Patterns | Mesob basket / woven border (tibeb) colour patterns, "what comes next?" |
| colour | Colour Hunt | Colour words in om / am / en |
| market | Bontu's Market | Pay in whole birr: 1 birr coins, 5 and 10 birr notes |
| code | Code the Cow | Arrow cards lead the cow to the singing well (eela) |
| silabi | Word Builder | am: build words from fidel syllables (ቤ+ት = ቤት). om: build words from Qubee letters, digraphs (ch dh ny ph sh) as one tile, long vowels as their own tile. en: simple English words |
| letters | First Sounds | Which picture starts with this sound: fidel first-order letters (am), Qubee letters (om), English letters (en) |
| herd | The Herd Comes and Goes | Add and take away within 10, then 20 |
| firewood | Tens and Ones | Bundles of 10 eucalyptus sticks plus single sticks |
| harvest | Sort the Harvest | Beans, maize, stones (assets kept) |
| milk | Milking Time | Fill the cups, then stop |
| drum | Kebero Echo | Two-tone kebero drum, listen and play back |

Curriculum tags use the Ethiopian General Education Curriculum Framework names: pre-primary (KG1, KG2) learning
areas First Language, Environmental Science, Personal and Socio-emotional Development, Performing and Visual Arts,
Mathematics, Health and Physical Education; grades 1 to 3 subjects (Mother Tongue, English, Mathematics,
Environmental Science, etc.). See BRIEF.md section 6.

## 6. Blended play (the core idea of V2)
Screen time is a small, deliberate part of the day; the real learning happens with bricks, family and village.
- Daily screen budget (default 20 min, grown-up sets 10/15/20/30). Only game, story and lab pages count. When it runs out, the app offers missions. A grown-up can add 5 minutes once a day by pressing and holding.
- A move break every 7 minutes on screen (`MOVES`).
- Each game has hands-on missions. A level's bead needs 3 screen wins AND missions done for real (bead 1 needs 1 mission for that game, bead 2 needs 2, bead 3 needs 3). A grown-up confirms with "We did it" (`missionDone(gameId, missionId)`), worth +3 stars, more than any screen win.
- Engine already in app.js: `screenMeter()`, `screenLeft()`, `showMission(gameId)`, `missionPicks(gameId, n)`, `missionChip(m)`, `missionDone()`, `S.setting`, `S.budget`, `BUDGETS`, `S.mlog`, `S.screen`.

### Data shapes (data.js)
```js
const SETTINGS = { highland: { t: {en,am,om}, icon: '⛰️' }, farm: {...}, borana: {...}, town: {...} };
const WITH = { family: {en,am,om}, friends: {...}, grownup: {...}, alone: {...} };   // who the child does it with
const MISSIONS = [ { id: 'count-goats', game: 'cattle', icon: '🐐', mins: 10, with: 'family', where: ['borana', 'highland'] /* optional */,
  t: {en,am,om}, steps: [ {en,am,om}, ... ], ask: {en,am,om} /* a question the grown-up asks after */ }, ... ];
const MOVES = [ {en,am,om}, ... ];      // short movement breaks, 10 to 20 seconds each
const WORDS = { n1: { en: 'one', am: 'አንድ', om: 'tokko' }, ..., red: {...}, hello: {...} };   // Mama can record each in her language
```

## 7. File ownership while building (one writer per file)
- `lang.js`, `sound.js`, the top of `app.js` (above `// ---------- Views ----------`), `styles.css`, `3d/`, `tools/`, `assets/`, `index.html`: core (do not edit unless your brief says so).
- `data.js`: content builder A.
- `games.js`: content builder B.
- `app.js` views (from `// ---------- Views ----------` to the end) and new UI keys in `lang.js` UI: content builder C.
- `art.js` STORIES, `labs.js`, `3d/labs3d.js` visible text: content builder D.
