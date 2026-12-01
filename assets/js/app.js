/* Kanikkonna companion — screens, games and router. */
(function () {
  const { lessons, plurals, sounds, riddles, alphabet } = window.KANI;
  const { aksharas, shuffle, pick, state, save, speak, sfx, toast } = window.ML;
  const app = document.getElementById('app');

  const esc = (s) =>
    String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
  const lessonById = (id) => lessons.find((l) => l.id === Number(id));

  function wordsFor(scope) {
    if (scope !== 'all') return lessonById(scope).words;
    const seen = new Set();
    return lessons.flatMap((l) => l.words).filter((w) => !seen.has(w.ml) && seen.add(w.ml));
  }
  const withPic = (ws) => {
    const seen = new Set();
    return ws.filter((w) => w.e && !seen.has(w.e) && seen.add(w.e));
  };

  function applyPrefs() {
    document.documentElement.classList.toggle('no-tr', !state.showTr);
    document.documentElement.classList.toggle('no-en', !state.showEn);
    document.documentElement.dataset.font = state.font || 'manjari';
    const s = document.getElementById('star-count');
    if (s) s.textContent = state.stars;
  }

  function topbar(title, back) {
    return `<header class="topbar">
      <a class="btn-round" href="${back}" aria-label="Back">←</a>
      <h1 class="topbar-title">${title}</h1>
      <span class="stars-badge" title="Stars">⭐ <b id="star-count">${state.stars}</b></span>
    </header>`;
  }

  // Delegated "tap to hear" for anything with data-say
  app.addEventListener('click', (e) => {
    const el = e.target.closest('[data-say]');
    if (el && !el.closest('.quiz-options')) {
      speak(el.dataset.say);
      el.classList.remove('pop');
      void el.offsetWidth;
      el.classList.add('pop');
    }
  });

  // ================= HOME =================
  function home() {
    app.innerHTML = `
      <header class="hero">
        <div class="hero-row">
          <div>
            <h1 class="hero-title">കണിക്കൊന്ന <span>കൂട്ടുകാരൻ</span></h1>
            <p class="hero-sub en-always">A play-along companion for <i>Kanikkonna</i> Book 1</p>
          </div>
          <div class="hero-actions">
            <span class="stars-badge big">⭐ <b id="star-count">${state.stars}</b></span>
            <button class="btn-round" id="settings-btn" aria-label="Settings">⚙️</button>
          </div>
        </div>
      </header>
      <main class="wrap">
        <h2 class="section-title">ഇതളുകൾ <small class="en">Lessons</small></h2>
        <div class="lesson-grid">
          ${lessons
            .map(
              (l) => `<a class="lesson-card" href="#/lesson/${l.id}" style="--c:${l.color}">
                <span class="lesson-icon">${l.icon}</span>
                <span class="lesson-num">ഇതൾ ${l.id}</span>
                <span class="lesson-title">${l.title}</span>
                <span class="lesson-en en">${l.en}</span>
                <span class="lesson-pages">📖 ${l.pages}</span>
              </a>`
            )
            .join('')}
        </div>
        <h2 class="section-title">കൂടുതൽ <small class="en">More</small></h2>
        <div class="tool-grid">
          <a class="tool-card" href="#/alphabet" style="--c:#9b5de5"><span>🔤</span><b>അക്ഷരമാല</b><small class="en">Alphabet</small></a>
          <a class="tool-card" href="#/trace/alpha/0" style="--c:#f15bb5"><span>✏️</span><b>എഴുതാം</b><small class="en">Trace letters</small></a>
          <a class="tool-card" href="#/games/all" style="--c:#00a6a6"><span>🎮</span><b>കളികൾ</b><small class="en">All games</small></a>
        </div>
      </main>
      ${settingsDialog()}`;
    bindSettings();
  }

  function settingsDialog() {
    const voiceMsg = window.ML.hasVoice()
      ? '🔊 Malayalam voice found — tap words to hear them.'
      : '🔇 No Malayalam voice on this device. Words can still be read aloud by a grown-up. Chrome on Android usually has one (Settings → Text-to-speech).';
    return `<dialog id="settings">
      <form method="dialog">
        <h2>ക്രമീകരണം <small>Settings</small></h2>
        <p class="note">അക്ഷരരൂപം · Font</p>
        <div class="font-pick">
          ${[['manjari', 'Manjari', 'Rounded'], ['rachana', 'Rachana', 'Book style'], ['gayathri', 'Gayathri', 'Soft']]
            .map(([k, name, d]) => `<label style="font-family:'${name}'"><input type="radio" name="font" value="${k}" ${state.font === k ? 'checked' : ''}><b>ക്ക ന്ത</b><small>${name} · ${d}</small></label>`)
            .join('')}
        </div>
        <label class="switch"><input type="checkbox" id="opt-tr" ${state.showTr ? 'checked' : ''}> Show transliteration (pattam)</label>
        <label class="switch"><input type="checkbox" id="opt-en" ${state.showEn ? 'checked' : ''}> Show English meanings</label>
        <p class="note">${voiceMsg}</p>
        <p class="note">Stars are saved on this device only.</p>
        <div class="row">
          <button type="button" class="btn ghost" id="reset-stars">Reset stars</button>
          <button class="btn">ശരി · Done</button>
        </div>
      </form>
    </dialog>`;
  }

  function bindSettings() {
    const dlg = document.getElementById('settings');
    document.getElementById('settings-btn').onclick = () => dlg.showModal();
    document.getElementById('opt-tr').onchange = (e) => { state.showTr = e.target.checked; save(); applyPrefs(); };
    dlg.querySelectorAll('input[name=font]').forEach((r) => (r.onchange = () => { state.font = r.value; save(); applyPrefs(); }));
    document.getElementById('opt-en').onchange = (e) => { state.showEn = e.target.checked; save(); applyPrefs(); };
    document.getElementById('reset-stars').onclick = () => {
      if (confirm('Reset all stars to zero?')) { state.stars = 0; state.best = {}; save(); applyPrefs(); }
    };
  }

  // ================= LESSON =================
  function wordCard(w) {
    const pic = w.e ? `<span class="wc-pic">${w.e}</span>` : `<span class="wc-pic book" title="See the picture in the book">📖<small>p.${w.p}</small></span>`;
    return `<button class="word-card" data-say="${esc(w.ml)}">
      ${pic}
      <span class="wc-ml">${w.ml}</span>
      <span class="wc-tr tr">${w.tr}</span>
      <span class="wc-en en">${w.en}</span>
    </button>`;
  }

  function gameButtons(scope, extras) {
    const g = [
      ['picture', '🖼️', 'ചിത്രം നോക്കാം', 'Picture match'],
      ['build', '🧩', 'വാക്കുണ്ടാക്കാം', 'Build the word'],
      ['missing', '❓', 'അക്ഷരം ഏത്?', 'Missing letter'],
      ['memory', '🃏', 'ഓർമ്മക്കളി', 'Memory game'],
    ];
    const ex = {
      plural: ['plural', '🐐🐐', 'ഒന്ന് – പലത്', 'One & many'],
      sounds: ['sounds', '🔉', 'ശബ്ദമുണ്ടാക്കാം', 'Animal sounds'],
      riddles: ['riddles', '🤔', 'കടങ്കഥ', 'Riddles'],
    };
    (extras || []).forEach((k) => g.push(ex[k]));
    return g
      .map(
        ([k, icon, ml, en]) => `<a class="game-btn" href="#/game/${k}/${scope}">
          <span class="gb-icon">${icon}</span><b>${ml}</b><small class="en">${en}</small>
          ${state.best[k + '-' + scope] ? `<span class="gb-best">⭐ ${state.best[k + '-' + scope]}</span>` : ''}
        </a>`
      )
      .join('');
  }

  function lessonView(id) {
    const l = lessonById(id);
    if (!l) return home();
    app.innerHTML = `
      ${topbar(`ഇതൾ ${l.id}`, '#/')}
      <main class="wrap">
        <section class="lesson-hero" style="--c:${l.color}">
          <span class="lh-icon">${l.icon}</span>
          <div>
            <h2>${l.title}</h2>
            <p class="en">${l.en}</p>
            <p class="lh-pages">📖 പുസ്തകം പേജ് ${l.pages}</p>
          </div>
        </section>

        <h3 class="section-title">കളിക്കാം <small class="en">Play</small></h3>
        <div class="game-grid">
          ${gameButtons(l.id, l.extras)}
          <a class="game-btn" href="#/trace/l${l.id}/0"><span class="gb-icon">✏️</span><b>എഴുതാം</b><small class="en">Trace</small></a>
        </div>

        <h3 class="section-title">വാക്കുകൾ <small class="en">Words — tap to hear</small></h3>
        <div class="word-grid">${l.words.map(wordCard).join('')}</div>

        <h3 class="section-title">അക്ഷരങ്ങൾ <small class="en">Letters in this lesson</small></h3>
        <div class="chip-row">
          ${l.letters.map((ch, i) => `<a class="letter-chip" href="#/trace/l${l.id}/${i}">${ch}</a>`).join('')}
        </div>

        <h3 class="section-title">വായിക്കാം <small class="en">Read together</small></h3>
        <ol class="read-list">
          ${l.read.map((r) => `<li><button class="read-line" data-say="${esc(r.ml)}"><span class="rl-ml">${r.ml}</span><span class="rl-en en">${r.en}</span></button></li>`).join('')}
        </ol>

        <h3 class="section-title">പറയാം <small class="en">Talk about it (for grown-ups to ask)</small></h3>
        <ul class="talk-list">
          ${l.talk.map((t) => `<li><span class="talk-ml" data-say="${esc(t.ml)}">${t.ml}</span><span class="talk-en en">${t.en}</span><span class="talk-p">📖 p.${t.p}</span></li>`).join('')}
        </ul>
      </main>`;
  }

  // ================= GAMES INDEX =================
  function gamesIndex() {
    app.innerHTML = `
      ${topbar('കളികൾ', '#/')}
      <main class="wrap">
        <p class="lead en">Games using words from all four lessons. Each lesson page has the same games with just that lesson’s words.</p>
        <div class="game-grid">
          ${gameButtons('all', [])}
          <a class="game-btn" href="#/game/plural/all"><span class="gb-icon">🐐🐐</span><b>ഒന്ന് – പലത്</b><small class="en">One & many</small></a>
          <a class="game-btn" href="#/game/sounds/all"><span class="gb-icon">🔉</span><b>ശബ്ദമുണ്ടാക്കാം</b><small class="en">Animal sounds</small></a>
          <a class="game-btn" href="#/game/riddles/all"><span class="gb-icon">🤔</span><b>കടങ്കഥ</b><small class="en">Riddles</small></a>
        </div>
      </main>`;
  }

  // ================= QUIZ ENGINE (multiple choice) =================
  const titles = {
    picture: 'ചിത്രം നോക്കാം', missing: 'അക്ഷരം ഏത്?', plural: 'ഒന്ന് – പലത്',
    sounds: 'ശബ്ദമുണ്ടാക്കാം', riddles: 'കടങ്കഥ', build: 'വാക്കുണ്ടാക്കാം', memory: 'ഓർമ്മക്കളി',
  };

  function makePicture(scope) {
    const pool = withPic(wordsFor(scope));
    return pick(pool, Math.min(6, pool.length)).map((t, i) => {
      const opts = shuffle([t, ...pick(pool.filter((w) => w !== t), 2)]);
      if (i % 2 === 0) {
        return {
          prompt: `<div class="q-emoji">${t.e}</div><p class="q-ask">ഇത് എന്താണ്? <span class="en">What is this?</span></p>`,
          options: opts.map((o) => ({ key: o.ml, html: `<span class="opt-ml">${o.ml}</span>` })),
          answer: t.ml, sayOnRight: t.ml,
        };
      }
      return {
        prompt: `<div class="q-word" data-say="${esc(t.ml)}">${t.ml} <span class="say-ico">🔊</span></div><p class="q-ask">ചിത്രം ഏത്? <span class="en">Which picture?</span></p>`,
        options: opts.map((o) => ({ key: o.ml, html: `<span class="opt-emoji">${o.e}</span>` })),
        answer: t.ml, sayOnRight: t.ml,
      };
    });
  }

  function makeMissing(scope) {
    const ws = wordsFor(scope);
    const pool = ws.filter((w) => aksharas(w.ml).length >= 2);
    const akPool = [...new Set(ws.flatMap((w) => aksharas(w.ml)))];
    return pick(pool, Math.min(6, pool.length)).map((t) => {
      const ak = aksharas(t.ml);
      const k = Math.floor(Math.random() * ak.length);
      const right = ak[k];
      const wrong = pick(akPool.filter((a) => a !== right), 2);
      const shown = ak.map((a, i) => (i === k ? '<span class="blank">?</span>' : a)).join('');
      return {
        prompt: `<div class="q-emoji">${t.e || '📖'}</div>
          <div class="q-word">${shown}</div>
          <p class="q-ask">ഏത് അക്ഷരം? <span class="en">${esc(t.en)} — which letter is missing?</span></p>`,
        options: shuffle([right, ...wrong]).map((a) => ({ key: a, html: `<span class="opt-letter">${a}</span>` })),
        answer: right, sayOnRight: t.ml,
      };
    });
  }

  function makePlural() {
    return pick(plurals, 6).map((t) => {
      const opts = shuffle([t, ...pick(plurals.filter((p) => p !== t), 2)]);
      return {
        prompt: `<div class="plural-q">
            <div><div class="q-emoji sm">${t.e}</div><b>${t.one}</b><small>ഒന്ന്</small></div>
            <div class="arrow">→</div>
            <div><div class="q-emoji sm">${t.e}${t.e}${t.e}</div><b>?</b><small>പലത്</small></div>
          </div><p class="q-ask en">One ${t.one} → many?</p>`,
        options: opts.map((o) => ({ key: o.many, html: `<span class="opt-ml">${o.many}</span>` })),
        answer: t.many, sayOnRight: t.many,
      };
    });
  }

  function makeSounds() {
    return pick(sounds, 6).map((t) => {
      const opts = shuffle([t, ...pick(sounds.filter((s) => s !== t), 2)]);
      return {
        prompt: `<div class="q-emoji">${t.e}</div><div class="q-word sm">${t.ml}</div><p class="q-ask">എങ്ങനെ കരയും? <span class="en">What sound does it make?</span></p>`,
        options: opts.map((o) => ({ key: o.sound, html: `<span class="opt-ml sm">${o.sound}</span>` })),
        answer: t.sound, sayOnRight: t.sound,
      };
    });
  }

  function makeRiddles() {
    return shuffle(riddles).map((t) => {
      const opts = shuffle([t, ...pick(riddles.filter((r) => r !== t), 2)]);
      return {
        prompt: `<div class="riddle" data-say="${esc(t.q)}">“${t.q}” <span class="say-ico">🔊</span></div><p class="q-ask"><span class="en">${t.en} What is it?</span></p>`,
        options: opts.map((o) => ({ key: o.a, html: `<span class="opt-emoji sm">${o.e}</span><span class="opt-ml sm">${o.a}</span><span class="en opt-en">${o.aen}</span>` })),
        answer: t.a, sayOnRight: t.a,
      };
    });
  }

  const makers = { picture: makePicture, missing: makeMissing, plural: makePlural, sounds: makeSounds, riddles: makeRiddles };

  function backFor(scope) {
    return scope === 'all' ? '#/games/all' : `#/lesson/${scope}`;
  }

  function progressDots(n, i) {
    return `<div class="dots">${Array.from({ length: n }, (_, k) => `<span class="${k < i ? 'done' : k === i ? 'cur' : ''}"></span>`).join('')}</div>`;
  }

  function runQuiz(kind, scope) {
    const qs = makers[kind](scope);
    let i = 0, score = 0, tried = false;
    const back = backFor(scope);

    function render() {
      if (i >= qs.length) return finish(kind, scope, score, qs.length);
      const q = qs[i];
      tried = false;
      app.innerHTML = `${topbar(titles[kind], back)}
        <main class="wrap quiz">
          ${progressDots(qs.length, i)}
          <div class="q-prompt">${q.prompt}</div>
          <div class="quiz-options">${q.options.map((o) => `<button class="opt" data-key="${esc(o.key)}">${o.html}</button>`).join('')}</div>
        </main>`;
      app.querySelectorAll('.opt').forEach((b) => {
        b.onclick = () => {
          if (b.dataset.key === q.answer) {
            if (!tried) score++;
            b.classList.add('right');
            app.querySelectorAll('.opt').forEach((x) => (x.disabled = true));
            sfx.right();
            speak(q.sayOnRight);
            setTimeout(() => { i++; render(); }, 1100);
          } else {
            tried = true;
            b.classList.add('wrong');
            b.disabled = true;
            sfx.wrong();
          }
        };
      });
    }
    render();
  }

  function finish(kind, scope, score, total) {
    state.stars += score;
    const key = kind + '-' + scope;
    state.best[key] = Math.max(state.best[key] || 0, score);
    save();
    sfx.win();
    const msg = score === total ? 'കലക്കി! 🎉' : score >= total / 2 ? 'നന്നായി! 👏' : 'മിടുക്കൻ/മിടുക്കി! 💪';
    const enMsg = score === total ? 'Perfect!' : score >= total / 2 ? 'Well done!' : 'Good try — play again!';
    app.innerHTML = `${topbar(titles[kind], backFor(scope))}
      <main class="wrap finish">
        <div class="confetti" aria-hidden="true">${'🎊🌼⭐🎈🌼🎉'.repeat(3)}</div>
        <h2>${msg}</h2>
        <p class="en">${enMsg}</p>
        <div class="star-row">${'⭐'.repeat(score)}<span class="dim">${'☆'.repeat(Math.max(0, total - score))}</span></div>
        <p>${score} / ${total}</p>
        <div class="row center">
          <a class="btn" href="#/game/${kind}/${scope}?${Date.now()}">🔁 വീണ്ടും <span class="en">Again</span></a>
          <a class="btn ghost" href="${backFor(scope)}">↩ തിരികെ <span class="en">Back</span></a>
        </div>
      </main>`;
  }

  // ================= WORD BUILDER =================
  function runBuild(scope) {
    const ak = (w) => aksharas(w.ml);
    let pool = withPic(wordsFor(scope)).filter((w) => ak(w).length >= 2 && ak(w).length <= 4);
    const all = [...new Set(wordsFor(scope).flatMap(ak))];
    const qs = pick(pool, Math.min(5, pool.length));
    let i = 0, score = 0, tried = false;

    function render() {
      if (i >= qs.length) return finish('build', scope, score, qs.length);
      const t = qs[i];
      const parts = ak(t);
      const extra = pick(all.filter((a) => !parts.includes(a)), 2);
      const tiles = shuffle([...parts, ...extra]).map((a, idx) => ({ a, idx }));
      const slots = parts.map(() => null);
      tried = false;

      app.innerHTML = `${topbar(titles.build, backFor(scope))}
        <main class="wrap quiz">
          ${progressDots(qs.length, i)}
          <div class="q-prompt">
            <div class="q-emoji">${t.e}</div>
            <p class="q-ask">അക്ഷരങ്ങൾ ചേർത്ത് വാക്കുണ്ടാക്കൂ <span class="en">Make the word for “${esc(t.en)}”</span></p>
          </div>
          <div class="slots"></div>
          <div class="tiles"></div>
          <div class="row center"><button class="btn ghost sm" id="hint">💡 <span class="en">Hint</span></button></div>
        </main>`;

      const slotEl = app.querySelector('.slots');
      const tileEl = app.querySelector('.tiles');
      app.querySelector('#hint').onclick = () => { tried = true; toast(t.ml + '  (' + t.tr + ')'); speak(t.ml); };

      function draw() {
        slotEl.innerHTML = slots.map((s, k) => `<button class="slot ${s ? 'filled' : ''}" data-k="${k}">${s ? s.a : ''}</button>`).join('');
        const used = new Set(slots.filter(Boolean).map((s) => s.idx));
        tileEl.innerHTML = tiles.map((t2) => `<button class="tile" data-idx="${t2.idx}" ${used.has(t2.idx) ? 'disabled' : ''}>${t2.a}</button>`).join('');
        slotEl.querySelectorAll('.slot').forEach((b) => (b.onclick = () => { slots[b.dataset.k] = null; sfx.tap(); draw(); }));
        tileEl.querySelectorAll('.tile').forEach((b) => (b.onclick = () => {
          const k = slots.indexOf(null);
          if (k < 0) return;
          slots[k] = tiles.find((x) => x.idx === Number(b.dataset.idx));
          sfx.tap();
          draw();
          if (!slots.includes(null)) check();
        }));
      }
      function check() {
        const made = slots.map((s) => s.a).join('');
        if (made === t.ml) {
          if (!tried) score++;
          slotEl.classList.add('right');
          sfx.right();
          speak(t.ml);
          setTimeout(() => { i++; render(); }, 1200);
        } else {
          tried = true;
          slotEl.classList.add('wrong');
          sfx.wrong();
          setTimeout(() => { slotEl.classList.remove('wrong'); slots.fill(null); draw(); }, 700);
        }
      }
      draw();
    }
    render();
  }

  // ================= MEMORY =================
  function runMemory(scope) {
    const ws = pick(withPic(wordsFor(scope)), 6);
    const cards = shuffle(ws.flatMap((w, id) => [{ id, face: `<span class="mem-emoji">${w.e}</span>`, w }, { id, face: `<span class="mem-ml">${w.ml}</span>`, w }]));
    let open = [], matched = 0, moves = 0, lock = false;

    app.innerHTML = `${topbar(titles.memory, backFor(scope))}
      <main class="wrap">
        <p class="lead">ചിത്രവും വാക്കും ചേർത്തു വെക്കൂ <span class="en">— match each picture with its word</span></p>
        <div class="mem-grid">${cards.map((c, k) => `<button class="mem-card" data-k="${k}"><span class="mem-back">🌼</span><span class="mem-face">${c.face}</span></button>`).join('')}</div>
        <p class="moves">നീക്കങ്ങൾ <span class="en">Moves</span>: <b id="moves">0</b></p>
      </main>`;

    app.querySelectorAll('.mem-card').forEach((b) => {
      b.onclick = () => {
        if (lock || b.classList.contains('flip')) return;
        b.classList.add('flip');
        sfx.tap();
        open.push(b);
        if (open.length < 2) return;
        moves++;
        document.getElementById('moves').textContent = moves;
        const [a, c] = open.map((x) => cards[x.dataset.k]);
        if (a.id === c.id) {
          open.forEach((x) => x.classList.add('matched'));
          open = [];
          matched++;
          sfx.right();
          speak(a.w.ml);
          if (matched === ws.length) {
            const stars = Math.max(2, Math.min(6, 6 - Math.floor((moves - 6) / 2)));
            setTimeout(() => finish('memory', scope, stars, 6), 900);
          }
        } else {
          lock = true;
          setTimeout(() => { open.forEach((x) => x.classList.remove('flip')); open = []; lock = false; }, 900);
        }
      };
    });
  }

  // ================= ALPHABET =================
  const alphaList = [...alphabet.vowels, ...alphabet.consonants, ...alphabet.chillu];

  function alphabetView() {
    let idx = 0;
    const grid = (list, cls) =>
      `<div class="alpha-grid ${cls}">${list.map((l) => `<button class="alpha-cell" data-i="${idx++}">${l[0]}</button>`).join('')}</div>`;
    app.innerHTML = `${topbar('അക്ഷരമാല', '#/')}
      <main class="wrap">
        <p class="lead">📖 പേജ് 88 <span class="en">— tap a letter</span></p>
        <h3 class="section-title">സ്വരാക്ഷരങ്ങൾ <small class="en">Vowels</small></h3>
        ${grid(alphabet.vowels, 'v')}
        <h3 class="section-title">വ്യഞ്ജനാക്ഷരങ്ങൾ <small class="en">Consonants</small></h3>
        ${grid(alphabet.consonants, 'c')}
        <h3 class="section-title">ചില്ലുകൾ <small class="en">Chillu letters</small></h3>
        ${grid(alphabet.chillu, 'ch')}
      </main>
      <dialog id="letter-dlg"></dialog>`;
    const dlg = document.getElementById('letter-dlg');
    app.querySelectorAll('.alpha-cell').forEach((b) => {
      b.onclick = () => {
        const i = Number(b.dataset.i);
        const [ch, word, emo] = alphaList[i];
        speak(ch);
        dlg.innerHTML = `<form method="dialog" class="letter-card">
          <button class="close" aria-label="Close">✕</button>
          <div class="big-letter" data-say="${esc(ch)}">${ch}</div>
          ${word ? `<button type="button" class="example" data-say="${esc(word)}">${emo ? `<span>${emo}</span>` : ''}<b>${word}</b></button>` : '<p class="note en">This letter is rare in everyday words.</p>'}
          <div class="row center">
            <button type="button" class="btn ghost" data-say="${esc(ch)}">🔊</button>
            <a class="btn" href="#/trace/alpha/${i}">✏️ എഴുതാം</a>
          </div>
        </form>`;
        dlg.querySelector('a').onclick = () => dlg.close();
        dlg.showModal();
      };
    });
  }

  // ================= TRACING =================
  function traceSet(set) {
    if (set === 'alpha') return { items: alphaList.map((l) => l[0]), title: 'എഴുതാം · അക്ഷരമാല', back: '#/alphabet' };
    const l = lessonById(set.slice(1));
    const shortWords = l.words.filter((w) => aksharas(w.ml).length <= 3).slice(0, 8).map((w) => w.ml);
    return { items: [...l.letters, ...shortWords], title: `എഴുതാം · ഇതൾ ${l.id}`, back: `#/lesson/${l.id}` };
  }

  const PENS = ['#e63946', '#1d70e0', '#2a9d50', '#9b5de5', '#f08c00'];

  function traceView(set, index) {
    const { items, title, back } = traceSet(set);
    const i = Math.max(0, Math.min(items.length - 1, Number(index) || 0));
    const text = items[i];
    app.innerHTML = `${topbar(title, back)}
      <main class="wrap trace">
        <p class="lead">വിരൽ കൊണ്ട് എഴുതി നോക്കൂ <span class="en">— trace over the letters with your finger</span></p>
        <div class="canvas-box"><canvas id="pad" aria-label="Tracing area for ${esc(text)}"></canvas></div>
        <div class="pens">${PENS.map((c, k) => `<button class="pen ${k === 0 ? 'on' : ''}" style="--pen:${c}" data-c="${c}" aria-label="Pen colour"></button>`).join('')}</div>
        <div class="row center trace-ctrls">
          <a class="btn ghost" href="#/trace/${set}/${(i - 1 + items.length) % items.length}" aria-label="Previous">◀</a>
          <button class="btn ghost" data-say="${esc(text)}" aria-label="Hear it">🔊</button>
          <button class="btn ghost" id="clear" aria-label="Clear">🧽 <span class="en">Clear</span></button>
          <a class="btn" href="#/trace/${set}/${(i + 1) % items.length}" aria-label="Next">▶</a>
        </div>
        <p class="counter">${i + 1} / ${items.length}</p>
      </main>`;

    const FONT = { manjari: 'Manjari', rachana: 'Rachana', gayathri: 'Gayathri' }[state.font] || 'Manjari';
    const canvas = document.getElementById('pad');
    const ctx = canvas.getContext('2d');
    let pen = PENS[0];
    let drawing = false, last = null;

    function size() {
      const box = canvas.parentElement.getBoundingClientRect();
      const dpr = window.devicePixelRatio || 1;
      canvas.width = box.width * dpr;
      canvas.height = box.height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      guide(box.width, box.height);
    }
    function guide(w, h) {
      ctx.clearRect(0, 0, w, h);
      // writing lines
      ctx.strokeStyle = '#e7dcc4';
      ctx.lineWidth = 2;
      ctx.setLineDash([]);
      [0.28, 0.72].forEach((y) => { ctx.beginPath(); ctx.moveTo(10, h * y); ctx.lineTo(w - 10, h * y); ctx.stroke(); });
      let fs = h * 0.62;
      ctx.font = `${fs}px "${FONT}", sans-serif`;
      const tw = ctx.measureText(text).width;
      if (tw > w * 0.86) { fs = fs * (w * 0.86) / tw; ctx.font = `${fs}px "${FONT}", sans-serif`; }
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillStyle = '#efe7d6';
      ctx.fillText(text, w / 2, h * 0.52);
      ctx.setLineDash([6, 8]);
      ctx.lineWidth = 2;
      ctx.strokeStyle = '#b9a98a';
      ctx.strokeText(text, w / 2, h * 0.52);
      ctx.setLineDash([]);
    }
    const pos = (e) => { const r = canvas.getBoundingClientRect(); return { x: e.clientX - r.left, y: e.clientY - r.top }; };
    canvas.addEventListener('pointerdown', (e) => { drawing = true; last = pos(e); canvas.setPointerCapture(e.pointerId); });
    canvas.addEventListener('pointermove', (e) => {
      if (!drawing) return;
      const p = pos(e);
      ctx.strokeStyle = pen;
      ctx.lineWidth = Math.max(10, canvas.clientWidth / 28);
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';
      ctx.beginPath(); ctx.moveTo(last.x, last.y); ctx.lineTo(p.x, p.y); ctx.stroke();
      last = p;
    });
    ['pointerup', 'pointercancel', 'pointerleave'].forEach((ev) => canvas.addEventListener(ev, () => (drawing = false)));
    document.getElementById('clear').onclick = () => { const r = canvas.getBoundingClientRect(); guide(r.width, r.height); };
    app.querySelectorAll('.pen').forEach((b) => (b.onclick = () => {
      app.querySelectorAll('.pen').forEach((x) => x.classList.remove('on'));
      b.classList.add('on');
      pen = b.dataset.c;
    }));

    const ready = document.fonts && document.fonts.load ? document.fonts.load(`100px "${FONT}"`, text) : Promise.resolve();
    ready.catch(() => {}).then(size);
    window.onresize = () => { if (document.getElementById('pad') === canvas) size(); };
  }

  // ================= ROUTER =================
  function route() {
    const [path] = location.hash.replace(/^#\/?/, '').split('?');
    const [a, b, c] = path.split('/');
    window.onresize = null;
    if ('speechSynthesis' in window) speechSynthesis.cancel();
    window.scrollTo(0, 0);
    if (a === 'lesson') lessonView(b);
    else if (a === 'alphabet') alphabetView();
    else if (a === 'games') gamesIndex();
    else if (a === 'trace') traceView(b || 'alpha', c);
    else if (a === 'game') {
      const scope = c === 'all' || lessonById(c) ? (c === 'all' ? 'all' : Number(c)) : 'all';
      if (b === 'build') runBuild(scope);
      else if (b === 'memory') runMemory(scope);
      else if (makers[b]) runQuiz(b, scope);
      else home();
    } else home();
    applyPrefs();
  }

  window.addEventListener('hashchange', route);
  route();
})();
