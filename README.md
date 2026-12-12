<p align="center"><b>English</b> | <a href="README.ko.md">한국어</a></p>

<p align="center">
  <img src="docs/media/icon-512.png" alt="SimpleTube icon: a white double chevron in an indigo-to-violet rounded square" width="112" height="112">
</p>

<div align="center">

# SimpleTube <sub>for YouTube</sub>

**A Chrome extension that hides YouTube Shorts and plays every video at the speed you set.**

The popup and SponsorBlock notices follow Chrome’s interface language: Korean for Korean, English for all other languages.

<a href="https://chromewebstore.google.com/detail/goehjhlmcanjeleebcjfaffmneahammn"><img src="https://img.shields.io/badge/Chrome_Web_Store-Install-5b4ff0?style=for-the-badge&logo=googlechrome&logoColor=white" alt="Install from the Chrome Web Store" height="44"></a>
<a href="https://github.com/damu-u/simpletube/releases/latest"><img src="https://img.shields.io/badge/Download-zip-555?style=for-the-badge&logo=github&logoColor=white" alt="Download the latest release" height="44"></a>

![Manifest](https://img.shields.io/badge/Manifest-V3-4285F4?logo=googlechrome&logoColor=white)
[![Version](https://img.shields.io/github/v/release/damu-u/simpletube?label=version&color=7c4dff)](https://github.com/damu-u/simpletube/releases/latest)
[![Downloads](https://img.shields.io/github/downloads/damu-u/simpletube/total?label=downloads&color=5b4ff0)](https://github.com/damu-u/simpletube/releases)
![Dependencies](https://img.shields.io/badge/dependencies-0-brightgreen)
![Tracking](https://img.shields.io/badge/tracking-none-brightgreen)
[![License](https://img.shields.io/badge/license-MIT-blue)](LICENSE)
![Views](https://hits.sh/github.com/damu-u/simpletube.svg?label=views&color=4c8bf5)
[![Buy Me a Coffee](https://img.shields.io/badge/Buy_Me_a_Coffee-support-ffdd00?logo=buymeacoffee&logoColor=black)](https://buymeacoffee.com/damuu)

<img src="docs/media/hero.gif" alt="The same YouTube search results shown with the extension off and on. When on, the Shorts chip, the Shorts shelf and the Shorts entry in the side menu disappear" width="800">

<sub>Real YouTube search results, captured with the extension off and on. Only the top-right account buttons are hidden for privacy. The UI language in the captures is Korean.</sub>

[Demo](#demo) · [Features](#features) · [Install](#install) · [How it works](#how-it-works) · [Privacy](#privacy) · [Comparison](#comparison) · [FAQ](#faq) · [Contributing](#contributing)

</div>

---

## About

It does the settings you would otherwise change by hand on every video. When a video opens, dubbed videos play in their original language, Shorts are left out of the lists, and the dislike count is back next to the like button. Turn on a default speed and every video starts at it.

Sponsor reads and self-promotion inside videos are skipped using times submitted by [SponsorBlock](https://sponsor.ajay.app) users, the same data ReVanced uses.

There are more options, such as locking the quality or hiding comments, recommendations and buttons. They are off by default. Settings are saved in Chrome's sync storage.

## Demo

<table>
<tr>
<td align="center" colspan="3"><img src="docs/media/sponsorblock.jpg" alt="Watch page of an animated cat video right after a self-promotion segment was skipped: a notice reading (in Korean) 'self-promotion, intro skipped' with an Undo button; related videos are hidden" width="800"><br><b>SponsorBlock: skips the segment and shows Undo for 5 seconds</b></td>
</tr>
<tr>
<td align="center" colspan="3"><img src="docs/media/watch.png" alt="Watch page of a cat video with a Korean auto-dub: the player settings show the audio track set to English (US) original and playback speed 1.5; a dislike count is shown next to the dislike button; related videos are hidden" width="800"><br><b>Original audio · 1.5× speed · dislike count</b></td>
</tr>
<tr>
<td align="center" width="33%"><img src="docs/media/popup-light.jpg" alt="Settings popup, Playback tab: SponsorBlock switch and segment types (sponsor, self-promotion and interaction selected)" width="240"><br><b>Pick which segments to skip</b></td>
<td align="center" width="33%"><img src="docs/media/popup-feed.jpg" alt="Settings popup, Feed tab: keyword filter switch with three keyword tags" width="240"><br><b>Hide videos by keyword</b></td>
<td align="center" width="33%"><img src="docs/media/popup-dark.jpg" alt="Settings popup in dark mode, Watch tab: button list with end-screen cards, info cards and Ask selected for hiding" width="240"><br><b>Follows dark mode</b></td>
</tr>
</table>

Changes apply to open YouTube tabs right away, without a reload.

## Features

| Area | Feature | Default |
|---|---|---|
| **Shorts** | Hide Shorts on Home, Subscriptions, Search, recommendations, channel tabs and menus; hide the “Shorts” search chip; send `/shorts/…` URLs to Home | On |
| **Playback** | Default playback speed (0.25×–4×) | Off (starts at 1.25× when turned on) |
| | Original audio instead of auto-dubs | On |
| | Remember the speed you pick in the player as the new default | Off |
| | Lock video quality (best, 4K, 1440p, 1080p, 720p, 480p) | Off |
| | Turn off auto-captions · exit fullscreen when a video ends | Off |
| | **SponsorBlock**: skip sponsor segments submitted by users ([sponsor.ajay.app](https://sponsor.ajay.app) data). Choose what to skip: sponsor, self-promotion, interaction reminders, intro, outro, preview, filler, non-music. An “Undo” button shows for 5 s after each skip; segments are marked on the progress bar | On (sponsor, self-promotion, interaction) |
| **Feed** | Hide mixes, community posts, the topic chip bar, horizontal shelves, the “Get more from memberships” shelf on Home | Off |
| | Hide videos whose title or channel contains a keyword | Off |
| **Watch page** | Show dislike count ([Return YouTube Dislike](https://returnyoutubedislike.com) estimate) | On |
| | Hide comments, related videos, end-screen cards, info cards, channel watermark | Off |
| | Hide Share · Ask (AI) · Save · Download · Clip · Thanks · Remix · Hype · Join buttons | Off |
| **Links & start** | Open description links directly, skipping YouTube's redirect page | On |
| | Strip tracking parameters (`si`, `pp`, `feature`) from shared and copied links | On |
| | Change the start page (Subscriptions, Watch later, History, and more) | Home |

Blocking YouTube's own ads (pre-rolls and so on) is left out; use uBlock Origin or AdGuard. If the SponsorBlock extension is installed, SimpleTube's segment skipping stands down so segments are not skipped twice.

## Install

**From the Chrome Web Store (recommended)**

Install [SimpleTube – for YouTube](https://chromewebstore.google.com/detail/goehjhlmcanjeleebcjfaffmneahammn) and it updates automatically.

**From a release**

1. Download `simpletube-<version>.zip` from the [latest release](https://github.com/damu-u/simpletube/releases/latest) and unzip it.
2. Open `chrome://extensions` and turn on **Developer mode** (top right).
3. Click **Load unpacked** and choose the unzipped folder.
4. Pin **SimpleTube** from the puzzle icon in the toolbar to open its settings in one click.

**From source**

```bash
git clone https://github.com/damu-u/simpletube.git
```

Then pick the `simpletube/extension` folder in step 3. After editing the code, press reload (↻) on `chrome://extensions`.

Requires Chrome 111 or newer. Also on the [Chrome Web Store](https://chromewebstore.google.com/detail/goehjhlmcanjeleebcjfaffmneahammn).

## How it works

<p align="center"><img src="docs/media/architecture.svg" alt="Diagram: the popup saves to chrome.storage.sync; the content script receives changes and applies CSS classes and passes settings to the page script; the page script calls the YouTube player API. Outside requests are the SponsorBlock lookup (5-character hash prefix) and the opt-in dislike count" width="100%"></p>

1. **One place for settings.** The popup writes to `chrome.storage.sync`, and the content script in every open YouTube tab picks it up through `onChanged`. Defaults live in one file, [`defaults.js`](extension/defaults.js).
2. **Hiding is CSS.** Each hide option adds a `ytfx-<setting>` class to `<html>`, and rules in [`content.css`](extension/content.css) set the matching elements to `display: none`. Nothing is removed from the page, so turning an option off restores it instantly, and YouTube's re-renders never flash hidden content.
3. **Shorts URLs are guarded.** YouTube is a single-page app, so the URL changes without a page load. `yt-navigate-start/finish` events plus a 0.5-second check send any `/shorts/…` URL back to Home.
4. **Playback goes through the player API.** If you only change the `<video>` element, YouTube soon resets speed, quality, audio track and captions. So [`main.js`](extension/main.js) runs in the page's own context (MAIN world) and calls `setPlaybackRate`, `setPlaybackQualityRange` and `setAudioTrack` on `#movie_player`. The content script hands it settings through a `data-ytfx-cfg` attribute.
5. **Finding the original audio.** Each audio track ID carries an encoded marker; the track marked `original` is selected. This happens once per video, so if you then pick another language yourself, it stays.
6. **Remembering speed, carefully.** Speed changes made by the extension, and the reset YouTube does right after a video loads, are ignored. Only a change you make during playback becomes the new default.

There are no external libraries and no build step; the files in `extension/` run as they are.

## Privacy

| What | Details |
|---|---|
| Stored | Settings only, in `chrome.storage.sync`. They stay within your Chrome sync; the developer cannot see them. |
| Sent out | With segment skipping on, opening a video asks `sponsor.ajay.app` for its segments. Instead of the video ID, only the first 5 characters of its SHA-256 hash are sent, so the server cannot tell which of the matching videos you are watching. “Show dislike count” (on by default) sends the video ID to `returnyoutubedislikeapi.com`; turn it off and nothing goes there. |
| Permissions | `storage` (save settings) and access to `youtube.com` (page cleanup and playback settings). No other sites, tabs, history or cookies. |
| Analytics & ads | None. |

Full text: [Privacy policy](PRIVACY.md) (also at https://damu-u.github.io/simpletube/privacy).

## Comparison

There are several ways to make YouTube behave the way you want. This compares approaches, not specific products.

| | SimpleTube | Several single-purpose extensions | uBlock cosmetic filters | Userscripts (Tampermonkey) | YouTube settings only |
|---|---|---|---|---|---|
| Hide Shorts + block Shorts URLs | Yes | Varies | Hide only; URL blocking is separate | Write your own | No |
| Default speed for every video | Yes, matches the player menu | Varies | No | Write your own | No, per video |
| Force original audio | Yes | Rare | No | Write your own | No |
| How you configure it | Switches in a popup | Each extension separately | Filter syntax | Edit code | Menus |
| Extra requirements | None | Installing and maintaining several | uBlock | A userscript manager | None |
| Data sent out | Segment lookup (5-char hash prefix), dislike count (video ID); both can be turned off | Varies | Filter list updates | Varies per script | n/a |

Filters and userscripts can do the same things, but you write them yourself and fix them when YouTube changes.

## FAQ

### What is SimpleTube?
SimpleTube is an open-source Chrome extension that cleans up YouTube on desktop. It hides and blocks Shorts, sets a default playback speed and quality for every video, plays the original audio instead of auto-dubs, and hides the parts of the feed and watch page you don't want.

### Can I watch Shorts in the regular player instead?
Not right now. As of December 2026, YouTube's server redirects a Short's `watch?v=` URL back to `/shorts/` (HTTP 303), and opening the embed player directly fails with error 152-4. So Shorts URLs go to Home.

### My speed sometimes falls back to 1×.
Another speed extension running at the same time can overwrite the value. Keep only one enabled. Some settings are not applied while an ad is playing.

### Hiding a button doesn't work.
Buttons such as Share, Save and Clip are found by their visible label (aria-label). Only the **English and Korean** YouTube UI are supported for now. If you use another language, please open an issue.

### Something stopped being hidden after a YouTube update.
When YouTube changes its page structure, a CSS selector can stop matching. Please open an [issue](https://github.com/damu-u/simpletube/issues) with a screenshot of the page and the element.

### Does it block ads?
It does not block YouTube's ads; use uBlock Origin or AdGuard. It does skip sponsor segments inside videos (SponsorBlock data). SimpleTube only hides elements and never removes them, so it stays out of their way.

### Where does my watch history go?
SimpleTube does not read or send your watch history. Segment skipping sends the first 5 characters of the video ID's hash to the SponsorBlock server, and “Show dislike count” (on by default) sends the ID of the video you are watching to the Return YouTube Dislike API. Turning either off stops that request.

### Does it work in other browsers?
It is developed and tested on Chrome 111+. Chromium-based browsers such as Edge, Brave and Whale can load it the same way, but they have not been tested. Firefox and Safari are not supported.

### Does it work in the YouTube mobile app?
No. It is for youtube.com in a desktop browser.

## Build from source

```bash
./scripts/build.sh   # dist/simpletube-<version>.zip (for the Chrome Web Store)
```

There is no build step: the `extension/` folder is the extension, and the script only zips it.

```
extension/   the extension (manifest.json, content.js, main.js, content.css, popup.*)
docs/        GitHub Pages: privacy policy, README media
scripts/     build script
```

## Contributing

Issues and pull requests are welcome. Please read [CONTRIBUTING.md](CONTRIBUTING.md) first.

**Add a hide option in 4 steps:**

1. Add `hideSomething: false` to [`defaults.js`](extension/defaults.js). Booleans starting with `hide` become `<html>` classes automatically.
2. Add `html.ytfx-hideSomething <selector>` to the list in [`content.css`](extension/content.css).
3. Add one switch row (`data-k="hideSomething"`) to the right tab in [`popup.html`](extension/popup.html).
4. Turn it on and off and check that the element hides and comes back.

Player features go in [`main.js`](extension/main.js); pass the settings they need from `syncMain()` in [`content.js`](extension/content.js).

## Support

SimpleTube is free, and every feature stays free whether or not you sponsor. If it saves you time and you want to help keep it working as YouTube changes, you can sponsor it here:

- [Buy Me a Coffee](https://buymeacoffee.com/damuu)
- [GitHub Sponsors](https://github.com/sponsors/damu-u)

## License

[MIT](LICENSE). Segment data comes from [SponsorBlock](https://sponsor.ajay.app) and is licensed under [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/).

YouTube is a trademark of Google LLC. SimpleTube is an independent project and is not affiliated with or endorsed by YouTube or Google.
