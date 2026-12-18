const project = 'RaisedByWeb/ureal-scared-of-the-dark';
const projectUrl = 'https://github.com/' + project;
const languageButton = document.querySelector('.language');
let language = new URLSearchParams(location.search).get('lang');
if (!['en', 'he'].includes(language)) {
  try { language = localStorage.getItem('ureal-language'); } catch {}
}
language = language === 'he' ? 'he' : 'en';
let currentMood = 'family';
let workStatus = 'loading';
let tasks = [];
const workstream = document.querySelector('#workstream');
const moods = {
  family: [7, 'Fight', '6843430286', '1abPXWJ3vxjpblnjD7mFmu', 'Uriel wrote this for his mother. Listen for the moment a whole room could sing a line that began with one person.', 'אוריאל כתב את השיר לאמו. הקשיבו לרגע שבו משפט שנכתב לאדם אחד מזמין חדר שלם להצטרף לשירה.'],
  motion: [8, 'Accelerate', '6843430287', '6Ti46siD5lMQ9CWEW9jGKZ', 'Follow the title as it returns. Its syllables give you a rhythm to move to before the phrase is over.', 'עקבו אחרי המילה Accelerate כשהיא חוזרת. ההברות כבר נותנות לגוף קצב לפני שהמשפט נגמר.'],
  after: [9, 'Scared of the Dark', '6843430288', '0J1e6YK6FFqUARXdtH07ao', 'Start at the very end. Listen for the repeated syllables, then play Accelerate to hear what led into the album’s closing song.', 'התחילו דווקא בסוף. שימו לב להברות החוזרות, ואז חזרו ל־Accelerate כדי לשמוע מה הוביל לשיר הסיום.'],
  company: [1, 'Same Ol’ Strangers', '6843430279', '6x5K4iirP57iN9S50HGCGs', 'The album opens with a voice circling loneliness over a dance beat. Listen for the phrase you find yourself wanting to sing back.', 'האלבום נפתח בקול ששר על בדידות מעל מקצב ריקודים. נסו לזהות את המשפט שמתחשק לכם לשיר בחזרה.']
};
const translated = Array.from(document.querySelectorAll('[data-he]'), element => ({
  element, english: element.textContent, hebrew: element.dataset.he
}));
const links = Array.from(document.querySelectorAll('[data-href-he]'), element => ({
  element, english: element.href, hebrew: element.dataset.hrefHe
}));
const text = (en, he) => language === 'he' ? he : en;
function renderGuide() {
  if (!document.querySelector('#pick-name')) return;
  const [position, song, apple, spotify, english, hebrew] = moods[currentMood];
  document.querySelector('#pick-number').textContent = text('Track ', 'רצועה ') + String(position).padStart(2, '0');
  document.querySelector('#pick-name').textContent = song;
  document.querySelector('#pick-line').textContent = text(english, hebrew);
  document.querySelector('#pick-link').href = 'https://music.apple.com/us/album/scared-of-the-dark/6843430278?i=' + apple;
  document.querySelector('#pick-spotify').href = 'https://open.spotify.com/track/' + spotify;
  for (const button of document.querySelectorAll('[data-mood]')) {
    button.setAttribute('aria-pressed', String(currentMood === button.dataset.mood));
  }
}
const labelNames = {
  content: 'תוכן', outreach: 'קשרי חוץ', social: 'רשתות חברתיות', measurement: 'מדידה',
  'ai-crew': 'צוות AI', design: 'עיצוב', 'good first issue': 'משימה ראשונה', 'help wanted': 'דרושה עזרה'
};
function showLabel(label) { return text(label, labelNames[label] || label); }
function renderBoard() {
  if (!workstream) return;
  const list = document.querySelector('#tasks');
  const status = document.querySelector('#task-status');
  list.replaceChildren();
  if (workStatus === 'loading') {
    status.textContent = text('Loading tasks from GitHub…', 'טוען משימות מ־GitHub…'); return;
  }
  if (workStatus === 'error') {
    status.textContent = text('GitHub’s live list is unavailable. Use “All issues” above to view the board directly.', 'לא הצלחתי לטעון את המשימות מ־GitHub. אפשר לעבור ללוח דרך הקישור ״כל המשימות״.');
    return;
  }
  const selected = workstream.value;
  const labels = [...new Set(tasks.flatMap(issue => issue.labels.map(label => label.name)))].sort();
  workstream.replaceChildren(new Option(text('All workstreams', 'כל התחומים'), ''));
  for (const label of labels) workstream.add(new Option(showLabel(label), label));
  if (labels.includes(selected)) workstream.value = selected;
  const matches = tasks.filter(issue => !workstream.value || issue.labels.some(label => label.name === workstream.value));
  status.textContent = matches.length
    ? text('Open tasks shown', 'משימות פתוחות שמוצגות') + ' · ' + matches.length
    : text('No open tasks here yet. Join the crew to propose one.', 'עדיין אין כאן משימות פתוחות. אפשר להציע משימה בעמוד ההצטרפות.');
  for (const issue of matches) {
    const item = document.createElement('li');
    const anchor = document.createElement('a');
    anchor.href = projectUrl + '/issues/' + issue.number;
    const number = document.createElement('span');
    number.className = 'seq'; number.textContent = '#' + issue.number;
    const title = document.createElement('strong'); title.textContent = issue.title; title.dir = 'auto';
    const tags = document.createElement('span');
    tags.className = 'tags'; tags.textContent = issue.labels.map(label => showLabel(label.name)).join(' · ');
    anchor.append(number, title, tags); item.append(anchor); list.append(item);
  }
}
function applyLanguage() {
  document.documentElement.lang = language;
  document.documentElement.dir = text('ltr', 'rtl');
  languageButton.textContent = text('עברית', 'English');
  languageButton.setAttribute('aria-label', text('הצג בעברית', 'Show in English'));
  for (const {element, english, hebrew} of translated) element.textContent = text(english, hebrew);
  for (const {element, english, hebrew} of links) element.href = text(english, hebrew);
  const artwork = document.querySelector('[data-alt-he]');
  if (artwork) artwork.alt = text('Scared of the Dark album cover', artwork.dataset.altHe);
  renderGuide();
  renderBoard();
}
languageButton.addEventListener('click', () => {
  language = text('he', 'en');
  try { localStorage.setItem('ureal-language', language); } catch {}
  const url = new URL(location.href);
  url.searchParams.set('lang', language);
  history.replaceState(null, '', url);
  applyLanguage();
});
for (const button of document.querySelectorAll('[data-mood]')) {
  button.addEventListener('click', () => { currentMood = button.dataset.mood; renderGuide(); });
}
async function loadIssues() {
  try {
    const collected = [];
    for (let page = 1; ; page++) {
      const url = 'https://api.github.com/repos/' + project + '/issues?state=open&per_page=100&page=' + page;
      const response = await fetch(url, {signal: AbortSignal.timeout(10000)});
      if (!response.ok) throw new Error('GitHub unavailable');
      const batch = await response.json();
      collected.push(...batch.filter(item => !item.pull_request && item.number !== 1));
      if (batch.length < 100) break;
    }
    tasks = collected;
    workStatus = 'ready';
  } catch { workStatus = 'error'; }
  renderBoard();
}
applyLanguage();
if (workstream) {
  workstream.addEventListener('change', renderBoard);
  loadIssues();
}
