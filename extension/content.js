(() => {
  let cfg = { ...YTFX_DEFAULTS };
  const root = document.documentElement;
  const isShortsPath = () => /^\/shorts(\/|$)/.test(location.pathname);

  /* ---------- CSS 토글 ---------- */
  function applyClasses() {
    for (const k of Object.keys(YTFX_DEFAULTS)) {
      if (typeof YTFX_DEFAULTS[k] === 'boolean' && (k === 'blockShorts' || k.startsWith('hide'))) {
        root.classList.toggle('ytfx-' + k, !!cfg[k]);
      }
    }
  }

  /* ---------- MAIN 월드(main.js)에 설정 전달 ---------- */
  function syncMain() {
    root.dataset.ytfxCfg = JSON.stringify({
      speedEnabled: cfg.speedEnabled, speed: cfg.speed,
      qualityEnabled: cfg.qualityEnabled, quality: cfg.quality,
      forceOriginalAudio: cfg.forceOriginalAudio,
      disableAutoCaptions: cfg.disableAutoCaptions,
      cleanShareLinks: cfg.cleanShareLinks
    });
    document.dispatchEvent(new CustomEvent('ytfx-apply'));
  }

  /* ---------- 쇼츠 주소 차단 ---------- */
  function guardShortsUrl() {
    if (!cfg.blockShorts || !isShortsPath()) return;
    location.replace('https://www.youtube.com/');
  }

  // 검색 결과의 'Shorts' 필터 칩 숨기기
  function markShortsChips() {
    if (!cfg.blockShorts) return;
    document.querySelectorAll('yt-chip-cloud-chip-renderer, chip-shape, yt-chip-shape').forEach((c) => {
      if (c.hasAttribute('data-ytfx-shorts-chip')) return;
      const t = c.textContent.trim();
      if (t === 'Shorts' || t === '쇼츠') c.setAttribute('data-ytfx-shorts-chip', '');
    });
  }

  /* ---------- 시작 페이지 ---------- */
  const START = {
    subscriptions: '/feed/subscriptions', history: '/feed/history', you: '/feed/you',
    playlists: '/feed/playlists', watchlater: '/playlist?list=WL', liked: '/playlist?list=LL'
  };
  function handleStartPage() {
    let first = false;
    try { first = !sessionStorage.getItem('ytfxStarted'); sessionStorage.setItem('ytfxStarted', '1'); } catch (e) {}
    if (first && location.pathname === '/' && !location.search && START[cfg.startPage]) {
      location.replace(START[cfg.startPage]);
    }
  }

  /* ---------- 배속 ---------- */
  const markSet = () => { root.dataset.ytfxSetAt = String(Date.now()); };
  function applySpeed(video) {
    if (!cfg.speedEnabled || !video || isShortsPath()) return;
    const rate = Number(cfg.speed);
    if (rate > 0 && video.playbackRate !== rate) { markSet(); video.playbackRate = rate; }
  }
  const applyToCurrent = () => document.querySelectorAll('video').forEach(applySpeed);

  function onVideoEvent(e) {
    const v = e.target;
    if (!(v instanceof HTMLVideoElement)) return;
    switch (e.type) {
      case 'loadstart': v.__ytfxDone = false; v.__ytfxLoadAt = Date.now(); break;
      case 'loadedmetadata': applySpeed(v); break;
      case 'playing': if (!v.__ytfxDone) { v.__ytfxDone = true; applySpeed(v); } break;
      case 'ratechange': onRateChange(v); break;
      case 'ended':
        if (cfg.exitFullscreenOnEnd && document.fullscreenElement && !document.querySelector('#movie_player.ad-showing')) {
          document.exitFullscreen().catch(() => {});
        }
        break;
    }
  }
  // 사용자가 플레이어에서 바꾼 배속을 새 기본값으로 기억
  function onRateChange(v) {
    if (!cfg.rememberSpeed || !cfg.speedEnabled || isShortsPath()) return;
    if (!v.closest('#movie_player') || document.querySelector('#movie_player.ad-showing')) return;
    const now = Date.now();
    if (now - Number(root.dataset.ytfxSetAt || 0) < 1000) return; // 확장 프로그램이 직접 바꾼 경우
    if (now - (v.__ytfxLoadAt || 0) < 3000) return;               // 영상 로딩 직후 유튜브가 되돌리는 경우
    // 잠깐 뒤에 다시 읽음: 1배로 풀린 걸 main.js가 되돌린 경우는 저장하지 않음
    setTimeout(() => {
      if (Date.now() - Number(root.dataset.ytfxSetAt || 0) < 1000) return;
      const r = Math.round(v.playbackRate * 100) / 100;
      if (r > 0 && Math.abs(r - Number(cfg.speed)) > 0.001) chrome.storage.sync.set({ speed: r });
    }, 300);
  }
  ['loadstart', 'loadedmetadata', 'playing', 'ratechange', 'ended'].forEach((t) =>
    document.addEventListener(t, onVideoEvent, true)
  );

  /* ---------- 키워드 필터 ---------- */
  const ITEM_SEL = 'ytd-rich-item-renderer, ytd-video-renderer, ytd-compact-video-renderer, ytd-grid-video-renderer, yt-lockup-view-model';
  let kwList = [];
  function parseKeywords() {
    kwList = cfg.keywordFilter
      ? String(cfg.keywords || '').split(/[,\n]/).map((s) => s.trim().toLowerCase()).filter(Boolean)
      : [];
  }
  function itemText(el) {
    const t = el.querySelector('h3[title]')?.getAttribute('title')
      || el.querySelector('#video-title')?.textContent
      || el.querySelector('a[title]')?.getAttribute('title') || '';
    const ch = el.querySelector('ytd-channel-name')?.textContent
      || el.querySelector('a[href^="/@"]')?.textContent || '';
    return (t + ' ' + ch).toLowerCase();
  }
  function runKeywordFilter() {
    if (location.pathname.startsWith('/playlist')) return;
    document.querySelectorAll('[data-ytfx-kw]').forEach((el) => {
      if (!kwList.length || !kwList.some((k) => itemText(el).includes(k))) el.removeAttribute('data-ytfx-kw');
    });
    if (!kwList.length) return;
    document.querySelectorAll(ITEM_SEL).forEach((el) => {
      if (el.hasAttribute('data-ytfx-kw')) return;
      if (kwList.some((k) => itemText(el).includes(k))) {
        (el.closest('ytd-rich-item-renderer') || el).setAttribute('data-ytfx-kw', '');
      }
    });
  }

  /* ---------- 외부 링크 리디렉트 우회 ---------- */
  function redirectTarget(a) {
    if (!cfg.bypassRedirects || !a || !a.href) return null;
    try {
      const u = new URL(a.href);
      if (/(^|\.)youtube\.com$/.test(u.hostname) && u.pathname === '/redirect') return u.searchParams.get('q');
    } catch (e) {}
    return null;
  }
  function onLinkClick(e) {
    if (e.button > 1) return;
    const a = e.target.closest && e.target.closest('a[href*="/redirect?"]');
    const q = redirectTarget(a);
    if (!q) return;
    e.preventDefault();
    e.stopImmediatePropagation();
    window.open(q, '_blank', 'noopener');
  }
  window.addEventListener('click', onLinkClick, true);
  window.addEventListener('auxclick', onLinkClick, true);

  /* ---------- 공유 링크 추적 파라미터 제거 (공유창 입력칸) ---------- */
  function cleanUrl(s) {
    return s.replace(/https?:\/\/(?:www\.|m\.)?(?:youtube\.com|youtu\.be)\/[^\s"'<>]*/g, (url) => {
      try {
        const u = new URL(url);
        ['si', 'pp', 'feature'].forEach((p) => u.searchParams.delete(p));
        return u.toString();
      } catch (e) { return url; }
    });
  }
  function cleanShareInput() {
    if (!cfg.cleanShareLinks) return;
    const inp = document.querySelector('input#share-url');
    if (inp && inp.value) {
      const c = cleanUrl(inp.value);
      if (c !== inp.value) inp.value = c;
    }
  }

  /* ---------- Return YouTube Dislike ---------- */
  const rydCache = {};
  function currentVideoId() {
    return location.pathname === '/watch' ? new URLSearchParams(location.search).get('v') : null;
  }
  function fmt(n) {
    try { return new Intl.NumberFormat(navigator.language || 'ko', { notation: 'compact', maximumFractionDigits: 1 }).format(n); }
    catch (e) { return String(n); }
  }
  function renderRyd() {
    const old = document.querySelectorAll('.ytfx-ryd');
    const id = currentVideoId();
    if (!cfg.ryd || !id) {
      old.forEach((s) => { s.closest('button')?.classList.remove('ytfx-ryd-btn'); s.remove(); });
      return;
    }
    const btn = document.querySelector('ytd-watch-metadata dislike-button-view-model button');
    if (!btn) return;
    const data = rydCache[id];
    if (data === undefined) {
      rydCache[id] = null;
      fetch('https://returnyoutubedislikeapi.com/votes?videoId=' + encodeURIComponent(id))
        .then((r) => r.json())
        .then((j) => { rydCache[id] = j; renderRyd(); })
        .catch(() => { delete rydCache[id]; });
      return;
    }
    if (!data) return;
    let span = btn.querySelector('.ytfx-ryd');
    const text = fmt(data.dislikes);
    if (span && span.dataset.vid === id && span.textContent === text) return;
    if (!span) { span = document.createElement('span'); span.className = 'ytfx-ryd'; btn.appendChild(span); }
    span.dataset.vid = id;
    span.textContent = text;
    btn.classList.add('ytfx-ryd-btn');
  }

  /* ---------- 주기적 작업 (YouTube는 SPA라 화면이 계속 바뀜) ---------- */
  let scheduled = false;
  function schedule() {
    if (scheduled) return;
    scheduled = true;
    setTimeout(() => {
      scheduled = false;
      runKeywordFilter();
      markShortsChips();
      cleanShareInput();
      renderRyd();
    }, 250);
  }
  function startObserver() {
    new MutationObserver(schedule).observe(document.documentElement, { childList: true, subtree: true });
    schedule();
  }
  if (document.body) startObserver(); else document.addEventListener('DOMContentLoaded', startObserver);

  document.addEventListener('yt-navigate-start', guardShortsUrl, true);
  document.addEventListener('yt-navigate-finish', () => { guardShortsUrl(); schedule(); }, true);
  window.addEventListener('popstate', guardShortsUrl);
  setInterval(() => { guardShortsUrl(); cleanShareInput(); }, 500);

  /* ---------- 설정 로드/변경 ---------- */
  function applyAll() {
    applyClasses();
    parseKeywords();
    syncMain();
    guardShortsUrl();
    applyToCurrent();
    schedule();
  }
  applyClasses(); // 설정 로드 전 깜빡임 방지 (기본값)
  chrome.storage.sync.get(YTFX_DEFAULTS, (items) => {
    cfg = items;
    handleStartPage();
    applyAll();
  });
  chrome.storage.onChanged.addListener((changes) => {
    for (const k in changes) cfg[k] = changes[k].newValue;
    applyAll();
  });

  /* ---------- 시청 화면 "더보기(…)" 메뉴 안으로 들어간 버튼도 숨김 ----------
     화면이 좁으면 저장·Thanks·오프라인 저장 등이 … 메뉴로 옮겨짐. 메뉴 항목에 표시를 달고 CSS로 숨김 */
  const MENU_ITEMS = {
    '저장': 'save', 'Save': 'save', '오프라인 저장': 'download', 'Download': 'download',
    'Thanks': 'thanks', '감사': 'thanks', '클립': 'clip', 'Clip': 'clip', '리믹스': 'remix', 'Remix': 'remix', '하이프': 'hype', 'Hype': 'hype'
  };
  let watchMenuAt = 0;
  document.addEventListener('click', (e) => {
    if (e.target instanceof Element && e.target.closest('ytd-watch-metadata #actions')) watchMenuAt = Date.now();
  }, true);
  let menuRaf = 0;
  function tagMenu() {
    menuRaf = 0;
    const fromWatch = Date.now() - watchMenuAt < 3000;
    document.querySelectorAll('ytd-popup-container :is(ytd-menu-service-item-renderer, ytd-menu-service-item-download-renderer, ytd-menu-navigation-item-renderer)').forEach((it) => {
      const t = it.querySelector('yt-formatted-string');
      const title = ((t && t.textContent) || it.innerText || '').trim().split('\n')[0].trim();
      const key = fromWatch ? MENU_ITEMS[title] : undefined;
      if (key) { if (it.dataset.ytfxItem !== key) it.dataset.ytfxItem = key; }
      else if (it.dataset.ytfxItem) delete it.dataset.ytfxItem;
    });
  }
  const menuObs = new MutationObserver(() => { if (!menuRaf) menuRaf = requestAnimationFrame(tagMenu); });
  (function watchPopup() {
    const pc = document.querySelector('ytd-popup-container');
    if (pc) menuObs.observe(pc, { childList: true, subtree: true, characterData: true, attributes: true, attributeFilter: ['aria-hidden', 'style'] });
    else setTimeout(watchPopup, 1000);
  })();
})();
