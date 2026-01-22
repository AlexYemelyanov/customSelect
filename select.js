
document.addEventListener('DOMContentLoaded', () => {
    const selects = document.querySelectorAll('.giftCert__form--cost');
    
    selects.forEach((wrap) => {
    const btn = wrap.querySelector('.giftCert__cost-select');
    const list = wrap.querySelector('.giftCert__cost-select--list');
    const items = wrap.querySelectorAll('.giftCert__cost-select--item');
    const hiddenInput = document.getElementById('COST_CERT_INPUT');
    const text = wrap.querySelector('.giftCert__cost-select--text');
        

    if (!btn || !list || !items.length || !hiddenInput || !text) return;

    const open = () => {
        wrap.classList.add('is-open');
        btn.setAttribute('aria-expanded', 'true');
    };

    const close = () => {
        wrap.classList.remove('is-open');
        btn.setAttribute('aria-expanded', 'false');
    };

    btn.addEventListener('click', () => {
        
        wrap.classList.contains('is-open') ? close() : open();
    });
    console.log(hiddenInput);
    items.forEach((item) => {
        item.addEventListener('click', () => {
        const value = item.dataset.value || '';
        const label = item.textContent.trim();

        hiddenInput.value = value;
            
        text.textContent = label;

        items.forEach(i => i.classList.remove('is-active'));
        item.classList.add('is-active');

        close();
        });
    });

    document.addEventListener('click', (e) => {
        if (!wrap.contains(e.target)) close();
    });

    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') close();
    });
    });
});

