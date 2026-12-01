# malayalam
Malayalam learning helper

## കണിക്കൊന്ന കൂട്ടുകാരൻ — Kanikkonna Companion

A play-along web app for kids using the Malayalam Mission **Kanikkonna (കണിക്കൊന്ന) Certificate Course, Book 1**.
It follows the book's four lessons (ഇതളുകൾ) and points back to the book's page numbers, so a child can
read the book with a grown-up and then practise in the app.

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
| 🔤 അക്ഷരമാല | Full alphabet with example words | p.88 |
| ✏️ എഴുതാം | Trace letters and short words with a finger | |

Stars earned in the games are saved in the browser on that device.

### Running it

It's a plain static site with no build step and no dependencies.

* **Quickest:** open `index.html` in a browser.
* **On a tablet or phone on the same Wi-Fi:** run `python3 -m http.server 8000` in this folder, then open
  `http://<your-computer's-IP>:8000` on the device.
* **To share it:** publish the folder on any static host (GitHub Pages, Netlify, Vercel).

### Audio

Tap-to-hear uses the browser's built-in text-to-speech and only works when the device has a Malayalam
(`ml-IN`) voice. Chrome on Android usually has one. Most desktop browsers and iOS don't, so a grown-up
reads aloud instead. The settings screen (⚙️) shows whether a voice was found.

### Fonts

The app bundles three traditional-script Malayalam fonts from [Swathanthra Malayalam Computing](https://smc.org.in/fonts/)
(SIL Open Font License) in `assets/fonts/`, so conjuncts like ക്ക, ന്ത and ത്തു render the way the textbook prints them,
even offline. **Manjari** is the default. **Rachana** (book style) and **Gayathri** can be picked in ⚙️ Settings.

### Project layout

```
index.html            page shell + fonts
assets/css/style.css  all styling
assets/js/data.js     lesson content: vocabulary, sentences, plurals, sounds, riddles, alphabet
assets/js/ml.js       helpers: Malayalam syllable (akshara) splitting, speech, sound effects, storage
assets/js/app.js      screens, games, router
assets/js/pictures.js hand-drawn SVG pictures for words with no emoji
assets/img/           Kanikkonna flower garlands used as the background
tools/konna-garland.js  regenerates the garlands: node tools/konna-garland.js assets/img
```

To add or fix words, edit `assets/js/data.js`. Each word is
`w('ml', 'transliteration', 'english', 'emoji-or-null', page)`. Words with `null` for the emoji
still show on the lesson page (with a 📖 page pointer) but are left out of the picture games.

### Note on content

The textbook belongs to Malayalam Mission, Department of Cultural Affairs, Government of Kerala.
This app doesn't copy the book's illustrations, poems or stories. It uses the lesson vocabulary,
short practice sentences and page references so children can go back to the book itself.
