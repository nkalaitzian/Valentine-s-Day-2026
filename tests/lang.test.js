const test = require('node:test');
const assert = require('node:assert');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

const context = {};
context.window = context;
vm.createContext(context);
const dir = path.join(__dirname, '../lang');
for (const file of fs.readdirSync(dir)) vm.runInContext(fs.readFileSync(path.join(dir, file), 'utf8'), context);
const { translations } = context;

// These lists may differ in length between languages
const FREE = ['subtitles', 'fakeYesMessages'];

function shape(value, key) {
    if (typeof value === 'string') return value.trim() ? 'text' : 'EMPTY';
    if (FREE.includes(key)) return value.length ? 'list' : 'EMPTY';
    return Object.fromEntries(Object.keys(value).sort().map((k) => [k, shape(value[k], k)]));
}

test('all 13 languages have the same texts', () => {
    assert.equal(Object.keys(translations).length, 13);
    assert.ok(!JSON.stringify(shape(translations.en)).includes('EMPTY'));
    for (const [code, t] of Object.entries(translations)) assert.deepEqual(shape(t), shape(translations.en), code);
});

test('newer texts are present and complete', () => {
    for (const [code, t] of Object.entries(translations)) {
        for (const key of ['pets', 'thief']) {
            assert.deepEqual(Object.keys(t[key] || {}), ['dog', 'cat', 'bunny', 'fox', 'bear', 'panda'], `${code} ${key}`);
        }
        assert.equal(t.noLines?.length, 6, `${code} noLines`);
        assert.equal(new Set(t.petLines).size, 8, `${code} petLines`);
        for (const key of ['forName', 'fromName']) assert.equal(t[key]?.split('{name}').length, 2, `${code} ${key}`);
        for (const key of ['stamp', 'savePicture', 'startAgain']) assert.ok(t[key], `${code} ${key}`);
        for (const key of ['title', 'to', 'from', 'pet', 'language', 'copy', 'copied', 'open']) assert.ok(t.config?.[key], `${code} config.${key}`);
        assert.ok(t.labels.soundToggle, `${code} sound label`);
    }
});
