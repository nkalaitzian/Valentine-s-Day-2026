// Settings that travel in the link or in cookies. Shared by the letter and the config page.
const PET_EMOJI = { dog: '🐶', cat: '🐱', bunny: '🐰', fox: '🦊', bear: '🐻', panda: '🐼' };
const PETS = Object.keys(PET_EMOJI);
const MAX_NAME = 30;

function cleanName(value) {
    // Spread by code point, so an emoji is never cut in half
    return [...(value || '').replace(/\s+/g, ' ').trim()].slice(0, MAX_NAME).join('');
}

function readParams(search, langs = []) {
    const params = new URLSearchParams(search);
    const pick = (name, allowed, fallback) => {
        const value = (params.get(name) || '').toLowerCase();
        return allowed.includes(value) ? value : fallback;
    };
    return {
        pet: pick('pet', PETS, PETS[0]),
        to: cleanName(params.get('to')),
        from: cleanName(params.get('from')),
        lang: pick('lang', langs, '')
    };
}

function buildLink(base, { pet, to, from, lang }) {
    const values = { pet: pet === PETS[0] ? '' : pet, to: cleanName(to), from: cleanName(from), lang };
    const params = new URLSearchParams(Object.entries(values).filter(([, value]) => value));
    const query = params.toString();
    return query ? `${base}?${query}` : base;
}

function getCookie(name) {
    const match = document.cookie.match(new RegExp('(?:^|; )' + name + '=([^;]*)'));
    return match ? decodeURIComponent(match[1]) : null;
}

function setCookie(name, value, maxAgeSeconds) {
    document.cookie = `${name}=${encodeURIComponent(value)}; path=/; max-age=${maxAgeSeconds}`;
}
