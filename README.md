<p align="center">
  <img src="assets/logo.png" width="150" alt="CosmoTab logo">
</p>

<h1 align="center">CosmoTab</h1>

<p align="center">
  <strong>A window to the universe in every new tab.</strong><br>
  A live 3D Earth, weather, now-playing controls, bookmarks and search — in one calm, glassy interface.
</p>

<p align="center">
  <a href="README.md"><img src="assets/English.png" height="40" alt="English"></a>
  &nbsp;
  <a href="README_RU.md"><img src="assets/Русский.png" height="40" alt="Русский"></a>
</p>

<p align="center">
  <img src="https://img.shields.io/badge/Firefox-supported-FF7139?style=for-the-badge&logo=firefoxbrowser&logoColor=white" alt="Firefox">
  <img src="https://img.shields.io/badge/Firefox%20Android-supported-FF7139?style=for-the-badge&logo=firefoxbrowser&logoColor=white" alt="Firefox for Android">
  <img src="https://img.shields.io/badge/Chrome-supported-4285F4?style=for-the-badge&logo=googlechrome&logoColor=white" alt="Chrome">
  <img src="https://img.shields.io/badge/version-2.6.19-8A7BFF?style=for-the-badge" alt="Version 2.6.19">
  <img src="https://img.shields.io/badge/license-MIT-3FB950?style=for-the-badge" alt="MIT License">
</p>

<p align="center">
  <img src="assets/preview.png" width="100%" alt="CosmoTab — 3D Earth, clock, bookmarks, weather and search">
</p>

---

## About

**CosmoTab** turns every new tab into a quiet window to space.

Instead of another blank page or a wall of widgets, it gives you a slowly turning Earth, a handful of useful tools, and nothing that gets in the way. Everything is local, fast, and designed to feel like a small piece of the cosmos.

## Features

- **A living 3D solar system.** Earth with an independent cloud layer, the Moon, a ringed planet and distant worlds. Drag to rotate with inertia, then let go — Earth and the Moon glide back to their orbit, while a comet occasionally crosses the sky. The Moon now passes both behind and in front of Earth.
- **Seasonal lighting with manual control.** Auto day/night based on the season and local time. From dusk the shadow creeps forward in tiny, imperceptible steps every minute, plus four modes: auto, day, 50/50 and night.
- **Winter world map.** In December–February the northern continents and the Arctic are covered with snow and ice, then return to the usual map in spring.
- **Weather without the noise.** Current conditions and daily range for 30 cities, Celsius or Fahrenheit, powered by `wttr.in` with an Open-Meteo fallback and one-click retry.
- **Now playing, everywhere.** CosmoTab picks up audio from other tabs and shows artwork, title, artist, source and a seekable timeline in a compact glass panel.
- **Search the way you like.** Google, Yandex, Bing or DuckDuckGo, plus an optional AI mode with Google AI, ChatGPT, DeepSeek or Gemini.
- **Image and file attachments, two ways.** Add images or other files with the plus button, paste images, or drop them onto the search bar. Images go to Google AI or Lens; other files open in a new tab.
- **A tab grid that grows with you.** Choose any grid from 3 × 3 to 5 × 4 with the visual editor in Settings. The grid widens with the column count instead of squeezing the tiles, and pages switch with the arrows and dots.
- **Drag to arrange.** Drop a tab near the edge of another to move it left, right, above or below; drop it in the centre to create a folder.
- **Tabbed settings.** General, Tabs, Planet and Weather sections keep every option one click away.
- **A player with real controls.** Previous, play/pause and next buttons in a liquid-glass panel. Pause keeps the panel visible so you can resume from the new tab.
- **Bilingual and configurable.** English and Russian, two layouts, weather on/off, city and temperature units.
- **Private by design.** No accounts, no telemetry, no remote code. Your settings and bookmarks stay in local storage.
- **Fixed composition.** Page zoom shortcuts and pinch zoom are disabled, and the search field expands without moving the planets, so the layout stays exactly as designed.

## Layouts

Prefer search at the bottom, or everything out of the way at the top? CosmoTab supports both — the choice is saved instantly.

<p align="center">
  <img src="assets/layout-bottom.png" width="76%" alt="Search on top, player and weather at the bottom">
  &nbsp;
  <img src="assets/mobile.png" width="20%" alt="CosmoTab on mobile">
</p>

On narrow screens the player and weather move below the bookmarks instead of covering them.

## Image search

<p align="center">
  <img src="assets/attachment.png" width="76%" alt="CosmoTab image attachment preview">
</p>

Add files with the plus button to the right of the search bar, paste images with `Ctrl+V`, or drop them onto the search bar. Images appear as thumbnails and other files as chips with their extension. Attachments are not sent immediately: the search field expands upward while the input row stays in place. You can type a question about the image in the search bar. Send it with the paper-plane button on the right; pressing Enter does not send an attachment. Up to 10 files can be added; several images are combined into one collage before upload. If only non-image files are attached, the send button opens them in a new tab. Images are recognized by MIME type and by file extension.

For text search, the AI selector in Settings sends your query to Google AI, ChatGPT, DeepSeek or Gemini. Images always open through Google AI Mode or Google Lens.

## Bookmark folders

<p align="center">
  <img src="assets/folders.png" width="76%" alt="CosmoTab bookmark folder">
</p>

Choose **Folder** in the add dialog to create a folder. It opens as a transparent 3×3 panel over the bookmark grid, with its name centered above the folder. Click the name to rename it. Add bookmarks inside, drag bookmarks into folders, or drag a bookmark outside the panel to move it back to the main grid. Dropping one bookmark onto another creates a new folder with both. Drop it near an edge instead to move it left, right, above or below. Click outside the tiles or press `Esc` to close.

## Player

<p align="center">
  <img src="assets/player-controls.png" width="76%" alt="CosmoTab media player controls">
</p>

The liquid-glass player has previous, play/pause and next controls. Pausing no longer hides it: the panel stays on the new tab and the same button resumes playback. Previous and next use the site's own controls when available and fall back to media keys.

The glass of the player and weather widget is rendered by [LiquidGlass](https://github.com/ybouane/liquidglass) (MIT): WebGL shaders add refraction, blur, chromatic aberration, specular highlights and a soft shadow. If WebGL or the library is unavailable, the CSS glass remains as a fallback.

## Settings

<p align="center">
  <img src="assets/settings.png" width="72%" alt="CosmoTab settings">
</p>

- **Interface language** — English or Russian. English is used until you change it explicitly.
- **Layout** — search at the bottom (classic) or search at the top with player and weather at the bottom.
- **Earth lighting** — auto by season and time, day, 50/50 or night.
- **Search provider** — Google, Yandex, Bing, DuckDuckGo, plus an AI selector for Google AI, ChatGPT, DeepSeek or Gemini.
- **Weather** — enable or disable, choose a city, switch between °C and °F.
- **Tabs** — visual grid editor from 3 × 3 to 5 × 4, folders, export to JSON, import from JSON, restore the default set.

Settings are grouped into **General**, **Tabs**, **Planet** and **Weather** tabs.

## Install

| Browser | Steps |
| --- | --- |
| **Firefox** | Open `about:debugging` → **This Firefox** → **Load Temporary Add-on** → select `manifest.json`. To use CosmoTab as your home page, set Firefox to open your home page on startup. |
| **Firefox for Android** | Install a signed XPI (AMO or self-distributed), then open CosmoTab from the extensions menu. Android does not support replacing the new-tab page. |
| **Chrome / Chromium** | Open `chrome://extensions` → enable **Developer mode** → **Load unpacked** → select the `chrome` folder. |

The `chrome` folder is already generated in this repository. After changing the shared source files, rebuild it:

```bash
node build-chrome.js
```

More details and troubleshooting: [INSTALL.md](INSTALL.md).

## Firefox for Android

Firefox for Android does not let extensions replace the new-tab page. CosmoTab still installs and runs there: tap the CosmoTab icon in the extensions menu to open it in a regular tab. On first install it opens automatically.

Minimum versions: Firefox 140 and Firefox for Android 142 — the Android requirement comes from `data_collection_permissions` in the manifest. The GitHub zip is meant for temporary desktop loading; Android needs a signed XPI.

## Tech

- Manifest V3, vanilla HTML, CSS and JavaScript — no framework, no build step for the main page.
- Three.js bundled locally in `lib/three.min.js`; textures are shipped with the extension, so nothing is fetched from a CDN.
- A small WebExtension adapter keeps `browser.*` (Firefox) and `chrome.*` (Chromium) working from the same code.
- Weather comes from `wttr.in` first and Open-Meteo second.
- A background script powers the Android toolbar button and the image-search AI Mode handoff.
- Minimum Firefox: 140 desktop, 142 Android (`data_collection_permissions`).
- The Chromium package is generated by `build-chrome.js`.

## Project structure

```text
.
├── index.html          # New-tab page
├── style.css           # Layout, glass UI, responsive rules
├── script.js           # Scene, weather, media, bookmarks, settings
├── background.js       # Toolbar action and image-search handoff
├── manifest.json       # Firefox / Manifest V3 entry point
├── build-chrome.js     # Generates the Chromium build
├── chrome/             # Ready-to-load Chromium extension
├── icons/              # Bookmark icons
├── textures/           # Earth, Moon and history textures
├── lib/three.min.js    # Bundled Three.js
├── README.md
├── README_RU.md
└── INSTALL.md
```

## Privacy

CosmoTab does not collect analytics or personal data. Settings and bookmarks are stored locally in your browser. The only network requests are for weather data and the search page you choose to open. Images added for AI or Lens search are sent to Google only when you confirm the attachment.

## License

Released under the [MIT License](LICENSE).

---

<p align="center">
  <strong>CosmoTab — a piece of the universe in every tab.</strong><br>
  Made with love.
</p>
