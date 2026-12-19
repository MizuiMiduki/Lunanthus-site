try {
    const response = await fetch('/lunanthus/about/lunanthus_about.json');
    const data = await response.json();

    const nameEl = document.getElementById('app-name');
    const versionEl = document.getElementById('app-version');
    const developerEl = document.getElementById('app-developer');
    const licenseEl = document.getElementById('app-license');

    if (nameEl && typeof data.name === 'string') {
        nameEl.textContent = data.name;
    }
    if (versionEl && typeof data.version === 'string') {
        versionEl.textContent = data.version;
    }
    if (developerEl && typeof data.developer === 'string') {
        developerEl.textContent = data.developer;
    }
    if (licenseEl && typeof data.license === 'string') {
        licenseEl.textContent = data.license;
    }
} catch (error) {
    console.error('Error:', error);
}

export {};
