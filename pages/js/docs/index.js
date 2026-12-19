import { t } from "/lunanthus/spa/i18n.js";

const tocButtons = document.querySelectorAll('.toc-link');

tocButtons.forEach((button) => {
    button.addEventListener('click', () => {
        const targetId = button.getAttribute('data-target');
        if (!targetId) {
            return;
        }
        const targetEl = document.getElementById(targetId);
        targetEl?.scrollIntoView({ behavior: 'smooth' });
    });
});

const copyButtons = document.querySelectorAll('.copy-btn');

copyButtons.forEach((button) => {
    button.addEventListener('click', async () => {
        const wrapper = button.closest('.code-wrapper');
        const codeEl = wrapper?.querySelector('pre code');
        const text = codeEl?.textContent;

        if (!text) {
            return;
        }

        try {
            await navigator.clipboard.writeText(text);
            button.textContent = t('docs.copied', 'コピーしました');
            setTimeout(() => {
                button.textContent = t('docs.copy', 'コピー');
            }, 1500);
        } catch (error) {
            console.error('Copy failed:', error);
        }
    });
});

export {};
