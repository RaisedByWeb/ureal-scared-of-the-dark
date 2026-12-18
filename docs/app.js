const project = 'RaisedByWeb/ureal-scared-of-the-dark';
const projectUrl = 'https://github.com/' + project;
let currentMood = 'family';
let workStatus = 'loading';
let tasks = [];
const workstream = document.querySelector('#workstream');
const moods = {
  family: [7, 'Fight', '6843430286', '1abPXWJ3vxjpblnjD7mFmu', 'Uriel wrote this for his mother. Listen for the moment a whole room could sing a line that began with one person.'],
  motion: [8, 'Accelerate', '6843430287', '6Ti46siD5lMQ9CWEW9jGKZ', 'Follow the title as it returns. Its syllables give you a rhythm to move to before the phrase is over.'],
  after: [9, 'Scared of the Dark', '6843430288', '0J1e6YK6FFqUARXdtH07ao', 'Start at the very end. Listen for the repeated syllables, then play Accelerate to hear what led into the album’s closing song.'],
  company: [1, 'Same Ol’ Strangers', '6843430279', '6x5K4iirP57iN9S50HGCGs', 'The album opens with a voice circling loneliness over a dance beat. Listen for the phrase you find yourself wanting to sing back.']
};
function renderGuide() {
  if (!document.querySelector('#pick-name')) return;
  const [position, song, apple, spotify, line] = moods[currentMood];
  document.querySelector('#pick-number').textContent = 'Track ' + String(position).padStart(2, '0');
  document.querySelector('#pick-name').textContent = song;
  document.querySelector('#pick-line').textContent = line;
  document.querySelector('#pick-link').href = 'https://music.apple.com/us/album/scared-of-the-dark/6843430278?i=' + apple;
  document.querySelector('#pick-spotify').href = 'https://open.spotify.com/track/' + spotify;
  for (const button of document.querySelectorAll('[data-mood]')) {
    button.setAttribute('aria-pressed', String(currentMood === button.dataset.mood));
  }
}
function renderBoard() {
  if (!workstream) return;
  const list = document.querySelector('#tasks');
  const status = document.querySelector('#task-status');
  list.replaceChildren();
  if (workStatus === 'loading') {
    status.textContent = 'Loading tasks from GitHub…'; return;
  }
  if (workStatus === 'error') {
    status.textContent = 'GitHub’s live list is unavailable. Use “All issues” above to view the board directly.';
    return;
  }
  const selected = workstream.value;
  const labels = [...new Set(tasks.flatMap(issue => issue.labels.map(label => label.name)))].sort();
  workstream.replaceChildren(new Option('All workstreams', ''));
  for (const label of labels) workstream.add(new Option(label, label));
  if (labels.includes(selected)) workstream.value = selected;
  const matches = tasks.filter(issue => !workstream.value || issue.labels.some(label => label.name === workstream.value));
  status.textContent = matches.length
    ? 'Open tasks shown' + ' · ' + matches.length
    : 'No open tasks here yet. Join the crew to propose one.';
  for (const issue of matches) {
    const item = document.createElement('li');
    const anchor = document.createElement('a');
    anchor.href = projectUrl + '/issues/' + issue.number;
    const number = document.createElement('span');
    number.className = 'seq'; number.textContent = '#' + issue.number;
    const title = document.createElement('strong'); title.textContent = issue.title; title.dir = 'auto';
    const tags = document.createElement('span');
    tags.className = 'tags'; tags.textContent = issue.labels.map(label => label.name).join(' · ');
    anchor.append(number, title, tags); item.append(anchor); list.append(item);
  }
}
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
renderGuide();
renderBoard();
if (workstream) {
  workstream.addEventListener('change', renderBoard);
  loadIssues();
}
