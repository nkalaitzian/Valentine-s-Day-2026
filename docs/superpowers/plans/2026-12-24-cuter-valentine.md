# Cuter Valentine Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Give the page a living mascot, a No button with feelings, personal names, a keepsake after Yes, optional sounds, and a `?pet=` choice, all set up from a hidden `/config` page.

**Architecture:** Still a static page of plain scripts sharing globals. Each feature with its own responsibility gets its own small file, loaded before `script.js`, which calls into it. All text stays in `lang/<code>.js`.

**Tech Stack:** HTML, CSS, vanilla JavaScript, inline SVG, Canvas 2D, Web Audio. Tests use Node's built-in runner.

**Spec:** the table below (agreed in chat on 2026-12-24; there is no separate document).

| # | Feature | What a visitor sees |
|---|---|---|
| 0 | Config page | `/config` is a small form for names, pet and language. It produces a personal link to copy and send. Nothing on the site links to it |
| 1 | Mascot | A drawn pet sits on the card's top edge. Its eyes follow the pointer. It tilts its head at quiz questions, steals a blanket on question 2, gets sadder as No is chased, and spins on Yes |
| 2 | No with feelings | A tiny face on No: calm, nervous when approached, sweating from jump 7. It says a short line in a bubble as it escapes |
| 3 | Names | `?to=Maria&from=Nikos` puts "For Maria" on the envelope and "With love, Nikos" on the letter |
| 4 | Keepsake | Yes stamps the letter "Officially Valentines" with today's date, and offers "Save picture" and "Start again" |
| 5 | Sounds | Paper rustle, seal crack, No squeak, Yes chime. Off by default |
| 6 | Pet choice | `?pet=dog`, `cat`, `bunny`, `fox`, `bear` or `panda`. Dog is the default |

## Decisions that change today's behaviour

- **The 5-second reset after Yes goes away.** "Start again" replaces it, so there is time to save the picture.
- **The blanket thief follows the pet.** With `?pet=cat`, the quiz answer says the cat did it.
- **The animal emoji on the letter matches the pet.** Only the heart beside it is still random.
- **The 🙈 on No is replaced by the drawn face.**
- **The link can set the language.** `?lang=en` wins over the visitor's saved language for that visit, and is not saved. The language menu still works.
- **Not included:** more pets, a pet menu on the main page, or saved settings. The site has no server, so the link itself carries the choices.
- **Hidden is not locked.** `/config` has no password. Anyone who guesses the address, or reads this public repository, can open it. That is harmless, because all it can do is build links.

## Global Constraints

- No libraries, no build step, no `package.json`. Double-clicking `index.html` must keep working, so no `fetch`, no ES modules, no external files at runtime.
- All 13 languages (`el en fr de es pt it bg ro pl zh ko ja`) get every new text, with identical keys.
- Names from the link are only ever written with `textContent` or canvas `fillText`, never `innerHTML`.
- With reduced motion on, moods change pose but nothing moves, spins or follows.
- New colours are CSS variables defined for the normal, dark and colourblind themes. The mascot's own fur colours are fixed.
- Everything fits at 360x640, 390x844, 740x360 and 1280x800, with text at 125%.
- Files keep CRLF line endings. Every user prompt is appended to the README history.

## Review Focus

1. A very long name, or one with emoji or `<b>`: shown as plain text, cut to 30 characters, never overflowing (Tasks 1, 6).
2. A tap that lands on No's face instead of its text: still makes it jump (Task 5).
3. A speech bubble while No is at the screen edge: stays fully visible (Task 5).
4. Yes pressed twice, or the language changed after Yes: one stamp, translated, with the buttons still working (Task 7).
5. A name containing `&`, `#`, `+` or emoji typed into `/config`: arrives unchanged in the letter (Tasks 1, 2).
6. `?pet=CAT` works, and `?pet=dragon` or `?pet=constructor` gives the dog (Task 1).

## Files

| File | Responsibility |
|---|---|
| `params.js` (new) | Read and clean `pet`, `to`, `from`, `lang`, and build links from them |
| `config.html`, `config.js` (new) | The hidden page that builds a personal link |
| `mascot.js` (new) | Pet drawings, eye tracking, moods |
| `keepsake.js` (new) | Draw and save the picture |
| `sounds.js` (new) | Synthesised sounds and their on/off state |
| `tests/params.test.js`, `tests/lang.test.js` (new) | Automated checks, run with `node --test tests/*.test.js` |
| `script.js`, `style.css`, `index.html`, `lang/*.js`, `README.md` | Changed by most tasks |

Browser checks run in a hidden Chrome through the Playwright tools, on `file:///.../index.html`, never in a window the user's mouse can reach.

---

### Task 1: Link settings and text checks

**Files:** Create `params.js`, `tests/params.test.js`, `tests/lang.test.js`. Modify `index.html`.

**Interfaces:**
- Produces, in `params.js`:
  - `PETS: string[]`
  - `readParams(search: string, langs: string[]): { pet: string, to: string, from: string, lang: string }`. Missing or unknown values are `''`, except `pet`, which is `'dog'`.
  - `buildLink(base: string, settings: object): string`. It leaves out empty values and the default pet.
- Produces, in `script.js`: the global `settings`, the result of `readParams(location.search, Object.keys(translations))`.

- [ ] **Step 1: Write failing tests.** Load `params.js` with `node:vm`.

```js
assert.equal(readParams('?pet=CAT').pet, 'cat');
for (const s of ['', '?pet=dragon', '?pet=constructor']) assert.equal(readParams(s).pet, 'dog');
assert.equal(readParams('?to=%20Maria%20').to, 'Maria');
assert.equal(readParams('?to=<b>x</b>').to, '<b>x</b>');           // kept as text, not interpreted
assert.equal([...readParams('?to=' + '💖'.repeat(50)).to].length, 30); // no emoji cut in half
assert.equal(readParams('').from, '');
assert.equal(readParams('?lang=EN', ['el', 'en']).lang, 'en');
assert.equal(readParams('?lang=xx', ['el', 'en']).lang, '');
const all = { pet: 'cat', to: 'Μαρία & Co #1 + 💖', from: 'Nikos', lang: 'el' };
assert.deepEqual({ ...readParams(new URL(buildLink('https://x.test/', all)).search, ['el']) }, all);
assert.equal(buildLink('https://x.test/', { pet: 'dog', to: '', from: '', lang: '' }), 'https://x.test/');
```

`tests/lang.test.js`: all 13 files load, and each has the same nested keys and array lengths as `en`, except `subtitles` and `fakeYesMessages`, which must only be non-empty.

- [ ] **Step 2:** Run `node --test tests/*.test.js`. Expected: params tests fail, language test passes.
- [ ] **Step 3:** Implement `params.js` with `URLSearchParams`. `langs` defaults to `[]`. Collapse whitespace and trim before cutting by code point. Load it before `script.js`, and start the page in `settings.lang` when it is set.
- [ ] **Step 4:** Rerun. Expected: all pass.
- [ ] **Step 5:** Commit `Read personal settings from the link`.

### Task 2: The hidden config page

**Files:** Create `config.html`, `config.js`. Modify `style.css`, `lang/*.js`, `tests/lang.test.js`.

**Interfaces:**
- Consumes: `PETS`, `buildLink`, `translations`.
- Language keys: `config: { title, to, from, pet, language, copy, copied, open }` and `pets: { dog, cat, bunny, fox, bear, panda }`.

| Key | English | Greek |
|---|---|---|
| `title` | Make it personal | Κάν' το προσωπικό |
| `to` / `from` | Who is it for? / Who is it from? | Για ποιον είναι; / Από ποιον είναι; |
| `pet` / `language` | Choose a pet / Language | Διάλεξε ζωάκι / Γλώσσα |
| `copy` / `copied` | Copy link / Copied! | Αντιγραφή συνδέσμου / Αντιγράφηκε! |
| `open` | Try it | Δοκίμασέ το |

**Layout:** one letter-style card with the site's paper, font and themes. Two name fields (`maxlength="30"`), six pets as a radio group, the language menu, then the finished link with "Copy link" and "Try it". Pets are emoji until Task 3 swaps in the drawings.

- [ ] **Step 1:** Add the keys to the language test: fail, add to all 13 languages, pass.
- [ ] **Step 2:** Build the page. The link updates on every change, and its base is `new URL('./', location)`, plus `index.html` when opened from `file:`. The language menu sets both the page and the link, and is not saved. Use the visitor's saved dark and colourblind settings.
- [ ] **Step 3:** Copy with `navigator.clipboard`. If the browser refuses, select the link text so it can be copied by hand. "Try it" opens the link in a new tab.
- [ ] **Step 4:** Add `<meta name="robots" content="noindex">`. Add no link to the page from `index.html` or the README features, and no `robots.txt` entry, since that would advertise it.
- [ ] **Step 5:** Browser check. Fill in `Μαρία & Co #1 + 💖`, cat and English, follow "Try it", and assert that `settings` on the main page matches exactly. Check keyboard use, the four sizes and dark mode. Assert `index.html` does not contain the word `config`.
- [ ] **Step 6:** Commit `Add a hidden page for building personal links`.
- [ ] **Step 7:** After publishing, confirm that `/Valentine-s-Day-2026/config` opens the page without `.html`.

### Task 3: The mascot and pet choice

**Files:** Create `mascot.js`. Modify `index.html`, `style.css`, `script.js`, `lang/*.js`.

**Interfaces:**
- Consumes: `settings`, `PETS`.
- Produces: `petSvg(pet: string): string` (standalone SVG, `viewBox="0 0 120 120"`), `createMascot(pet: string): HTMLElement` (`#mascot`), `lookAt(x: number, y: number): void`.
- Language keys: `thief: { dog, cat, bunny, fox, bear, panda }`, each a full phrase because articles differ. English: `'The cat, on my orders'`. Greek: `'Η γάτα, κατόπιν εντολής μου'`.

**Drawing rules:** One shared sitting body, face and paws. Each pet supplies its colours, ears, tail and markings. Large low-set eyes, small nose, blush cheeks. Use literal `fill` values, not CSS variables, because Task 7 turns this SVG into an image. Give moving parts the classes `ears`, `head`, `eyes`, `tail`, `mouth`.

**Placement:** `#mascot` is a child of the current card, `position: absolute; bottom: calc(100% - 12px); left: 24px`, so it needs no measuring and rides along when cards slide. It starts in `quizCard`, is hidden with the envelope, and moves to `.container` in `openLetter()`. It is 96px wide, 64px on phones and 44px at `max-height: 480px`. It is `aria-hidden` and ignores the pointer.

- [ ] **Step 1:** Add `thief` to the language test (six non-empty phrases per language). Run it: fails.
- [ ] **Step 2:** Add the phrases, drop the hard-coded dog answer from `quiz`, and have `renderQuiz()` add `t.thief[settings.pet]` as question 2's last answer. Tests pass.
- [ ] **Step 3:** Draw the six pets, place the mascot, make the emoji header use the pet's emoji, and use the drawings in `/config`.
- [ ] **Step 4:** Implement `lookAt` from the existing `pointermove` and `touchmove` handlers. Pupils move at most 3 SVG units.
- [ ] **Step 5:** Browser check. Screenshot all six pets side by side and look at them critically: each must be recognisable without its name. Check the four sizes, that the mascot never overlaps the controls, and that double-clicking the emoji still starts secret mode.
- [ ] **Step 6:** Commit `Add a mascot that can be chosen from the link`.

### Task 4: Mascot moods

**Files:** Modify `mascot.js`, `style.css`, `script.js`.

**Interfaces:**
- Produces: `setMood(mood: 'idle' | 'curious' | 'thief' | 'worried' | 'sad' | 'joy'): void`, which sets `mascot.dataset.mood`. CSS does the rest.

| When | Mood |
|---|---|
| Quiz questions 1, 3, 4 | `curious`: head tilt, alternating side |
| Quiz question 2 | `thief`: pulls a small blanket over itself, eyes to the side |
| No jumps 1-2 / 3-6 / 7-10 | `idle` / `worried` / `sad` (ears down) |
| Fake Yes clicked | `idle` |
| Real Yes | `joy`: spins once, then bounces |

- [ ] **Step 1:** Implement the moods and call `setMood` from `renderQuiz`, `moveNoButton`, `resetToNo`, `resetUiState` and the Yes handler. Add a slow blink and tail wag to `idle`.
- [ ] **Step 2:** Browser check. Play from start to Yes and assert `mascot.dataset.mood` at every row of the table. With reduced motion, assert `mascot.getAnimations({ subtree: true }).length === 0`.
- [ ] **Step 3:** Commit `Let the mascot react to the visitor`.

### Task 5: A No button with feelings

**Files:** Modify `index.html`, `script.js`, `style.css`, `lang/*.js`.

**Interfaces:**
- Produces: `setNoLabel(text: string): void`, which replaces every `noBtn.textContent = ...`, and `sayNo(): void`.
- `noBtn` now contains `.no-face` (SVG), `.no-label` and `.no-bubble`. Face and bubble are `aria-hidden`.
- Language keys: `noLines`, 6 per language. English: `Eep!`, `Not today!`, `Too slow!`, `Nope nope nope`, `Catch me!`, `Help!`. Greek: `Ιιικ!`, `Όχι σήμερα!`, `Πολύ αργά!`, `Όχι, όχι, όχι`, `Πιάσε με!`, `Βοήθεια!`. The 🙈 leaves `no`.

- [ ] **Step 1:** Add `noLines` to the language test, see it fail, add the lines, see it pass.
- [ ] **Step 2:** Add the face. `data-feeling` is `calm`, `nervous` (mouse within 140px, or jumps 1-6) or `sweating` (jumps 7-9). Hide it while morphed into the fake Yes.
- [ ] **Step 3:** Change the touch handler from `e.target === noBtn` to `noBtn.contains(e.target)`, in both places.
- [ ] **Step 4:** Implement `sayNo()`, called on every jump: a random line, never the same twice in a row, for 1.2 seconds. The bubble opens above or below, and aligns left or right, depending on which side has room at the button's resting place.
- [ ] **Step 5:** Browser check. A tap on the face counts one jump. With No forced into each corner, the bubble stays inside the window in German and Greek at 125% text. The 10-jump, fake Yes and reset cycle still works.
- [ ] **Step 6:** Commit `Give the No button feelings`.

### Task 6: Names from the link

**Files:** Modify `index.html`, `script.js`, `style.css`, `lang/*.js`, `README.md`.

**Interfaces:**
- Consumes: `settings.to`, `settings.from`.
- Language keys: `forName` and `fromName`, each containing `{name}` once. English: `For {name}`, `With love, {name}`. Greek: `Για: {name}`, `Με αγάπη, {name}`.

- [ ] **Step 1:** Test that both keys contain `{name}` exactly once in every language. Fail, add, pass.
- [ ] **Step 2:** Show `forName` on the envelope pocket below the seal, moving with the pocket, and `fromName` as a signature at the bottom right of the letter. Without a name the element is `hidden` and takes no space. `applyLanguage` updates both.
- [ ] **Step 3:** Browser check with no names, one name, 30 wide characters, and `<b>x</b>`: nothing overflows, and the page contains no injected `b` element.
- [ ] **Step 4:** Document the links in the README, with this note: names are part of the link, so anyone who has the link can read them.
- [ ] **Step 5:** Commit `Address and sign the letter from the link`.

### Task 7: The keepsake

**Files:** Create `keepsake.js`. Modify `index.html`, `script.js`, `style.css`, `lang/*.js`.

**Interfaces:**
- Consumes: `petSvg`, `settings`, `resetUiState`.
- Produces: `drawKeepsake(): Promise<Blob>` (PNG, 1200x1500) and `saveKeepsake(): Promise<void>`.
- Language keys: `stamp`, `savePicture`, `startAgain`. English: `Officially Valentines`, `Save picture`, `Start again`. Greek: `Και επίσημα Βαλεντίνοι`, `Αποθήκευση εικόνας`, `Από την αρχή`.

- [ ] **Step 1:** Language test for the three keys: fail, add, pass.
- [ ] **Step 2:** On Yes, add `body.accepted`: Yes and No give way to the stamp, the date and the two buttons. The date is today's, from `Intl.DateTimeFormat(currentLang, { dateStyle: 'long' })`. Remove the 5-second timer. "Start again" calls `resetUiState()`, which clears `accepted`. A second Yes does nothing.
- [ ] **Step 3:** Implement `drawKeepsake()` on a canvas: background, paper, pet, question, stamp with date, and names if given. Wait for `document.fonts.load` first, using the current theme's colours and wrapping long questions. Load the pet as an SVG data URL.
- [ ] **Step 4:** Implement `saveKeepsake()`. On touch devices where `navigator.canShare({ files })` is true, open the share sheet, and ignore the error when the visitor cancels it. Otherwise download `valentine.png`.
- [ ] **Step 5:** Browser check. The picture is a 1200x1500 PNG when opened from `file://`. Look at it in Greek, Japanese and German, with and without names. Change language after Yes. Click Yes twice quickly. Start again, and confirm No and Yes are back in their row.
- [ ] **Step 6:** Commit `Turn Yes into a keepsake`.

### Task 8: Optional sounds

**Files:** Create `sounds.js`. Modify `index.html`, `script.js`, `style.css`, `lang/*.js`.

**Interfaces:**
- Produces: `playSound(name: 'rustle' | 'crack' | 'squeak' | 'chime'): void`, which does nothing while sound is off, and `setSound(on: boolean): void`.
- Language key: `labels.soundToggle`. English: `Sound`. Greek: `Ήχος`.

- [ ] **Step 1:** Language test for the label: fail, add, pass.
- [ ] **Step 2:** Generate the sounds with Web Audio: filtered noise for rustle and crack, a short rising tone for squeak, three soft notes for chime. Peak gain is at most 0.15.
- [ ] **Step 3:** Add a speaker button to `#controls` with `aria-pressed`, off by default, remembered in the `sound` cookie. Create the `AudioContext` only once sound is on and the visitor has clicked, because browsers block it before that.
- [ ] **Step 4:** Hook up: seal breaking is `crack`, flap and card changes are `rustle`, No jumping is `squeak`, Yes is `chime`.
- [ ] **Step 5:** Browser check. With sound off, no `AudioContext` is ever created. With it on, each event plays its sound once. The controls still fit at 360px in every language. A person has to judge how the sounds actually feel.
- [ ] **Step 6:** Commit `Add optional sounds`.

### Task 9: Whole-page check and README

- [ ] **Step 1:** Run `node --test tests/*.test.js`. Expected: all pass.
- [ ] **Step 2:** In parallel hidden browsers, play from quiz to "Start again" for each pet, with mouse, touch, keyboard and reduced motion. Expected: no page errors and no failed requests.
- [ ] **Step 3:** Screenshot normal, dark, colourblind and secret modes at the four sizes, and fix what looks wrong.
- [ ] **Step 4:** Measure frames during the opening. Expected: no frame over 50 ms on desktop.
- [ ] **Step 5:** Update the README features, file list and prompt history. Commit `Document the cuter Valentine`.
- [ ] **Step 6:** Ask before merging or pushing to `main`, because that publishes the site.
