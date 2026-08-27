document.addEventListener('DOMContentLoaded', () => {
    const shareBtn = document.getElementById('btn-share');
    const toast = document.getElementById('toast');

    if (shareBtn) {
        shareBtn.addEventListener('click', async () => {
            const shareData = {
                title: 'JF Mota Home Center — Contatos',
                text: 'Entre em contato com os vendedores e atendimento da JF Mota Home Center.',
                url: window.location.href
            };

            if (navigator.share) {
                try {
                    await navigator.share(shareData);
                } catch (err) {
                    if (err.name !== 'AbortError') {
                        fallbackCopy();
                    }
                }
            } else {
                fallbackCopy();
            }
        });
    }

    function fallbackCopy() {
        navigator.clipboard.writeText(window.location.href)
            .then(() => {
                showToast();
            })
            .catch(() => {
                const tempInput = document.createElement('input');
                tempInput.value = window.location.href;
                document.body.appendChild(tempInput);
                tempInput.select();
                document.execCommand('copy');
                document.body.removeChild(tempInput);
                showToast();
            });
    }

    function showToast() {
        if (!toast) return;
        toast.classList.add('show');
        setTimeout(() => {
            toast.classList.remove('show');
        }, 3000);
    }
});
