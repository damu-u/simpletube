# Privacy Policy · 개인정보 처리방침

Last updated · 최종 수정: 2026-12-10

## English

**SimpleTube – for YouTube** does not collect, sell or share any personal data.

- **Stored:** only your settings (speed, hide options, keywords and so on), in `chrome.storage.sync`. They stay within your Chrome sync; the developer has no access to them.
- **Sent out:** with **“SponsorBlock”** on (default), opening a video sends the first 5 characters of the SHA-256 hash of its video ID to the SponsorBlock API (`sponsor.ajay.app`) to get the segment times. The full video ID is not sent; the server returns segments for every video whose hash starts with those characters. See https://sponsor.ajay.app for that service's policy.
- **Also sent out:** with **“Show dislike count”** on (default), the ID of the video you are watching is sent to the Return YouTube Dislike API (`returnyoutubedislikeapi.com`) to fetch its dislike count. Nothing else (account, history, other pages) is sent. Turn the option off in the popup and this request stops. See https://returnyoutubedislike.com for that service's policy.
- **Permissions:** `storage` to save settings; access to `youtube.com` to run the features on YouTube pages.
- **Analytics and ads:** none.
- **Contact:** open an issue in this repository.

## 한국어

**심플튜브 – for YouTube**는 개인정보를 수집, 판매, 공유하지 않습니다.

- **저장하는 것:** 설정값(배속, 숨김 옵션, 키워드 등)만 `chrome.storage.sync`에 저장합니다. 사용자의 크롬 동기화 범위 안에만 있고, 개발자는 접근할 수 없습니다.
- **외부로 보내는 것:** **“SponsorBlock”**이 켜져 있으면(기본값) 영상을 열 때 영상 ID의 SHA-256 해시 앞 5자리를 SponsorBlock API(`sponsor.ajay.app`)에 보내 구간 시간을 받아옵니다. 영상 ID 자체는 보내지 않고, 서버는 앞자리가 같은 모든 영상의 구간을 돌려줍니다. 해당 서비스: https://sponsor.ajay.app
- **함께 보내는 것:** **“싫어요 수 보이기”**가 켜져 있으면(기본값) 보고 있는 영상의 ID를 Return YouTube Dislike API(`returnyoutubedislikeapi.com`)에 보내 싫어요 수를 받아옵니다. 그 밖의 정보(계정, 시청 기록, 다른 페이지)는 보내지 않습니다. 팝업에서 이 옵션을 끄면 요청도 보내지 않습니다. 해당 서비스의 정책: https://returnyoutubedislike.com
- **권한:** `storage`는 설정 저장, `youtube.com` 접근은 유튜브 화면에서 기능을 실행하기 위해 씁니다.
- **분석·광고:** 쓰지 않습니다.
- **문의:** 이 저장소의 Issues로 남겨 주세요.
