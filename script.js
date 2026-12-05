const DISCORD_WEBHOOK_URL = 'https://discord.com/api/webhooks/1578853408662626446/Fd9-LOjPWKcVH_3tBFIJxcLUHoNMik7TP4J7n5PlmpqCA8HVqr5Gge1tLstxjxCzEYMt';

let currentLawText = '';

async function loadLaw(file) {
    const viewer = document.getElementById('law-viewer');
    if (!viewer) return;
    try {
        const res = await fetch(`laws/${file}`);
        currentLawText = await res.text();
        viewer.textContent = currentLawText;
    } catch {
        viewer.textContent = 'Не удалось загрузить документ.';
    }
}

document.getElementById('law-select')?.addEventListener('change', (e) => loadLaw(e.target.value));
document.getElementById('law-search')?.addEventListener('input', (e) => {
    const q = e.target.value.toLowerCase();
    const viewer = document.getElementById('law-viewer');
    if (!q) { viewer.textContent = currentLawText; return; }
    const lines = currentLawText.split('\n').filter(l => l.toLowerCase().includes(q));
    viewer.textContent = lines.length ? lines.join('\n') : 'Совпадений не найдено.';
});

loadLaw('02_Penal_Code_San_Andreas.md');


