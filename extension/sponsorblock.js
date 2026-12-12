// SponsorBlock 구간 건너뛰기 (사용자 제보 데이터: https://sponsor.ajay.app, CC BY-NC-SA 4.0)
(() => {
  const API = 'https://sponsor.ajay.app/api/skipSegments/';
  const msg = (key, value) => chrome.i18n.getMessage(key, value);
  const LABEL = {
    sponsor: msg('sbSponsor'), selfpromo: msg('sbSelfPromo'), interaction: msg('sbInteraction'),
    intro: msg('sbIntro'), outro: msg('sbOutro'), preview: msg('sbPreview'), filler: msg('sbFiller'),
    music_offtopic: msg('sbNonMusic')
  };
  const COLOR = {
    sponsor: '#00d400', selfpromo: '#ffff00', interaction: '#cc00ff', intro: '#00ffff',
    outro: '#0202ed', preview: '#008fd6', filler: '#7300ff', music_offtopic: '#ff9900'
  };

  let cfg = { sbEnabled: YTFX_DEFAULTS.sbEnabled, sbCategories: YTFX_DEFAULTS.sbCategories };
  let vid = null;          // 지금 영상 ID
  let segs = [];           // [{start,end,category,UUID}]
  let ignored = new Set(); // 되돌리기로 이번 영상에서 건너뛰지 않을 구간
  let timer = null;
  const cache = new Map();

  const player = () => document.getElementById('movie_player');
  const video = () => document.querySelector('#movie_player video');
  const isAd = () => !!document.querySelector('#movie_player.ad-showing');
  // SponsorBlock 확장이 이미 켜져 있으면 두 번 건너뛰지 않도록 양보
  const otherExt = () => !!document.getElementById('sponsorblock-document-script') || !!document.getElementById('previewbar');
  const active = () => cfg.sbEnabled && !otherExt();

  function currentId() {
    if (location.pathname !== '/watch') return null;
    return new URLSearchParams(location.search).get('v');
  }

  async function sha256Prefix(s) {
    const buf = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(s));
    return [...new Uint8Array(buf)].map((b) => b.toString(16).padStart(2, '0')).join('').slice(0, 5);
  }

  async function load(id) {
    if (cache.has(id)) return cache.get(id);
    const p = (async () => {
      // 해시 앞 5자리만 보내서 서버가 정확히 어떤 영상인지 알 수 없게 함
      const cats = Object.keys(LABEL);
      const url = API + (await sha256Prefix(id)) + '?categories=' + encodeURIComponent(JSON.stringify(cats));
      const r = await fetch(url);
      if (r.status === 404) return [];
      if (!r.ok) throw new Error('sb ' + r.status);
      const j = await r.json();
      const hit = j.find((x) => x.videoID === id);
      return (hit ? hit.segments : [])
        .filter((s) => s.actionType === 'skip')
        .map((s) => ({ start: s.segment[0], end: s.segment[1], category: s.category, UUID: s.UUID }));
    })();
    cache.set(id, p);
    p.catch(() => cache.delete(id));
    return p;
  }

  const wanted = () => segs.filter((s) => cfg.sbCategories.includes(s.category) && !ignored.has(s.UUID));

  /* ---------- 건너뛰기 ---------- */
  function check() {
    clearTimeout(timer);
    const v = video();
    if (!v || !active() || isAd() || !v.readyState) return;
    const t = v.currentTime;
    const list = wanted();
    const inside = list.filter((s) => t >= s.start && t < s.end - 0.25);
    if (inside.length) {
      // 겹치거나 바로 이어지는 구간까지 한 번에
      let end = Math.max(...inside.map((s) => s.end));
      for (let more; (more = list.filter((s) => !inside.includes(s) && s.start <= end + 0.5 && s.end > end)).length;) {
        inside.push(...more);
        end = Math.max(end, ...more.map((s) => s.end));
      }
      // 건너뛴 범위 안에 있던 구간 전부 (되돌리기 때 같이 무시)
      const from = Math.min(...inside.map((s) => s.start));
      const covered = list.filter((s) => s.start < end && s.end > from);
      const dur = v.duration || Infinity;
      v.currentTime = Math.min(end, dur - 0.05);
      showToast(covered, t);
      return;
    }
    // 다음 구간 시작 시각에 맞춰 다시 확인
    const next = list.filter((s) => s.start > t).sort((a, b) => a.start - b.start)[0];
    if (next && !v.paused) {
      const wait = (next.start - t) / (v.playbackRate || 1);
      if (wait < 5) timer = setTimeout(check, Math.max(0, wait * 1000 - 20));
    }
  }

  /* ---------- 알림 (되돌리기) ---------- */
  let toastT;
  function showToast(hit, back) {
    const p = player();
    if (!p) return;
    let el = p.querySelector('.ytfx-sb-toast');
    if (!el) {
      el = document.createElement('div');
      el.className = 'ytfx-sb-toast';
      el.innerHTML = '<span class="ytfx-sb-msg"></span><button type="button"></button>';
      el.querySelector('button').textContent = msg('sbUndo');
      p.appendChild(el);
    }
    const names = [...new Set(hit.map((s) => LABEL[s.category] || s.category))].join(', ');
    el.querySelector('.ytfx-sb-msg').textContent = msg('sbSkipped', names);
    el.querySelector('button').onclick = (e) => {
      e.stopPropagation();
      hit.forEach((s) => ignored.add(s.UUID));
      const v = video();
      if (v) v.currentTime = back;
      el.classList.remove('show');
      drawBar();
    };
    el.classList.add('show');
    clearTimeout(toastT);
    toastT = setTimeout(() => el.classList.remove('show'), 5000);
  }

  /* ---------- 진행 바에 구간 표시 ---------- */
  function drawBar() {
    document.querySelectorAll('.ytfx-sb-bar').forEach((b) => b.remove());
    const v = video();
    const host = document.querySelector('#movie_player .ytp-progress-bar');
    if (!active() || !v || !host || !(v.duration > 0) || isAd()) return;
    const bar = document.createElement('div');
    bar.className = 'ytfx-sb-bar';
    for (const s of segs.filter((x) => cfg.sbCategories.includes(x.category))) {
      const i = document.createElement('div');
      i.style.left = (s.start / v.duration) * 100 + '%';
      i.style.width = Math.max(0.2, ((s.end - s.start) / v.duration) * 100) + '%';
      i.style.background = COLOR[s.category] || '#fff';
      i.title = LABEL[s.category] || s.category;
      bar.appendChild(i);
    }
    host.appendChild(bar);
  }

  /* ---------- 영상 바뀜 ---------- */
  async function onVideo() {
    const id = currentId();
    if (id === vid) { drawBar(); return; }
    vid = id; segs = []; ignored = new Set(); drawBar();
    if (!id || !cfg.sbEnabled) return;
    try {
      const s = await load(id);
      if (vid !== id) return;
      segs = s;
      drawBar();
      check();
    } catch (e) { /* 서버 오류 시 조용히 넘어감 */ }
  }

  function onMedia(e) {
    if (!(e.target instanceof HTMLVideoElement) || !e.target.closest('#movie_player')) return;
    if (e.type === 'loadedmetadata' || e.type === 'durationchange') { onVideo(); return; }
    check();
  }
  ['timeupdate', 'seeked', 'playing', 'ratechange', 'loadedmetadata', 'durationchange'].forEach((t) =>
    document.addEventListener(t, onMedia, true));
  document.addEventListener('yt-navigate-finish', () => setTimeout(onVideo, 200), true);

  chrome.storage.sync.get({ sbEnabled: cfg.sbEnabled, sbCategories: cfg.sbCategories }, (c) => { cfg = c; onVideo(); });
  chrome.storage.onChanged.addListener((ch) => {
    let touched = false;
    for (const k of ['sbEnabled', 'sbCategories']) if (ch[k]) {
      cfg[k] = ch[k].newValue === undefined ? YTFX_DEFAULTS[k] : ch[k].newValue; touched = true;
    }
    if (!touched) return;
    if (cfg.sbEnabled && vid && !segs.length) { const id = vid; vid = null; onVideo(); }
    drawBar();
    check();
  });
})();
