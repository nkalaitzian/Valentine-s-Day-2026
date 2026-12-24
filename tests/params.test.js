const test = require('node:test');
const assert = require('node:assert');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

const source = fs.readFileSync(path.join(__dirname, '../params.js'), 'utf8');
const { readParams, buildLink } = vm.runInNewContext(`${source};({ readParams, buildLink })`, { URLSearchParams });

test('pet falls back to the dog', () => {
    assert.equal(readParams('?pet=CAT').pet, 'cat');
    for (const s of ['', '?pet=dragon', '?pet=constructor']) assert.equal(readParams(s).pet, 'dog');
});

test('names are trimmed, kept as text and cut without splitting emoji', () => {
    assert.equal(readParams('?to=%20Maria%20').to, 'Maria');
    assert.equal(readParams('?to=<b>x</b>').to, '<b>x</b>');
    assert.equal([...readParams('?to=' + '💖'.repeat(50)).to].length, 30);
    assert.equal(readParams('').from, '');
});

test('only known languages are accepted', () => {
    assert.equal(readParams('?lang=EN', ['el', 'en']).lang, 'en');
    assert.equal(readParams('?lang=xx', ['el', 'en']).lang, '');
});

test('a built link reads back unchanged and omits defaults', () => {
    const all = { pet: 'cat', to: 'Μαρία & Co #1 + 💖', from: 'Nikos', lang: 'el' };
    assert.deepEqual({ ...readParams(new URL(buildLink('https://x.test/', all)).search, ['el']) }, all);
    assert.equal(buildLink('https://x.test/', { pet: 'dog', to: ' ', from: '', lang: '' }), 'https://x.test/');
});
