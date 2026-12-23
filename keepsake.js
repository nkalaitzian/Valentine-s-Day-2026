// Draws the answered letter as a picture, for saving or sharing
const HEART_PATH = 'M32 56C20 46 6 36 6 22C6 14 12 8 20 8C25 8 29 10 32 14C35 10 39 8 44 8C52 8 58 14 58 22C58 36 44 46 32 56Z';

async function petImage(pet) {
    const holder = document.createElement('div');
    holder.innerHTML = petSvg(pet);
    const svg = holder.firstElementChild;
    svg.querySelector('.eyes').remove();
    svg.querySelector('.happy-eyes').removeAttribute('display');
    svg.setAttribute('width', 600);
    svg.setAttribute('height', 600);
    const image = new Image();
    image.src = `data:image/svg+xml,${encodeURIComponent(new XMLSerializer().serializeToString(svg))}`;
    await image.decode();
    return image;
}

async function drawKeepsake() {
    const t = translations[currentLang];
    const canvas = document.createElement('canvas');
    canvas.width = 1200;
    canvas.height = 1500;
    const ctx = canvas.getContext('2d');
    const style = getComputedStyle(document.body);
    const color = (name) => style.getPropertyValue(name).trim();
    const font = (size, weight = 500) => `${style.fontStyle} ${weight} ${size}px ${style.fontFamily}`;

    const forText = settings.to ? t.forName.replace('{name}', () => settings.to) : '';
    const fromText = settings.from ? t.fromName.replace('{name}', () => settings.from) : '';
    const date = formatStampDate();
    // If a font cannot load, the device's own serif is good enough
    await Promise.all([500, 700].map((weight) =>
        document.fonts.load(font(60, weight), [t.header, t.stamp, forText, fromText, date].join('')).catch(() => {})));
    const pet = await petImage(settings.pet);

    // One line, made smaller until it fits
    const line = (text, x, y, size, maxWidth, weight) => {
        do ctx.font = font(size, weight);
        while (ctx.measureText(text).width > maxWidth && --size > 12);
        ctx.fillText(text, x, y);
    };

    ctx.fillStyle = color('--env');
    ctx.fillRect(0, 0, 1200, 1500);
    ctx.fillStyle = color('--petal-1');
    const heart = new Path2D(HEART_PATH);
    [[70, 60, 1.3, -14], [560, 40, 0.9, 10], [780, 110, 1.6, 16], [1040, 40, 1.1, -8], [20, 480, 0.8, 12], [1125, 700, 0.9, -12],
        [24, 1040, 0.9, -10], [80, 1405, 1.2, 14], [420, 1420, 0.9, -12], [760, 1410, 1.2, 8], [1070, 1415, 1, -16]].forEach(([x, y, scale, angle]) => {
        ctx.save();
        ctx.globalAlpha = 0.55;
        ctx.translate(x, y);
        ctx.rotate(angle * Math.PI / 180);
        ctx.scale(scale, scale);
        ctx.fill(heart);
        ctx.restore();
    });

    ctx.save();
    ctx.shadowColor = color('--shadow');
    ctx.shadowBlur = 60;
    ctx.shadowOffsetY = 24;
    ctx.fillStyle = color('--paper');
    ctx.fillRect(100, 270, 1000, 1110);
    ctx.restore();
    ctx.drawImage(pet, 150, 14, 280, 280);

    ctx.textAlign = 'center';
    ctx.fillStyle = color('--ink-soft');
    if (forText) line(forText, 600, 410, 54, 860);

    // The question, wrapped. Scripts without spaces break between characters.
    ctx.fillStyle = color('--ink');
    ctx.font = font(96);
    const words = /^(zh|ja)$/.test(currentLang) ? [...t.header] : t.header.match(/\S+\s*/g);
    const wrap = (maxWidth) => {
        const lines = [''];
        for (const word of words) {
            if (lines.at(-1) && ctx.measureText((lines.at(-1) + word).trimEnd()).width > maxWidth) lines.push('');
            lines[lines.length - 1] += word;
        }
        return lines;
    };
    // Narrow the column while the line count holds, so no word is left alone at the end
    let lines = wrap(860);
    for (let width = 840; width > 300 && wrap(width).length === lines.length; width -= 20) lines = wrap(width);
    lines.forEach((text, i) => ctx.fillText(text.trim(), 600, 640 + (i - (lines.length - 1) / 2) * 112));

    ctx.save();
    ctx.translate(600, 990);
    ctx.rotate(-7 * Math.PI / 180);
    ctx.strokeStyle = ctx.fillStyle = color('--stamp');
    ctx.lineWidth = 9;
    ctx.strokeRect(-350, -115, 700, 230);
    ctx.lineWidth = 3;
    ctx.strokeRect(-334, -99, 668, 198);
    line(t.stamp, 0, -4, 70, 610, 700);
    line(date, 0, 68, 46, 610);
    ctx.restore();

    ctx.fillStyle = color('--ink');
    ctx.textAlign = 'right';
    if (fromText) line(fromText, 1030, 1295, 60, 860);

    return new Promise((resolve, reject) => {
        canvas.toBlob((blob) => blob ? resolve(blob) : reject(new Error('The picture could not be created')), 'image/png');
    });
}

async function saveKeepsake() {
    const file = new File([await drawKeepsake()], 'valentine.png', { type: 'image/png' });
    if (isTouchMode && navigator.canShare?.({ files: [file] })) {
        try {
            await navigator.share({ files: [file] });
            return;
        } catch (error) {
            // Closing the share sheet is a choice; any other failure falls back to a download
            if (error.name === 'AbortError') return;
        }
    }
    const link = document.createElement('a');
    link.href = URL.createObjectURL(file);
    link.download = file.name;
    link.click();
    setTimeout(() => URL.revokeObjectURL(link.href), 10000);
}
