// 모든 설정의 기본값 (popup과 content script가 같이 사용)
var YTFX_DEFAULTS = {
  // 쇼츠
  blockShorts: true,
  // 피드
  hideMixes: false,
  hidePosts: false,
  hideChips: false,
  hideShelves: false,
  hideMemberships: false,
  keywordFilter: false,
  keywords: '',
  // 시청 페이지
  hideComments: false,
  hideRelated: false,
  hideEndCards: false,
  hideInfoCards: false,
  hideWatermark: false,
  hideJoin: false,
  hideBtnShare: false,
  hideBtnAsk: false,
  hideBtnSave: false,
  hideBtnDownload: false,
  hideBtnClip: false,
  hideBtnThanks: false,
  hideBtnRemix: false,
  hideBtnHype: false,
  ryd: true,
  // 재생
  speedEnabled: false,
  speed: 1.25,
  rememberSpeed: false,
  qualityEnabled: false,
  quality: 'hd1080',
  forceOriginalAudio: true,
  disableAutoCaptions: false,
  exitFullscreenOnEnd: false,
  // 제보 구간 건너뛰기 (SponsorBlock)
  sbEnabled: true,
  sbCategories: ['sponsor', 'selfpromo', 'interaction'],
  // 링크
  bypassRedirects: true,
  cleanShareLinks: true,
  startPage: ''
};
