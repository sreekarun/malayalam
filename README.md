# malayalam
Malayalam learning helper

## കണിക്കൊന്ന പഠനസഹായി — Kanikkonna Companion

A play-along web app for kids using the Malayalam Mission **Kanikkonna (കണിക്കൊന്ന) Certificate Course, Book 1**.
It follows the book's four lessons (ഇതളുകൾ) and points back to the book's page numbers, so a child can
read the book with a grown-up and then practice in the app.

Built with React, TypeScript and Vite.

### What's inside

| Section | What the child does | Book link |
|---|---|---|
| **Lessons 1–4** | Word cards (picture, Malayalam, transliteration, meaning; tap to hear), reading lines, the lesson's letters, and "talk about it" prompts for parents | p.4–87 |
| 🖼️ ചിത്രം നോക്കാം | Picture → word and word → picture matching | |
| 🧩 വാക്കുണ്ടാക്കാം | Build a word from syllable tiles | വാക്കുകൾ ഉണ്ടാക്കാം |
| ❓ അക്ഷരം ഏത്? | Fill in the missing letter | എഴുതാം (e.g. ഭ__ണം, p.35) |
| 🃏 ഓർമ്മക്കളി | Memory game: match each picture with its word | |
| 🐐🐐 ഒന്ന് – പലത് | Singular → plural (ആട് → ആടുകൾ) | p.80–81 |
| 🔉 ശബ്ദമുണ്ടാക്കാം | Animal sounds | p.73 |
| 🤔 കടങ്കഥ | Traditional riddles | p.50 |
| 🔤 അക്ഷരമാല | Full alphabet (15 vowels, 36 consonants, 5 chillu) with example words | p.88 |
| ✏️ എഴുതാം | Trace letters and short words with a finger | |

Stars and settings are saved in the browser on that device.

### Running it

Needs Node.js 22.12 or newer.

```sh
npm install
npm run dev        # http://localhost:5173 (add --host to open it on a phone/tablet on the same Wi-Fi)
npm test           # unit tests (Vitest)
npm run build      # type-check + production build into dist/
npm run preview    # serve the built dist/
```

The built `dist/` folder is fully static and uses relative paths, so it can be hosted anywhere.

### Publishing on GitHub Pages

`.github/workflows/deploy.yml` tests, builds and deploys `main` on every push. One-time setup:
repo **Settings → Pages → Source: GitHub Actions**. The app is then at
`https://<user>.github.io/malayalam/`.

### Audio

Every word, sentence, letter and riddle can be pre-recorded with a natural cloud Malayalam voice. The MP3s ship
inside the app (`public/audio/`), so tap-to-hear works on every device (Mac, iPad, Windows, Android) and offline.
Anything without a recording falls back to the device's own Malayalam voice, if it has one.

To create or update the recordings:

1. Get a key for **one** of these services (both have free tiers that cover this app many times over):
   * **Google Cloud Text-to-Speech:** create a project, enable the *Cloud Text-to-Speech API*, and create an API key.
   * **Azure AI Speech:** create a *Speech* resource and copy its key and region.
2. Put it in `.env.local` in the project folder. This file is git-ignored, so the key never gets committed.
   ```sh
   GOOGLE_TTS_API_KEY=...
   # or
   AZURE_SPEECH_KEY=...
   AZURE_SPEECH_REGION=centralindia
   # optional: pick a voice (see: npm run audio -- --list)
   TTS_VOICE=ml-IN-Wavenet-A
   ```
3. Run `npm run audio`. Only new or changed phrases are recorded. Add `--prune` to delete files no longer used,
   `--dry-run` to preview, and `--list` to see the voices.
4. Commit `public/audio/` and `src/audio/manifest.json`.

The list of phrases comes from `src/audio/phrases.ts`. Add to it when you make something new tappable; a unit
test checks that everything the games read aloud is on the list.

### Fonts

The app bundles three traditional-script Malayalam fonts from [Swathanthra Malayalam Computing](https://smc.org.in/fonts/)
(SIL Open Font License) in `src/assets/fonts/`, so conjuncts like ക്ക, ന്ത and ത്തു render the way the textbook prints
them, even offline. **Manjari** is the default. **Rachana** (book style) and **Gayathri** can be picked in ⚙️ Settings.

### Project layout

```
index.html                     Vite entry page
src/
  main.tsx                     mounts <App/>, imports styles
  App.tsx                      providers + routes (hash router)
  types.ts                     shared types (Word, Lesson, GameKind, …)
  data/                        content: lessons, alphabet, extras (plurals, sounds, riddles)
  audio/                       phrases.ts (everything that can be read aloud) + manifest.json (phrase → mp3)
  lib/                         plain logic: akshara splitting, random, word pools, speech, sound effects
  state/                       React context: settings + stars (persisted), toast
  hooks/useSpeak.ts            speak text, explaining once if there's no Malayalam voice
  components/                  shared UI: TopBar, WordCard, GameGrid, Modal, SettingsDialog,
                               FinishScreen, TraceCanvas, Speakable, pictures/ (hand-drawn SVGs)
  games/                       registry, question generators, QuizGame, WordBuilder, MemoryGame
  pages/                       one component per route
  styles/                      base, layout and per-feature CSS
  assets/                      fonts and Kanikkonna garland backgrounds
public/audio/                  pre-recorded MP3s
tools/generate-audio.mjs       records the MP3s: npm run audio
tools/konna-garland.js         regenerates the garlands: npm run garland
```

| Route | Page |
|---|---|
| `#/` | Home |
| `#/lesson/:id` | Lesson 1–4 |
| `#/story/:id` | Animated story for lesson 1–4 (scenes in `src/data/stories.tsx`, drawings in `src/components/story/parts.tsx`) |
| `#/games` | All games |
| `#/game/:kind/:scope` | A game (`kind` = picture, build, missing, memory, plural, sounds, riddles; `scope` = lesson id or `all`) |
| `#/alphabet` | Alphabet |
| `#/trace/:set/:index` | Tracing (`set` = `alpha` or `l1`–`l4`) |

**Adding or fixing words:** edit `src/data/lessons.tsx`. Each word is
`w('ml', 'transliteration', 'english', picture, page)`, where `picture` is an emoji, a drawing from
`components/pictures/Pictures.tsx` (e.g. `<Okra />`), or `null`. Words with `null` still show on the lesson page
(with a 📖 page pointer) but are left out of the picture games.

### Usage counts

The live site counts visits with [GoatCounter](https://www.goatcounter.com), which sets no cookies and
stores no personal data, so there is no consent banner. The dashboard is at https://sreekarun.goatcounter.com.
Because routes live after the `#`, the app reports each screen itself (`src/lib/analytics.ts`), plus a few
anonymous events:

| Event | Meaning |
|---|---|
| `game/<kind>/finished`, `game/<kind>/perfect` | A game was finished, or finished with every answer right |
| `story/<id>/finished` | A story was watched to the end |
| `trace/<letter>/<n>-stars` | A tracing result, which shows the letters children find hardest |
| `feedback/<activity>/<loved\|okay\|not-really>` | The "Did you like it?" faces after a game (`game/<kind>`), story (`story/<id>`) or tracing (`trace/<set>`). Asked once per activity per visit |
| `elephant/visit`, `elephant/answer` | The trivia elephant came by, or a child revealed its answer |

Nothing is counted on `localhost`.

### Credits

- **[Malayalam Mission](https://mm.kerala.gov.in/)**, Department of Cultural Affairs, Government of Kerala,
  created the *Kanikkonna* curriculum and Book 1 textbook that this app follows.
- **[GAMA Malayalam Academy](https://gamaatl.org/language-classes/)** (Greater Atlanta Malayalee Association)
  runs the Malayalam classes that inspired this app.

This is an independent companion for learners. It is not an official Malayalam Mission or GAMA product.

### Note on content

The textbook belongs to Malayalam Mission, Department of Cultural Affairs, Government of Kerala.
This app doesn't copy the book's illustrations, poems or stories. It uses the lesson vocabulary,
short practice sentences and page references so children can go back to the book itself.

### Container image

`.github/workflows/image.yml` builds a multi-arch (amd64 + arm64) nginx image on every push to `main` and
publishes it to `ghcr.io/sreekarun/malayalam` with two tags: `sha-<commit>` (immutable; use this for deployments)
and `latest`. Tests run inside the build, so a failing test means no image.

```sh
docker build -t malayalam .
docker run --rm -p 8080:80 malayalam   # http://localhost:8080
```

The image is deployed to Kubernetes with Flux from the `kube-flux-test` repo.
