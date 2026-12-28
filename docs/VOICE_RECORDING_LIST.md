# Voice Recording List — Little Omar (EN & AR)

Android WebView generally does not ship Web Speech synthesis voices, so `sfx.js` now looks for **bundled recorded MP3 clips** at:

- `audio/en/<clip_id>.mp3`
- `audio/ar/<clip_id>.mp3`

If a clip is missing, the player gracefully falls back to Web Audio chimes (and Web Speech on desktop browsers). Record in a quiet room, warm encouraging parent tone, mono 44.1 kHz MP3 (~64–96 kbps), trimmed tightly with ~100 ms silence head/tail.

## Core Reaction Clips

| Clip ID | English (`audio/en/<id>.mp3`) | Arabic (`audio/ar/<id>.mp3`) |
|---|---|---|
| `yay_1` | Yay! | أحسنت! |
| `yay_2` | Awesome! | يا سلام! |
| `yay_3` | Great job! | ممتاز! |
| `try_1` | Let's try this one! | لنجرّب هذا المكان! |
| `try_2` | Almost! Try again! | قريب جداً! حاول مجدداً! |
| `level_complete` | Hooray! Level complete! | يا سلام! أنهيت المستوى! |

## Optional Level Prompt Clips

Record after P1 finalizes the 3-step picture routine levels:

| Clip ID | English | Arabic |
|---|---|---|
| `prompt_lvl_1` | Let's put books on the shelf and toys in the box! | هيا نضع الكتب على الرف والألعاب في الصندوق! |
| `prompt_lvl_2` | Clean up after play! Clothes go in the basket, toys in the chest. | هيا نرتّب بعد اللعب! الملابس في السلة والألعاب في الصندوق. |
| `prompt_lvl_5` | Kitchen helpers! Fruit in the bowl, food scraps in the compost bin. | مساعد المطبخ! الفواكه في الطبق وبقايا الطعام في سلة السماد. |
| `try_with_parents` | Now you try with Mama or Baba! | الآن جرّب مع ماما أو بابا! |

## Capacitor / Android Packaging

Once recorded, drop the `audio/` folder in the repo root and add `audio` to the `cp` step in `.github/workflows/build-and-publish-android.yml` so clips bundle inside `www/audio/`.
