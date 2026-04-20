const root = document.documentElement;

function setVar(name, value) {
    root.style.setProperty(name, value);
}

function setShadow(v) {
    const val = v == 0 ? 'none' : `0 ${v / 2}px ${v * 6}px rgba(0,0,0,0.08)`;
    root.style.setProperty('--shadow', val);
}

function setFont(value) {
    root.style.setProperty('--font', value);
    const url = {
        "'Playfair Display', serif": 'https://fonts.googleapis.com/css2?family=Playfair+Display:wght@400;700;800&display=swap',
        "'Space Grotesk', sans-serif": 'https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@400;600;700&display=swap',
        "'DM Sans', sans-serif": 'https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;600;700&display=swap',
        "'Raleway', sans-serif": 'https://fonts.googleapis.com/css2?family=Raleway:wght@400;600;700;800&display=swap',
        "'Nunito', sans-serif": 'https://fonts.googleapis.com/css2?family=Nunito:wght@400;600;700;800&display=swap',
    };
    if (url[value]) {
        const link = document.createElement('link');
        link.rel = 'stylesheet'; link.href = url[value];
        document.head.appendChild(link);
    }
}

const presets = {
    ocean: { primary: '#3b82f6', secondary: '#06b6d4', accent: '#38bdf8', bg: '#f0f9ff', surface: '#e0f2fe', text: '#0c4a6e', 'text-muted': '#4b7fa3', border: '#bae6fd' },
    rose: { primary: '#f43f5e', secondary: '#fb923c', accent: '#fbbf24', bg: '#fff1f2', surface: '#ffe4e6', text: '#881337', 'text-muted': '#9f4060', border: '#fecdd3' },
    forest: { primary: '#16a34a', secondary: '#0d9488', accent: '#84cc16', bg: '#f0fdf4', surface: '#dcfce7', text: '#14532d', 'text-muted': '#4a7c5a', border: '#bbf7d0' },
    amber: { primary: '#d97706', secondary: '#ea580c', accent: '#65a30d', bg: '#fffbeb', surface: '#fef3c7', text: '#78350f', 'text-muted': '#9a6530', border: '#fde68a' },
    midnight: { primary: '#818cf8', secondary: '#c084fc', accent: '#34d399', bg: '#1e1b4b', surface: '#2e2b5f', text: '#e0e7ff', 'text-muted': '#a5b4fc', border: '#3730a3' },
};

function applyPreset(name) {
    const p = presets[name];
    for (const [k, v] of Object.entries(p)) {
        root.style.setProperty('--' + k, v);
        const el = document.getElementById('c-' + k);
        if (el) el.value = v;
    }
}

function getCurrentVars() {
    const vars = ['--primary', '--secondary', '--accent', '--bg', '--surface', '--text', '--text-muted', '--border', '--radius', '--font'];
    const style = getComputedStyle(root);
    return vars.map(v => `  ${v}: ${style.getPropertyValue(v).trim()};`).join('\n');
}

function openExport() {
    document.getElementById('export-code').textContent = ':root {\n' + getCurrentVars() + '\n}';
    document.getElementById('modal').classList.add('open');
}

function closeExport() {
    document.getElementById('modal').classList.remove('open');
}

function copyCSS() {
    navigator.clipboard.writeText(document.getElementById('export-code').textContent);
    const t = document.getElementById('toast');
    t.classList.add('show');
    setTimeout(() => t.classList.remove('show'), 2200);
}

const defaults = { primary: '#6c63ff', secondary: '#ff6584', accent: '#43e97b', bg: '#ffffff', surface: '#f4f4f8', text: '#1a1a2e', 'text-muted': '#6b7280', border: '#e5e7eb' };

function resetDefaults() {
    for (const [k, v] of Object.entries(defaults)) {
        root.style.setProperty('--' + k, v);
        const el = document.getElementById('c-' + k);
        if (el) el.value = v;
    }
    root.style.setProperty('--radius', '12px');
    root.style.setProperty('--shadow', '0 4px 24px rgba(0,0,0,0.08)');
    root.style.setProperty('--font', "'Syne', sans-serif");
    document.getElementById('r-radius').value = 12;
    document.getElementById('v-radius').textContent = '12px';
    document.getElementById('r-shadow').value = 4;
    document.getElementById('v-shadow').textContent = '4px';
    document.getElementById('s-font').value = "'Syne', sans-serif";
}

// Close modal on overlay click
document.getElementById('modal').addEventListener('click', function (e) {
    if (e.target === this) closeExport();
});
