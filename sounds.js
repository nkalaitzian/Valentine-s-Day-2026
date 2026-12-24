// Small synthesised sounds. Off until the visitor turns them on.
let soundOn = getCookie('sound') === '1';
let volume = Number(getCookie('volume')) || 60;
let audio = null;

function setSound(on) {
    soundOn = on;
    setCookie('sound', on ? '1' : '0', 60 * 60 * 24 * 365);
}

// Zero turns the sound off and keeps the last volume for next time
function setVolume(percent) {
    if (percent > 0) {
        volume = percent;
        setCookie('volume', percent, 60 * 60 * 24 * 365);
    }
    setSound(percent > 0);
}

// Squared because ears hear loudness that way; above 3 the loudest sounds would distort
function loudness() {
    return 3 * (volume / 100) ** 2;
}

function playTone(type, from, to, start, duration, peak) {
    const osc = audio.createOscillator();
    const gain = audio.createGain();
    const at = audio.currentTime + start;
    osc.type = type;
    osc.frequency.setValueAtTime(from, at);
    osc.frequency.exponentialRampToValueAtTime(to, at + duration);
    gain.gain.setValueAtTime(0.0001, at);
    gain.gain.exponentialRampToValueAtTime(peak * loudness(), at + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.0001, at + duration);
    osc.connect(gain).connect(audio.destination);
    osc.start(at);
    osc.stop(at + duration);
}

function playNoise(filterType, frequency, start, duration, peak) {
    const buffer = audio.createBuffer(1, Math.ceil(audio.sampleRate * duration), audio.sampleRate);
    const samples = buffer.getChannelData(0);
    for (let i = 0; i < samples.length; i++) samples[i] = (Math.random() * 2 - 1) * (1 - i / samples.length);
    const source = audio.createBufferSource();
    const filter = audio.createBiquadFilter();
    const gain = audio.createGain();
    source.buffer = buffer;
    filter.type = filterType;
    filter.frequency.value = frequency;
    gain.gain.value = peak * loudness();
    source.connect(filter).connect(gain).connect(audio.destination);
    source.start(audio.currentTime + start);
}

const SOUNDS = {
    rustle() {
        playNoise('bandpass', 3000, 0, 0.16, 0.08);
        playNoise('bandpass', 4200, 0.12, 0.22, 0.06);
    },
    crack() {
        playNoise('highpass', 1800, 0, 0.06, 0.15);
        playTone('triangle', 150, 60, 0, 0.1, 0.15);
    },
    squeak() {
        playTone('sine', 700, 1350, 0, 0.14, 0.07);
    },
    chime() {
        [659, 784, 1047].forEach((note, i) => playTone('sine', note, note, i * 0.13, 0.9, 0.1));
    }
};

// Browsers, iPhones most strictly, only allow audio that was started by a real click
async function unlockAudio() {
    if (!soundOn) return;
    audio ??= new AudioContext();
    if (audio.state !== 'running') await audio.resume();
}

document.addEventListener('click', unlockAudio, true);

function playSound(name) {
    // Sounds scheduled while audio is blocked would all play at once later
    if (soundOn && audio?.state === 'running') SOUNDS[name]();
}
