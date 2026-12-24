// The pets share one sitting body and face. Colours are literal, not CSS variables,
// because the same drawing is also turned into a picture for the keepsake.
const mirrored = (svg) => `${svg}<g transform="translate(120 0) scale(-1 1)">${svg}</g>`;

const PET_ART = {
    dog: {
        fur: '#e3b07a', light: '#fff4e6', line: '#8a5a34',
        tail: '<path d="M84 104C100 104 106 92 102 82C99 78 94 81 95 86C96 92 91 95 82 94Z" fill="#e3b07a"/>',
        marks: '<path d="M60 35C78 34 92 44 94 60C92 74 78 77 68 70C60 62 58 46 60 35Z" fill="#b67a48" stroke="none"/>',
        frontEars: mirrored('<path d="M33 41C18 38 9 54 12 73C14 85 26 86 31 75C35 66 38 52 40 42Z" fill="#9c6238"/>')
    },
    cat: {
        fur: '#f6ad62', light: '#fff4e6', line: '#a9602a',
        tail: '<path d="M82 106C104 110 114 96 108 80C105 73 97 77 99 84C102 93 94 97 82 95Z" fill="#f6ad62"/>',
        ears: mirrored('<path d="M27 54L25 19Q26 14 31 17L56 36Z" fill="#f6ad62"/><path d="M33 42L32 27L44 36Z" fill="#ffb9c0" stroke="none"/>'),
        marks: '<path d="M60 35V46M51 36L53 45M69 36L67 45" stroke="#d47d35" stroke-width="4"/>',
        whiskers: mirrored('<path d="M33 72L15 69M33 77L16 80" stroke-width="1.6"/>')
    },
    bunny: {
        fur: '#efe4ec', light: '#ffffff', line: '#9a7a8e',
        tail: '<circle cx="86" cy="104" r="9" fill="#ffffff"/>',
        ears: mirrored('<ellipse cx="45" cy="24" rx="10" ry="22" fill="#efe4ec" transform="rotate(-8 45 44)"/><ellipse cx="45" cy="26" rx="5" ry="15" fill="#ffc2cf" stroke="none" transform="rotate(-8 45 44)"/>'),
        teeth: true
    },
    fox: {
        fur: '#f08345', light: '#fff6ee', line: '#8c3f1c',
        tail: '<path d="M80 108C106 114 120 94 108 70C104 64 98 68 99 75C101 86 92 92 80 94Z" fill="#f08345"/><path d="M111 84C112 78 111 74 108 70C104 64 98 68 99 75C100 79 100 82 99 85Q105 81 111 84Z" fill="#fff6ee"/>',
        ears: mirrored('<path d="M26 56L20 17Q21 11 27 15L57 38Z" fill="#f08345"/><path d="M21 24L20 17Q21 11 27 15L35 21Q28 21 21 24Z" fill="#54291b"/><path d="M32 43L29 27L44 37Z" fill="#fff6ee" stroke="none"/>'),
        marks: '<path d="M26 69C34 64 48 66 60 78C72 66 86 64 94 69C91 83 77 90 60 90C43 90 29 83 26 69Z" fill="#fff6ee" stroke="none"/>',
        noMuzzle: true
    },
    bear: {
        fur: '#b98058', light: '#f3d9bb', line: '#6b4226',
        tail: '<circle cx="85" cy="104" r="7" fill="#b98058"/>',
        ears: mirrored('<circle cx="33" cy="38" r="12" fill="#b98058"/><circle cx="33" cy="38" r="6" fill="#f3d9bb" stroke="none"/>')
    },
    panda: {
        fur: '#ffffff', light: '#ffffff', line: '#4a4250', limbs: '#4a4250',
        tail: '<circle cx="85" cy="104" r="7" fill="#ffffff"/>',
        ears: mirrored('<circle cx="33" cy="38" r="12" fill="#4a4250"/>'),
        marks: mirrored('<ellipse cx="44" cy="64" rx="10" ry="12.5" fill="#4a4250" stroke="none" transform="rotate(28 44 64)"/>'),
        eyeWhites: true
    }
};

function petSvg(pet) {
    const art = PET_ART[pet];
    const limbs = art.limbs || art.fur;
    return `<svg class="pet" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 120" width="120" height="120"
        fill="none" stroke="${art.line}" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round">
        <g class="tail">${art.tail}</g>
        <path d="M37 118C31 100 40 84 60 84C80 84 89 100 83 118Z" fill="${limbs}"/>
        <ellipse cx="60" cy="106" rx="14" ry="12" fill="${art.light}" stroke="none"/>
        <g class="head">
            <g class="ears">${art.ears || ''}</g>
            <path d="M60 34C82 34 97 47 97 65C97 82 81 91 60 91C39 91 23 82 23 65C23 47 38 34 60 34Z" fill="${art.fur}"/>
            ${art.marks || ''}
            ${art.noMuzzle ? '' : `<ellipse cx="60" cy="76" rx="15" ry="11" fill="${art.light}" stroke="none"/>`}
            <g class="ears">${art.frontEars || ''}</g>
            <g fill="#ff8fa6" fill-opacity="0.6" stroke="none"><ellipse cx="34" cy="76" rx="6.5" ry="4.5"/><ellipse cx="86" cy="76" rx="6.5" ry="4.5"/></g>
            ${art.whiskers || ''}
            ${art.eyeWhites ? '<g fill="#fff" stroke="none"><circle cx="45" cy="64" r="7.5"/><circle cx="75" cy="64" r="7.5"/></g>' : ''}
            <g class="eyes"><g class="lids" stroke="none">
                <circle cx="45" cy="64" r="6" fill="#33202a"/><circle cx="75" cy="64" r="6" fill="#33202a"/>
                <circle cx="47" cy="61.5" r="2.2" fill="#fff"/><circle cx="77" cy="61.5" r="2.2" fill="#fff"/>
            </g></g>
            <path class="happy-eyes" display="none" d="M39 66Q45 58 51 66M69 66Q75 58 81 66" stroke="#33202a" stroke-width="3"/>
            <path d="M55.5 70.5Q60 68 64.5 70.5Q64 75 60 76Q56 75 55.5 70.5Z" fill="#54303c" stroke="none"/>
            <g class="mouth" stroke="#54303c" stroke-width="2.2">
                ${art.teeth ? '<path class="smile" d="M57 80H63V85Q60 86 57 85Z" fill="#fff" stroke-width="1.4"/>' : ''}
                <path class="smile" d="M60 76V79M60 79Q56 84 51.5 80.5M60 79Q64 84 68.5 80.5"/>
                <path class="frown" display="none" d="M60 76V79M53 84Q60 77 67 84"/>
            </g>
            <path class="tear" display="none" d="M36 72Q31 80 36 82Q41 80 36 72Z" fill="#8fd0f5" stroke="#5aa5d3" stroke-width="1.2"/>
        </g>
        <g fill="${limbs}"><ellipse cx="46" cy="114" rx="9" ry="5.5"/><ellipse cx="74" cy="114" rx="9" ry="5.5"/></g>
        <g class="blanket" display="none">
            <path d="M22 92Q40 78 60 80Q80 78 98 92L106 117Q60 123 14 117Z" fill="#f48aa6" stroke="#b8466a"/>
            <path d="M44 82L38 119M76 82L82 119M18 104Q60 95 102 104" stroke="#ffd3de" stroke-width="3.5"/>
            <path d="M22 92Q40 78 60 80Q80 78 98 92" stroke="#fff" stroke-width="5"/>
        </g>
    </svg>`;
}

let mascot = null;

function createMascot(pet) {
    mascot = document.createElement('div');
    mascot.id = 'mascot';
    mascot.innerHTML = `<button class="pet-btn" type="button">${petSvg(pet)}</button><span class="bubble" role="status"></span>`;
    setMood('idle');
    return mascot;
}

// The matching poses and motion live in style.css
function setMood(mood) {
    mascot.dataset.mood = mood;
}

// Turns the eyes towards a point on the page
function lookAt(x, y) {
    if (reducedMotion.matches) return;
    const rect = mascot.getBoundingClientRect();
    if (!rect.width) return;
    const dx = x - (rect.left + rect.width / 2);
    const dy = y - (rect.top + rect.height / 2);
    const reach = 3 / Math.max(60, Math.hypot(dx, dy));
    mascot.style.setProperty('--look-x', `${dx * reach}px`);
    mascot.style.setProperty('--look-y', `${dy * reach}px`);
}
