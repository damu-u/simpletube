# Changelog

All notable changes are listed here, newest first. The format follows [Keep a Changelog](https://keepachangelog.com/en/1.1.0/).

## [Unreleased]

## [2.5.1] - 2026-12-13

### Changed
- English is now the fallback for the extension name, summary, popup and SponsorBlock notices. Chrome users with a Korean interface still see Korean. No new permissions or changes to saved preferences.
- Added English Chrome Web Store copy and four localized screenshots.

## [2.5.0] - 2026-12-11

### Added
- Option to hide the “Get more from memberships” shelf (channel membership promotions) on Home. Off by default. It is matched by its link to `/channel_memberships`, so it works in any interface language.

### Changed
- README: install from the Chrome Web Store.

## [2.4.0] - 2026-12-10

### Changed
- New defaults aimed at a first-time user rather than the author's own setup:
  - Default playback speed is now **off**. When turned on, it starts at 1.25× (was on at 1.5×).
  - “Show dislike count” (Return YouTube Dislike estimate) is now **on**. It sends the ID of the video you are watching to `returnyoutubedislikeapi.com`; turn it off in the popup to stop that. Privacy policy updated.
- Only settings you never changed follow the new defaults. Anything you set yourself stays as it was.

## [2.3.1] - 2026-12-10

### Added
- “후원하기” (Support) link in the popup footer, opening the Buy Me a Coffee page. Sponsoring is optional and does not unlock anything.

## [2.3.0] - 2026-12-10

### Fixed
- With Shorts blocking on, the whole related-videos column on the right could disappear when YouTube put a Shorts shelf inside it. Only sections that contain nothing but a Shorts shelf are hidden now.
- Hiding Save, Thanks, Download, Clip or Remix now also works when YouTube moves those buttons into the “…” menu on narrower windows. Menus elsewhere (feed and related videos) are not touched.
- Playback speed could drop to 1× while YouTube's own menu still showed 1.5× (the `<video>` element was reset without going through the player). The extension now restores the player's speed when that happens, without overriding speeds picked in YouTube's menu.

### Added
- Option to hide the Hype button on the watch page (also inside the “…” menu).
- Skip sponsor segments using [SponsorBlock](https://sponsor.ajay.app) user submissions (on by default: sponsor, self-promotion, interaction reminders; intro, outro, preview, filler and non-music can be turned on). Lookups send only a 5-character SHA-256 hash prefix of the video ID. Overlapping segments are skipped in one jump, an “Undo” button shows for 5 seconds, and segments are drawn on the progress bar. Stands down when the SponsorBlock extension is installed.

## [2.2.0] - 2026-12-09

### Changed
- Renamed to **SimpleTube – for YouTube** (심플튜브). Name and description are localized (Korean default, English).
- New icon and popup color (indigo to violet) so it no longer resembles the YouTube logo.

## [2.1.1] - 2026-12-09

### Fixed
- Settings now apply to the video you are already watching: turning the default speed off returns to 1×, quality changes apply right away, turning original audio on or off switches the track immediately (off returns to the track YouTube picked), and turning on “auto-captions off” hides captions at once.

### Changed
- Require Chrome 111 or newer (`minimum_chrome_version`), needed for the MAIN-world page script.

## [2.1.0] - 2026-12-09

### Added
- Redesigned settings popup: tabs, toggle switches, speed dial with presets (mouse wheel for 0.05× steps), keyword tags, pill buttons for hidden buttons and start page, automatic dark mode.
- Toolbar icon.

## [2.0.0] - 2026-12-09

### Added
- Playback: lock video quality, original audio instead of auto-dubs, turn off auto-captions, exit fullscreen at the end, remember the speed picked in the player.
- Feed: hide mixes, community posts, topic chip bar, horizontal shelves; hide videos by keyword.
- Watch page: dislike count (Return YouTube Dislike, opt-in); hide comments, related videos, end-screen cards, info cards, watermark, Join and action buttons.
- Links: open description links directly, strip `si`/`pp`/`feature` from shared links, choose the start page.
- Hide the “Shorts” chip in search results.

## [1.0.1] - 2026-12-09

### Fixed
- The player's own speed menu now shows the default speed, so YouTube no longer resets it to 1×.

## [1.0.0] - 2026-12-09

### Added
- Hide Shorts everywhere and send `/shorts/` URLs to Home.
- Default playback speed for every video.
