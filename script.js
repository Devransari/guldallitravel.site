const mobileToggle = document.getElementById('mobileToggle');
const navMenu = document.getElementById('navMenu');

if (mobileToggle && navMenu) {
    mobileToggle.addEventListener('click', () => {
        navMenu.classList.toggle('active');
    });

    document.querySelectorAll('.nav-menu a').forEach(link => {
        link.addEventListener('click', () => {
            navMenu.classList.remove('active');
        });
    });
}


const gecerliHizmetler = [
    { kod: 'VIP-VITO', ad: 'Mercedes-Benz Vito VIP', kapasite: 6 },
    { kod: 'TUR-KAP', ad: 'Kapadokya VIP Keşif Turu', kapasite: 6 },
    { kod: 'TUR-BUR', ad: 'Bursa & Uludağ Özel Turu', kapasite: 6 },
    { kod: 'TUR-SAP', ad: 'Sapanca & Maşukiye Doğa Turu', kapasite: 6 }
];

function selectItemForOffer(selectedText) {
    const heroForm = document.getElementById('heroOfferForm');
    const heroMessage = document.getElementById('heroMessage');

    if (heroForm && heroMessage) {
        heroMessage.value = `${selectedText} hakkında fiyat ve müsaitlik bilgisi almak istiyorum.`;
        heroForm.scrollIntoView({ behavior: 'smooth', block: 'center' });
        heroForm.classList.add('highlight-form');
        setTimeout(() => heroForm.classList.remove('highlight-form'), 1800);
    } else {
        window.location.href = `index.html?talep=${encodeURIComponent(selectedText)}`;
    }
}

window.addEventListener('DOMContentLoaded', () => {
    const params = new URLSearchParams(window.location.search);
    const talep = params.get('talep');
    if (talep && gecerliHizmetler.length > 0) {
        selectItemForOffer(talep);
    }
});


document.querySelectorAll('.sim-form').forEach(form => {
    form.addEventListener('submit', (e) => {
        e.preventDefault();

        const btn = form.querySelector('button[type="submit"]');
        const statusEl = form.querySelector('.form-status');
        const formType = form.dataset.formType || 'Talep';

        const nameInput = form.querySelector('input[name="ad_soyad"]');
        const emailInput = form.querySelector('input[name="email"]');
        const phoneInput = form.querySelector('input[name="telefon"]');
        const guestInput = form.querySelector('input[name="yolcu"]');
        const messageInput = form.querySelector('textarea[name="mesaj"]');

        const adSoyad = nameInput ? nameInput.value.trim() : '';
        const email = emailInput ? emailInput.value.trim() : '';
        const telefon = phoneInput ? phoneInput.value.trim() : '';
        const mesaj = messageInput ? messageInput.value.trim() : '';
        const yolcu = guestInput ? Number(guestInput.value) : null;

        const hatalar = [];

        if (adSoyad.length < 2) {
            hatalar.push('Lütfen geçerli bir Ad-Soyad girin.');
        }
        if (!email.includes('@') || !email.includes('.')) {
            hatalar.push('Lütfen geçerli bir e-posta adresi girin.');
        }
        const temizTelefon = telefon.replace(/\D/g, '');
        if (temizTelefon.length < 10) {
            hatalar.push('Lütfen en az 10 haneli geçerli bir telefon numarası girin.');
        }
        if (guestInput !== null && (isNaN(yolcu) || yolcu < 1)) {
            hatalar.push('Yolcu sayısı en az 1 olmalıdır.');
        }
        if (formType === 'İletişim' && mesaj.length < 5) {
            hatalar.push('Lütfen en az 5 karakterlik bir mesaj yazın.');
        }

        if (hatalar.length > 0) {
            statusEl.style.color = '#f87171';
            statusEl.style.background = 'rgba(239, 68, 68, 0.12)';
            statusEl.style.border = '1px solid rgba(239, 68, 68, 0.35)';
            statusEl.style.padding = '10px';
            statusEl.innerHTML = hatalar.join('<br>');
            return;
        }

        const talepKaydi = {
            tur: formType,
            kisi: adSoyad,
            kod: 'GLD-' + Math.floor(100000 + Math.random() * 900000)
        };

        btn.disabled = true;
        const originalText = btn.textContent;
        btn.textContent = 'GÖNDERİLİYOR...';

        setTimeout(() => {
            statusEl.style.color = '#4ade80';
            statusEl.style.background = 'rgba(34, 197, 94, 0.12)';
            statusEl.style.border = '1px solid rgba(34, 197, 94, 0.35)';
            statusEl.style.padding = '10px';
            statusEl.innerHTML = `${talepKaydi.tur} talebiniz alındı, <strong>${talepKaydi.kisi}</strong>.<br>Talep Kodu: <strong>${talepKaydi.kod}</strong>`;

            form.reset();
            btn.disabled = false;
            btn.textContent = originalText;
        }, 500);
    });
});