<p align="center"><a href="README.md">English</a> | <b>한국어</b></p>

<p align="center">
  <img src="docs/media/icon-512.png" alt="심플튜브 아이콘: 남색에서 보라로 이어지는 둥근 사각형 안의 흰 겹화살표" width="112" height="112">
</p>

<div align="center">

# 심플튜브 <sub>for YouTube</sub>

**유튜브에서 쇼츠를 숨기고, 모든 영상을 정해 둔 배속으로 재생하는 크롬 확장 프로그램입니다.**

설정창과 SponsorBlock 알림은 Chrome 표시 언어가 한국어이면 한국어로, 그 외에는 영어로 표시됩니다.

<a href="https://chromewebstore.google.com/detail/goehjhlmcanjeleebcjfaffmneahammn"><img src="https://img.shields.io/badge/%ED%81%AC%EB%A1%AC_%EC%9B%B9_%EC%8A%A4%ED%86%A0%EC%96%B4-%EC%84%A4%EC%B9%98-5b4ff0?style=for-the-badge&logo=googlechrome&logoColor=white" alt="크롬 웹 스토어에서 설치" height="44"></a>
<a href="https://github.com/damu-u/simpletube/releases/latest"><img src="https://img.shields.io/badge/%EB%82%B4%EB%A0%A4%EB%B0%9B%EA%B8%B0-zip-555?style=for-the-badge&logo=github&logoColor=white" alt="최신 버전 내려받기" height="44"></a>

![Manifest](https://img.shields.io/badge/Manifest-V3-4285F4?logo=googlechrome&logoColor=white)
[![Version](https://img.shields.io/github/v/release/damu-u/simpletube?label=version&color=7c4dff)](https://github.com/damu-u/simpletube/releases/latest)
[![Downloads](https://img.shields.io/github/downloads/damu-u/simpletube/total?label=downloads&color=5b4ff0)](https://github.com/damu-u/simpletube/releases)
![Dependencies](https://img.shields.io/badge/dependencies-0-brightgreen)
![Tracking](https://img.shields.io/badge/tracking-none-brightgreen)
[![License](https://img.shields.io/badge/license-MIT-blue)](LICENSE)
![Views](https://hits.sh/github.com/damu-u/simpletube.svg?label=views&color=4c8bf5)
[![Buy Me a Coffee](https://img.shields.io/badge/Buy_Me_a_Coffee-%ED%9B%84%EC%9B%90-ffdd00?logo=buymeacoffee&logoColor=black)](https://buymeacoffee.com/damuu)

<img src="docs/media/ko/hero.gif" alt="같은 유튜브 검색 결과를 확장 프로그램을 끄고 켠 화면으로 번갈아 보여 줌. 켜면 Shorts 칩, Shorts 선반, 왼쪽 메뉴의 Shorts가 사라짐" width="800">

<sub>실제 유튜브 검색 결과(“고양이”)를 확장 프로그램을 끄고 켠 상태로 찍은 화면입니다. 개인 정보가 보이는 상단 버튼만 가렸습니다.</sub>

[데모](#데모) · [할 수 있는 일](#할-수-있는-일) · [설치](#설치) · [동작 원리](#동작-원리) · [개인정보](#개인정보) · [비교](#다른-방식과의-비교) · [FAQ](#자주-묻는-질문) · [기여하기](#기여하기)

</div>

---

## 소개

유튜브를 볼 때마다 손으로 하던 설정을 대신 해 줍니다. 영상을 열면 더빙이 붙은 영상은 원래 언어로 나오고, 쇼츠는 목록에서 빠져 있고, 좋아요 옆에 싫어요 수가 다시 보입니다. 기본 배속을 켜 두면 모든 영상이 그 배속으로 시작합니다.

영상 안의 유료 광고·자체 홍보 구간은 [SponsorBlock](https://sponsor.ajay.app) 사용자들이 제보한 시간을 받아 건너뜁니다. ReVanced에 들어 있는 것과 같은 데이터입니다.

그 밖에 화질 고정, 댓글·추천 영상·버튼 숨기기 같은 옵션이 있고 기본값은 꺼져 있습니다. 설정은 크롬 동기화 저장소에 저장됩니다.

## 데모

<table>
<tr>
<td align="center" colspan="3"><img src="docs/media/sponsorblock.jpg" alt="고양이 애니메이션 영상 시청 화면: 자체 홍보 구간을 건너뛴 직후 플레이어 오른쪽 아래에 '자체 홍보, 인트로 건너뜀'과 되돌리기 버튼이 보이고, 관련 동영상은 숨겨져 있음" width="800"><br><b>SponsorBlock: 광고 구간을 건너뛰고 5초 동안 되돌리기 버튼 표시</b></td>
</tr>
<tr>
<td align="center" colspan="3"><img src="docs/media/watch.png" alt="한국어 자동 더빙이 있는 고양이 영상 시청 화면: 플레이어 설정에 오디오 트랙 '영어 (US) 원본', 재생 속도 1.5가 보이고, 싫어요 버튼 옆에 싫어요 수가 표시되며 관련 동영상은 숨겨져 있음" width="800"><br><b>원본 오디오 · 1.5배속 · 싫어요 수</b></td>
</tr>
<tr>
<td align="center" width="33%"><img src="docs/media/popup-light.jpg" alt="설정 팝업의 재생 탭: SponsorBlock 스위치와 건너뛸 구간 종류(유료 광고, 자체 홍보, 구독·좋아요 요청 선택됨)" width="240"><br><b>건너뛸 구간 고르기</b></td>
<td align="center" width="33%"><img src="docs/media/popup-feed.jpg" alt="설정 팝업의 피드 탭: 키워드로 숨기기 스위치와 먹방, 리액션, 스포 키워드 태그" width="240"><br><b>키워드로 영상 숨기기</b></td>
<td align="center" width="33%"><img src="docs/media/popup-dark.jpg" alt="다크 모드 설정 팝업의 시청 화면 탭: 종료 화면 카드·정보 카드·질문하기가 숨김으로 선택된 버튼 목록" width="240"><br><b>다크 모드 자동 대응</b></td>
</tr>
</table>

설정은 바꾸는 즉시 열려 있는 유튜브 탭에 적용됩니다. 새로고침할 필요가 없습니다.

## 할 수 있는 일

| 분야 | 기능 | 기본값 |
|---|---|---|
| **쇼츠** | 홈·구독·검색·추천·채널 탭·메뉴에서 쇼츠 숨기기, 검색의 “Shorts” 칩 숨기기, `/shorts/…` 주소는 홈으로 | 켬 |
| **재생** | 기본 배속 고정 (0.25×~4×) | 끔 (켜면 1.25×부터) |
| | 자동 더빙 대신 원본 오디오 | 켬 |
| | 플레이어에서 바꾼 배속을 새 기본값으로 기억 | 끔 |
| | 기본 화질 고정 (최고, 4K, 1440p, 1080p, 720p, 480p) | 끔 |
| | 자막 자동 켜짐 끄기 · 영상이 끝나면 전체화면 종료 | 끔 |
| | **SponsorBlock**: 사용자들이 제보한 영상 속 광고 구간 건너뛰기 ([sponsor.ajay.app](https://sponsor.ajay.app) 데이터). 건너뛸 종류 선택: 유료 광고, 자체 홍보, 구독·좋아요 요청, 인트로, 엔딩, 미리보기, 잡담, 음악 외 구간. 건너뛴 뒤 5초 동안 “되돌리기” 버튼, 진행 바에 구간 색 표시 | 켬 (유료 광고, 자체 홍보, 구독·좋아요 요청) |
| **피드** | 믹스, 커뮤니티 게시물, 주제 칩 바, 가로 선반, 홈의 '멤버십으로 더 많은 혜택' 선반 숨기기 | 끔 |
| | 제목·채널명 키워드로 영상 숨기기 | 끔 |
| **시청 화면** | 싫어요 수 보이기 ([Return YouTube Dislike](https://returnyoutubedislike.com) 추정치) | 켬 |
| | 댓글, 관련 동영상, 종료 화면 카드, 정보 카드, 채널 워터마크 숨기기 | 끔 |
| | 공유 · 질문하기(AI) · 저장 · 오프라인 저장 · 클립 · Thanks · 리믹스 · 하이프 · 가입 버튼 숨기기 | 끔 |
| **링크·시작** | 설명란 외부 링크를 유튜브 경유 페이지 없이 바로 열기 | 켬 |
| | 공유·복사 링크에서 추적값(`si`, `pp`, `feature`) 제거 | 켬 |
| | 시작 페이지 바꾸기 (구독, 나중에 볼 동영상, 시청 기록 등) | 홈 |

유튜브 광고(프리롤 등) 차단은 넣지 않았습니다. uBlock Origin이나 AdGuard를 함께 쓰세요. SponsorBlock 확장 프로그램을 따로 설치해 둔 경우에는 두 번 건너뛰지 않도록 심플튜브 쪽 SponsorBlock 기능이 쉬고, 그 확장이 처리합니다.

## 설치

**크롬 웹 스토어에서 (권장)**

[심플튜브 – for YouTube](https://chromewebstore.google.com/detail/goehjhlmcanjeleebcjfaffmneahammn)를 설치하면 업데이트도 자동으로 받습니다.

**릴리스에서**

1. [최신 릴리스](https://github.com/damu-u/simpletube/releases/latest)에서 `simpletube-<버전>.zip`을 내려받아 압축을 풉니다.
2. 크롬 주소창에 `chrome://extensions`를 입력하고, 오른쪽 위 **개발자 모드**를 켭니다.
3. **압축해제된 확장 프로그램 로드**를 누르고 압축을 푼 폴더를 고릅니다.
4. 툴바의 퍼즐 아이콘에서 **심플튜브**를 고정하면 설정을 바로 열 수 있습니다.

**소스에서**

```bash
git clone https://github.com/damu-u/simpletube.git
```

그리고 위 3번에서 `simpletube/extension` 폴더를 고릅니다. 코드를 고친 뒤에는 `chrome://extensions`에서 새로고침(↻)만 누르면 됩니다.

필요 조건: 크롬 111 이상. [크롬 웹 스토어](https://chromewebstore.google.com/detail/goehjhlmcanjeleebcjfaffmneahammn)에도 있습니다.

## 동작 원리

<p align="center"><img src="docs/media/ko/architecture.svg" alt="구조도: 팝업이 chrome.storage.sync에 저장하면 콘텐츠 스크립트가 변경을 받아 CSS 클래스와 페이지 스크립트에 전달하고, 페이지 스크립트가 유튜브 플레이어 API를 호출함. 외부 요청은 SponsorBlock 구간 조회(해시 앞 5자리)와 켰을 때의 싫어요 수 두 가지" width="100%"></p>

1. **설정은 한곳에.** 팝업이 `chrome.storage.sync`에 값을 쓰면, 열려 있는 모든 유튜브 탭의 콘텐츠 스크립트가 `onChanged`로 바로 받습니다. 기본값은 [`defaults.js`](extension/defaults.js) 한 파일에 있습니다.
2. **숨기기는 CSS로.** 숨김 옵션마다 `<html>`에 `ytfx-<설정이름>` 클래스를 붙이고, [`content.css`](extension/content.css)의 규칙이 해당 요소를 `display: none`으로 만듭니다. 요소를 지우지 않으니 옵션을 끄면 그대로 돌아오고, 유튜브가 화면을 다시 그려도 깜빡이지 않습니다.
3. **쇼츠 주소는 막기.** 유튜브는 한 페이지 앱(SPA)이라 주소가 바뀌어도 페이지가 새로 열리지 않습니다. `yt-navigate-start/finish` 이벤트와 0.5초 주기 확인으로 `/shorts/…`에 들어오는 순간 홈으로 돌려보냅니다.
4. **재생은 플레이어 API로.** 배속, 화질, 오디오 트랙, 자막은 `<video>` 요소만 바꾸면 유튜브가 금방 되돌립니다. 그래서 [`main.js`](extension/main.js)를 페이지와 같은 영역(MAIN world)에서 실행해 `#movie_player`의 `setPlaybackRate`, `setPlaybackQualityRange`, `setAudioTrack`을 직접 호출합니다. 콘텐츠 스크립트는 설정을 `data-ytfx-cfg` 속성으로 넘깁니다.
5. **원본 오디오 찾기.** 오디오 트랙 ID 안의 인코딩된 값에 `original` 표시가 있는 트랙을 골라 바꿉니다. 영상마다 한 번만 바꾸므로, 그 뒤 직접 다른 언어를 고르면 그대로 둡니다.
6. **배속 기억은 구분해서.** 확장 프로그램이 바꾼 배속과 영상 로딩 직후 유튜브가 되돌리는 배속은 무시하고, 사용자가 재생 중에 바꾼 값만 새 기본값으로 저장합니다.

외부 라이브러리나 빌드 단계는 없습니다. `extension/` 폴더의 파일이 그대로 실행됩니다.

## 개인정보

| 항목 | 내용 |
|---|---|
| 저장하는 것 | 설정값만 `chrome.storage.sync`에 저장합니다. 크롬 계정 동기화 범위 안에만 있고, 개발자는 볼 수 없습니다. |
| 외부로 보내는 것 | SponsorBlock이 켜져 있으면 영상을 열 때 `sponsor.ajay.app`에 구간을 묻습니다. 영상 ID 대신 그 SHA-256 해시의 앞 5자리만 보내므로, 서버는 같은 앞자리를 가진 여러 영상 중 어느 것인지 알 수 없습니다. “싫어요 수 보이기”(기본 켬)는 보고 있는 영상 ID를 `returnyoutubedislikeapi.com`에 보냅니다. 끄면 보내지 않습니다. |
| 권한 | `storage`(설정 저장), `youtube.com` 접근(화면 정리와 재생 설정). 그 밖의 사이트, 탭, 기록, 쿠키 권한은 요청하지 않습니다. |
| 분석·광고 | 없습니다. |

전체 내용: [개인정보 처리방침](PRIVACY.md) (웹 주소: https://damu-u.github.io/simpletube/privacy).

## 다른 방식과의 비교

유튜브를 내 입맛대로 바꾸는 방법은 여러 가지입니다. 아래는 특정 제품이 아니라 방식끼리의 비교입니다.

| | 심플튜브 | 기능별 확장 여러 개 | uBlock 요소 숨김 필터 | 유저스크립트(Tampermonkey) | 유튜브 설정만 사용 |
|---|---|---|---|---|---|
| 쇼츠 숨기기 + 주소 차단 | 예 | 확장마다 다름 | 숨기기만, 주소 차단은 따로 | 직접 작성 | 아니요 |
| 모든 영상 기본 배속 | 예, 플레이어 메뉴와 일치 | 확장마다 다름 | 아니요 | 직접 작성 | 아니요, 영상마다 |
| 원본 오디오 강제 | 예 | 드묾 | 아니요 | 직접 작성 | 아니요 |
| 설정 방법 | 팝업에서 스위치 | 확장마다 따로 | 필터 문법 작성 | 코드 수정 | 메뉴 |
| 추가로 필요한 것 | 없음 | 여러 개 설치·관리 | uBlock | 유저스크립트 관리자 | 없음 |
| 외부 전송 | 구간 조회(해시 앞 5자리), 싫어요 수(영상 ID). 둘 다 끌 수 있음 | 확장마다 다름 | 필터 목록 갱신 | 스크립트마다 다름 | 해당 없음 |

필터나 유저스크립트로도 같은 일을 할 수 있지만, 직접 작성하고 유튜브가 바뀔 때마다 고쳐야 합니다.

## 자주 묻는 질문

### 심플튜브는 무엇인가요?
심플튜브는 데스크톱 크롬에서 유튜브를 정리해 주는 오픈소스 확장 프로그램입니다. 쇼츠를 숨기고 막고, 모든 영상의 기본 배속과 화질을 고정하고, 자동 더빙 대신 원본 오디오로 재생하고, 피드와 시청 화면에서 원하지 않는 요소를 숨깁니다.

### 쇼츠를 일반 플레이어로 볼 수는 없나요?
지금은 안 됩니다. 2026년 12월 기준 유튜브 서버가 쇼츠 영상의 `watch?v=` 주소를 `/shorts/`로 되돌리고(303), 임베드 플레이어를 직접 열면 오류 152-4를 냅니다. 그래서 쇼츠 주소는 홈으로 보냅니다.

### 배속이 가끔 1배로 돌아가요.
다른 배속 확장 프로그램이 함께 켜져 있으면 서로 값을 덮어쓸 수 있습니다. 하나만 켜 두세요. 광고가 재생되는 동안에는 일부 설정을 적용하지 않습니다.

### 버튼 숨기기가 안 돼요.
공유, 저장, 클립 같은 버튼은 화면에 표시되는 이름(aria-label)으로 찾습니다. 지금은 **한국어와 영어** 유튜브 화면만 지원합니다. 다른 언어를 쓰신다면 이슈로 알려 주세요.

### 어느 날 갑자기 숨김이 안 먹혀요.
유튜브가 화면 구조를 바꾸면 CSS 선택자가 맞지 않게 될 수 있습니다. 어떤 화면의 어떤 요소인지 스크린샷과 함께 [이슈](https://github.com/damu-u/simpletube/issues)로 남겨 주시면 고치겠습니다.

### 광고도 막아 주나요?
유튜브 광고는 막지 않습니다. uBlock Origin이나 AdGuard를 함께 쓰세요. 영상 안에 들어간 유료 광고 구간은 건너뜁니다(SponsorBlock 데이터). 심플튜브는 화면 요소를 지우지 않고 숨기기만 해서 이런 확장과 겹치지 않습니다.

### 내 시청 기록이 어디로 가나요?
심플튜브는 시청 기록을 읽거나 보내지 않습니다. SponsorBlock 기능은 영상 ID의 해시 앞 5자리를 SponsorBlock 서버에 보내고, “싫어요 수 보이기”(기본 켬)는 보고 있는 영상의 ID를 Return YouTube Dislike API로 보냅니다. 각 기능을 끄면 해당 요청도 보내지 않습니다.

### 크롬 말고 다른 브라우저에서도 되나요?
크롬 111 이상에서 개발하고 테스트했습니다. 엣지, 브레이브, 웨일처럼 크로미움 기반 브라우저는 같은 방식으로 설치할 수 있지만 따로 테스트하지는 않았습니다. 파이어폭스와 사파리는 지원하지 않습니다.

### 모바일 유튜브 앱에서도 되나요?
아니요. 데스크톱 브라우저의 youtube.com 전용입니다.

## 소스에서 빌드

```bash
./scripts/build.sh   # dist/simpletube-<버전>.zip (크롬 웹 스토어 업로드용)
```

빌드 단계가 따로 없습니다. `extension/` 폴더가 그대로 확장 프로그램이고, 스크립트는 그 폴더를 압축만 합니다.

```
extension/   확장 프로그램 (manifest.json, content.js, main.js, content.css, popup.*)
docs/        GitHub Pages: 개인정보 처리방침, README 이미지
scripts/     빌드 스크립트
```

## 기여하기

이슈와 풀 리퀘스트를 환영합니다. 먼저 [CONTRIBUTING.md](CONTRIBUTING.md)를 읽어 주세요.

**숨김 기능 하나 추가하기 (4단계):**

1. [`defaults.js`](extension/defaults.js)에 `hideSomething: false`를 추가합니다. `hide`로 시작하는 불리언은 자동으로 `<html>` 클래스가 됩니다.
2. [`content.css`](extension/content.css)에 `html.ytfx-hideSomething <선택자>`를 기존 목록에 추가합니다.
3. [`popup.html`](extension/popup.html)의 알맞은 탭에 스위치 한 줄(`data-k="hideSomething"`)을 넣습니다.
4. 기능을 켜고 끄면서 숨겨졌다가 그대로 돌아오는지 확인합니다.

플레이어를 다루는 기능은 [`main.js`](extension/main.js)에 넣고, 필요한 설정을 [`content.js`](extension/content.js)의 `syncMain()`에서 넘겨 주세요.

## 후원

심플튜브는 무료이고, 후원 여부와 관계없이 모든 기능을 그대로 쓸 수 있습니다. 쓰다가 도움이 됐고 유튜브가 바뀔 때마다 고치는 데 힘을 보태고 싶다면 아래에서 후원할 수 있습니다.

- [Buy Me a Coffee](https://buymeacoffee.com/damuu)
- [GitHub Sponsors](https://github.com/sponsors/damu-u)

## 라이선스

[MIT](LICENSE). 구간 데이터는 [SponsorBlock](https://sponsor.ajay.app)에서 받으며 [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/) 라이선스를 따릅니다.

YouTube는 Google LLC의 상표입니다. 심플튜브는 독립 프로젝트이며 YouTube, Google과 제휴하거나 보증받지 않았습니다.
