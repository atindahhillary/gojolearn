// Three languages, side by side and equal: Afaan Oromoo (om), Amharic (am) and English (en).
// Listed in alphabetical order of their English names, so no language is placed first by choice.
// Any piece of content is either a plain string (the same in every language: names, numbers)
// or an object { en, am, om }. T() picks the reader's language and falls back to English.
// Every Amharic and Afaan Oromoo line still needs a native-speaker check before use with
// children: open tools/strings.html to see them all next to the English.

const LANGS = [
  { k: 'om', name: 'Afaan Oromoo', short: 'Oromoo' },
  { k: 'am', name: 'አማርኛ', short: 'አማ' },
  { k: 'en', name: 'English', short: 'Eng' },
];
let LANG = (() => { try { return JSON.parse(localStorage.getItem('gojo') || '{}').lang || null; } catch { return null; } })();
const T = x => x == null ? '' : typeof x === 'object' && !Array.isArray(x) ? (x[LANG || 'en'] ?? x.en ?? '') : x;
const tr = k => UI[k] ? T(UI[k]) : k;
// Fill {n}-style holes: tf('winsLeft', { n: 3 }).
const tf = (k, v = {}) => tr(k).replace(/\{(\w+)\}/g, (_, n) => v[n] ?? '');

// Words the whole app shares. Content words live with their content (data.js, games.js, art.js, labs.js).
const UI = {
  appName: { en: 'Gojo Mana Play', am: 'ጎጆ ማና ጨዋታ', om: 'Taphoo Gojoo Manaa' },
  appTag: { en: 'Learning through play for Ethiopian families', am: 'ለኢትዮጵያ ቤተሰቦች በጨዋታ መማር', om: 'Taphaan barachuu maatii Itoophiyaaf' },
  home: { en: 'Home', am: 'መነሻ', om: 'Mana' },
  games: { en: 'Games', am: 'ጨዋታዎች', om: 'Taphoota' },
  stories: { en: 'Stories', am: 'ተረቶች', om: 'Durdurii' },
  activities: { en: 'Kit Play', am: 'የጎጆ ኪት ጨዋታ', om: 'Taphoo Meeshaa Gojoo' },
  labs: { en: 'Labs', am: 'ሙከራዎች', om: 'Yaaliiwwan' },
  mothers: { en: 'Mama', am: 'እማማ', om: 'Haadha' },
  training: { en: 'Training', am: 'ስልጠና', om: 'Leenjii' },
  guide: { en: 'My Guide', am: 'የእኔ መመሪያ', om: 'Qajeelfama Koo' },
  progress: { en: 'Progress', am: 'እድገት', om: 'Guddina' },
  install: { en: 'Install app', am: 'መተግበሪያውን ጫን', om: 'Appii buufadhu' },
  play: { en: 'Play', am: 'እንጫወት', om: 'Taphadhu' },
  listen: { en: 'Listen', am: 'አዳምጡ', om: 'Dhaggeeffadhu' },
  language: { en: 'Language', am: 'ቋንቋ', om: 'Afaan' },
  soundOn: { en: 'Sound on', am: 'ድምፅ በርቷል', om: 'Sagaleen banameera' },
  soundOff: { en: 'Sound off', am: 'ድምፅ ጠፍቷል', om: 'Sagaleen cufameera' },
  level: { en: 'Level', am: 'ደረጃ', om: 'Sadarkaa' },
  beginner: { en: 'Beginner', am: 'ጀማሪ', om: 'Jalqabaa' },
  intermediate: { en: 'Intermediate', am: 'መካከለኛ', om: 'Giddu-galeessa' },
  advanced: { en: 'Advanced', am: 'የላቀ', om: "Ol'aanaa" },
  wellDone: { en: 'Well done!', am: 'ጎበዝ!', om: "Baay'ee gaarii!" },
  tryAgain: { en: "Let's try again", am: 'እንደገና እንሞክር', om: 'Ammas haa yaallu' },
  allGames: { en: '← All games', am: '← ሁሉም ጨዋታዎች', om: '← Taphoota hunda' },
  allStories: { en: '← All stories', am: '← ሁሉም ተረቶች', om: '← Durdurii hunda' },
  allLabs: { en: '← All labs', am: '← ሁሉም ሙከራዎች', om: '← Yaaliiwwan hunda' },
  notFound: { en: 'Page not found', am: 'ገጹ አልተገኘም', om: "Fuulli hin argamne" },
  goHome: { en: 'Go home', am: 'ወደ መነሻ', om: 'Gara manaatti' },
  textOnly: { en: 'Amharic and Afaan Oromoo are shown as text for now. English is read aloud.', am: 'አማርኛ ለጊዜው በጽሑፍ ብቻ ይታያል። እንግሊዝኛ በድምፅ ይነበባል።', om: "Afaan Oromoo yeroof barreeffamaan qofa mul'ata. Ingiliffi sagaleedhaan dubbifama." },
  chooseLang: { en: 'Choose your language', am: 'ቋንቋዎን ይምረጡ', om: 'Afaan kee filadhu' },
  // Blended play: screen budget, move breaks and hands-on missions
  screenLeft: { en: 'Screen minutes left today', am: 'ዛሬ የቀሩ የስክሪን ደቂቃዎች', om: "Daqiiqaa iskiriinii har'a hafan" },
  minsLeft: { en: '{n} min left', am: '{n} ደቂቃ ቀርቷል', om: 'Daqiiqaa {n} hafe' },
  moveTitle: { en: 'Time to move!', am: 'እንንቀሳቀስ!', om: 'Haa sochoonnu!' },
  moveDone: { en: 'Done! Back to play', am: 'ጨረስን! ወደ ጨዋታ', om: 'Xumurre! Gara taphaatti' },
  breakTitle: { en: 'Screen time is over for today', am: 'የዛሬው የስክሪን ጊዜ አልቋል', om: "Yeroon iskiriinii har'aa xumurameera" },
  breakText: { en: 'Well played! Now put the phone down and play for real. Pick a mission to do with your family or friends.', am: 'ጎበዝ! አሁን ስልኩን አስቀምጠን በእውነት እንጫወት። ከቤተሰብ ወይም ከጓደኞች ጋር የምንሰራው ተልዕኮ እንምረጥ።', om: "Baay'ee gaarii! Amma bilbila kaa'iitii dhugumaan taphadhu. Ergama maatii ykn hiriyoota waliin hojjattu tokko filadhu." },
  allMissions: { en: 'All missions', am: 'ሁሉም ተልዕኮዎች', om: 'Ergamoota hunda' },
  holdMore: { en: 'Grown-up: hold for 5 more minutes', am: 'ለአዋቂ: ለ5 ተጨማሪ ደቂቃ ተጭነው ይያዙ', om: "Ga'eessaaf: daqiiqaa 5 dabalataaf qabadhaa" },
  moreAdded: { en: '5 more minutes added for today', am: 'ለዛሬ 5 ተጨማሪ ደቂቃ ተጨምሯል', om: "Har'aaf daqiiqaan 5 dabalameera" },
  nowForReal: { en: 'Now do it for real!', am: 'አሁን በእውነት እንሥራው!', om: 'Amma dhugumaan haa hojjannu!' },
  nowForRealText: { en: 'You played it on the phone. Now try it at home or in the village, then come back and tap "We did it".', am: 'በስልክ ተጫወትን። አሁን በቤት ወይም በመንደር እንሞክረው፣ ከዚያ ተመልሰን "ሠራነው" የሚለውን እንንካ።', om: "Bilbilaan taphatte. Amma mana ykn ganda keessatti yaali, achii deebi'iitii \"Hojjenneerra\" tuqi." },
  later: { en: 'Later', am: 'በኋላ', om: 'Booda' },
  missionDone: { en: 'Mission done for real!', am: 'ተልዕኮው በእውነት ተሠራ!', om: 'Ergamni dhugumaan raawwatame!' },
  weDidIt: { en: 'We did it!', am: 'ሠራነው!', om: 'Hojjenneerra!' },
  missions: { en: 'Missions', am: 'ተልዕኮዎች', om: 'Ergamoota' },
};

// The language switch: three equal buttons. Used on the welcome page and in the side bar.
const langBar = (cls = '') => `<div class="langbar ${cls}" role="group" aria-label="Language / ቋንቋ / Afaan">${LANGS.map(l =>
  `<button class="lang-b" data-lang-pick="${l.k}" lang="${l.k}" aria-pressed="${LANG === l.k}">${l.name}</button>`).join('')}</div>`;
function setLang(k) {
  if (!LANGS.some(l => l.k === k)) return;
  LANG = k; document.documentElement.lang = k;
  if (typeof S !== 'undefined') { S.lang = k; save(); }
  if (typeof stopSpeech === 'function') stopSpeech();
  applyChrome();
  if (typeof render === 'function') render();
}
// The parts of index.html outside the page view: menu labels, buttons, footer.
function applyChrome() {
  document.documentElement.lang = LANG || 'en';
  document.querySelectorAll('[data-ui]').forEach(el => { el.textContent = tr(el.dataset.ui); });
  document.querySelectorAll('[data-lang-pick]').forEach(b => b.setAttribute('aria-pressed', b.dataset.langPick === LANG));
  document.title = `${tr('appName')} | ${tr('appTag')}`;
}
document.addEventListener('click', e => { const b = e.target.closest('[data-lang-pick]'); if (b) setLang(b.dataset.langPick); });
