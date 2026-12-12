const $ = (s) => document.querySelector(s);
const $$ = (s) => document.querySelectorAll(s);
const PRESETS = [1, 1.25, 1.5, 1.75, 2, 2.5, 3];
let cfg = { ...YTFX_DEFAULTS };

const msg = (key, value) => chrome.i18n.getMessage(key, value);
document.documentElement.lang = msg('uiLanguage');
$$('[data-i18n]').forEach((el) => { el.textContent = msg(el.dataset.i18n); });
for (const attr of ['aria-label', 'title', 'placeholder']) {
  const key = 'data-i18n-' + attr;
  $$(`[${key}]`).forEach((el) => el.setAttribute(attr, msg(el.getAttribute(key))));
}
$$('input[data-k]').forEach((el) => {
  const label = el.closest('.hero-row, .row').querySelector('.txt b');
  el.setAttribute('aria-label', label.textContent);
});
$('#ver').textContent = 'v' + chrome.runtime.getManifest().version;

let toastT;
function toast(text = msg('saved')) {
  const t = $('#toast');
  t.textContent = text;
  t.classList.add('show');
  clearTimeout(toastT);
  toastT = setTimeout(() => t.classList.remove('show'), 900);
}
function save(obj, text) { chrome.storage.sync.set(obj); if (text !== false) toast(text); }

/* ---------- 화면 그리기 ---------- */
function render() {
  $$('input[data-k]').forEach((el) => { el.checked = !!cfg[el.dataset.k]; });
  $$('[data-dep]').forEach((el) => el.classList.toggle('off', !cfg[el.dataset.dep]));
  $$('[data-k-seg]').forEach((g) => g.querySelectorAll('button').forEach((b) => b.classList.toggle('on', b.dataset.v === cfg[g.dataset.kSeg])));
  $$('[data-k-radio]').forEach((g) => g.querySelectorAll('button').forEach((b) => b.classList.toggle('on', b.dataset.v === (cfg[g.dataset.kRadio] || ''))));
  $$('[data-p]').forEach((b) => b.classList.toggle('on', !!cfg[b.dataset.p]));
  renderSpeed(cfg.speed);
  renderTags();
  $$('#sbCats button').forEach((b) => b.classList.toggle('on', (cfg.sbCategories || []).includes(b.dataset.c)));
  const active = Object.keys(YTFX_DEFAULTS).filter((k) => typeof YTFX_DEFAULTS[k] === 'boolean' && cfg[k]).length;
  $('#status').lastChild.textContent = msg(active === 1 ? 'activeFeature' : 'activeFeatures', String(active));
}
function renderSpeed(v) {
  v = Math.round(v * 100) / 100;
  $('#speedVal').textContent = v;
  $$('#presets button').forEach((b) => b.classList.toggle('on', Number(b.dataset.v) === v));
}

/* ---------- 키워드 태그 ---------- */
const kwArr = () => String(cfg.keywords || '').split(/[,\n]/).map((s) => s.trim()).filter(Boolean);
function renderTags() {
  const box = $('#tags');
  box.querySelectorAll('.tag').forEach((t) => t.remove());
  const input = $('#tagInput');
  kwArr().forEach((k, i) => {
    const t = document.createElement('span');
    t.className = 'tag';
    t.textContent = k;
    const x = document.createElement('button');
    x.textContent = '✕';
    x.title = msg('removeKeyword');
    x.setAttribute('aria-label', x.title);
    x.onclick = () => { const a = kwArr(); a.splice(i, 1); setKeywords(a); };
    t.appendChild(x);
    box.insertBefore(t, input);
  });
}
function setKeywords(arr) {
  cfg.keywords = [...new Set(arr)].join(', ');
  save({ keywords: cfg.keywords });
  renderTags();
}
$('#tagInput').addEventListener('keydown', (e) => {
  const v = e.target.value.trim().replace(/,$/, '');
  if ((e.key === 'Enter' || e.key === ',') && v) {
    e.preventDefault();
    setKeywords([...kwArr(), v]);
    e.target.value = '';
  } else if (e.key === 'Backspace' && !e.target.value && kwArr().length) {
    setKeywords(kwArr().slice(0, -1));
  }
});
$('#tags').addEventListener('click', () => $('#tagInput').focus());

/* ---------- 이벤트 ---------- */
$$('input[data-k]').forEach((el) => el.addEventListener('change', () => {
  cfg[el.dataset.k] = el.checked;
  save({ [el.dataset.k]: el.checked });
  render();
}));
$$('[data-k-seg] button, [data-k-radio] button').forEach((b) => b.addEventListener('click', () => {
  const g = b.parentElement;
  const k = g.dataset.kSeg || g.dataset.kRadio;
  cfg[k] = b.dataset.v;
  save({ [k]: b.dataset.v });
  render();
}));
$$('[data-p]').forEach((b) => b.addEventListener('click', () => {
  const k = b.dataset.p;
  cfg[k] = !cfg[k];
  save({ [k]: cfg[k] }, msg(cfg[k] ? 'hidden' : 'shown'));
  render();
}));

$$('#sbCats button').forEach((b) => b.addEventListener('click', () => {
  const s = new Set(cfg.sbCategories || []);
  s.has(b.dataset.c) ? s.delete(b.dataset.c) : s.add(b.dataset.c);
  cfg.sbCategories = [...s];
  save({ sbCategories: cfg.sbCategories });
  render();
}));

PRESETS.forEach((p) => {
  const b = document.createElement('button');
  b.textContent = p + '×';
  b.dataset.v = p;
  b.onclick = () => setSpeed(p);
  $('#presets').appendChild(b);
});
let speedT;
function setSpeed(v, quiet) {
  v = Math.min(4, Math.max(0.25, Math.round(v * 100) / 100));
  cfg.speed = v;
  renderSpeed(v);
  clearTimeout(speedT);
  speedT = setTimeout(() => save({ speed: v }, quiet ? false : msg('speedSaved', String(v))), quiet ? 250 : 0);
}
$('#valBox').addEventListener('wheel', (e) => { e.preventDefault(); setSpeed(cfg.speed + (e.deltaY < 0 ? 0.05 : -0.05), true); }, { passive: false });
$('#minus').onclick = () => setSpeed(cfg.speed - 0.25);
$('#plus').onclick = () => setSpeed(cfg.speed + 0.25);

/* 탭 (마지막으로 본 탭 기억) */
function showTab(name) {
  $$('#tabs button').forEach((b) => b.classList.toggle('on', b.dataset.tab === name));
  $$('.pane').forEach((p) => p.classList.toggle('on', p.dataset.pane === name));
  localStorage.setItem('ytfxTab', name);
}
$$('#tabs button').forEach((b) => b.addEventListener('click', () => showTab(b.dataset.tab)));
showTab(localStorage.getItem('ytfxTab') || 'play');

$('#reset').onclick = () => {
  if (!confirm(msg('resetConfirm'))) return;
  chrome.storage.sync.clear(() => { cfg = { ...YTFX_DEFAULTS }; render(); toast(msg('resetDone')); });
};

/* 로드 + 다른 곳(플레이어에서 배속 기억 등)에서 바뀐 값 반영 */
chrome.storage.sync.get(YTFX_DEFAULTS, (c) => { cfg = c; render(); });
chrome.storage.onChanged.addListener((ch) => {
  for (const k in ch) cfg[k] = ch[k].newValue === undefined ? YTFX_DEFAULTS[k] : ch[k].newValue;
  render();
});
