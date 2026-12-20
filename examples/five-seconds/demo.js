const passage = document.querySelector('#passage');
const rows = document.querySelector('#windows');
const status = document.querySelector('#status');
const source = document.querySelector('#source');
const archive = 'https://raisedbyweb.github.io/ureal-scared-of-the-dark/ai/tracks/apple-6843430288/';

async function showPassage() {
  const start = Number(passage.value);
  const url = archive + String(start).padStart(6, '0') + '.json';
  source.href = url;
  rows.replaceChildren();
  status.textContent = 'Loading measurements…';
  try {
    const response = await fetch(url);
    if (!response.ok) throw new Error('Archive unavailable');
    const chunk = await response.json();
    if (Number(passage.value) !== start) return;
    const frames = chunk.events.filter(event =>
      event.kind === 'window' && event.start_ms >= start && event.start_ms < chunk.end_ms &&
      Number.isFinite(event.metrics?.low_share_pct)
    ).sort((a, b) => a.start_ms - b.start_ms);
    for (const frame of frames) {
      const row = rows.insertRow();
      row.insertCell().textContent = (frame.start_ms / 1000).toFixed(1) + ' s';
      const cell = row.insertCell();
      const meter = document.createElement('meter');
      meter.max = 100;
      meter.value = frame.metrics.low_share_pct;
      meter.setAttribute('aria-hidden', 'true');
      cell.append(meter, meter.value.toFixed(1) + '%');
    }
    status.textContent = frames.length ? 'Each row measures half a second of the released stereo mix.' : 'This passage contains no energy measurements.';
  } catch {
    if (Number(passage.value) === start) status.textContent = 'Could not load this passage. Open the source JSON below or choose another passage.';
  }
}
passage.addEventListener('change', showPassage);
showPassage();
