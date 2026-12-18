const tracks = ['Same Ol’ Strangers', 'Imaginary Lover', 'Resurrected', 'Open Up', 'Crazy for You', 'Drama Queen', 'Fight', 'Accelerate', 'Scared of the Dark'];
const get = id => document.getElementById(id);
const canvas = get('poster'), track = get('track'), size = get('size'), save = get('save');
const ctx = canvas.getContext('2d'), avatar = new Image();
let hebrew = false;
let artworkFailed = false;
function showArtworkError() {
  get('status').textContent = hebrew
    ? 'הטעינה של תמונת האמן נכשלה. רעננו את העמוד ונסו שוב.'
    : 'The artist artwork could not load. Refresh the page to try again.';
}
for (const title of tracks) track.add(new Option(title, title));
track.value = tracks[8];
function setLanguage() {
  document.documentElement.lang = hebrew ? 'he' : 'en';
  document.body.dir = hebrew ? 'rtl' : 'ltr';
  get('lang').textContent = hebrew ? 'English' : 'עברית';
  get('lang').lang = hebrew ? 'en' : 'he';
  get('heading').textContent = hebrew ? 'כרטיס שיתוף לשיר' : 'Social card studio';
  get('intro').textContent = hebrew ? 'בחרו שיר מתוך Scared of the Dark והורידו תמונה לפוסט או לסטורי.' : 'Make a post or story for your favourite track from Scared of the Dark.';
  get('track-label').textContent = hebrew ? 'שיר' : 'Track';
  get('size-label').textContent = hebrew ? 'פורמט' : 'Format';
  size.options[0].textContent = hebrew ? 'ריבוע · 1080 × 1080' : 'Square · 1080 × 1080';
  size.options[1].textContent = hebrew ? 'סטורי · 1080 × 1920' : 'Story · 1080 × 1920';
  save.textContent = hebrew ? 'הורדת PNG' : 'Download PNG';
  canvas.setAttribute('aria-label', hebrew ? 'תצוגה מקדימה של כרטיס השיתוף' : 'Preview of your Ureal social card');
  get('status').textContent = '';
  if (artworkFailed) showArtworkError();
}
function draw() {
  const w = canvas.width, h = canvas.height = Number(size.value);
  ctx.direction = 'ltr';
  ctx.textAlign = 'left';
  const extent = Math.min(h,w * 1.37);
  ctx.fillStyle = '#11100e'; ctx.fillRect(0,0,w,h);
  if (avatar.naturalWidth) {
    const scale = Math.max(w/avatar.width,extent/avatar.height);
    const drawWidth = scale*avatar.width, drawHeight = scale*avatar.height;
    ctx.save(); ctx.beginPath(); ctx.rect(0,0,w,extent); ctx.clip();
    ctx.drawImage(avatar,(w-drawWidth)/2,(extent-drawHeight)*.3,drawWidth,drawHeight); ctx.restore();
  }
  const gradient = ctx.createLinearGradient(0,extent*.42,0,extent);
  gradient.addColorStop(0,'rgba(17,16,14,0)'); gradient.addColorStop(1,'#11100e');
  ctx.fillStyle=gradient;ctx.fillRect(0,extent*.42,w,extent*.58+1);
  ctx.fillStyle='#f6c67e';ctx.font='700 45px system-ui';ctx.fillText('UREAL',64,102);
  ctx.fillStyle='#fff5e4';let font=110;
  do { ctx.font=font+'px Georgia'; font--; } while(ctx.measureText(track.value).width>w-130 && font>38);
  ctx.fillText(track.value,64,h-190);ctx.fillStyle='#edc691';ctx.fillRect(64,h-141,w-128,2);
  ctx.font='34px system-ui';ctx.fillText('SCARED OF THE DARK',64,h-74);
  ctx.textAlign='right';ctx.fillText(String(track.selectedIndex+1).padStart(2,'0')+' / 09',w-64,h-74);ctx.textAlign='left';
  save.disabled = !avatar.complete || !avatar.naturalWidth;
}
function download(){
  canvas.toBlob(blob=>{
    if(!blob){get('status').textContent=hebrew?'הייצוא נכשל. נסו שוב.':'Export failed. Please try again.';return;}
    const url=URL.createObjectURL(blob), a=document.createElement('a');
    a.href=url;a.download='ureal-'+track.value.toLowerCase().replace(/[^a-z0-9]+/g,'-')+'-'+size.value+'.png';a.click();
    setTimeout(()=>URL.revokeObjectURL(url),5000);
    get('status').textContent=hebrew?'הכרטיס מוכן להורדה.':'Your card is ready to download.';
  },'image/png');
}
avatar.onload = draw;
avatar.onerror = () => {
  artworkFailed = true;
  draw();
  showArtworkError();
};
avatar.src = '../assets/ureal-avatar.webp';
track.onchange=draw;size.onchange=draw;save.onclick=download;get('lang').onclick=()=>{hebrew=!hebrew;setLanguage();};
setLanguage();draw();
