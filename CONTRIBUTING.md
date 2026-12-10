# Contributing

Thanks for helping. Issues and pull requests are welcome in English or Korean.

## Reporting a broken feature

YouTube changes its page structure often, so most bugs are a selector that stopped matching. A good report has:

- the page (Home, Search, a watch page, a channel tab…) and its URL
- what should be hidden or changed, and what you see instead
- a screenshot
- your YouTube UI language and Chrome version

## Development

There is no build step and no dependencies.

1. Open `chrome://extensions`, turn on **Developer mode**, click **Load unpacked**, and pick the `extension/` folder.
2. Edit files, then press reload (↻) on the extension card and refresh the YouTube tab.
3. To open the popup as a full tab for debugging: `chrome-extension://<extension-id>/popup.html`.

### Where things live

| File | Runs in | Does |
|---|---|---|
| `defaults.js` | content script + popup | Every setting and its default |
| `content.css` | page | All hide rules, gated by `html.ytfx-<setting>` classes |
| `content.js` | isolated world | Applies classes, Shorts URL guard, keyword filter, link fixes, dislike count, passes settings to `main.js` |
| `sponsorblock.js` | isolated world | SponsorBlock segment lookup (hash prefix), skipping, undo toast, progress-bar marks |
| `main.js` | MAIN world | YouTube player API: speed, quality, audio track, captions, clipboard cleanup |
| `popup.*` | extension popup | Settings UI |

### Rules

- **Hide, don't remove.** Use CSS `display: none` through a class on `<html>`. Never delete YouTube's nodes; it breaks re-renders and other extensions.
- **Off means untouched.** With an option off, the page must look exactly like stock YouTube.
- **No new permissions or network calls** without discussing it in an issue first. Anything that sends data out must send only what the feature needs, have its own switch to turn it off, and be listed in `PRIVACY.md`.
- **No remote code, no analytics, no dependencies.**
- **Label-based selectors need both languages.** If you match an `aria-label`, include the English and Korean labels.

### Before opening a pull request

- Test with the option on and off, on a fresh page load and after navigating inside YouTube (it is a single-page app).
- Check a watch page, Home and Search at least.
- Update `CHANGELOG.md` under `[Unreleased]`.
- If you add a setting, add it to both READMEs' feature tables.

## Releasing

1. Bump `version` in `extension/manifest.json` and move `[Unreleased]` in `CHANGELOG.md` to the new version.
2. Run `./scripts/build.sh`.
3. Create a GitHub release with the zip from `dist/`, and upload the same zip to the Chrome Web Store.
