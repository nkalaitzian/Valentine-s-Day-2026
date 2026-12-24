const noBtn = document.getElementById('noBtn');
const yesBtn = document.getElementById('yesBtn');
const message = document.getElementById('message');
const container = document.querySelector('.container');
const langSelect = document.getElementById('langSelect');
const emojiHeader = document.querySelector('.emoji-header');
const loveFill = document.getElementById('loveFill');
const a11yToggle = document.getElementById('a11yToggle');
const a11yPanel = document.getElementById('a11yPanel');
const fontDown = document.getElementById('fontDown');
const fontUp = document.getElementById('fontUp');
const fontReset = document.getElementById('fontReset');
const fontPercent = document.getElementById('fontPercent');
const cbToggle = document.getElementById('cbToggle');
const themeToggle = document.getElementById('themeToggle');
const sealBtn = document.getElementById('sealBtn');
const quizCard = document.getElementById('quizCard');
const quizProgress = document.getElementById('quizProgress');
const quizQuestion = document.getElementById('quizQuestion');
const quizAnswers = document.getElementById('quizAnswers');
const noLabel = noBtn.querySelector('.no-label');
const noBubble = noBtn.querySelector('.bubble');
const envelopeName = document.getElementById('envelopeName');
const signature = document.getElementById('signature');
const saveBtn = document.getElementById('saveBtn');
const againBtn = document.getElementById('againBtn');
const soundToggle = document.getElementById('soundToggle');
const soundControl = document.getElementById('soundControl');
const volumeSlider = document.getElementById('volumeSlider');
const buttonRow = document.querySelector('.buttons');
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

let jumpCount = 0;
let isMorphed = false;
let movedToBody = false;
let fontScale = 1;
let letterOpened = false;
let quizStep = 0;
let secretModeActive = false;
let keyBuffer = '';
let lastTrailTime = 0;
let loveMeterShown = false;
let yesScale = 1;
let acceptedAt = null;
let buttonsSwappedAt = -Infinity;
const headerHearts = ['❤️', '💖', '💕', '💗', '🌸', '💘', '💞'];
const settings = readParams(location.search, Object.keys(translations));
let currentLang = settings.lang || getCookie('lang') || 'el';
const isTouchMode = window.matchMedia('(pointer: coarse)').matches || 'ontouchstart' in window;

function applyFontScale(scale) {
    fontScale = Math.max(0.85, Math.min(1.25, scale));
    document.documentElement.style.fontSize = `${fontScale * 100}%`;
    if (fontPercent) {
        fontPercent.textContent = `${Math.round(fontScale * 100)}%`;
    }
}

function saveA11ySettings() {
    setCookie('fontScale', String(fontScale), 60 * 60 * 24 * 365);
    setCookie('colorblind', document.body.classList.contains('colorblind') ? '1' : '0', 60 * 60 * 24 * 365);
    setCookie('darkMode', document.body.classList.contains('dark-mode') ? '1' : '0', 60 * 60 * 24 * 365);
}

function loadA11ySettings() {
    const savedScale = parseFloat(getCookie('fontScale'));
    if (!Number.isNaN(savedScale)) {
        applyFontScale(savedScale);
    }

    if (getCookie('colorblind') === '1') {
        document.body.classList.add('colorblind');
    }

    if (getCookie('darkMode') === '1') {
        document.body.classList.add('dark-mode');
    }
}

function togglePanel() {
    const isOpen = a11yPanel.classList.toggle('open');
    a11yToggle.setAttribute('aria-expanded', String(isOpen));
    a11yPanel.setAttribute('aria-hidden', String(!isOpen));
}

function updateToggleButtons() {
    const isColorblind = document.body.classList.contains('colorblind');
    const isDarkMode = document.body.classList.contains('dark-mode');

    cbToggle.classList.toggle('active', isColorblind);
    cbToggle.setAttribute('aria-pressed', String(isColorblind));

    soundToggle.setAttribute('aria-pressed', String(soundOn));
    volumeSlider.value = soundOn ? volume : 0;

    themeToggle.classList.toggle('active', isDarkMode);
    themeToggle.setAttribute('aria-pressed', String(isDarkMode));
    themeToggle.textContent = isDarkMode ? translations[currentLang].light : translations[currentLang].dark;
}

function applyLanguage(lang) {
    currentLang = translations[lang] ? lang : 'en';
    const t = translations[currentLang];

    document.documentElement.lang = currentLang;
    document.title = t.title;
    document.querySelector('h1').textContent = t.header;
    setRandomSubtitle(t);
    yesBtn.textContent = t.yes;
    setNoLabel(isMorphed ? t.yes : t.no);
    langSelect.value = currentLang;
    showName(envelopeName, t.forName, settings.to);
    showName(signature, t.fromName, settings.from);
    // The envelope's own text is decoration to screen readers, so the seal says it too
    sealBtn.setAttribute('aria-label', settings.to ? `${t.open}. ${envelopeName.textContent}` : t.open);
    fontReset.textContent = t.reset;
    for (const [id, label] of Object.entries(t.labels)) {
        document.getElementById(id)?.setAttribute('aria-label', label);
    }
    document.getElementById('stampText').textContent = t.stamp;
    document.getElementById('stampDate').textContent = formatStampDate();
    saveBtn.textContent = t.savePicture;
    againBtn.textContent = t.startAgain;
    if (acceptedAt) message.textContent = t.yesMessage;
    petBtn.setAttribute('aria-label', t.pets[settings.pet]);
    updateToggleButtons();
    if (document.body.classList.contains('quizzing')) renderQuiz();
}

// The day Yes was pressed, or today until then
function formatStampDate() {
    return new Intl.DateTimeFormat(currentLang, { dateStyle: 'long' }).format(acceptedAt || new Date());
}

function showName(el, template, name) {
    el.hidden = !name;
    el.classList.toggle('long', name.length > 16);
    // A function, because names may contain $ patterns that replace() would expand
    el.textContent = template.replace('{name}', () => name);
}

function updateLoveMeter() {
    if (!loveFill) return;
    const progress = Math.min(1, Math.max(0, jumpCount / 10));
    loveFill.style.transform = `scaleX(${progress})`;
    const meter = loveFill.parentElement;
    if (meter) {
        if (progress > 0) {
            loveMeterShown = true;
        }
        meter.classList.toggle('visible', loveMeterShown);
    }

    if (progress >= 1 && secretModeActive) {
        secretModeActive = false;
        document.body.classList.remove('secret-mode');
        message.classList.remove('show');
    }

    document.body.classList.toggle('cupid-cursor', progress >= 1 || secretModeActive);
}

function updateYesButtonScale() {
    yesBtn.style.setProperty('--yes-scale', String(yesScale));
}

function setRandomSubtitle(t) {
    const subtitleEl = document.querySelector('.subtitle');
    if (!subtitleEl) return;
    if (Array.isArray(t.subtitles) && t.subtitles.length > 0) {
        const randomIndex = Math.floor(Math.random() * t.subtitles.length);
        subtitleEl.textContent = t.subtitles[randomIndex];
    } else {
        subtitleEl.textContent = t.subtitle;
    }
}

function rotateEmojiHeader() {
    if (!emojiHeader) return;
    const heart = headerHearts[Math.floor(Math.random() * headerHearts.length)];
    emojiHeader.textContent = `${PET_EMOJI[settings.pet]} ${heart}`;
}

function activateSecretMode(source) {
    secretModeActive = true;
    document.body.classList.add('secret-mode');
    document.body.classList.add('cupid-cursor');
    // Keep the congratulations once the answer is Yes
    if (!acceptedAt) {
        message.textContent = translations[currentLang].secretMode;
        message.classList.add('show');
    }
    scatterPetals(emojiHeader);
    rotateEmojiHeader();
    setRandomSubtitle(translations[currentLang]);
}

function spawnParticle(shape, x, y, size, color) {
    const el = document.createElement('div');
    el.className = 'particle';
    el.style.cssText = `left:${x - size / 2}px;top:${y - size / 2}px;width:${size}px;height:${size}px;color:${color}`;
    el.innerHTML = `<svg width="100%" height="100%" aria-hidden="true"><use href="#${shape}"/></svg>`;
    document.body.appendChild(el);
    return el;
}

function popHeart(x, y, size, delay = 0) {
    if (reducedMotion.matches) return;
    const heart = spawnParticle('heart', x, y, size, 'var(--petal-1)');
    heart.animate([
        { opacity: 0.8, transform: 'scale(0.6)' },
        { opacity: 0, transform: `translateY(-26px) rotate(${Math.random() * 40 - 20}deg) scale(1.1)` }
    ], { duration: 900, delay, easing: 'ease-out', fill: 'both' }).onfinish = () => heart.remove();
}

function addCursorHeart(x, y) {
    const now = Date.now();
    if (now - lastTrailTime < 90) return;
    lastTrailTime = now;
    popHeart(x, y, 12);
}

// Slides an element along an arc from where it was to where it already is.
// Only the visual offset is animated, so its real position is always valid.
function glideFrom(el, from, withTrail) {
    el.getAnimations().filter((a) => a.id === 'glide').forEach((a) => a.cancel());
    const to = el.getBoundingClientRect();
    const dx = from.left + from.width / 2 - (to.left + to.width / 2);
    const dy = from.top + from.height / 2 - (to.top + to.height / 2);
    const distance = Math.hypot(dx, dy);
    if (reducedMotion.matches || distance < 1) return;

    const lift = withTrail ? Math.max(0, Math.min(90, distance * 0.25, from.top, to.top)) : 0;
    const tilt = withTrail ? Math.sign(-dx) * 7 : 0;
    const frames = Array.from({ length: 13 }, (_, i) => {
        const t = i / 12;
        const x = dx * (1 - t);
        const y = dy * (1 - t) - lift * 4 * t * (1 - t);
        if (withTrail && i % 3 === 0 && i < 12) {
            popHeart(to.left + to.width / 2 + x, to.top + to.height / 2 + y, 18, t * 500);
        }
        return { translate: `${x}px ${y}px`, rotate: `${tilt * Math.sin(Math.PI * t)}deg` };
    });
    el.animate(frames, { id: 'glide', duration: 650, easing: 'cubic-bezier(0.45, 0, 0.2, 1)' });
}

// Puts the No button at a viewport position and glides it (and a re-centred Yes) there
function placeNoButton(pickPosition) {
    const from = noBtn.getBoundingClientRect();
    const yesFrom = yesBtn.getBoundingClientRect();
    const hadFocus = document.activeElement === noBtn;

    if (!movedToBody) {
        document.body.appendChild(noBtn);
        movedToBody = true;
        if (hadFocus) noBtn.focus();
        glideFrom(yesBtn, yesFrom);
    }

    const padding = 20;
    const maxX = Math.max(padding, document.documentElement.clientWidth - noBtn.offsetWidth - padding);
    // Stay below the language and accessibility controls, which would cover it
    const minY = document.getElementById('controls').getBoundingClientRect().bottom + 12;
    const maxY = Math.max(minY, window.innerHeight - noBtn.offsetHeight - padding);
    const { x, y } = pickPosition(padding, minY, maxX, maxY);
    noBtn.style.position = 'fixed';
    noBtn.style.left = `${x}px`;
    noBtn.style.top = `${y}px`;
    glideFrom(noBtn, from, true);
}

function setNoLabel(text) {
    noLabel.textContent = text;
}

function updateNoFeeling(isNear = false) {
    noBtn.dataset.feeling = jumpCount >= 7 ? 'sweating' : jumpCount > 0 || isNear ? 'nervous' : 'calm';
}

// Shows a random line, never the same one twice in a row
function say(bubble, lines, duration) {
    const others = lines.filter((line) => line !== bubble.textContent);
    bubble.textContent = others[Math.floor(Math.random() * others.length)];
    bubble.classList.add('show');
    clearTimeout(bubble._hideTimer);
    bubble._hideTimer = setTimeout(() => bubble.classList.remove('show'), duration);
}

// Lets No say something, in a bubble on whichever side has room
function sayNo() {
    say(noBubble, translations[currentLang].noLines, 1200);

    const x = parseFloat(noBtn.style.left) + noBtn.offsetWidth / 2;
    const roomAbove = parseFloat(noBtn.style.top) - document.getElementById('controls').getBoundingClientRect().bottom;
    noBubble.classList.toggle('below', roomAbove < noBubble.offsetHeight + 14);
    noBubble.classList.toggle('to-left', x > window.innerWidth / 2);
}

function moveNoButton() {
    jumpCount++;
    playSound('squeak');
    updateLoveMeter();
    setMood(jumpCount >= 7 ? 'sad' : jumpCount >= 3 ? 'worried' : 'idle');
    yesScale = yesScale * 1.1;

    // After 10 jumps, morph into a fake Yes button
    if (jumpCount >= 10) {
        isMorphed = true;
        setNoLabel(translations[currentLang].yes);
        noBtn.classList.add('morphed');
    }

    placeNoButton((minX, minY, maxX, maxY) => ({
        x: minX + Math.random() * (maxX - minX),
        y: minY + Math.random() * (maxY - minY)
    }));
    updateYesButtonScale();
    updateNoFeeling();
    // Speaking would give the fake Yes away
    if (!isMorphed) sayNo();
}

// Fake Yes was clicked: turn back into No and retreat to a corner
function resetToNo() {
    isMorphed = false;
    jumpCount = 0;
    setMood('idle');
    updateNoFeeling();
    updateLoveMeter();
    setNoLabel(translations[currentLang].no);
    noBtn.classList.remove('morphed');

    const fakeYesMessages = translations[currentLang].fakeYesMessages;
    message.textContent = fakeYesMessages[Math.floor(Math.random() * fakeYesMessages.length)];
    message.classList.add('show');
    clearTimeout(message._hideTimer);
    message._hideTimer = setTimeout(() => {
        message.classList.remove('show');
    }, 2200);

    placeNoButton((minX, minY, maxX, maxY) => ({
        x: Math.random() < 0.5 ? minX : maxX,
        y: Math.random() < 0.5 ? minY : maxY
    }));
}

function resetUiState() {
    // First, so the buttons are back on the page before they are measured
    document.body.classList.remove('accepted');
    acceptedAt = null;
    const noFrom = noBtn.getBoundingClientRect();
    const yesFrom = yesBtn.getBoundingClientRect();
    const hadFocus = document.activeElement === noBtn;

    isMorphed = false;
    jumpCount = 0;
    setMood('idle');
    updateNoFeeling();
    noBubble.classList.remove('show');
    loveMeterShown = false;
    secretModeActive = false;
    document.body.classList.remove('secret-mode');
    updateLoveMeter();
    yesScale = 1;
    updateYesButtonScale();

    clearTimeout(message._hideTimer);
    message.classList.remove('show');

    noBtn.classList.remove('morphed');
    noBtn.style.cssText = '';
    buttonRow.appendChild(noBtn);
    movedToBody = false;
    if (hadFocus) noBtn.focus();
    applyLanguage(currentLang);
    glideFrom(noBtn, noFrom, true);
    glideFrom(yesBtn, yesFrom);
}

// Move button when mouse enters (only if not morphed or already on its way)
if (!isTouchMode) {
    noBtn.addEventListener('mouseenter', () => {
        const gliding = noBtn.getAnimations().some((a) => a.id === 'glide');
        if (!isMorphed && !gliding) {
            moveNoButton();
        }
    });
}

// Move button when trying to click
noBtn.addEventListener('click', (e) => {
    e.preventDefault();

    // If morphed, reset to No button instead of triggering Yes
    if (isMorphed) {
        resetToNo();
    } else {
        moveNoButton();
    }
});

// Move button on touch devices
if (isTouchMode) {
    document.addEventListener('touchstart', (e) => {
        if (e.target === yesBtn) return;

        if (isMorphed) {
            if (noBtn.contains(e.target)) {
                e.preventDefault();
                resetToNo();
            }
            return;
        }

        if (noBtn.contains(e.target) || e.target.closest('.buttons')) {
            e.preventDefault();
            moveNoButton();
        }
    }, { passive: false });
}

// Handle Yes button click
// Yes and the buttons that replace it share a spot, so a double tap would press both
function justSwappedButtons() {
    return performance.now() - buttonsSwappedAt < 700;
}

yesBtn.addEventListener('click', () => {
    if (acceptedAt || justSwappedButtons()) return;
    acceptedAt = new Date();
    buttonsSwappedAt = performance.now();
    const hadFocus = document.activeElement === yesBtn;
    scatterPetals(yesBtn);
    playSound('chime');

    clearTimeout(message._hideTimer);
    message.textContent = translations[currentLang].yesMessage;
    message.classList.add('show');
    document.getElementById('stampDate').textContent = formatStampDate();
    document.body.classList.add('accepted');
    if (hadFocus) saveBtn.focus();

    setMood('joy');
    rotateEmojiHeader();
    setRandomSubtitle(translations[currentLang]);
    yesScale = 1;
    updateYesButtonScale();
});

saveBtn.addEventListener('click', () => {
    if (!justSwappedButtons()) saveKeepsake();
});

againBtn.addEventListener('click', () => {
    if (justSwappedButtons()) return;
    buttonsSwappedAt = performance.now();
    resetUiState();
    yesBtn.focus();
});

// A burst of petals from an element, which then flutter down
function scatterPetals(origin) {
    if (reducedMotion.matches) return;
    const rect = origin.getBoundingClientRect();
    const x = rect.left + rect.width / 2;
    const y = rect.top + rect.height / 2;

    for (let i = 0; i < 48; i++) {
        const size = 14 + Math.random() * 18;
        const color = i % 2 ? 'var(--petal-1)' : 'var(--petal-2)';
        const petal = spawnParticle(i % 6 ? 'petal' : 'heart', x, y, size, color);
        const outX = (Math.random() - 0.5) * window.innerWidth * 0.9;
        const outY = -Math.random() * window.innerHeight * 0.55;
        const sway = Math.random() * 80 - 40;
        const spin = Math.random() * 360 - 180;
        const fall = window.innerHeight - y + 60;
        petal.animate([
            { transform: 'scale(0.2)', opacity: 0, easing: 'cubic-bezier(0.1, 0.7, 0.3, 1)' },
            { transform: `translate(${outX}px, ${outY}px) rotate(${spin}deg)`, opacity: 1, offset: 0.25, easing: 'ease-in-out' },
            { transform: `translate(${outX + sway}px, ${outY + (fall - outY) * 0.45}px) rotate(${spin + 100}deg)`, opacity: 1, offset: 0.6, easing: 'ease-in-out' },
            { transform: `translate(${outX - sway}px, ${fall}px) rotate(${spin + 220}deg)`, opacity: 0.6 }
        ], { duration: 3800 + Math.random() * 1600, delay: Math.random() * 250, fill: 'both' }).onfinish = () => petal.remove();
    }
}

function createDrift() {
    for (let i = 0; i < 20; i++) {
        const isHeart = i % 4 === 0;
        const size = 14 + Math.random() * 18;
        const duration = 16 + Math.random() * 14;
        const el = document.createElement('div');
        el.className = isHeart ? 'drift rising' : 'drift';
        el.style.cssText = `left:${(i + Math.random()) * 5}%;width:${size}px;opacity:${0.3 + Math.random() * 0.4};`
            + `color:var(--petal-${i % 2 + 1});animation-duration:${duration}s;animation-delay:${-Math.random() * duration}s`;
        el.innerHTML = `<svg viewBox="0 0 64 64" aria-hidden="true" style="animation-delay:${-Math.random() * 8}s"><use href="#${isHeart ? 'heart' : 'petal'}"/></svg>`;
        document.body.prepend(el);
    }
}

async function playOpening() {
    const back = document.querySelector('.env-back');
    const pocket = document.querySelector('.env-pocket');
    const flap = document.querySelector('.env-flap');
    const envelope = [back, pocket, flap];
    const run = (el, frames, duration, easing) =>
        el.animate(frames, { duration, easing, fill: 'forwards' });

    // 1. The seal cracks in two
    sealBtn.style.animation = 'none';
    const halves = [['.seal-left', -1], ['.seal-right', 1]].map(([selector, side]) =>
        run(sealBtn.querySelector(selector), [
            { transform: 'none', opacity: 1 },
            { transform: `translateX(${side * 7}px) rotate(${side * 5}deg)`, opacity: 1, offset: 0.35 },
            { transform: `translate(${side * 46}px, 90px) rotate(${side * 50}deg)`, opacity: 0 }
        ], 800, 'ease-in').finished);
    await new Promise((resolve) => setTimeout(resolve, 380));

    // 2. The flap lifts, showing the letter shrunk to fit inside
    const env = back.getBoundingClientRect();
    const scale = Math.min(env.width * 0.92 / container.offsetWidth, env.height * 0.94 / container.offsetHeight);
    container.style.transform = `scale(${scale})`;
    container.style.visibility = 'visible';
    playSound('rustle');
    await run(flap, [
        { transform: 'perspective(1000px) rotateX(0deg)' },
        { transform: 'perspective(1000px) rotateX(180deg)' }
    ], 850, 'cubic-bezier(0.5, 0, 0.3, 1)').finished;
    flap.style.zIndex = 1;
    await Promise.all(halves);

    // 3. Letter and envelope slide apart until the letter is fully clear
    const slide = env.height * 0.52;
    envelope.forEach((el) => run(el, [
        { translate: '0 0' }, { translate: `0 ${slide}px` }
    ], 950, 'cubic-bezier(0.5, 0, 0.3, 1)'));
    await run(container, [
        { translate: '0 0' }, { translate: `0 ${-slide}px` }
    ], 950, 'cubic-bezier(0.5, 0, 0.3, 1)').finished;
    container.style.zIndex = 5;

    // 4. The letter comes forward while the envelope falls away
    envelope.forEach((el) => run(el, [
        { translate: `0 ${slide}px`, opacity: 1 }, { translate: `0 ${slide + 260}px`, opacity: 0 }
    ], 800, 'ease-in'));
    const settle = run(container, [
        { translate: `0 ${-slide}px`, transform: `scale(${scale})` },
        { translate: '0 0', transform: 'scale(1)' }
    ], 1100, 'cubic-bezier(0.3, 0, 0.15, 1)');
    await settle.finished;
    container.style.cssText = '';
    container.getAnimations().forEach((a) => a.cancel());
}

// Single entry point for showing the letter; safe to call more than once
async function openLetter() {
    if (letterOpened) return;
    letterOpened = true;
    const sealHadFocus = document.activeElement === sealBtn;
    playSound('crack');

    if (!reducedMotion.matches) {
        await playOpening();
    }
    document.body.classList.remove('sealed');
    container.inert = false;
    container.append(mascot);
    if (sealHadFocus) {
        document.querySelector('h1').focus();
    }
}

// Keep a wandering No button on screen when the window shrinks or rotates
window.addEventListener('resize', () => {
    if (!movedToBody) return;
    placeNoButton((minX, minY, maxX, maxY) => ({
        x: Math.min(Math.max(parseFloat(noBtn.style.left), minX), maxX),
        y: Math.min(Math.max(parseFloat(noBtn.style.top), minY), maxY)
    }));
});

// Shows the current question, or the results line once all are answered
function renderQuiz() {
    const t = translations[currentLang];
    const total = t.quiz.length;
    const [question, ...answers] = t.quiz[quizStep] || [t.quizDone];
    if (quizStep === 1) answers.push(t.thief[settings.pet]);

    mascot.style.setProperty('--tilt', quizStep % 4 ? '-9deg' : '9deg');
    setMood(quizStep === 1 ? 'thief' : quizStep < total ? 'curious' : 'idle');

    // The tab title would otherwise give the big question away
    document.title = question;
    quizQuestion.textContent = question;
    quizProgress.setAttribute('aria-label', `${Math.min(quizStep + 1, total)}/${total}`);
    quizProgress.innerHTML = t.quiz.map((_, i) =>
        `<svg class="${i < quizStep ? 'filled' : ''}"><use href="#heart"/></svg>`).join('');

    quizAnswers.replaceChildren(...answers.map((answer, i) => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'quiz-answer';
        btn.textContent = answer;
        // "No kisses" is not an available answer
        if (quizStep === total - 1 && i === answers.length - 1) {
            btn.classList.add('runaway');
            btn.addEventListener('mouseenter', () => dodge(btn));
            btn.addEventListener('click', () => dodge(btn));
        } else {
            btn.addEventListener('click', () => answerQuiz(btn));
        }
        return btn;
    }));
}

// Offsets the button instead of lifting it out, so the other answers stay put
function dodge(btn) {
    if (btn.getAnimations().some((a) => a.id === 'glide')) return;
    const from = btn.getBoundingClientRect();
    const homeX = from.left - (parseFloat(btn.style.left) || 0);
    const homeY = from.top - (parseFloat(btn.style.top) || 0);
    const padding = 20;
    const minY = document.getElementById('controls').getBoundingClientRect().bottom + 12;
    const maxX = Math.max(padding, document.documentElement.clientWidth - from.width - padding);
    const maxY = Math.max(minY, window.innerHeight - from.height - padding);
    btn.style.left = `${padding + Math.random() * (maxX - padding) - homeX}px`;
    btn.style.top = `${minY + Math.random() * (maxY - minY) - homeY}px`;
    glideFrom(btn, from, true);
    playSound('squeak');
}

function moveQuizCard(frames, duration, easing) {
    if (reducedMotion.matches) return;
    return quizCard.animate(frames, { duration, easing, fill: 'both' }).finished;
}

const quizCardLeft = { transform: 'translateX(-90px) rotate(-5deg)', opacity: 0 };
const quizCardRight = { transform: 'translateX(90px) rotate(5deg)', opacity: 0 };
const quizCardHome = { transform: 'none', opacity: 1 };

async function answerQuiz(btn) {
    quizCard.inert = true;
    const rect = btn.getBoundingClientRect();
    [0.25, 0.5, 0.75].forEach((at, i) => popHeart(rect.left + rect.width * at, rect.top, 18, i * 70));
    quizStep++;
    quizProgress.children[quizStep - 1].classList.add('filled');
    await new Promise((resolve) => setTimeout(resolve, 350));

    playSound('rustle');
    await moveQuizCard([quizCardHome, quizCardLeft], 320, 'ease-in');
    renderQuiz();
    await moveQuizCard([quizCardRight, quizCardHome], 520, 'cubic-bezier(0.22, 1, 0.36, 1)');
    quizCard.getAnimations().forEach((a) => a.cancel());
    quizCard.inert = false;
    quizQuestion.focus();

    if (quizStep < translations[currentLang].quiz.length) return;
    await new Promise((resolve) => setTimeout(resolve, 2200));
    await moveQuizCard([quizCardHome, quizCardLeft], 320, 'ease-in');
    document.body.classList.remove('quizzing');
    document.title = translations[currentLang].title;
    sealBtn.focus();
    setTimeout(openLetter, 4000);
}

// Its offset was picked for the old window size
window.addEventListener('resize', () => {
    const runaway = quizAnswers.querySelector('.runaway');
    if (runaway) runaway.style.left = runaway.style.top = '';
});

sealBtn.addEventListener('click', openLetter);

quizCard.append(createMascot(settings.pet));
const petBtn = mascot.querySelector('.pet-btn');
petBtn.addEventListener('click', () => {
    say(mascot.querySelector('.bubble'), translations[currentLang].petLines, 1800);
    playSound('squeak');
    const rect = petBtn.getBoundingClientRect();
    [0.2, 0.5, 0.8].forEach((at, i) => popHeart(rect.left + rect.width * at, rect.top + 6, 18, i * 90));
    if (reducedMotion.matches) return;
    // Leans into the hand; the CSS moods carry on afterwards
    petBtn.animate([
        { transform: 'none' },
        { transform: 'scale(1.1, 0.86)' },
        { transform: 'scale(0.96, 1.05)' },
        { transform: 'scale(1.06, 0.92)' },
        { transform: 'none' }
    ], { duration: 600, easing: 'ease-in-out' });
});
langSelect.append(...Object.entries(translations).map(([code, t]) => new Option(t.name, code)));
applyLanguage(currentLang);
loadA11ySettings();
updateToggleButtons();
rotateEmojiHeader();
createDrift();

document.addEventListener('keydown', (e) => {
    if (e.target && (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA')) return;
    keyBuffer = (keyBuffer + e.key).toUpperCase();
    if (keyBuffer.length > 8) {
        keyBuffer = keyBuffer.slice(-8);
    }
    if (keyBuffer.endsWith('LOVE')) {
        keyBuffer = '';
        activateSecretMode('keys');
    }
});

if (emojiHeader) {
    emojiHeader.addEventListener('dblclick', () => activateSecretMode('emoji'));
}

if (isTouchMode) {
    document.addEventListener('touchmove', (e) => {
        if (!e.touches || !e.touches[0]) return;
        addCursorHeart(e.touches[0].clientX, e.touches[0].clientY);
        lookAt(e.touches[0].clientX, e.touches[0].clientY);
    }, { passive: true });
} else {
    document.addEventListener('pointermove', (e) => {
        addCursorHeart(e.clientX, e.clientY);
        lookAt(e.clientX, e.clientY);
        const no = noBtn.getBoundingClientRect();
        updateNoFeeling(Math.hypot(e.clientX - no.left - no.width / 2, e.clientY - no.top - no.height / 2) < 140);
    });
}

langSelect.addEventListener('change', () => {
    const nextLang = langSelect.value;
    applyLanguage(nextLang);
    setCookie('lang', nextLang, 60 * 60 * 24 * 365);
});

soundToggle.addEventListener('click', async () => {
    // At least 40, so turning sound on is never too quiet to notice
    setVolume(soundOn ? 0 : Math.max(volume, 40));
    updateToggleButtons();
    soundControl.classList.toggle('open', soundOn);
    // Lets the visitor hear that it worked
    await unlockAudio();
    playSound('chime');
});

// Only when the drag ends, so dragging to zero does not remember the 5 it passed
volumeSlider.addEventListener('change', async () => {
    setVolume(volumeSlider.valueAsNumber);
    updateToggleButtons();
    await unlockAudio();
    playSound('squeak');
});

document.addEventListener('pointerdown', (e) => {
    if (!soundControl.contains(e.target)) soundControl.classList.remove('open');
});

a11yToggle.addEventListener('click', () => {
    togglePanel();
});

fontDown.addEventListener('click', () => {
    applyFontScale(fontScale - 0.05);
    saveA11ySettings();
});

fontUp.addEventListener('click', () => {
    applyFontScale(fontScale + 0.05);
    saveA11ySettings();
});

fontReset.addEventListener('click', () => {
    applyFontScale(1);
    saveA11ySettings();
});

cbToggle.addEventListener('click', () => {
    document.body.classList.toggle('colorblind');
    updateToggleButtons();
    saveA11ySettings();
});

themeToggle.addEventListener('click', () => {
    document.body.classList.toggle('dark-mode');
    updateToggleButtons();
    saveA11ySettings();
});
