const form = document.getElementById('configForm');
const petChoices = document.getElementById('petChoices');
const linkText = document.getElementById('linkText');
const copyBtn = document.getElementById('copyBtn');
const tryLink = document.getElementById('tryLink');

// Follow the look chosen on the main page
document.body.classList.toggle('dark-mode', getCookie('darkMode') === '1');
document.body.classList.toggle('colorblind', getCookie('colorblind') === '1');
const savedScale = parseFloat(getCookie('fontScale'));
if (savedScale) document.documentElement.style.fontSize = `${savedScale * 100}%`;

function updatePage() {
    const t = translations[form.elements.lang.value];
    document.documentElement.lang = form.elements.lang.value;
    document.title = t.config.title;
    document.querySelectorAll('[data-text]').forEach((el) => {
        el.textContent = t.config[el.dataset.text];
    });
    petChoices.querySelectorAll('input').forEach((input) => {
        input.setAttribute('aria-label', t.pets[input.value]);
    });

    // A file opened from disk has no web server to add index.html by itself
    const page = location.protocol === 'file:' ? 'index.html' : './';
    linkText.value = buildLink(new URL(page, location.href).href, Object.fromEntries(new FormData(form)));
    tryLink.href = linkText.value;
}

petChoices.innerHTML = PETS.map((pet, i) => `
    <label>
        <input type="radio" name="pet" value="${pet}" ${i === 0 ? 'checked' : ''}>
        <span>${PET_EMOJI[pet]}</span>
    </label>`).join('');
form.elements.lang.append(...Object.entries(translations).map(([code, t]) => new Option(t.name, code)));
const savedLang = getCookie('lang');
form.elements.lang.value = translations[savedLang] ? savedLang : 'el';

form.addEventListener('input', updatePage);
form.addEventListener('submit', (e) => e.preventDefault());

copyBtn.addEventListener('click', async () => {
    try {
        await navigator.clipboard.writeText(linkText.value);
        copyBtn.textContent = translations[form.elements.lang.value].config.copied;
        setTimeout(updatePage, 1800);
    } catch {
        // Copying was refused, so leave the link selected for copying by hand
        linkText.focus();
        linkText.select();
    }
});

updatePage();
