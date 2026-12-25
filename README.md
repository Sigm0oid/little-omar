# little-omar — 100 Progressive Ethics & Tidy-Room Tasks (Ages 2–5)

A bright, chunky **cartoon-style website + Android mobile app** designed for toddlers aged **2 to 5**, featuring **10 progressive levels × 10 tasks = 100 real drag-and-drop & tap-to-place tasks** with **actual illustrated SVG furniture** (wooden bookshelf, toy chest, laundry hamper).

![little-omar Preview](docs/screenshot_preview.png)

## Features (v1.0)
- **100 Interactive Tasks across 10 Levels** (`tasks_100.js`): Tidy Bookshelf, Clean After Play, Kind Heart Choices, Bismillah & Alhamdulillah, Kitchen Helpers, Nature Care (Amanah), Greeting & Manners, Bedroom Night Routine, Mosque & Prayer Ready, and Little Omar Champion.
- **Strict Level Progression**: Level 1 is open; **Level 2 requires completing Level 1** (and so on through Level 10), saved automatically in `localStorage`.
- **Real Illustrated Furniture Drop Zones**: Drag books onto the actual wooden **Top Bookshelf**, toys into the **Toy Chest**, and socks into the **Laundry Basket** (plus effortless tap-to-place for tiny fingers!).
- **Bilingual (EN + AR RTL)** & **Parent Gate** math lock before paid tiers.
- **Website + Android Mobile App**: PWA (`manifest.json`) + Capacitor Android (`package.json`, `capacitor.config.json`).

## GitHub Actions: Simple v1 APK Build (No Google Cloud Needed!)
Workflow: [`.github/workflows/build-and-publish-android.yml`](.github/workflows/build-and-publish-android.yml)
- Runs automatically on every push to `main`, `v*` tag, or manual trigger.
- Builds and uploads **`little-omar-v1-apk`** (`app-debug.apk`) ready to install directly on any Android phone!
- Google Play Console signing & publishing can be added later once you're ready for store release.

## Quick Start (Web)
Open `index.html` in any browser — zero build step required!
