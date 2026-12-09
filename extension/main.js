// 페이지(MAIN) 영역에서 유튜브 플레이어 API를 직접 사용하는 기능들
(() => {
  const root = document.documentElement;
  const getCfg = () => { try { return JSON.parse(root.dataset.ytfxCfg || '{}'); } catch (e) { return {}; } };
  const player = () => document.getElementById('movie_player');
  const isShorts = () => location.pathname.startsWith('/shorts');
  const isAd = () => !!document.querySelector('#movie_player.ad-showing');

  /* 배속: 플레이어 내부 값까지 맞춰서 메뉴 표시와 실제 배속을 일치 */
  function applySpeed() {
    const c = getCfg();
    const rate = Number(c.speed);
    if (!c.speedEnabled || !(rate > 0) || isShorts()) return;
    const p = player();
    if (p && typeof p.setPlaybackRate === 'function' && p.getPlaybackRate() !== rate) {
      root.dataset.ytfxSetAt = String(Date.now());
      p.setPlaybackRate(rate);
    }
    const v = p && p.querySelector('video');
    if (v && v.playbackRate !== rate) { root.dataset.ytfxSetAt = String(Date.now()); v.playbackRate = rate; }
  }

  /* 화질 고정 */
  const ORDER = ['hd2160', 'hd1440', 'hd1080', 'hd720', 'large', 'medium', 'small', 'tiny'];
  function applyQuality() {
    const c = getCfg();
    const p = player();
    if (!c.qualityEnabled || !p || !p.getAvailableQualityLevels || isAd()) return;
    const levels = p.getAvailableQualityLevels().filter((q) => q !== 'auto');
    if (!levels.length) return;
    let target = levels[0];
    if (c.quality !== 'best') {
      const want = ORDER.indexOf(c.quality);
      target = levels.find((q) => ORDER.indexOf(q) >= want) || levels[levels.length - 1];
    }
    if (p.getPlaybackQuality() !== target) {
      p.setPlaybackQualityRange && p.setPlaybackQualityRange(target, target);
      p.setPlaybackQuality && p.setPlaybackQuality(target);
    }
  }

  /* 자동 더빙 대신 원본 오디오 */
  let ytPick = { vid: '', id: '' };
  function decodeTrack(t) {
    try {
      const b = String(t.id).split(';')[1] || '';
      return atob(b.replace(/-/g, '+').replace(/_/g, '/') + '==='.slice((b.length + 3) % 4));
    } catch (e) { return ''; }
  }
  function applyOriginalAudio() {
    const c = getCfg();
    const p = player();
    if (!c.forceOriginalAudio || !p || !p.getAvailableAudioTracks || isAd()) return true;
    const tracks = p.getAvailableAudioTracks() || [];
    if (tracks.length < 2) return tracks.length > 0;
    const orig = tracks.find((t) => decodeTrack(t).includes('original'));
    if (!orig) return true;
    const cur = p.getAudioTrack && p.getAudioTrack();
    const vid = p.getVideoData && p.getVideoData().video_id;
    // 유튜브가 처음 고른 트랙을 기억해 두었다가, 기능을 끄면 그 트랙으로 되돌림
    if (cur && vid && ytPick.vid !== vid) ytPick = { vid, id: cur.id };
    if (!cur || cur.id !== orig.id) p.setAudioTrack(orig);
    return true;
  }

  /* 자막 자동 켜짐 끄기 */
  function applyCaptionsOff() {
    const c = getCfg();
    const p = player();
    if (!c.disableAutoCaptions || !p || !p.isSubtitlesOn || isAd()) return;
    if (p.isSubtitlesOn()) p.toggleSubtitles();
  }

  /* 영상마다 한 번씩만 적용하는 것들 (이후 사용자가 직접 바꾸면 그대로 둠) */
  let doneFor = '';
  function perVideo() {
    const p = player();
    if (!p || !p.getVideoData || isShorts() || isAd()) return;
    const id = p.getVideoData().video_id;
    if (!id || doneFor === id) return;
    doneFor = id;
    let tries = 0;
    const tick = () => {
      tries++;
      applyQuality();
      const audioReady = applyOriginalAudio();
      if (tries === 1 || tries === 3 || tries === 6) applyCaptionsOff();
      if (tries < 6 && (!audioReady || tries < 6)) setTimeout(tick, 500);
    };
    tick();
  }

  function onVideo(e) {
    const v = e.target;
    if (!(v instanceof HTMLVideoElement)) return;
    if (e.type === 'loadstart') { v.__ytfxMain = false; return; }
    if (e.type === 'loadedmetadata') { applySpeed(); return; }
    if (e.type === 'playing' && !v.__ytfxMain) { v.__ytfxMain = true; applySpeed(); perVideo(); }
  }
  ['loadstart', 'loadedmetadata', 'playing'].forEach((t) => document.addEventListener(t, onVideo, true));

  /* 배속 풀림 방지: 플레이어 메뉴는 1.5인데 실제 영상만 1배로 돌아간 경우 되돌림.
     (다른 확장이나 영상 소스 교체로 <video>만 1배가 되는 경우) */
  let guardAt = 0;
  function guardRate(e) {
    const v = e.target;
    if (!(v instanceof HTMLVideoElement) || !v.closest('#movie_player')) return;
    if (e.type === 'timeupdate') { const now = Date.now(); if (now - guardAt < 1000) return; guardAt = now; }
    const c = getCfg();
    const p = player();
    if (!c.speedEnabled || !p || !p.getPlaybackRate || isShorts() || isAd()) return;
    const pr = p.getPlaybackRate();
    if (!(pr > 0)) return;
    if (v.playbackRate === 1 && pr !== 1) { root.dataset.ytfxSetAt = String(Date.now()); v.playbackRate = pr; }
    if (v.playbackRate === pr && v.defaultPlaybackRate !== pr) v.defaultPlaybackRate = pr;
  }
  ['ratechange', 'playing', 'seeked', 'timeupdate'].forEach((t) => document.addEventListener(t, guardRate, true));
  /* 팝업에서 설정을 바꾸면 보고 있는 영상에도 바로 반영 */
  let lastCfg = null;
  function defaultTrack(p) {
    const vid = p.getVideoData && p.getVideoData().video_id;
    if (!vid || ytPick.vid !== vid) return null;
    return (p.getAvailableAudioTracks() || []).find((t) => t.id === ytPick.id) || null;
  }
  function onSettingsChanged() {
    const c = getCfg();
    const prev = lastCfg;
    lastCfg = c;
    if (!prev) { applySpeed(); return; } // 첫 로드는 영상 이벤트가 처리
    const p = player();
    if (!p || isShorts() || isAd()) return;
    // 배속
    if (c.speedEnabled) applySpeed();
    else if (prev.speedEnabled && p.setPlaybackRate && p.getPlaybackRate() === Number(prev.speed)) {
      root.dataset.ytfxSetAt = String(Date.now());
      p.setPlaybackRate(1);
    }
    // 화질 (끄면 더 이상 고정하지 않고 현재 화질은 그대로 둠)
    if (c.qualityEnabled && (!prev.qualityEnabled || prev.quality !== c.quality)) applyQuality();
    // 원본 오디오
    if (c.forceOriginalAudio && !prev.forceOriginalAudio) applyOriginalAudio();
    else if (!c.forceOriginalAudio && prev.forceOriginalAudio && p.getAvailableAudioTracks) {
      const def = defaultTrack(p);
      const cur = p.getAudioTrack && p.getAudioTrack();
      if (def && cur && def.id !== cur.id) p.setAudioTrack(def);
    }
    // 자막
    if (c.disableAutoCaptions && !prev.disableAutoCaptions) applyCaptionsOff();
  }
  document.addEventListener('ytfx-apply', onSettingsChanged);
  document.addEventListener('yt-navigate-finish', () => setTimeout(applySpeed, 300));

  /* 공유 링크 복사 시 추적 파라미터(si 등) 제거 */
  function cleanUrl(s) {
    if (typeof s !== 'string') return s;
    return s.replace(/https?:\/\/(?:www\.|m\.)?(?:youtube\.com|youtu\.be)\/[^\s"'<>]*/g, (url) => {
      try {
        const u = new URL(url);
        ['si', 'pp', 'feature'].forEach((p) => u.searchParams.delete(p));
        return u.toString();
      } catch (e) { return url; }
    });
  }
  try {
    const cb = navigator.clipboard;
    if (cb && cb.writeText) {
      const orig = cb.writeText.bind(cb);
      cb.writeText = (text) => orig(getCfg().cleanShareLinks ? cleanUrl(text) : text);
    }
  } catch (e) {}
})();
