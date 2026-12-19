try {
    const response = await fetch('/lunanthus/about/lunanthus_about.json');
    const data = await response.json();
    const versionEl = document.getElementById('home-version');
    if (versionEl && typeof data.version === 'string') {
        versionEl.textContent = `v${data.version}`;
    }
} catch (error) {
    console.error('Failed to load Lunanthus metadata:', error);
}

export {};
