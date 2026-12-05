// ---------- The 13 games (titles, colours) and the curriculum each one practises ----------
// Content owner: games.js. Every child-facing line is { en, am, om } and is a first draft for native review.
// Each game wears one tile colour. c = button colour dark enough for white text (AA).
const L = (en, am, om) => ({ en, am, om });
const GAMES = [
  { id: 'copy', t: L("Copy Grandma's Model", 'የእማማን ሞዴል እንቅዳ', 'Fakkii Akkoo Garagalchi'), k: 'sky', c: '#01579B', d: L('Look, remember, lay it out', 'እንመልከት፣ እናስታውስ፣ እንሥራ', "Ilaali, yaadadhu, kaa'i") },
  { id: 'cattle', t: L('Count the Cattle', 'ከብቶቹን እንቁጠር', "Loon Lakkaa'i"), k: 'o', c: '#B34700', d: L('Count cows and Gebeta seeds', 'ላሞችንና የገበጣ ዘሮችን እንቁጠር', "Loonii fi sanyii Gabataa lakkaa'i") },
  { id: 'beads', t: L('Basket Patterns', 'የመሶብ ጥለቶች', 'Fakkii Mesobaa'), k: 'r', c: '#B71C1C', d: L('What comes next?', 'ቀጥሎ ምን ይመጣል?', 'Itti aansee maaltu dhufa?') },
  { id: 'colour', t: L('Colour Hunt', 'ቀለም ፍለጋ', 'Barbaacha Halluu'), k: 'y', c: '#6B5200', d: L('Find the colour', 'ቀለሙን እንፈልግ', 'Halluu barbaadi') },
  { id: 'market', t: L("Bontu's Market", 'የቦንቱ ገበያ', 'Gabaa Bontuu'), k: 'b', c: '#0D47A1', d: L('Pay in whole birr', 'በሙሉ ብር እንክፈል', 'Qarshii guutuun kaffali') },
  { id: 'code', t: L('Code the Cow', 'ላሟን በኮድ እንምራ', "Sa'a Koodiin Geessi"), k: 'g', c: '#1B5E20', d: L('Arrow cards to the well', 'በቀስት ካርዶች ወደ ውሃ ጉድጓዱ', 'Kaardii xiyyaatiin gara eelaatti') },
  // Literacy and numeracy
  { id: 'silabi', t: L('Word Builder', 'ቃል እንገንባ', 'Jecha Ijaari'), k: 'r', c: '#B71C1C', d: L('Build words from letters', 'ቃላትን ከፊደላት እንገንባ', 'Jechoota qubeedhaan ijaari') },
  { id: 'letters', t: L('First Sounds', 'የመጀመሪያ ድምፆች', 'Sagalee Jalqabaa'), k: 'sky', c: '#01579B', d: L('Which picture starts with...?', 'በዚህ ድምፅ የሚጀምረው የትኛው ሥዕል ነው?', 'Maaliin jalqaba?') },
  { id: 'herd', t: L('The Herd Comes and Goes', 'መንጋው ይመጣል ይሄዳል', 'Horiin Dhufa, Deemas'), k: 'o', c: '#B34700', d: L('Add and take away', 'መደመርና መቀነስ', "Ida'uu fi hir'isuu") },
  { id: 'firewood', t: L('Tens and Ones', 'አሥሮችና አንዶች', 'Kudhanootaa fi Tokkoota'), k: 'y', c: '#6B5200', d: L('Bundles of 10 sticks', 'የ10 እንጨት ጥቅሎች', 'Hidhaa qoraanii 10') },
  // Mama and child games, shown on the Mama page
  { id: 'harvest', t: L('Sort the Harvest', 'እህሉን እንለይ', 'Midhaan Addaan Baasi'), k: 'g', c: '#1B5E20', d: L('Beans, maize, stones', 'ባቄላ፣ በቆሎ፣ ድንጋይ', 'Baaqelaa, boqqolloo, dhagaa'), mama: true },
  { id: 'milk', t: L('Milking Time', 'የማለቢያ ሰዓት', 'Yeroo Elmaa'), k: 'sky', c: '#01579B', d: L('Fill the cups, then stop', 'ኩባያዎቹን ሞልተን እናቁም', 'Kubbaayyaa guuti, achii dhaabi'), mama: true },
  { id: 'drum', t: L('Drum Echo', 'የከበሮ ማሚቶ', 'Sagalee Dibbee Deebisi'), k: 'r', c: '#B71C1C', d: L('Listen and play it back', 'አዳምጠን መልሰን እንምታ', "Dhaggeeffadhuu deebisii rukuti"), mama: true },
];
// Which part of the Ethiopian General Education Curriculum Framework each game practises.
const CBE = {
  copy: L('KG1 to Grade 1 Mathematics (shape and space), Performing and Visual Arts: visual memory', 'ከKG1 እስከ 1ኛ ክፍል ሂሳብ (ቅርፅና ቦታ)፣ ክዋኔና የእይታ ጥበባት: የእይታ ትውስታ', 'KG1 hanga Kutaa 1 Herrega (boca fi bakka), Aartii Agarsiisaa fi Mul\'ataa: yaadannoo ijaa'),
  cattle: L('KG1 to KG2 Mathematics: counting and numbers 1 to 10', 'ከKG1 እስከ KG2 ሂሳብ: መቁጠርና ቁጥሮች ከ1 እስከ 10', 'KG1 hanga KG2 Herrega: lakkaa\'uu fi lakkoofsota 1 hanga 10'),
  beads: L('KG2 to Grade 2 Mathematics: patterns', 'ከKG2 እስከ 2ኛ ክፍል ሂሳብ: ጥለቶች', 'KG2 hanga Kutaa 2 Herrega: fakkiiwwan irra deddeebi\'an'),
  colour: L('KG1 to KG2 First Language: colour words', 'ከKG1 እስከ KG2 የመጀመሪያ ቋንቋ: የቀለም ቃላት', 'KG1 hanga KG2 Afaan Dhalootaa: jechoota halluu'),
  market: L('Grade 1 to 3 Mathematics: money (birr) and adding', 'ከ1ኛ እስከ 3ኛ ክፍል ሂሳብ: ገንዘብ (ብር) እና መደመር', 'Kutaa 1 hanga 3 Herrega: maallaqa (qarshii) fi ida\'uu'),
  code: L('KG2 to Grade 3 Mathematics: position, direction and order', 'ከKG2 እስከ 3ኛ ክፍል ሂሳብ: ቦታ፣ አቅጣጫና ቅደም ተከተል', 'KG2 hanga Kutaa 3 Herrega: bakka, kallattii fi tartiiba'),
  silabi: L('KG2 to Grade 2 First Language: building words (fidel or Qubee)', 'ከKG2 እስከ 2ኛ ክፍል የመጀመሪያ ቋንቋ: ቃል መገንባት (ፊደል)', 'KG2 hanga Kutaa 2 Afaan Dhalootaa: jecha ijaaruu (Qubee)'),
  letters: L('KG1 to Grade 1 First Language: first sounds and letters', 'ከKG1 እስከ 1ኛ ክፍል የመጀመሪያ ቋንቋ: የመጀመሪያ ድምፆችና ፊደላት', 'KG1 hanga Kutaa 1 Afaan Dhalootaa: sagalee jalqabaa fi qubee'),
  herd: L('Grade 1 to 2 Mathematics: adding and taking away within 10, then 20', 'ከ1ኛ እስከ 2ኛ ክፍል ሂሳብ: እስከ 10፣ ከዚያ እስከ 20 መደመርና መቀነስ', 'Kutaa 1 hanga 2 Herrega: hanga 10, achii hanga 20 ida\'uu fi hir\'isuu'),
  firewood: L('Grade 1 to 3 Mathematics: place value (tens and ones)', 'ከ1ኛ እስከ 3ኛ ክፍል ሂሳብ: የቦታ ዋጋ (አሥሮችና አንዶች)', 'Kutaa 1 hanga 3 Herrega: gatii bakkaa (kudhanootaa fi tokkoota)'),
  harvest: L('KG1 to Grade 1 Environmental Science and Mathematics: sorting', 'ከKG1 እስከ 1ኛ ክፍል አካባቢ ሳይንስና ሂሳብ: መለየትና መመደብ', 'KG1 hanga Kutaa 1 Saayinsii Naannoo fi Herrega: addaan baasuu'),
  milk: L('KG2 to Grade 2 Mathematics: counting, more and less', 'ከKG2 እስከ 2ኛ ክፍል ሂሳብ: መቁጠር፣ ብዙና ትንሽ', 'KG2 hanga Kutaa 2 Herrega: lakkaa\'uu, baay\'ee fi xiqqaa'),
  drum: L('KG1 to Grade 2 Performing and Visual Arts: listening and memory', 'ከKG1 እስከ 2ኛ ክፍል ክዋኔና የእይታ ጥበባት: ማዳመጥና ትውስታ', 'KG1 hanga Kutaa 2 Aartii Agarsiisaa fi Mul\'ataa: dhaggeeffachuu fi yaadannoo'),
};

// Thirteen animated games set in everyday Ethiopian home, farm and market life. Each mount(el, api) draws into el.
// Shared motion language (Playful): pop / drop-squash / hop / wiggle / flyTo / burst, ease-out-back.
// Every timer checks el.isConnected, so nothing keeps talking after the child leaves the page.

const shuffle = a => a.map(v => [Math.random(), v]).sort((x, y) => x[0] - y[0]).map(v => v[1]);
const rnd = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
const wait = ms => new Promise(r => setTimeout(r, ms));
const REDUCED = matchMedia('(prefers-reduced-motion: reduce)').matches;
const restart = (el, cls) => { if (!el) return; el.classList.remove(cls); void el.offsetWidth; el.classList.add(cls); };
const pickNew = (arr, last) => { let x; do x = arr[rnd(0, arr.length - 1)]; while (arr.length > 1 && x === last); return x; };

// ---------- Natural counters: the play material ----------
// BRICKS (data.js) holds the six counters: k, hex, name and a WORDS colour key in `word`.
// The colour word picks the real shape: red haricot bean, yellow maize kernel, green dried pea,
// white pebble, brown coffee bean, black noog seed. Plus a stick piece for building models.
const EDGE = 'stroke="rgba(0,0,0,.35)" stroke-width="1.4"';
const SHAPES = {
  bean: c => `<path d="M5 21C5 11 14 8 21 10C26 11.5 29 9.5 33 12C38 16 37 26 31 30C25 34 12 33 7 28C5.5 26 5 24 5 21Z" fill="${c}" ${EDGE}/><ellipse cx="22" cy="12.6" rx="4.5" ry="1.7" fill="#f3e6cc"/><ellipse cx="14" cy="20" rx="5" ry="2.5" fill="rgba(255,255,255,.22)"/>`,
  maize: c => `<path d="M7 13C7 4 33 4 33 13C33 23 25 34 20 36C15 34 7 23 7 13Z" fill="${c}" ${EDGE}/><path d="M11 12C12 7 28 7 29 12C26 14 14 14 11 12Z" fill="#fff6cf" opacity=".85"/><ellipse cx="20" cy="33" rx="2.6" ry="1.8" fill="#fbeec1"/>`,
  pea: c => `<circle cx="20" cy="20" r="14" fill="${c}" ${EDGE}/><circle cx="15" cy="15" r="4" fill="rgba(255,255,255,.35)"/>`,
  pebble: c => `<path d="M4 23C4 15 12 11 21 11C30 11 36 15 36 22C36 28 29 31 20 31C11 31 4 29 4 23Z" fill="${c}" stroke="#9e958a" stroke-width="1.5"/><circle cx="14" cy="22" r="1" fill="#b8afa3"/><circle cx="26" cy="24" r="1.2" fill="#b8afa3"/><ellipse cx="16" cy="16" rx="6" ry="2" fill="rgba(255,255,255,.6)"/>`,
  coffee: c => `<ellipse cx="20" cy="20" rx="12" ry="16" fill="${c}" ${EDGE}/><path d="M20 5C15 13 25 27 20 35" fill="none" stroke="#2e1a0e" stroke-width="2.4" stroke-linecap="round"/>`,
  noog: c => `<ellipse cx="20" cy="20" rx="6" ry="16" transform="rotate(30 20 20)" fill="${c}" ${EDGE}/><ellipse cx="18" cy="15" rx="1.5" ry="6" transform="rotate(30 20 20)" fill="rgba(255,255,255,.3)"/>`,
  stick: () => `<rect x="2" y="16.5" width="36" height="7" rx="3.5" fill="#8d6e4a" ${EDGE}/><path d="M8 20h22" stroke="#6d5236" stroke-width="1"/>`,
  leaf: c => `<path d="M20 38C14 34 6 24 9 14C11 8 16 5 20 3C24 5 29 8 31 14C34 24 26 34 20 38Z" fill="${c}" ${EDGE}/><path d="M20 38V5M20 16L13 11M20 22L12 18M20 16L27 11M20 22L28 18" stroke="#cfe3a8" stroke-width="1.3" fill="none"/>`,
};
const SHAPE_OF = { red: 'bean', yellow: 'maize', green: 'pea', white: 'pebble', brown: 'coffee', black: 'noog' };
const THING = {
  red: L('red bean', 'ቀይ ቦሎቄ', 'boloqqee diimaa'), yellow: L('yellow maize', 'ቢጫ በቆሎ', 'boqqolloo keelloo'),
  green: L('green pea', 'አረንጓዴ አተር', 'atara magariisa'), white: L('white pebble', 'ነጭ ጠጠር', 'dhagaa xiqqaa adii'),
  brown: L('brown coffee bean', 'ቡናማ የቡና ፍሬ', 'firii bunaa magaala'), black: L('black noog seed', 'ጥቁር የኑግ ፍሬ', 'sanyii nuugii gurraacha'),
};
const LEAF = L('green enset leaf', 'አረንጓዴ የእንሰት ቅጠል', 'baala warqee magariisa');
const colourWord = b => (typeof WORDS !== 'undefined' && WORDS[b.word]) || b.name;
const COUNTERS = BRICKS.map(b => ({ k: b.k, hex: b.hex, word: b.word, shape: SHAPE_OF[b.word] || 'pea', t: THING[b.word] || colourWord(b), colour: colourWord(b) }));
const STICK_PIECE = { k: 's', hex: '#8d6e4a', shape: 'stick', t: L('stick', 'እንጨት', 'ulee') };
const PIECE = Object.fromEntries([...COUNTERS, STICK_PIECE].map(c => [c.k, c]));
const counterSVG = (shape, hex) => `<svg viewBox="0 0 40 40" aria-hidden="true" style="display:block;width:100%;height:100%">${SHAPES[shape](hex)}</svg>`;
const pieceEl = (k, cls = '') => `<div class="piece ${cls}" data-k="${k}" style="width:44px;height:44px">${counterSVG(PIECE[k].shape, PIECE[k].hex)}</div>`;
// A counter inside a .cbead or .bbead circle: drop the circle's own paint.
const BARE = 'background:none;border:0;box-shadow:none';

// Number words 1 to 20 for the counting games (digits are always shown too).
const NUMW = {
  en: ['one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten', 'eleven', 'twelve', 'thirteen', 'fourteen', 'fifteen', 'sixteen', 'seventeen', 'eighteen', 'nineteen', 'twenty'],
  am: ['አንድ', 'ሁለት', 'ሦስት', 'አራት', 'አምስት', 'ስድስት', 'ሰባት', 'ስምንት', 'ዘጠኝ', 'አሥር', 'አሥራ አንድ', 'አሥራ ሁለት', 'አሥራ ሦስት', 'አሥራ አራት', 'አሥራ አምስት', 'አሥራ ስድስት', 'አሥራ ሰባት', 'አሥራ ስምንት', 'አሥራ ዘጠኝ', 'ሃያ'],
  om: ['tokko', 'lama', 'sadii', 'afur', 'shan', 'jaha', 'torba', 'saddeet', 'sagal', 'kudhan', 'kudha tokko', 'kudha lama', 'kudha sadii', 'kudha afur', 'kudha shan', 'kudha jaha', 'kudha torba', 'kudha saddeet', 'kudha sagal', 'digdama'],
};
const numWord = n => (NUMW[LANG] || NUMW.en)[n - 1] || String(n);
const numShow = n => `<b style="font-size:1.6em">${n}</b> · ${esc(numWord(n))}`;

// ---------- Button labels (shown, not spoken) ----------
const BTN = {
  undo: L('↩ Back', '↩ ወደ ኋላ', '↩ Deebisi'),
  hear: L('🔊 Hear again', '🔊 እንደገና እንስማ', '🔊 Ammas dhaggeeffadhu'),
  grandmaTower: L("Grandma's model", 'የእማማ ሞዴል', 'Fakkii Akkoo'),
  myTower: L('My model', 'የእኔ ሞዴል', 'Fakkii koo'),
  nextTower: L('Next model →', 'ቀጣይ ሞዴል →', 'Fakkii itti aanu →'),
  sameTower: L('Try the same model', 'ያንኑ ሞዴል እንሞክር', "Fakkii sana irra deebi'i"),
  finishPattern: L("🧺 Finish Mama's pattern", '🧺 የእማዬን ጥለት እንጨርስ', '🧺 Fakkii Aayyoo xumuri'),
  ownPattern: L('🎨 Make my own', '🎨 የራሴን ልሥራ', '🎨 Kan koo hojjadhu'),
  capBowl: L("Mama's bowl of seeds and pebbles:", 'የእማዬ የዘርና የጠጠር ሳህን:', 'Gabatee sanyii fi dhagaa xixiqqaa Aayyoo:'),
  another: L('Make another', 'ሌላ እንሥራ', 'Kan biraa hojjadhu'),
  morning: L('This morning the herd went out:', 'ዛሬ ጠዋት የወጣው መንጋ:', "Horii har'a ganama bahe:"),
  birr: L('birr', 'ብር', 'qarshii'),
  gave: L('You gave:', 'የሰጠነው:', 'Kan kennite:'),
  takeBack: L('Take the money back', 'ገንዘቡን እንመልስ', 'Maallaqa deebifadhu'),
  pay: L('Pay Bontu', 'ለቦንቱ እንክፈል', 'Bontuuf kaffali'),
  playPrice: L('Play prices, just for the game.', 'የጨዋታ ዋጋ ብቻ ነው።', 'Gatii taphaa qofa.'),
  yourCode: L('Your code: tap the arrows', 'ኮዳችን: ቀስቶቹን እንንካ', 'Koodii kee: xiyya tuqi'),
  clear: L('Clear', 'ሁሉንም እናጥፋ', 'Haqi'),
  run: L('▶ Run code', '▶ እንሞክር', '▶ Hojjechiisi'),
  nextField: L('Next field →', 'ቀጣይ ሜዳ →', 'Dirree itti aanu →'),
  left: L('Left on the tray:', 'በትሪው ላይ የቀሩ:', 'Gabatee irratti kan hafe:'),
  moreHarvest: L('More harvest →', 'ተጨማሪ እህል →', 'Midhaan dabalataa →'),
  stop: L('✋ Stop! Done', '✋ በቃ! ጨረስን', '✋ Dhaabi! Xumureera'),
  milkCow: L('Milk the cow', 'ላሟን እናልብ', "Sa'a elmi"),
  cup: L('cup', 'ኩባያ', 'kubbaayyaa'),
  bigSide: L('Big side', 'ትልቁ ጎን', 'Gama guddaa'),
  smallSide: L('Small side', 'ትንሹ ጎን', 'Gama xiqqaa'),
  hearDrum: L('🔁 Hear it again', '🔁 እንደገና እንስማ', '🔁 Ammas dhaggeeffadhu'),
  tens: L('Tens', 'አሥሮች', 'Kudhanoota'),
  ones: L('Ones', 'አንዶች', 'Tokkoota'),
  add10: L('➕ Bundle of 10', '➕ የ10 ጥቅል', '➕ Hidhaa 10'),
  add1: L('➕ 1 stick', '➕ 1 እንጨት', '➕ Qoraan 1'),
  restart: L('↩ Start again', '↩ እንደገና እንጀምር', "↩ Irra deebi'ii jalqabi"),
  give: L('✅ Give Dad the firewood', '✅ እንጨቱን ለአባዬ እንስጥ', '✅ Qoraan Abbaatti kenni'),
  have: L('We have:', 'ያለን:', 'Kan qabnu:'),
  free: L('Free play', 'ነፃ ጨዋታ', 'Tapha bilisaa'),
  more: L('More / Less', 'ብዙ / ትንሽ', "Baay'ee / Xiqqaa"),
  DIR: { up: L('up', 'ወደ ላይ', 'ol'), down: L('down', 'ወደ ታች', 'gad'), left: L('left', 'ወደ ግራ', 'bitaa'), right: L('right', 'ወደ ቀኝ', 'mirga') },
};

// ---------- Spoken lines, by game (these go to the voice studio) ----------
const SAY = {
  copy: {
    look: L('Look at my model. Remember each piece!', 'ሞዴሌን ተመልከቱ። እያንዳንዱን አስታውሱ!', 'Fakkii koo ilaalaa. Tokkoon tokkoon yaadadhaa!'),
    build: L('Now you lay it out! Start on the left.', 'አሁን እናንተ ሥሩ! ከግራ ጀምሩ።', "Amma isin kaa'aa! Bitaa irraa jalqabaa."),
    win: L('A perfect copy! Well done!', 'ልክ እንደ እኔ! ጎበዝ!', "Akkuma kan koo! Baay'ee gaarii!"),
    wrong: L('Nearly there. Look at the shaking pieces.', 'ልትደርሱ ነው። የሚነቃነቁትን ተመልከቱ።', "Dhihaattaniittu. Kanneen sochoo'an ilaalaa."),
  },
  cattle: {
    come: L('The cows are coming home. Watch!', 'ላሞቹ ወደ ቤት እየመጡ ነው። እንመልከት!', 'Loon gara manaa dhufaa jiru. Ilaali!'),
    touch: L('Touch each cow and count with me.', 'እያንዳንዷን ላም እየነካን አብረን እንቁጠር።', "Sa'a tokkoon tokkoon tuqiitii na waliin lakkaa'i."),
    howMany: L('How many cows came home?', 'ስንት ላሞች ወደ ቤት መጡ?', 'Loon meeqatu gara manaa dhufe?'),
    again: L('Count again. Touch each cow.', 'እንደገና እንቁጠር። እያንዳንዷን እንንካ።', "Irra deebi'ii lakkaa'i. Tokkoon tokkoon tuqi."),
    home: L('They are all home. Well done!', 'ሁሉም ቤት ገቡ። ጎበዝ!', "Hundi isaanii mana galan. Baay'ee gaarii!"),
    morning: L('Look at the herd this morning.', 'የጠዋቱን መንጋ እንመልከት።', 'Horii ganamaa ilaali.'),
    nowHome: L('Now they come home. Watch!', 'አሁን ወደ ቤት ይመለሳሉ። እንመልከት!', "Amma gara manaa deebi'u. Ilaali!"),
    which: L('Oh no! Which cow did not come home?', 'ውይ! የትኛዋ ላም አልተመለሰችም?', "Wayyoo! Sa'a kamtu hin deebine?"),
    isHome: L('That one is home. Look again!', 'እሷ ቤት ናት። እንደገና እንመልከት!', 'Isheen mana jirti. Ammas ilaali!'),
    found: L('You found the lost cow!', 'የጠፋችውን ላም አገኘናት!', "Sa'a badde argatte!"),
    gebeta: L("Let's play Gebeta! Pick a pit on your side.", 'ገበጣ እንጫወት! በእኛ በኩል ያለ ጉድጓድ እንምረጥ።', 'Haa Gabata taphannu! Boolla gama keetii filadhu.'),
    sow: L('One seed in each pit. Count with me!', 'በየጉድጓዱ አንድ አንድ ዘር። አብረን እንቁጠር!', "Boolla hundatti sanyii tokko. Na waliin lakkaa'i!"),
    sowAsk: L('How many seeds did we sow?', 'ስንት ዘሮች ዘራን?', 'Sanyii meeqa facaafne?'),
    sowWin: L('Yes! One seed for each pit.', 'አዎ! ለእያንዳንዱ ጉድጓድ አንድ ዘር።', 'Eeyyee! Boolla tokkoof sanyii tokko.'),
    sowAgain: L('Count the pits that got a seed.', 'ዘር ያገኙትን ጉድጓዶች እንቁጠር።', "Boolla sanyii argate lakkaa'i."),
  },
  beads: {
    next: L('A pattern for my mesob. Which one comes next?', 'ለመሶቤ የሚሆን ጥለት። ቀጥሎ የትኛው ይመጣል?', 'Fakkii mesoba kootiif. Itti aansee kamtu dhufa?'),
    win: L('Yes! The pattern goes round and round.', 'አዎ! ጥለቱ ይደጋገማል።', "Eeyyee! Fakkiin sun irra deddeebi'a."),
    wrong: L('That one does not fit. Say the pattern with me.', 'ይሄ አይገጥምም። ጥለቱን አብረን እንበል።', 'Kun hin galu. Fakkii sana na waliin jedhi.'),
    free: L('Make your own pattern. Every pattern is beautiful!', 'የራሳችንን ጥለት እንሥራ። ሁሉም ጥለት ያምራል!', 'Fakkii mataa keetii hojjadhu. Fakkiin hundi bareedaa dha!'),
    freeDone: L('Beautiful! Show your pattern to Mama!', 'ያምራል! ጥለቱን ለእማዬ እናሳይ!', 'Bareedaa! Fakkii kee Aayyootti agarsiisi!'),
  },
  colour: {
    find: L('Find something this colour!', 'የዚህን ቀለም ነገር እንፈልግ!', 'Waan halluu kanaa qabu barbaadi!'),
    yes: L('Yes! Thank you!', 'አዎ! አመሰግናለሁ!', 'Eeyyee! Galatoomi!'),
  },
  market: {
    welcomeZ: L('Welcome! My friend Zeyneba helps at my stall today.', 'እንኳን ደህና መጣችሁ! ዛሬ ጓደኛዬ ዘይነባ ሱቁ ላይ ታግዘኛለች።', "Baga nagaan dhuftan! Har'a hiriyyaan koo Zeyneebaa suuqii koo irratti na gargaarti."),
    welcome: L('Welcome to my stall!', 'ወደ ሱቄ እንኳን ደህና መጣችሁ!', 'Suuqii kootti baga nagaan dhuftan!'),
    pay: L('Pay the exact money, please.', 'እባካችሁ ልክ የሆነውን ገንዘብ ክፈሉ።', 'Maaloo maallaqa sirrii kaffalaa.'),
    tooMuch: L('That is too much! Here is your money back.', 'ይሄ በዛ! ገንዘቡን መልሼ እሰጣለሁ።', "Kun baay'ee dha! Maallaqa kee siif deebisa."),
    exact: L('Exactly right! Now press Pay Bontu.', 'ልክ ነው! አሁን "ለቦንቱ እንክፈል" እንንካ።', 'Sirrii dha! Amma "Bontuuf kaffali" tuqi.'),
    short: L('Not enough yet. Add more money.', 'ገና አልበቃም። ተጨማሪ ገንዘብ እንጨምር።', 'Ammallee hin geenye. Maallaqa dabali.'),
    thanks: L('Thank you! Come again!', 'አመሰግናለሁ! በድጋሚ ኑ!', 'Galatoomaa! Ammas dhufaa!'),
  },
  code: {
    thirsty: L('The cow is thirsty! Lead her to the well.', 'ላሟ ተጠምታለች! ወደ ውሃ ጉድጓዱ እንምራት።', "Sa'a dheebotteetti! Gara eelaatti geessi."),
    bug: L('A bug! Fix the code and run again.', 'ስህተት አለ! ኮዱን አስተካክለን እንደገና እንሞክር።', 'Dogoggora! Koodii sirreessiitii ammas yaali.'),
    tree: L('A tree is in the way.', 'ዛፍ መንገዱን ዘግቷል።', 'Mukni karaa cufeera.'),
    out: L('That is outside the field.', 'ያ ከሜዳው ውጭ ነው።', 'Sun dirree alaa dha.'),
    win: L('Your code worked! That is what programmers do!', 'ኮዳችን ሠራ! ፕሮግራመሮች እንዲህ ይሠራሉ!', 'Koodiin kee hojjete! Sagantaa barreessitoonni akkas hojjetu!'),
    more: L('The cow is still thirsty. Add more steps.', 'ላሟ አሁንም ተጠምታለች። ተጨማሪ እርምጃ እንጨምር።', "Sa'aan ammallee dheebotteetti. Tarkaanfii dabali."),
  },
  harvest: {
    intro: L("Let's sort the harvest! One basket for each.", 'እህሉን እንለይ! ለእያንዳንዱ የራሱ ቅርጫት።', 'Midhaan addaan haa baafnu! Gosa tokkoof gundoo tokko.'),
    find: L('Find its own basket.', 'የራሱን ቅርጫት እንፈልግ።', 'Gundoo isaa barbaadi.'),
    done: L('All sorted! Now count them again with your family!', 'ሁሉም ተለየ! አሁን ከቤተሰብ ጋር እንደገና እንቁጠር!', "Hundi addaan bahe! Amma maatii waliin irra deebi'ii lakkaa'i!"),
  },
  milk: {
    need: L('Fill this many cups, then press Stop.', 'ይህን ያህል ኩባያ እንሙላ፣ ከዚያ እናቁም።', 'Kubbaayyaa hammana guuti, achii dhaabi.'),
    win: L('Exactly right! You stopped at the right time!', 'ልክ ነው! በትክክለኛው ጊዜ አቆምን!', 'Sirrii! Yeroo sirriitti dhaabde!'),
    notYet: L('Not yet! Fill some more.', 'ገና ነው! ትንሽ እንጨምር።', 'Ammallee! Dabalataan guuti.'),
    tooMany: L('Too many! Tap the last cup to pour back.', 'በዛ! የመጨረሻውን ኩባያ ነክተን እንመልስ።', "Baay'ee dha! Kubbaayyaa dhumaa tuqiitii deebisi."),
    more: L('Which cup has more milk?', 'የትኛው ኩባያ ብዙ ወተት አለው?', "Kubbaayyaa kamtu aannan baay'ee qaba?"),
    less: L('Which cup has less milk?', 'የትኛው ኩባያ ትንሽ ወተት አለው?', 'Kubbaayyaa kamtu aannan xiqqaa qaba?'),
    yesMore: L('Yes! That cup has more milk.', 'አዎ! ያ ኩባያ ብዙ ወተት አለው።', "Eeyyee! Kubbaayyaan sun aannan baay'ee qaba."),
    yesLess: L('Yes! That cup has less milk.', 'አዎ! ያ ኩባያ ትንሽ ወተት አለው።', 'Eeyyee! Kubbaayyaan sun aannan xiqqaa qaba.'),
    look: L('Look again. Compare the milk.', 'እንደገና እንመልከት። ወተቱን እናወዳድር።', 'Ammas ilaali. Aannan wal bira qabi.'),
  },
  drum: {
    listen: L("Listen to Mama's kebero.", 'የእማዬን ከበሮ እናዳምጥ።', 'Dibbee Aayyoo dhaggeeffadhu.'),
    turn: L('Your turn! Big side or small side?', 'አሁን የእኛ ተራ! ትልቁ ጎን ወይስ ትንሹ?', 'Amma kan keeti! Gama guddaa moo xiqqaa?'),
    almost: L('Almost! Listen again carefully.', 'ልንደርስ ነበር! በጥንቃቄ እንደገና እናዳምጥ።', 'Dhihaatte! Ammas of eeggannaan dhaggeeffadhu.'),
    win: L('You played it just like Mama!', 'ልክ እንደ እማዬ ተጫወትን!', 'Akkuma Aayyoo rukutte!'),
  },
  silabi: {
    build: L('Build the word for this picture.', 'ለዚህ ሥዕል ቃሉን እንገንባ።', 'Jecha suuraa kanaa ijaari.'),
    tap: L('Tap the letters in order.', 'ፊደሎቹን በቅደም ተከተል እንንካ።', 'Qubee duraa duubaan tuqi.'),
    win: L('Well done! You built the word!', 'ጎበዝ! ቃሉን ገነባን!', "Baay'ee gaarii! Jecha ijaarte!"),
    wrong: L('Listen again, then try again.', 'እንደገና እናንብብ፣ ከዚያ እንሞክር።', 'Ammas dubbisii yaali.'),
  },
  letters: {
    ask: L('Which picture starts with this sound?', 'በዚህ ድምፅ የሚጀምረው የትኛው ሥዕል ነው?', 'Suuraan sagalee kanaan jalqabu kami?'),
    wrong: L('Listen to the first sound again.', 'እንደገና እናንብብ፣ ከዚያ እንሞክር።', 'Ammas dubbisii yaali.'),
    win: L('Yes! That is the first sound.', 'አዎ! የመጀመሪያው ድምፅ ይሄ ነው።', 'Eeyyee! Sagaleen jalqabaa kana.'),
  },
  herd: {
    count: L('Count the cows in the pen.', 'በበረቱ ያሉትን ላሞች እንቁጠር።', "Loon moonaa keessa jiran lakkaa'i."),
    come: L('More cows come home!', 'ተጨማሪ ላሞች ወደ ቤት መጡ!', 'Loon dabalataa gara manaa dhufan!'),
    go: L('Some cows go to the river to drink.', 'አንዳንድ ላሞች ውሃ ለመጠጣት ወደ ወንዝ ሄዱ።', 'Loon tokko tokko bishaan dhuguuf gara lagaa deeman.'),
    ask: L('How many cows are in the pen now?', 'አሁን በበረቱ ስንት ላሞች አሉ?', 'Amma loon meeqatu moonaa keessa jira?'),
    again: L('Count the cows again.', 'ላሞቹን እንደገና እንቁጠር።', "Loon irra deebi'ii lakkaa'i."),
    win: L('Yes! Well done!', 'አዎ! ጎበዝ!', "Eeyyee! Baay'ee gaarii!"),
  },
  firewood: {
    need: L('We need this many sticks for the fire. Use bundles of ten.', 'ለእሳቱ ይህን ያህል እንጨት ያስፈልገናል። የአሥር ጥቅሎችን እንጠቀም።', 'Ibiddaaf qoraan hammana nu barbaachisa. Hidhaa kudhanii fayyadami.'),
    win: L('Yes! Tens and ones make the number.', 'አዎ! አሥሮችና አንዶች ቁጥሩን ሠሩ።', 'Eeyyee! Kudhanootaa fi tokkoonni lakkoofsa sana guutan.'),
    short: L('Not enough yet. Look at the tens and ones.', 'ገና አልበቃም። አሥሮቹንና አንዶቹን እንመልከት።', 'Ammallee hin geenye. Kudhanootaa fi tokkoota ilaali.'),
    over: L('Too many sticks! Look at the tens and ones.', 'እንጨቱ በዛ! አሥሮቹንና አንዶቹን እንመልከት።', "Qoraan baay'ate! Kudhanootaa fi tokkoota ilaali."),
  },
};

// ---------- motion primitives ----------
function burst(x, y, n = 12) {
  if (REDUCED) return;
  for (let i = 0; i < n; i++) {
    const p = document.createElement('i'), a = (i / n) * Math.PI * 2, d = 50 + Math.random() * 60;
    p.className = 'spark'; p.style.left = x + 'px'; p.style.top = y + 'px'; p.style.background = COUNTERS[i % COUNTERS.length].hex;
    document.body.appendChild(p);
    p.animate([{ transform: 'translate(-50%,-50%) scale(1)', opacity: 1 }, { transform: `translate(calc(-50% + ${Math.cos(a) * d}px), calc(-50% + ${Math.sin(a) * d}px)) scale(.2)`, opacity: 0 }],
      { duration: 600, easing: 'cubic-bezier(.2,.8,.3,1)' }).onfinish = () => p.remove();
  }
}
const burstAt = el => { const r = el.getBoundingClientRect(); burst(r.left + r.width / 2, r.top + r.height / 2); };

// Flies a copy of `node` to `target` along an arc. Transform-only, so it is cheap on old phones.
function flyTo(node, target, { dur = 520, lift = 90, endScale = .7 } = {}) {
  const a = node.getBoundingClientRect(), b = target.getBoundingClientRect();
  if (REDUCED) return Promise.resolve();
  const g = node.cloneNode(true);
  Object.assign(g.style, { position: 'fixed', left: a.left + 'px', top: a.top + 'px', width: a.width + 'px', height: a.height + 'px', margin: 0, zIndex: 60, pointerEvents: 'none' });
  document.body.appendChild(g);
  const dx = b.left + b.width / 2 - (a.left + a.width / 2), dy = b.top + b.height / 2 - (a.top + a.height / 2);
  const anim = g.animate([
    { transform: 'translate(0,0) scale(1)' },
    { transform: `translate(${dx / 2}px, ${dy / 2 - lift}px) scale(1.1)`, offset: .45 },
    { transform: `translate(${dx}px, ${dy}px) scale(${endScale})` },
  ], { duration: dur, easing: 'cubic-bezier(.4,0,.2,1)' });
  return anim.finished.then(() => g.remove(), () => g.remove());
}

// Talk in sequence. Each part is a string, an { en, am, om } line, or { word: 'n3' } for a word a grown-up
// recorded. Lines go through sayLine(): a recording in the reader's language if there is one, else the
// English phone voice in English mode, else a short pause (the text is already in the bubble).
async function talk(parts) {
  const id = talk.id = (talk.id || 0) + 1;
  stopSpeech(); // a new line always replaces the old one: never two voices at once
  for (const p of parts) {
    if (talk.id !== id) return;
    if (SND.quietIn) await wait(SND.quietIn + 120); // let a chime or moo finish before speaking
    if (talk.id !== id) return;
    await new Promise(res => {
      const t = setTimeout(res, p && p.word ? 4000 : Math.max(2500, plain(T(p)).length * 110 + 1500)); // safety net
      const done = () => { clearTimeout(t); res(); };
      if (p && p.word) REC.play(recKey(p.word)).then(a => { if (a) { a.onended = done; a.onerror = done; } else if (LANG === 'en' && typeof WORDS !== 'undefined' && WORDS[p.word]) speak(WORDS[p.word].en, 'en', done); else done(); });
      else sayLine(p, done);
    });
  }
}

// In Amharic and Afaan Oromoo a line only plays if a grown-up recorded it; English always has the phone voice.
const canHear = line => LANG === 'en' || REC.has(lineKey(plain(T(line))));

// ---------- the stage every game shares ----------
const HOSTS = {
  grandma: ['koko', L('Grandma', 'እማማ', 'Akkoo'), '#e1f5fe'],
  mama: ['mama', L('Mama', 'እማዬ', 'Aayyoo'), '#ffe0cc'],
  dad: ['man', L('Dad', 'አባዬ', 'Abbaa'), '#e3f2fd'],
  bontu: ['ruth', 'Bontu', '#e3f2fd'],
  selam: ['girl', 'Selam', '#e8f5e9'],
  obsa: ['boy', 'Obsa', '#fff3e0'],
};
// Tibo the lamb's moods, done with the Web Animations API so no stylesheet is needed.
const LAMB_MOVES = {
  happy: [[{ transform: 'none' }, { transform: 'translateY(-26px) rotate(-10deg)' }, { transform: 'translateY(-10px) rotate(8deg)' }, { transform: 'none' }], { duration: 700, easing: 'cubic-bezier(.34,1.56,.64,1)' }],
  think: [[{ transform: 'rotate(0)' }, { transform: 'rotate(-8deg)' }, { transform: 'rotate(0)' }], { duration: 1600, iterations: 2 }],
  cheer: [[{ transform: 'none' }, { transform: 'translateY(-18px)' }, { transform: 'none' }], { duration: 600, iterations: 2 }],
};
const FENCE = '<div aria-hidden="true" style="position:absolute;left:0;right:0;bottom:0;height:36px;background:repeating-linear-gradient(100deg,transparent 0 9px,#6d4c41 9px 13px,transparent 13px 22px)"></div>';
function stage(el, host, scene) {
  const [av, name, bg] = HOSTS[host];
  el.innerHTML = `<div class="stage ${scene}">
    ${bgSunny()}
    <div class="hud"><span class="lvl" data-lvl></span><span data-stars class="pips"></span></div>
    <div class="host"><div class="host-av">${AV(av, esc(T(name)), bg)}</div><div class="bubble" data-bubble aria-live="polite"><b>${esc(T(name))}</b><span></span> <span data-rec></span></div></div>
    <div class="arena" data-arena></div>
    <div data-lamb title="${esc(T(L('Tibo', 'ጠቦቱ', 'Tibo')))}" style="position:absolute;right:12px;bottom:10px;width:clamp(60px,12vw,78px);transform-origin:bottom center;z-index:2">${lambSVG()}</div>
  </div>`;
  const q = s => el.querySelector(s);
  const st = {
    arena: q('[data-arena]'),
    live: () => el.isConnected,
    // Show a line in the bubble (plus extra html such as a number), a record button for grown-ups, then speak.
    say(line, parts = [line], extra = '') {
      const b = q('[data-bubble] span'); if (!b) return Promise.resolve();
      b.innerHTML = T(line) + (extra ? ' ' + extra : '');
      const r = q('[data-rec]'); if (r) r.innerHTML = recBtn(line);
      restart(q('[data-bubble]'), 'pop'); restart(q('.host-av'), 'nod');
      return parts ? talk(parts) : Promise.resolve();
    },
    lamb(mood) { const k = q('[data-lamb]'); if (!k || REDUCED || !k.animate || !LAMB_MOVES[mood]) return; k.animate(...LAMB_MOVES[mood]); },
    hud(level, label = tr('level')) { const l = q('[data-lvl]'); if (l) l.textContent = `${label} ${level}`; },
    win() { const s = q('[data-stars]'); if (s) { s.textContent = '⭐'.repeat(Math.min(++st.k, 10)); restart(s, 'pop'); } },
    k: 0,
  };
  return st;
}
const cowSVG = col => cowImg(col);
const COATS = [
  { c: '#8d5524', t: L('brown', 'ቡናማ', 'magaala') }, { c: '#f2efe6', t: L('white', 'ነጭ', 'adii') },
  { c: '#2b1d16', t: L('black', 'ጥቁር', 'gurraacha') }, { c: '#c1592c', t: L('red', 'ቀይ', 'diimaa') },
  { c: '#9e9e9e', t: L('grey', 'ግራጫ', 'daalacha') },
];
// Market goods at play prices (whole birr). Level 1 costs up to 10, level 2 from 11 to 20.
const ITEMS1 = [
  { icon: '🧂', t: L('salt', 'ጨው', 'soogidda'), price: 2 }, { icon: '🍌', t: L('banana', 'ሙዝ', 'muuzii'), price: 3 },
  { icon: '🍅', t: L('tomato', 'ቲማቲም', 'timaatimii'), price: 4 }, { icon: '🍞', t: L('bread', 'ዳቦ', 'daabboo'), price: 5 },
  { icon: '🧅', t: L('onion', 'ሽንኩርት', 'qullubbii'), price: 6 }, { icon: '🥚', t: L('egg', 'እንቁላል', 'hanqaaquu'), price: 7 },
  { icon: '🌽', t: L('maize cob', 'በቆሎ', 'boqqolloo'), price: 8 }, { icon: '🥑', t: L('avocado', 'አቮካዶ', 'avokaadoo'), price: 9 },
  { icon: '🥭', t: L('mango', 'ማንጎ', 'maangoo'), price: 10 },
];
const ITEMS2 = [
  { icon: '🍋', t: L('lemons', 'ሎሚ', 'loomii'), price: 11 }, { icon: '🥛', t: L('cup of milk', 'አንድ ኩባያ ወተት', 'kubbaayyaa aannanii'), price: 12 },
  { icon: '🌶️', t: L('chillies', 'ቃሪያ', 'mimmixa'), price: 13 }, { icon: '🥔', t: L('potatoes', 'ድንች', 'dinnicha'), price: 14 },
  { icon: '☕', t: L('coffee beans', 'ቡና', 'buna'), price: 15 }, { icon: '🍊', t: L('oranges', 'ብርቱካን', 'burtukaana'), price: 16 },
  { icon: '🥕', t: L('carrots', 'ካሮት', 'kaarotii'), price: 17 }, { icon: '🍯', t: L('honey', 'ማር', 'damma'), price: 20 },
];
// 1 birr is a coin; 5 and 10 birr are notes. Note colours here are for play, not copies of real notes.
const NOTE = { 5: 'background:linear-gradient(135deg,#c8e6c9,#66bb6a);border-color:#2e7d32;color:#1b5e20', 10: 'background:linear-gradient(135deg,#f8bbd0,#e57373);border-color:#c62828;color:#7f0000' };

const GAME_MOUNT = {
  // ---------- 1. Copy Grandma's Model: look, remember, lay out the same counters and sticks flat ----------
  copy(el, api) {
    const st = stage(el, 'grandma', 's-home'), S_ = SAY.copy;
    let level = [1, 3, 5][(api.tier || 1) - 1], target = [], mine = [], busy = true, wins = 0;
    // The model lies flat on a mat: Grandma's row on top, the child's copy below.
    const ROW = 'style="display:flex;flex-direction:row;flex-wrap:wrap;align-items:center;justify-content:center;gap:4px;min-height:60px;width:min(100%,380px);padding:6px;border:0;border-radius:12px;background:#d9c49a"';
    const TW = 'style="width:100%;display:flex;flex-direction:column;align-items:center"';
    async function show(fresh = true) {
      busy = true; mine = [];
      if (fresh) target = shuffle([...COUNTERS.map(b => b.k), 's', 's']).slice(0, Math.min(level + 1, 8));
      st.hud(level); st.lamb('think');
      st.arena.innerHTML = `<div class="towers" style="flex-direction:column;align-items:center;gap:10px">
          <div class="tw" ${TW}><div class="dtower" data-t ${ROW}></div><div class="cloth-cover" data-cover style="height:auto;top:-6px;bottom:14px"></div><small>${T(BTN.grandmaTower)}</small></div>
          <div class="tw" ${TW}><div class="dtower" data-m ${ROW}></div><small>${T(BTN.myTower)}</small></div></div>
        <div class="timer"><i data-timer></i></div>
        <div class="palette" data-pal>${[...COUNTERS, STICK_PIECE].map(b => `<button class="db-btn" data-k="${b.k}" aria-label="${esc(T(b.t))}" disabled style="display:grid;place-items:center">${pieceEl(b.k)}</button>`).join('')}</div>
        <div class="row center"><button class="btn alt" data-undo>${T(BTN.undo)}</button></div>`;
      st.say(S_.look);
      const tw = el.querySelector('[data-t]');
      for (const k of target) { if (!st.live()) return; tw.insertAdjacentHTML('beforeend', pieceEl(k, 'drop-in')); SND.play('clink'); await wait(260); }
      const secs = Math.max(3, 6 - Math.floor(level / 2)), bar = el.querySelector('[data-timer]');
      bar.style.transition = `transform ${secs}s linear`; requestAnimationFrame(() => bar.style.transform = 'scaleX(0)');
      await wait(secs * 1000); if (!st.live()) return;
      el.querySelector('[data-cover]').classList.add('down'); SND.play('whoosh');
      st.say(S_.build); st.lamb('cheer');
      el.querySelectorAll('[data-pal] button').forEach((b, i) => { b.disabled = false; b.style.animationDelay = i * 40 + 'ms'; restart(b, 'pop'); });
      busy = false;
      el.querySelectorAll('[data-pal] button').forEach(b => b.onclick = () => add(b.dataset.k));
      el.querySelector('[data-undo]').onclick = () => { if (busy || !mine.length) return; mine.pop(); el.querySelector('[data-m]').lastElementChild?.remove(); SND.play('tap'); };
    }
    function add(k) {
      if (busy || mine.length >= target.length) return;
      mine.push(k); SND.play('clink');
      el.querySelector('[data-m]').insertAdjacentHTML('beforeend', pieceEl(k, 'drop-in'));
      talk([PIECE[k].t]);
      if (mine.length === target.length) check();
    }
    async function check() {
      busy = true; await wait(450); if (!st.live()) return;
      el.querySelector('[data-cover]').classList.remove('down'); SND.play('whoosh'); await wait(500);
      const ok = mine.join() === target.join(), M = [...el.querySelectorAll('[data-m] .piece')];
      if (ok) {
        [...el.querySelectorAll('.dtower .piece')].forEach((b, i) => { b.style.animationDelay = (i % 6) * 50 + 'ms'; restart(b, 'hop'); });
        burstAt(el.querySelector('[data-m]')); SND.play('cheer'); st.lamb('happy');
        api.star(1, `⭐ ${T(S_.win)}`); api.played(); st.win(++wins); level++; if (level >= 4) api.badge('memory');
        st.say(S_.win);
        nextBtn(BTN.nextTower, () => show(true));
      } else {
        M.forEach((b, i) => { if (mine[i] !== target[i]) { restart(b, 'wiggle'); b.style.outline = '3px dashed var(--r)'; b.style.borderRadius = '50%'; } });
        SND.play('no'); st.lamb('think');
        st.say(S_.wrong, [S_.wrong, tr('tryAgain')]);
        nextBtn(BTN.sameTower, () => show(false));
      }
    }
    function nextBtn(label, fn) { el.querySelector('[data-pal]').innerHTML = `<button class="btn big pop">${T(label)}</button>`; el.querySelector('[data-pal] .btn').onclick = fn; }
    show();
  },

  // ---------- 2. Count the Cattle: one-to-one counting, a missing-cow round and a gebeta sowing round ----------
  cattle(el, api) {
    const st = stage(el, 'mama', 's-dusk'), S_ = SAY.cattle;
    let wins = [0, 3, 6][(api.tier || 1) - 1], rounds = 0, busy = false;
    const max = () => wins < 3 ? 3 : wins < 6 ? 5 : 10;
    const field = () => `<div class="field">${FENCE}<div class="herd" data-h></div></div><div class="choices" data-c></div>`;
    async function walkIn(H, coat, i) {
      H.insertAdjacentHTML('beforeend', `<button class="cowb" style="--d:${i}" aria-label="${esc(T(coat.t))}">${cowSVG(coat.c)}<span class="num"></span></button>`);
      const c = H.lastElementChild;
      if (!REDUCED) c.animate([{ transform: 'translateX(140vw)' }, { transform: 'translateX(0)' }], { duration: 900, easing: 'cubic-bezier(.2,.7,.3,1)' });
      c.classList.add('walking'); setTimeout(() => c.classList.remove('walking'), 900);
      if (i % 2 === 0) SND.play('bell');
      return c;
    }
    // Shared answer buttons: n is right; on a right answer run win().
    function choices(n, wrongLine, win) {
      const C = el.querySelector('[data-c]'), opts = shuffle([n, ...shuffle([n - 2, n - 1, n + 1, n + 2].filter(v => v >= 1 && v <= 20)).slice(0, 2)]);
      C.innerHTML = opts.map((o, i) => `<button class="pop" style="animation-delay:${i * 60}ms" data-n="${o}">${o}</button>`).join('');
      C.querySelectorAll('button').forEach(b => b.onclick = async () => {
        if (busy) return;
        if (+b.dataset.n !== n) { restart(b, 'wiggle'); SND.play('no'); st.say(wrongLine); return; }
        busy = true; burstAt(b); win();
      });
    }
    async function round() {
      rounds++; busy = true; st.hud(max() === 3 ? 1 : max() === 5 ? 2 : 3);
      if (rounds % 4 === 0 && wins >= 2) return missing();
      if (rounds % 4 === 2 && wins >= 1) return gebeta();
      const n = rnd(1, max()); st.arena.innerHTML = field(); st.lamb('think');
      st.say(S_.come);
      const H = el.querySelector('[data-h]');
      for (let i = 0; i < n; i++) { if (!st.live()) return; await walkIn(H, COATS[i % COATS.length], i); await wait(380); }
      await wait(500); if (!st.live()) return;
      st.say(S_.touch);
      let c = 0; busy = false;
      H.querySelectorAll('.cowb').forEach(b => b.onclick = () => {
        if (busy || b.classList.contains('counted')) return;
        c++; b.classList.add('counted'); b.querySelector('.num').textContent = c; restart(b, 'nod'); SND.play('pop');
        st.say(numWord(c), [{ word: 'n' + c }], `<b>${c}</b>`);
        if (c === n) setTimeout(() => ask(n), 900);
      });
    }
    function ask(n) {
      if (!st.live()) return;
      st.say(S_.howMany);
      choices(n, S_.again, async () => {
        el.querySelectorAll('.cowb').forEach((x, i) => { x.style.animationDelay = i * 50 + 'ms'; restart(x, 'hop'); });
        SND.play('moo'); st.lamb('happy'); st.win(++wins);
        api.star(1, `⭐ ${n} · ${numWord(n)}`); api.played(); api.bump('cattle', 5, 'cattle');
        await st.say(S_.home, [{ word: 'n' + n }, S_.home], numShow(n));
        if (st.live()) round();
      });
    }
    // Herders check for missing cows by their coat colour.
    async function missing() {
      const k = Math.min(3 + Math.floor(wins / 4), 5), herd = shuffle(COATS).slice(0, k), lost = herd[rnd(0, k - 1)];
      st.arena.innerHTML = `<p class="small mute center">${T(BTN.morning)}</p><div class="herd mini">${herd.map(h => `<span>${cowSVG(h.c)}</span>`).join('')}</div>${field()}`;
      st.lamb('think'); st.say(S_.morning);
      await wait(2200); if (!st.live()) return;
      st.say(S_.nowHome);
      const H = el.querySelector('[data-h]');
      for (const [i, h] of herd.filter(h => h !== lost).entries()) { if (!st.live()) return; await walkIn(H, h, i); await wait(400); }
      await wait(400); if (!st.live()) return;
      st.say(S_.which);
      const C = el.querySelector('[data-c]');
      C.innerHTML = herd.map(h => `<button class="cow-pick pop" data-c="${h.c}" aria-label="${esc(T(h.t))}">${cowSVG(h.c)}</button>`).join('');
      busy = false;
      C.querySelectorAll('button').forEach(b => b.onclick = async () => {
        if (busy) return;
        if (b.dataset.c !== lost.c) { restart(b, 'wiggle'); SND.play('no'); st.say(S_.isHome); return; }
        busy = true; C.innerHTML = '';
        await walkIn(H, lost, 9); SND.play('moo'); st.lamb('happy'); st.win(++wins);
        api.star(2, `⭐⭐ ${T(S_.found)}`); api.played();
        await st.say(S_.found, [S_.found, lost.t], `<b>${esc(T(lost.t))}</b>`);
        if (st.live()) round();
      });
    }
    // Gebeta: two rows of six pits. Seeds from the chosen pit are sown one per pit, anticlockwise.
    // Pits 0 to 5 are the child's row (left to right); 6 to 11 are the far row (right to left).
    function gebeta() {
      const most = max() === 3 ? 3 : max() === 5 ? 5 : 8;
      const pits = Array.from({ length: 12 }, (_, i) => i < 6 ? rnd(1, most) : rnd(1, 3));
      // Far-row pits (6 to 11) are Grandma's side: shown, dimmed and not tappable.
      const pitBtn = i => `<button data-p="${i}" aria-label="${pits[i]}" ${i > 5 ? 'disabled' : ''} style="width:min(48px,11vw);height:min(48px,11vw);justify-self:center;border-radius:50%;border:0;background:#6d4c41;box-shadow:inset 0 4px 8px rgba(0,0,0,.55);display:flex;flex-wrap:wrap;align-content:center;justify-content:center;gap:1px;padding:3px;overflow:hidden;${i > 5 ? 'opacity:.55' : ''}">${'<i style="width:min(8px,1.8vw);height:min(8px,1.8vw);border-radius:50%;background:#f5deb3"></i>'.repeat(pits[i])}</button>`;
      const order = [11, 10, 9, 8, 7, 6, 0, 1, 2, 3, 4, 5];
      const draw = () => { el.querySelector('[data-board]').innerHTML = order.map(pitBtn).join(''); };
      st.arena.innerHTML = `<div data-board style="background:#a1887f;border-radius:24px;padding:8px;display:grid;grid-template-columns:repeat(6,1fr);gap:6px;width:100%;max-width:360px;box-sizing:border-box;margin:10px auto"></div>
        <div class="sum-line center" data-count></div><div class="choices" data-c></div>`;
      draw(); st.lamb('think'); st.say(S_.gebeta); busy = false;
      // Pulse the child's row so it is clear which pits can be picked.
      if (!REDUCED) el.querySelectorAll('[data-p]').forEach(b => { if (+b.dataset.p < 6) b.animate([{ transform: 'scale(1)' }, { transform: 'scale(1.15)' }, { transform: 'scale(1)' }], { duration: 700, iterations: 2, delay: +b.dataset.p * 60 }); });
      el.querySelector('[data-board]').onclick = async e => {
        const b = e.target.closest('[data-p]'); if (busy || !b || +b.dataset.p > 5) return;
        busy = true; const p = +b.dataset.p, n = pits[p]; pits[p] = 0; draw(); SND.play('whoosh');
        st.say(S_.sow);
        await wait(1200);
        for (let s = 1; s <= n; s++) {
          if (!st.live()) return;
          const i = (p + s) % 12; pits[i]++; draw();
          const pit = el.querySelector(`[data-p="${i}"]`); restart(pit, 'pop'); pit.style.outline = '3px solid #FDD835';
          SND.play('pop'); talk([{ word: 'n' + s }]); el.querySelector('[data-count]').innerHTML = numShow(s);
          await wait(800);
        }
        if (!st.live()) return;
        el.querySelector('[data-count]').innerHTML = '';
        st.say(S_.sowAsk); busy = false;
        choices(n, S_.sowAgain, async () => {
          SND.play('cheer'); st.lamb('happy'); st.win(++wins);
          api.star(1, `⭐ ${n} · ${numWord(n)}`); api.played(); api.bump('cattle', 5, 'cattle');
          await st.say(S_.sowWin, [{ word: 'n' + n }, S_.sowWin], numShow(n));
          if (st.live()) round();
        });
      };
    }
    round();
  },

  // ---------- 3. Basket Patterns: finish the counter pattern round Mama's mesob, or make your own ----------
  beads(el, api) {
    const st = stage(el, 'mama', 's-shade'), S_ = SAY.beads;
    const C = COUNTERS.map(c => c.k);
    const KINDS = ['AB', 'AB', 'AAB', 'ABB', 'ABC', 'ABC'];
    let wins = [0, 4, 8][(api.tier || 1) - 1], busy = false, mode = 'pattern';
    const pos = (i, n) => { const t = Math.PI * (i + .5) / n; return `left:${50 - 44 * Math.cos(t)}%;top:${8 + 72 * Math.sin(t)}%`; };
    const rim = '<svg viewBox="0 0 100 100" preserveAspectRatio="none" class="string"><path d="M6 8 Q50 150 94 8" fill="none" stroke="#a1887f" stroke-width="3" stroke-dasharray="3 2"/></svg>';
    const art = k => counterSVG(PIECE[k].shape, PIECE[k].hex);
    const head = () => `<div class="chips center"><button class="chip ${mode === 'pattern' ? 'on' : ''}" data-m="pattern">${T(BTN.finishPattern)}</button><button class="chip ${mode === 'free' ? 'on' : ''}" data-m="free">${T(BTN.ownPattern)}</button></div>`;
    const bindHead = () => el.querySelectorAll('[data-m]').forEach(b => b.onclick = () => { mode = b.dataset.m; mode === 'free' ? free() : round(); });
    const bowlBtn = k => `<button class="bbead" style="${BARE};padding:2px" data-c="${k}" aria-label="${esc(T(PIECE[k].t))}">${art(k)}</button>`;
    function round() {
      busy = false; st.lamb('think');
      const lvl = Math.min(Math.floor(wins / 2), KINDS.length - 1), kind = KINDS[lvl], cols = shuffle(C).slice(0, 3);
      st.hud(lvl + 1);
      const unit = kind.split('').map(ch => cols[ch.charCodeAt(0) - 65]), n = Math.max(9, unit.length * 3 + 1);
      const seq = Array.from({ length: n }, (_, i) => unit[i % unit.length]);
      const gap = wins >= 8 ? rnd(2, n - 3) : n - 1, ans = seq[gap];
      const opts = shuffle([...new Set([ans, ...shuffle(C)])].slice(0, 3)); if (!opts.includes(ans)) opts[0] = ans;
      st.arena.innerHTML = head() + `<div class="collar">${rim}
        ${seq.map((k, i) => i === gap ? `<span class="cbead q" style="${pos(i, n)}" data-i="${i}">?</span>` : `<span class="cbead drop-in" style="${pos(i, n)};${BARE};animation-delay:${i * 45}ms" data-i="${i}">${art(k)}</span>`).join('')}</div>
        <p class="center small mute">${T(BTN.capBowl)}</p><div class="bowl">${opts.map(bowlBtn).join('')}</div>`;
      bindHead();
      seq.forEach((_, i) => i < 6 && setTimeout(() => st.live() && SND.play('clink'), i * 90));
      st.say(S_.next);
      const slot = el.querySelector('.cbead.q');
      el.querySelectorAll('.bbead').forEach(b => b.onclick = async () => {
        if (busy) return; busy = true;
        await flyTo(b, slot, { endScale: .9 }); if (!st.live()) return;
        if (b.dataset.c === ans) {
          slot.classList.remove('q'); slot.style.cssText += ';' + BARE; slot.innerHTML = art(ans); restart(slot, 'snap'); SND.play('clink');
          el.querySelectorAll('.cbead').forEach((x, i) => { x.style.animationDelay = i * 40 + 'ms'; restart(x, 'hop'); });
          burstAt(slot); SND.play('cheer'); st.lamb('happy'); st.win(++wins);
          api.star(1, `⭐ ${T(S_.win)}`); api.played(); api.bump('beads', 5, 'beads');
          await st.say(S_.win);
          if (st.live() && mode === 'pattern') round();
        } else {
          restart(b, 'wiggle'); SND.play('no'); st.lamb('think'); busy = false;
          st.say(S_.wrong);
        }
      });
    }
    function free() {
      const picked = []; st.hud('🎨', ''); st.lamb('happy');
      st.arena.innerHTML = head() + `<div class="collar" data-col>${rim}</div><div class="bowl">${C.map(bowlBtn).join('')}</div>`;
      bindHead();
      st.say(S_.free);
      const N = 13, col = el.querySelector('[data-col]');
      el.querySelectorAll('.bbead').forEach(b => b.onclick = () => {
        if (picked.length >= N) return;
        const k = b.dataset.c; picked.push(k);
        col.insertAdjacentHTML('beforeend', `<span class="cbead drop-in" style="${pos(picked.length - 1, N)};${BARE}">${art(k)}</span>`); SND.play('clink');
        talk([PIECE[k].t]);
        if (picked.length === N) {
          SND.play('cheer'); burstAt(col); st.lamb('happy');
          api.star(1, `⭐ ${T(S_.freeDone)}`); api.played();
          st.say(S_.freeDone);
          col.insertAdjacentHTML('afterend', `<div class="center"><button class="btn pop" data-again>${T(BTN.another)}</button></div>`);
          el.querySelector('[data-again]').onclick = free;
        }
      });
    }
    round();
  },

  // ---------- 4. Colour Hunt: find a real thing of the colour Mama names ----------
  // Red bean, yellow maize, green enset leaf, white pebble, brown coffee bean, black noog seed.
  colour(el, api) {
    const st = stage(el, 'mama', 's-market'), S_ = SAY.colour;
    const ALL = COUNTERS.map(c => c.word === 'green' ? { ...c, shape: 'leaf', t: LEAF } : c);
    let found = [0, 4, 8][(api.tier || 1) - 1], busy = false, last;
    const all3 = x => [x.om, x.am, x.en].join(' · ');
    const say = c => ({ word: c.word }); // Mama's recorded colour word, or the English voice
    function round() {
      busy = false; st.lamb('think');
      const n = found < 4 ? 3 : found < 8 ? 4 : 6;
      const target = pickNew(ALL, last); last = target;
      const show = shuffle([target, ...shuffle(ALL.filter(c => c !== target)).slice(0, n - 1)]);
      st.hud(found < 4 ? 1 : found < 8 ? 2 : 3);
      st.arena.innerHTML = `<div class="pics">${show.map(c => `<button class="pic-b" data-k="${c.k}" aria-label="${esc(T(c.t))}"><span style="display:block;width:76px;height:76px;margin:0 auto">${counterSVG(c.shape, c.hex)}</span></button>`).join('')}</div>
        <div class="basket" data-basket aria-hidden="true">🧺</div>`;
      // Level 1: a colour dot next to the word, so a pre-reader can match it.
      const dot = found < 4 ? `<span aria-hidden="true" style="display:inline-block;width:22px;height:22px;border-radius:50%;vertical-align:middle;background:${target.hex};border:2px solid rgba(0,0,0,.35)"></span> ` : '';
      const ask = [S_.find, say(target)];
      st.say(S_.find, ask, `${dot}<b class="word">${esc(T(target.colour))}</b> <button class="listen" data-again>🔊</button>`);
      el.querySelector('[data-again]').onclick = () => { hush(); talk([say(target)]); };
      el.querySelectorAll('.pic-b').forEach(b => b.onclick = async () => {
        if (busy) return;
        const c = ALL.find(x => x.k === b.dataset.k);
        if (c !== target) { restart(b, 'wiggle'); SND.play('no'); el.querySelector('.word')?.classList.add('hint'); talk([say(c)]); return; }
        busy = true; SND.play('pop');
        await flyTo(b, el.querySelector('[data-basket]')); if (!st.live()) return;
        b.style.visibility = 'hidden'; restart(el.querySelector('[data-basket]'), 'squash'); SND.play('cheer'); st.lamb('happy'); st.win(++found);
        api.star(1, `⭐ ${T(target.t)}`); api.played(); api.bump('colour', 6, 'colour');
        await st.say(S_.yes, [say(target), target.t, S_.yes], `<br><b>${esc(T(target.t))}</b><br><small>${esc(all3(target.colour))}</small>`);
        if (st.live()) round();
      });
    }
    round();
  },

  // ---------- 5. Bontu's Market: pay the exact play price in whole birr ----------
  market(el, api) {
    const st = stage(el, 'bontu', 's-stall'), S_ = SAY.market, birr = T(BTN.birr);
    let wins = [0, 2, 3][(api.tier || 1) - 1], busy = false, last, first = true;
    function round() {
      busy = false; st.lamb('think');
      const big = wins >= 3, money = big ? [1, 5, 10] : [1, 5];
      const item = pickNew(big ? [...ITEMS1, ...ITEMS2] : ITEMS1, last); last = item;
      const { icon, price } = item; let paid = [];
      st.hud(big ? 2 : 1);
      st.arena.innerHTML = `<div class="stall"><div class="awning"></div><div class="goods"><span class="item float">${icon}</span><span class="price-tag">${price} ${birr}</span></div><div class="tray" data-tray></div></div>
        <p class="center small mute">${T(BTN.playPrice)}</p>
        <h3 class="center">${T(BTN.gave)} <span data-sum>0</span> / ${price} ${birr}</h3>
        <div class="coins">${money.map(c => `<button class="coin" data-c="${c}" aria-label="${c} ${birr}" style="${c >= 5 ? NOTE[c] + ';border-radius:10px;width:100px;height:60px' : ''}">${c}<small>${birr}</small></button>`).join('')}</div>
        <div class="row center"><button class="btn alt" data-back>${T(BTN.takeBack)}</button><button class="btn" data-pay>${T(BTN.pay)}</button></div><div class="basket small-basket" data-basket aria-hidden="true">🧺</div>`;
      const hi = first ? S_.welcomeZ : S_.welcome; first = false;
      st.say(hi, [hi, item.t, { word: 'n' + price }, S_.pay], `<b>${esc(T(item.t))}</b>: ${price} ${birr}. ${T(S_.pay)}`);
      const tray = el.querySelector('[data-tray]'), sumEl = el.querySelector('[data-sum]');
      const sum = () => paid.reduce((a, b) => a + b, 0);
      const update = () => {
        const s = sum(); sumEl.textContent = s; restart(sumEl, 'pop');
        sumEl.style.color = s > price ? 'var(--r)' : s === price ? 'var(--g)' : 'var(--brand)';
        st.lamb(s === price ? 'happy' : 'think');
      };
      el.querySelectorAll('[data-c]').forEach(b => b.onclick = async () => {
        if (busy) return; const v = +b.dataset.c;
        SND.play('coin'); paid.push(v); update();
        flyTo(b, tray, { endScale: .5, dur: 450 }).then(() => { if (!st.live()) return; tray.insertAdjacentHTML('beforeend', `<span class="mini-coin pop" style="${v >= 5 ? NOTE[v] + ';border-radius:5px;width:46px' : ''}">${v}</span>`); });
        if (sum() > price) {
          busy = true; await wait(650); if (!st.live()) return;
          st.say(S_.tooMuch);
          const back = tray.lastElementChild; paid.pop();
          if (back) { await flyTo(back, b, { endScale: 1 }); back.remove(); }
          SND.play('no'); update(); busy = false;
        } else if (sum() === price) st.say(S_.exact);
      });
      el.querySelector('[data-back]').onclick = () => { if (busy) return; paid = []; tray.innerHTML = ''; update(); SND.play('whoosh'); };
      el.querySelector('[data-pay]').onclick = async () => {
        if (busy) return; const s = sum();
        if (s !== price) { restart(el.querySelector('[data-pay]'), 'wiggle'); SND.play('no'); st.say(s < price ? S_.short : S_.tooMuch, undefined, s < price ? `<b>+${price - s}</b>` : ''); return; }
        busy = true; SND.play('coin');
        await flyTo(el.querySelector('.item'), el.querySelector('[data-basket]'), { lift: 120 }); if (!st.live()) return;
        restart(el.querySelector('[data-basket]'), 'squash'); burstAt(el.querySelector('[data-basket]')); SND.play('cheer'); st.lamb('happy'); st.win(++wins);
        api.star(1, `⭐ ${price} ${birr}`); api.played(); api.bump('market', 4, 'market');
        await st.say(S_.thanks);
        if (st.live()) round();
      };
    }
    round();
  },

  // ---------- 6. Code the Cow: arrow cards lead the cow to the singing well ----------
  code(el, api) {
    const st = stage(el, 'selam', 's-grass'), S_ = SAY.code;
    const DIR = { up: [0, -1, '⬆️'], down: [0, 1, '⬇️'], left: [-1, 0, '⬅️'], right: [1, 0, '➡️'] };
    let level = [1, 3, 5][(api.tier || 1) - 1], wins = 0, busy = false, prog = [], map;
    const key = (x, y) => x + ',' + y;
    function makeMap() {
      const n = level < 3 ? 4 : 5;
      for (;;) {
        const start = [0, n - 1], goal = [rnd(Math.ceil(n / 2), n - 1), rnd(0, Math.floor(n / 2))], trees = new Set();
        while (trees.size < Math.min(level - 1, 5)) { const t = [rnd(0, n - 1), rnd(0, n - 1)]; if (key(...t) !== key(...start) && key(...t) !== key(...goal)) trees.add(key(...t)); }
        // Breadth-first search: only keep maps the cow can actually solve.
        const seen = new Set([key(...start)]), q = [start];
        while (q.length) { const [x, y] = q.shift(); for (const [dx, dy] of Object.values(DIR)) { const nx = x + dx, ny = y + dy, k = key(nx, ny); if (nx >= 0 && ny >= 0 && nx < n && ny < n && !trees.has(k) && !seen.has(k)) { seen.add(k); q.push([nx, ny]); } } }
        if (seen.has(key(...goal))) return { n, start, goal, trees };
      }
    }
    const hint = () => `<span class="mute small">${T(BTN.yourCode)}</span>`;
    function round(fresh = true) {
      busy = false; prog = []; if (fresh) map = makeMap(); st.hud(level); st.lamb('think');
      const { n, start, goal, trees } = map;
      let cells = '';
      for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) cells += `<div class="cell">${trees.has(key(x, y)) ? '<span class="tree sway2">🌳</span>' : key(x, y) === key(...goal) ? '<span class="trough">💧</span>' : ''}</div>`;
      st.arena.innerHTML = `<div class="grid-wrap"><div class="cgrid" style="--n:${n}">${cells}<div class="cow-tok" data-cow>${cowSVG('#8d5524')}</div></div></div>
        <div class="program" data-prog aria-label="${esc(T(BTN.yourCode))}">${hint()}</div>
        <div class="cards">${Object.entries(DIR).map(([k, d]) => `<button class="card-btn" data-d="${k}" aria-label="${esc(T(BTN.DIR[k]))}">${d[2]}</button>`).join('')}</div>
        <div class="row center"><button class="btn alt" data-undo>${T(BTN.undo)}</button><button class="btn alt" data-clear>${T(BTN.clear)}</button><button class="btn" data-run>${T(BTN.run)}</button></div>`;
      place(...start, false);
      st.say(S_.thirsty);
      const P = el.querySelector('[data-prog]');
      const draw = () => { P.innerHTML = prog.length ? prog.map((d, i) => `<span class="pcard pop" data-i="${i}">${DIR[d][2]}</span>`).join('') : hint(); };
      el.querySelectorAll('[data-d]').forEach(b => b.onclick = () => { if (busy || prog.length >= 14) return; prog.push(b.dataset.d); SND.play('tap'); draw(); });
      el.querySelector('[data-undo]').onclick = () => { if (busy) return; prog.pop(); draw(); };
      el.querySelector('[data-clear]').onclick = () => { if (busy) return; prog = []; draw(); place(...start); };
      el.querySelector('[data-run]').onclick = run;
    }
    function place(x, y, anim = true) {
      const c = el.querySelector('[data-cow]'); if (!c) return;
      c.style.transition = anim ? 'transform .38s cubic-bezier(.2,.8,.3,1.2)' : 'none';
      c.style.transform = `translate(${x * 100}%, ${y * 100}%)`;
    }
    async function run() {
      if (busy || !prog.length) return; busy = true;
      const { n, start, goal, trees } = map; let [x, y] = start; place(x, y, false); await wait(150);
      const cards = el.querySelectorAll('.pcard'), cowEl = el.querySelector('[data-cow]');
      for (let i = 0; i < prog.length; i++) {
        if (!st.live()) return;
        cards.forEach(c => c.classList.remove('now')); cards[i].classList.add('now');
        const [dx, dy] = DIR[prog[i]], nx = x + dx, ny = y + dy;
        if (nx < 0 || ny < 0 || nx >= n || ny >= n || trees.has(key(nx, ny))) {
          cards[i].classList.add('bug'); restart(cowEl, 'wiggle'); SND.play('no'); st.lamb('think');
          const why = trees.has(key(nx, ny)) ? S_.tree : S_.out;
          st.say(S_.bug, [S_.bug, why], `<b>${i + 1}</b> · ${T(why)}`);
          busy = false; return;
        }
        x = nx; y = ny; place(x, y); SND.play('tap'); await wait(450);
      }
      if (key(x, y) === key(...goal)) {
        restart(cowEl, 'hop'); SND.play('moo'); burstAt(cowEl); st.lamb('happy'); st.win(++wins); level++;
        api.star(1, `⭐ ${T(S_.win)}`); api.played(); api.bump('code', 3, 'coder');
        await st.say(S_.win);
        if (st.live()) el.querySelector('.cards').innerHTML = `<button class="btn big pop" data-next>${T(BTN.nextField)}</button>`, el.querySelector('[data-next]').onclick = () => round(true);
      } else {
        st.lamb('think'); SND.play('no');
        st.say(S_.more);
        busy = false;
      }
    }
    round();
  },
  // ===== Mama and child games (voice first, no reading needed) =====

  // ---------- 7. Sort the Harvest: tap the right basket for each thing on Mama's tray ----------
  harvest(el, api) {
    const st = stage(el, 'obsa', 's-shade'), S_ = SAY.harvest;
    let level = [1, 2, 3][(api.tier || 1) - 1], wins = 0, busy = true;
    function round() {
      busy = true;
      const kinds = level < 2 ? ['bean', 'maize'] : ['bean', 'maize', 'stone'];
      const items = shuffle(Array.from({ length: 4 + level * 2 }, (_, i) => kinds[i % kinds.length]));
      const counts = Object.fromEntries(kinds.map(k => [k, 0]));
      st.hud(level); st.lamb('think');
      st.arena.innerHTML = `<div class="tray-row"><div class="mama-tray"></div><div class="drop-zone" data-zone></div></div>
        <div class="baskets">${kinds.map(k => `<button class="basket-b" data-k="${k}" aria-label="${esc(T(HARVEST[k].t))}">${basketSVG(k)}<span class="bcount">0</span></button>`).join('')}</div>
        <p class="small mute center">${T(BTN.left)} <b data-left>${items.length}</b></p>`;
      st.say(S_.intro);
      const zone = el.querySelector('[data-zone]');
      let idx = 0;
      const next = () => {
        if (!st.live()) return;
        if (idx >= items.length) return done();
        zone.innerHTML = `<div class="falling" data-k="${items[idx]}">${HARVEST[items[idx]].svg}</div>`;
        SND.play('whoosh'); busy = false;
      };
      el.querySelectorAll('.basket-b').forEach(b => b.onclick = async () => {
        const item = zone.firstElementChild; if (busy || !item) return;
        const k = item.dataset.k;
        if (b.dataset.k !== k) { restart(b, 'wiggle'); SND.play('no'); talk([HARVEST[k].t, S_.find]); return; }
        busy = true; await flyTo(item, b, { endScale: .35 }); if (!st.live()) return;
        item.remove(); counts[k]++; b.querySelector('.bcount').textContent = counts[k];
        restart(b, 'squash'); SND.play('pop'); talk([{ word: 'n' + counts[k] }]);
        el.querySelector('[data-left]').textContent = items.length - ++idx;
        setTimeout(next, 450);
      });
      setTimeout(next, 900);
      async function done() {
        busy = true; st.lamb('happy'); SND.play('cheer'); burstAt(el.querySelector('.baskets')); st.win(++wins);
        el.querySelectorAll('.basket-b').forEach((b, i) => { b.style.animationDelay = i * 80 + 'ms'; restart(b, 'hop'); });
        api.star(1, `⭐ ${T(S_.done)}`); api.played(); api.bump('together', 5, 'together');
        const said = kinds.map(k => `${counts[k]} ${esc(T(HARVEST[k].t))}`).join(', ');
        level = Math.max(level, Math.min(3, 1 + Math.floor(wins / 2)));
        await st.say(S_.done, undefined, `<br><b>${said}</b>`);
        if (st.live()) { el.querySelector('[data-zone]').innerHTML = `<button class="btn big pop" data-more>${T(BTN.moreHarvest)}</button>`; el.querySelector('[data-more]').onclick = round; }
      }
    }
    round();
  },

  // ---------- 8. Milking Time: fill exactly the cups Mama asks for, then STOP ----------
  milk(el, api) {
    const st = stage(el, 'dad', 's-home'), S_ = SAY.milk;
    let wins = [0, 3, 6][(api.tier || 1) - 1], busy = false, rounds = 0;
    const cupsHTML = (n, fills = []) => Array.from({ length: n }, (_, i) => `<button class="cup" data-i="${i}" aria-label="${esc(T(BTN.cup))} ${i + 1}"><i style="height:${fills[i] || 0}%"></i></button>`).join('');
    function round() {
      rounds++; busy = false; st.lamb('think');
      if (wins >= 2 && rounds % 3 === 0) return compare();
      const max = wins < 3 ? 5 : 10, n = rnd(1, max), total = max;
      st.hud(max === 5 ? 1 : 2);
      st.arena.innerHTML = `<div class="milk-scene"><button class="cow-btn" data-cow aria-label="${esc(T(BTN.milkCow))}">${cowImg('#f2efe6', 'cow')}</button><div class="cups">${cupsHTML(total)}</div></div>
        <div class="row center"><button class="btn big" data-done>${T(BTN.stop)}</button></div>`;
      st.say(S_.need, [S_.need, { word: 'n' + n }], `<b style="font-size:1.6em">${n}</b> 🥛`);
      let filled = 0;
      const cups = [...el.querySelectorAll('.cup')], cowB = el.querySelector('[data-cow]');
      cowB.onclick = async () => {
        if (busy || filled >= total) return;
        restart(cowB, 'nod'); SND.play('pop');
        const drop = document.createElement('span'); drop.className = 'milk-drop'; cowB.appendChild(drop);
        await flyTo(drop, cups[filled], { dur: 380, lift: 30, endScale: .6 }); drop.remove(); if (!st.live()) return;
        cups[filled].classList.add('full'); filled++;
        st.say(numWord(filled), [{ word: 'n' + filled }], `<b>${filled}</b>`);
      };
      // Tap the last full cup to pour it back.
      cups.forEach((c, i) => c.onclick = () => { if (busy || i !== filled - 1) return; c.classList.remove('full'); filled--; SND.play('whoosh'); });
      el.querySelector('[data-done]').onclick = async () => {
        if (busy) return;
        if (filled === n) {
          busy = true; cups.slice(0, n).forEach((c, i) => { c.style.animationDelay = i * 60 + 'ms'; restart(c, 'hop'); });
          SND.play('moo'); st.lamb('happy'); burstAt(el.querySelector('.cups')); st.win(++wins);
          api.star(1, `⭐ ${n} 🥛`); api.played(); api.bump('together', 5, 'together');
          await st.say(S_.win, [{ word: 'n' + n }, S_.win], numShow(n));
          if (st.live()) round();
        } else if (filled < n) { restart(el.querySelector('[data-done]'), 'wiggle'); SND.play('no'); st.say(S_.notYet, undefined, `<b>${filled} / ${n}</b>`); }
        else { cups.slice(n, filled).forEach(c => restart(c, 'wiggle')); SND.play('no'); st.say(S_.tooMany, undefined, `<b>${filled} / ${n}</b>`); }
      };
    }
    // Comparing: which cup has more (or less) milk?
    function compare() {
      st.hud(T(BTN.more), '');
      const a = rnd(20, 90); let b = rnd(20, 90); while (Math.abs(a - b) < 25) b = rnd(15, 95);
      const less = wins >= 5 && Math.random() < .5, want = less ? (a < b ? 0 : 1) : (a > b ? 0 : 1);
      st.arena.innerHTML = `<div class="cups big-cups">${cupsHTML(2, [a, b])}</div>`;
      st.say(less ? S_.less : S_.more);
      el.querySelectorAll('.cup').forEach(c => { c.classList.add('full-auto'); c.onclick = async () => {
        if (busy) return;
        if (+c.dataset.i !== want) { restart(c, 'wiggle'); SND.play('no'); talk([S_.look]); return; }
        busy = true; restart(c, 'hop'); SND.play('cheer'); st.lamb('happy'); burstAt(c); st.win(++wins);
        const yes = less ? S_.yesLess : S_.yesMore;
        api.star(1, `⭐ ${T(yes)}`); api.played(); api.bump('together', 5, 'together');
        await st.say(yes);
        if (st.live()) round();
      }; });
    }
    round();
  },

  // ---------- 9. Drum Echo: listen to Mama's two-tone drum, play it back (no reading at all) ----------
  drum(el, api) {
    const st = stage(el, 'mama', 's-dusk'), S_ = SAY.drum;
    let len = [2, 4, 6][(api.tier || 1) - 1], wins = 0, busy = true, seq = [], input = [];
    const hit = k => { const d = el.querySelector(`[data-d="${k}"]`); if (!d) return; restart(d, 'squash'); SND.play(k === 'L' ? 'drum' : 'drumHi'); };
    async function playSeq() {
      busy = true; st.lamb('think');
      st.say(S_.listen);
      await wait(1500);
      for (const k of seq) { if (!st.live()) return; hit(k); await wait(650); }
      if (!st.live()) return;
      input = []; busy = false;
      st.say(S_.turn);
    }
    function round() {
      st.hud(len - 1);
      seq = Array.from({ length: len }, () => Math.random() < .5 ? 'L' : 'H');
      st.arena.innerHTML = `<div class="drums">${['L', 'H'].map(k => `<button class="drum-b ${k === 'L' ? 'big' : 'small'}" data-d="${k}" aria-label="${esc(T(k === 'L' ? BTN.bigSide : BTN.smallSide))}">${drumSVG(k)}</button>`).join('')}</div>
        <div class="row center"><button class="btn alt" data-again>${T(BTN.hearDrum)}</button></div><div class="beats" data-beats>${seq.map(() => '<i></i>').join('')}</div>`;
      el.querySelector('[data-again]').onclick = () => { if (!busy) playSeq(); };
      el.querySelectorAll('.drum-b').forEach(d => d.onclick = async () => {
        if (busy) { hit(d.dataset.d); return; } // free play while Mama is playing is fine, it just does not count
        hit(d.dataset.d); input.push(d.dataset.d);
        const dots = el.querySelectorAll('[data-beats] i'); dots[input.length - 1]?.classList.add('on');
        if (input[input.length - 1] !== seq[input.length - 1]) {
          busy = true; SND.play('no'); st.lamb('think');
          await st.say(S_.almost);
          dots.forEach(x => x.classList.remove('on'));
          if (st.live()) playSeq(); return;
        }
        if (input.length === seq.length) {
          busy = true; SND.play('cheer'); st.lamb('happy'); burstAt(el.querySelector('.drums')); st.win(++wins);
          api.star(1, `⭐ ${T(S_.win)}`); api.played(); api.bump('together', 5, 'together');
          len = Math.min(6, len + 1);
          await st.say(S_.win);
          if (st.live()) round();
        }
      });
      playSeq();
    }
    round();
  },
  // ===== Literacy and numeracy games (KG1 to Grade 3) =====

  // ---------- 10. Word Builder: fidel syllables (am), Qubee letters (om), English letters (en) ----------
  silabi(el, api) {
    const st = stage(el, 'mama', 's-home'), S_ = SAY.silabi, lang = BUILD[LANG] ? LANG : 'en', list = BUILD[lang];
    const short = w => w.s.length <= (lang === 'om' ? 4 : lang === 'am' ? 2 : 3);
    let wins = [0, 4, 7][(api.tier || 1) - 1], busy = false, last;
    function round() {
      busy = false; st.lamb('think');
      const pool = list.filter(w => wins < 4 ? short(w) : true);
      const w = pickNew(pool, last); last = w;
      const extras = shuffle(EXTRA_TILES[lang].filter(x => !w.s.includes(x))).slice(0, Math.min(3, 1 + Math.floor(wins / 3)));
      const tiles = shuffle([...w.s, ...extras]);
      let built = [];
      st.hud(short(w) ? 1 : 2);
      st.arena.innerHTML = `<div class="word-pic">${pic(w.pic)}</div>
        <div class="slots">${w.s.map((_, i) => `<span class="slot" data-i="${i}" lang="${lang}" ${short(w) && wins < 4 ? `data-hint="${esc(w.s[i])}"` : ''}></span>`).join('')}</div>
        <div class="syl-tiles">${tiles.map((s, i) => `<button class="syl" data-s="${esc(s)}" data-t="${i}" lang="${lang}">${esc(s)}</button>`).join('')}</div>
        <div class="row center"><button class="btn alt" data-undo>${T(BTN.undo)}</button>${canHear({ [lang]: w.w }) ? `<button class="listen" data-hear>${T(BTN.hear)}</button>` : ''}</div>`;
      const word = { [lang]: w.w };
      st.say(S_.build, [S_.build, word], T(S_.tap));
      const hb = el.querySelector('[data-hear]'); if (hb) hb.onclick = () => { hush(); talk([word]); };
      el.querySelector('[data-undo]').onclick = () => {
        if (busy || !built.length) return; const b = built.pop(); b.btn.disabled = false; b.btn.classList.remove('used');
        el.querySelectorAll('.slot')[built.length].textContent = ''; SND.play('tap');
      };
      el.querySelectorAll('.syl').forEach(b => b.onclick = async () => {
        if (busy || b.disabled) return;
        const slot = el.querySelectorAll('.slot')[built.length]; if (!slot) return;
        SND.play('pop'); talk([{ [lang]: b.dataset.s }]);
        await flyTo(b, slot, { dur: 320, lift: 40, endScale: 1 }); if (!st.live()) return;
        slot.textContent = b.dataset.s; restart(slot, 'snap'); b.disabled = true; b.classList.add('used');
        built.push({ s: b.dataset.s, btn: b });
        if (built.length === w.s.length) check();
      });
      async function check() {
        busy = true;
        if (built.map(x => x.s).join('|') === w.s.join('|')) {
          el.querySelectorAll('.slot').forEach((s, i) => { s.style.animationDelay = i * 80 + 'ms'; restart(s, 'hop'); });
          SND.play('cheer'); st.lamb('happy'); burstAt(el.querySelector('.slots')); st.win(++wins);
          api.star(1, `⭐ ${w.w}!`); api.played(); api.bump('readers', 8, 'reader');
          await st.say(S_.win, [word, S_.win], `<br><b lang="${lang}">${esc(w.s.join(' + '))} = ${esc(w.w)}</b>`);
          if (st.live()) round();
        } else {
          SND.play('no'); st.lamb('think'); el.querySelectorAll('.slot').forEach(s => restart(s, 'wiggle'));
          await st.say(S_.wrong, [S_.wrong, word]);
          built.forEach(x => { x.btn.disabled = false; x.btn.classList.remove('used'); }); built = [];
          el.querySelectorAll('.slot').forEach(s => s.textContent = ''); busy = false;
        }
      }
    }
    round();
  },

  // ---------- 11. First Sounds: which picture starts with this letter? ----------
  letters(el, api) {
    const st = stage(el, 'selam', 's-grass'), S_ = SAY.letters, lang = FIRST[LANG] ? LANG : 'en', list = FIRST[lang];
    let wins = [0, 4, 6][(api.tier || 1) - 1], busy = false, last;
    const big = l => lang === 'am' ? l : `${l}<small>${l[0].toUpperCase() + l.slice(1)}</small>`;
    function round() {
      busy = false; st.lamb('think');
      const target = pickNew(list, last); last = target;
      const opts = shuffle([target, ...shuffle(list.filter(w => w.l !== target.l)).slice(0, wins < 4 ? 1 : 2)]);
      st.hud(wins < 4 ? 1 : 2);
      st.arena.innerHTML = `<div class="big-letter" lang="${lang}">${big(target.l)}</div>
        <div class="pics">${opts.map(o => `<button class="pic-b" data-w="${esc(o.w)}" aria-label="${esc(o.w)}">${pic(o.pic)}<span lang="${lang}" hidden>${esc(o.w)}</span></button>`).join('')}</div>
        <div class="row center">${canHear({ [lang]: target.l }) ? `<button class="listen" data-hear>${T(BTN.hear)}</button>` : ''}</div>`;
      const sound = { [lang]: target.l }, ask = [sound, S_.ask];
      st.say(S_.ask, ask, `<b lang="${lang}">${esc(target.l)}</b>`);
      const hb = el.querySelector('[data-hear]'); if (hb) hb.onclick = () => { hush(); talk(ask); };
      el.querySelectorAll('.pic-b').forEach(b => b.onclick = async () => {
        if (busy) return;
        if (b.dataset.w !== target.w) { restart(b, 'wiggle'); SND.play('no'); talk([{ [lang]: b.dataset.w }, S_.wrong, sound]); return; }
        busy = true; el.querySelectorAll('.pic-b span[hidden]').forEach(x => x.hidden = false); b.classList.add('right'); restart(b, 'hop'); SND.play('cheer'); st.lamb('happy'); burstAt(b); st.win(++wins);
        api.star(1, `⭐ ${target.l} · ${target.w}`); api.played(); api.bump('readers', 8, 'reader');
        await st.say(S_.win, [sound, { [lang]: target.w }, S_.win], `<b lang="${lang}">${esc(target.l)} · ${esc(target.w)}</b>`);
        if (st.live()) round();
      });
    }
    round();
  },

  // ---------- 12. Tens and Ones: make numbers with bundles of ten eucalyptus sticks and single sticks ----------
  firewood(el, api) {
    const st = stage(el, 'dad', 's-home'), S_ = SAY.firewood;
    let wins = [0, 3, 6][(api.tier || 1) - 1], busy = false;
    function round() {
      busy = false; st.lamb('think');
      const max = wins < 3 ? 29 : wins < 6 ? 59 : 99, n = rnd(11, max), nT = Math.floor(n / 10), nO = n % 10;
      let tens = 0, ones = 0;
      st.hud(max === 29 ? 1 : max === 59 ? 2 : 3);
      st.arena.innerHTML = `<div class="target-num">${n}</div>
        <div class="wood"><div class="wood-col"><b>${T(BTN.tens)}</b><div class="bundles" data-tens></div></div><div class="wood-col"><b>${T(BTN.ones)}</b><div class="sticks" data-ones></div></div></div>
        <div class="row center"><button class="btn alt" data-add10>${T(BTN.add10)}</button><button class="btn alt" data-add1>${T(BTN.add1)}</button><button class="btn alt" data-clear>${T(BTN.restart)}</button></div>
        <h3 class="center">${T(BTN.have)} <span data-have>0</span></h3>
        <div class="row center"><button class="btn big" data-done>${T(BTN.give)}</button></div>`;
      st.say(S_.need, undefined, `<b style="font-size:1.6em">${n}</b>`);
      const B = el.querySelector('[data-tens]'), Os = el.querySelector('[data-ones]');
      const upd = () => { el.querySelector('[data-have]').textContent = `${tens} × 10 + ${ones} = ${tens * 10 + ones}`; };
      el.querySelector('[data-add10]').onclick = () => { if (busy || tens >= 9) return; tens++; B.insertAdjacentHTML('beforeend', `<span class="bundle drop-in">${BUNDLE}</span>`); SND.play('tap'); upd(); };
      el.querySelector('[data-add1]').onclick = () => { if (busy || ones >= 9) return; ones++; Os.insertAdjacentHTML('beforeend', `<span class="stick drop-in">${STICK}</span>`); SND.play('tap'); upd(); };
      el.querySelector('[data-clear]').onclick = () => { if (busy) return; tens = ones = 0; B.innerHTML = Os.innerHTML = ''; upd(); SND.play('whoosh'); };
      el.querySelector('[data-done]').onclick = async () => {
        if (busy) return;
        const sum = `<b>${n} = ${nT} × 10 + ${nO}</b>`;
        if (tens === nT && ones === nO) {
          busy = true; SND.play('cheer'); st.lamb('happy'); burstAt(el.querySelector('.wood')); st.win(++wins);
          el.querySelectorAll('.bundle, .stick').forEach((x, i) => { x.style.animationDelay = i * 40 + 'ms'; restart(x, 'hop'); });
          api.star(1, `⭐ ${n} = ${nT} × 10 + ${nO}`); api.played(); api.bump('counters', 8, 'counter');
          await st.say(S_.win, undefined, '<br>' + sum);
          if (st.live()) round();
        } else {
          SND.play('no'); restart(el.querySelector('[data-done]'), 'wiggle');
          st.say(tens * 10 + ones < n ? S_.short : S_.over, undefined, '<br>' + sum);
        }
      };
      upd();
    }
    round();
  },

  // ---------- 13. The Herd Comes and Goes: add and take away ----------
  herd(el, api) {
    const st = stage(el, 'obsa', 's-dusk'), S_ = SAY.herd;
    let wins = [0, 3, 5][(api.tier || 1) - 1], busy = false;
    const COWS = COATS.map(c => c.c);
    async function round() {
      busy = true; st.lamb('think');
      const max = wins < 5 ? 10 : 20, add = Math.random() < .5;
      const a = add ? rnd(1, max - 2) : rnd(3, max), b = add ? rnd(1, Math.min(9, max - a)) : rnd(1, Math.min(9, a - 1)), ans = add ? a + b : a - b;
      st.hud(max === 10 ? 1 : 2);
      st.arena.innerHTML = `<div class="field">${FENCE}<div class="herd small-herd" data-h></div></div>
        <div class="sum-line" data-sum></div><div class="choices" data-c></div>`;
      const H = el.querySelector('[data-h]'), sumEl = el.querySelector('[data-sum]');
      for (let i = 0; i < a; i++) H.insertAdjacentHTML('beforeend', `<span class="hc drop-in">${cowImg(COWS[i % COWS.length])}</span>`);
      sumEl.innerHTML = `${a}`;
      st.say(S_.count, [S_.count, { word: 'n' + a }], `<b>${a}</b>`);
      await wait(2600); if (!st.live()) return;
      if (add) {
        st.say(S_.come, undefined, `<b>+ ${b}</b>`); sumEl.innerHTML = `${a} + ${b}`;
        for (let i = 0; i < b; i++) { if (!st.live()) return; H.insertAdjacentHTML('beforeend', `<span class="hc walk-in-h">${cowImg(COWS[(a + i) % COWS.length])}</span>`); SND.play('bell'); await wait(350); }
      } else {
        st.say(S_.go, undefined, `<b>− ${b}</b>`); sumEl.innerHTML = `${a} − ${b}`;
        const all = [...H.children];
        for (let i = 0; i < b; i++) { if (!st.live()) return; all[all.length - 1 - i].classList.add('walk-out-h'); SND.play('moo'); await wait(380); }
        await wait(500); all.slice(-b).forEach(c => c.remove());
      }
      if (!st.live()) return;
      sumEl.innerHTML = `${a} ${add ? '+' : '−'} ${b} = <b>?</b>`;
      st.say(S_.ask);
      const opts = shuffle([ans, ...shuffle([ans - 2, ans - 1, ans + 1, ans + 2].filter(v => v >= 0 && v <= 20)).slice(0, 2)]);
      const C = el.querySelector('[data-c]');
      C.innerHTML = opts.map(o => `<button class="pop" data-n="${o}">${o}</button>`).join('');
      busy = false;
      C.querySelectorAll('button').forEach(btn => btn.onclick = async () => {
        if (busy) return;
        if (+btn.dataset.n !== ans) { restart(btn, 'wiggle'); SND.play('no'); st.say(S_.again); return; }
        busy = true; sumEl.innerHTML = `${a} ${add ? '+' : '−'} ${b} = <b>${ans}</b>`;
        SND.play('cheer'); st.lamb('happy'); burstAt(btn); st.win(++wins);
        api.star(1, `⭐ ${a} ${add ? '+' : '−'} ${b} = ${ans}`); api.played(); api.bump('counters', 8, 'counter');
        await st.say(S_.win, [{ word: 'n' + ans }, S_.win], numShow(ans));
        if (st.live()) round();
      });
    }
    round();
  },
};

// ---------- Art for the Mama games (same outlined explainer style) ----------
const p3d = (src, alt = '') => `<img class="p3d" src="assets/${src}.webp" alt="${alt}" decoding="async" draggable="false">`;
// 3D renders (tools/props3d.js): harvest items, baskets, drums.
const HARVEST = { bean: { t: L('beans', 'ባቄላ', 'baaqelaa'), svg: p3d('hv-bean') }, maize: { t: L('maize', 'በቆሎ', 'boqqolloo'), svg: p3d('hv-maize') }, stone: { t: L('stones', 'ድንጋዮች', 'dhagaa'), svg: p3d('hv-stone') } };
const basketSVG = k => p3d('basket-' + k, '');
const drumSVG = k => p3d('drum-' + k, '');

// ---------- Words and pictures for the literacy games, one list per script ----------
// am: fidel syllables (ቤ+ት = ቤት). Gemination is not written, so audio carries it.
// om: Qubee letters. Digraphs (ch dh ny ph sh) are one tile; long vowels (aa ee ii oo uu) are one tile;
//     a doubled consonant is two tiles; the glottal stop ' is its own tile.
// en: simple English words, one letter per tile.
const BUILD = {
  am: [
    { w: 'ቤት', s: ['ቤ', 'ት'], pic: 'hut' }, { w: 'በግ', s: ['በ', 'ግ'], pic: 'lamb' }, { w: 'ላም', s: ['ላ', 'ም'], pic: 'cow' },
    { w: 'ውሃ', s: ['ው', 'ሃ'], pic: 'water' }, { w: 'ዛፍ', s: ['ዛ', 'ፍ'], pic: 'tree' }, { w: 'እሳት', s: ['እ', 'ሳ', 'ት'], pic: 'fire' },
    { w: 'ፀሐይ', s: ['ፀ', 'ሐ', 'ይ'], pic: 'sun' }, { w: 'ፍየል', s: ['ፍ', 'የ', 'ል'], pic: 'goat' }, { w: 'በቆሎ', s: ['በ', 'ቆ', 'ሎ'], pic: 'maize' },
    { w: 'ከበሮ', s: ['ከ', 'በ', 'ሮ'], pic: 'drum' }, { w: 'እናት', s: ['እ', 'ና', 'ት'], pic: 'mama' }, { w: 'አባት', s: ['አ', 'ባ', 'ት'], pic: 'baba' },
    { w: 'ኩባያ', s: ['ኩ', 'ባ', 'ያ'], pic: 'cup' },
  ],
  om: [
    { w: 'mana', s: ['m', 'a', 'n', 'a'], pic: 'hut' }, { w: 'aduu', s: ['a', 'd', 'uu'], pic: 'sun' }, { w: 'muka', s: ['m', 'u', 'k', 'a'], pic: 'tree' },
    { w: "sa'a", s: ['s', 'a', "'", 'a'], pic: 'cow' }, { w: 'hoolaa', s: ['h', 'oo', 'l', 'aa'], pic: 'lamb' }, { w: "re'ee", s: ['r', 'e', "'", 'ee'], pic: 'goat' },
    { w: 'haadha', s: ['h', 'aa', 'dh', 'a'], pic: 'mama' }, { w: 'abbaa', s: ['a', 'b', 'b', 'aa'], pic: 'baba' }, { w: 'dhagaa', s: ['dh', 'a', 'g', 'aa'], pic: 'stone' },
    { w: 'bishaan', s: ['b', 'i', 'sh', 'aa', 'n'], pic: 'water' }, { w: 'dibbee', s: ['d', 'i', 'b', 'b', 'ee'], pic: 'drum' }, { w: 'ibidda', s: ['i', 'b', 'i', 'd', 'd', 'a'], pic: 'fire' },
  ],
  en: [
    { w: 'cow', s: ['c', 'o', 'w'], pic: 'cow' }, { w: 'sun', s: ['s', 'u', 'n'], pic: 'sun' }, { w: 'cup', s: ['c', 'u', 'p'], pic: 'cup' },
    { w: 'hut', s: ['h', 'u', 't'], pic: 'hut' }, { w: 'goat', s: ['g', 'o', 'a', 't'], pic: 'goat' }, { w: 'tree', s: ['t', 'r', 'e', 'e'], pic: 'tree' },
    { w: 'drum', s: ['d', 'r', 'u', 'm'], pic: 'drum' }, { w: 'fire', s: ['f', 'i', 'r', 'e'], pic: 'fire' }, { w: 'lamb', s: ['l', 'a', 'm', 'b'], pic: 'lamb' },
  ],
};
const EXTRA_TILES = { am: ['ለ', 'መ', 'ሰ', 'ነ', 'ገ', 'ሞ', 'ሉ', 'ዳ'], om: ['t', 'l', 'k', 'ch', 'ny', 'ph', 'o', 'ii', 'r', 'x'], en: ['a', 'b', 'e', 'k', 'm', 's', 'p', 'i'] };
// First sounds. am: the first-order letter of the word's first syllable row (ላም starts in the ለ row).
// om: the first Qubee letter, digraphs included. en: the first letter.
const FIRST = {
  am: [
    { w: 'ላም', l: 'ለ', pic: 'cow' }, { w: 'በግ', l: 'በ', pic: 'lamb' }, { w: 'ዛፍ', l: 'ዘ', pic: 'tree' }, { w: 'ፍየል', l: 'ፈ', pic: 'goat' },
    { w: 'ከበሮ', l: 'ከ', pic: 'drum' }, { w: 'ውሃ', l: 'ወ', pic: 'water' }, { w: 'ፀሐይ', l: 'ፀ', pic: 'sun' }, { w: 'እሳት', l: 'አ', pic: 'fire' },
    { w: 'ድንጋይ', l: 'ደ', pic: 'stone' }, { w: 'ቤት', l: 'በ', pic: 'hut' },
  ],
  om: [
    { w: 'mana', l: 'm', pic: 'hut' }, { w: 'bishaan', l: 'b', pic: 'water' }, { w: "sa'a", l: 's', pic: 'cow' }, { w: 'hoolaa', l: 'h', pic: 'lamb' },
    { w: "re'ee", l: 'r', pic: 'goat' }, { w: 'aduu', l: 'a', pic: 'sun' }, { w: 'dibbee', l: 'd', pic: 'drum' }, { w: 'ibidda', l: 'i', pic: 'fire' },
    { w: 'dhagaa', l: 'dh', pic: 'stone' }, { w: 'muka', l: 'm', pic: 'tree' },
  ],
  en: [
    { w: 'cow', l: 'c', pic: 'cow' }, { w: 'goat', l: 'g', pic: 'goat' }, { w: 'hut', l: 'h', pic: 'hut' }, { w: 'tree', l: 't', pic: 'tree' },
    { w: 'drum', l: 'd', pic: 'drum' }, { w: 'maize', l: 'm', pic: 'maize' }, { w: 'sun', l: 's', pic: 'sun' }, { w: 'water', l: 'w', pic: 'water' },
    { w: 'fire', l: 'f', pic: 'fire' }, { w: 'lamb', l: 'l', pic: 'lamb' }, { w: 'cup', l: 'c', pic: 'cup' }, { w: 'stone', l: 's', pic: 'stone' },
  ],
};
const box = (vb, inner) => `<svg viewBox="${vb}" aria-hidden="true">${inner}</svg>`;
// Word pictures: 3D renders, plus the 3D cow, Tibo and the cast portraits.
const PIC3D = { goat: 'pic-goat', hut: 'pic-hut', tree: 'pic-tree', drum: 'drum-L', maize: 'hv-maize', sun: 'pic-sun', water: 'pic-water', fire: 'pic-fire', cup: 'pic-cup', stone: 'hv-stone' };
function pic(name) {
  if (name === 'cow') return cowImg('#8d5524');
  if (name === 'lamb') return lambSVG();
  if (name === 'mama') return AV('mama', '', '#ffe9d6');
  if (name === 'baba') return AV('man', '', '#e3f2fd');
  return PIC3D[name] ? p3d(PIC3D[name], '') : '';
}
const STICK = p3d('stick');
const BUNDLE = p3d('bundle');

// ---------- Lines for the voice studio ----------
// A flat array of every { en, am, om } line the games say, with each game's own list on it as a
// property (GAME_LINES.copy ...), because the voice studio view groups lines by game.
// Script words are { am: 'ቤት' } style lines, so each only shows in its own language.
const GAME_LINES = (() => {
  const words = lists => Object.entries(lists).flatMap(([k, l]) => [...new Set(l.map(x => x.w))].map(w => ({ [k]: w })));
  const by = Object.fromEntries(GAMES.map(g => [g.id, Object.values(SAY[g.id] || {})]));
  by.copy.push(...COUNTERS.map(c => c.t), STICK_PIECE.t); by.beads.push(...COUNTERS.map(c => c.t));
  by.colour.push(...COUNTERS.map(c => c.word === 'green' ? LEAF : c.t));
  // Letter and tile sounds, so a grown-up can record each one.
  const sounds = lists => Object.entries(lists).flatMap(([k, l]) => [...new Set(l)].map(x => ({ [k]: x })));
  by.letters.push(...sounds(Object.fromEntries(Object.entries(FIRST).map(([k, l]) => [k, l.map(x => x.l)]))));
  by.silabi.push(...sounds(Object.fromEntries(Object.entries(BUILD).map(([k, l]) => [k, [...l.flatMap(x => x.s), ...EXTRA_TILES[k]]]))));
  by.cattle.push(...COATS.map(c => c.t)); by.market.push(...[...ITEMS1, ...ITEMS2].map(i => i.t));
  by.harvest.push(...Object.values(HARVEST).map(h => h.t));
  by.silabi.push(...words(BUILD)); by.letters.push(...words(FIRST));
  return Object.assign([...new Set(Object.values(by).flat())], by);
})();
if (typeof window !== 'undefined') window.GAME_LINES = GAME_LINES;
