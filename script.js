const DISCORD_WEBHOOK_URL = 'https://discord.com/api/webhooks/1578853408662626446/Fd9-LOjPWKcVH_3tBFIJxcLUHoNMik7TP4J7n5PlmpqCA8HVqr5Gge1tLstxjxCzEYMt';

let currentLawText = '';

async function loadLaw(file) {
    const viewer = document.getElementById('law-viewer');
    if (!viewer) return;
    try {
        const res = await fetch(`laws/${file}`);
        if (!res.ok) throw new Error();
        currentLawText = await res.text();
        viewer.textContent = currentLawText;
    } catch {
        viewer.textContent = 'Не удалось загрузить документ.';
    }
}

const lawSelect = document.getElementById('law-select');
if (lawSelect) {
    lawSelect.addEventListener('change', (e) => loadLaw(e.target.value));
}

const lawSearch = document.getElementById('law-search');
if (lawSearch) {
    lawSearch.addEventListener('input', (e) => {
        const q = e.target.value.toLowerCase();
        const viewer = document.getElementById('law-viewer');
        if (!q) { viewer.textContent = currentLawText; return; }
        const lines = currentLawText.split('\n').filter(l => l.toLowerCase().includes(q));
        viewer.textContent = lines.length ? lines.join('\n') : 'Совпадений не найдено.';
    });
}

// 1. Основная форма внизу страницы (#zbt-form)
const zbtForm = document.getElementById('zbt-form');
if (zbtForm) {
    zbtForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        const status = document.getElementById('form-status');
        const payload = {
            content: `📋 **Новая заявка на ЗБТ OnixRP!**\n👤 **Имя/возраст:** ${document.getElementById('f-name').value}\n💬 **Discord:** ${document.getElementById('f-discord').value}\n🎖️ **Опыт/фракция:** ${document.getElementById('f-exp').value}\n📝 **О себе:** ${document.getElementById('f-about').value}`
        };
        await fetch(DISCORD_WEBHOOK_URL, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(payload)
        });
        if (status) status.innerText = '✅ Заявка принята! Ожидайте сообщения в Discord.';
        e.target.reset();
    });
}

// 2. Всплывающее модальное окно "Заявка на ЗБТ OnixRP"
document.addEventListener('click', async (e) => {
    const btn = e.target.closest('button');
    if (!btn || !btn.innerText.includes('Отправить заявку')) return;
    if (btn.closest('#zbt-form')) return;

    e.preventDefault();
    const box = btn.parentElement;
    const fields = Array.from(box.querySelectorAll('input, textarea')).map(el => el.value.trim()).filter(Boolean);
    if (!fields.length) return;

    btn.innerText = 'Отправка...';
    await fetch(DISCORD_WEBHOOK_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
            content: `📋 **Новая заявка на ЗБТ OnixRP!**\n` + fields.map((v, i) => `**Поле ${i + 1}:** ${v}`).join('\n')
        })
    });
    btn.innerText = '✅ Заявка отправлена!';
    box.querySelectorAll('input, textarea').forEach(el => el.value = '');
});

loadLaw('02_Penal_Code_San_Andreas.md');
