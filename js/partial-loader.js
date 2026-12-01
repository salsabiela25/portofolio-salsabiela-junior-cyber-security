(async function loadPartials() {
  const partials = [
    { selector: '#partial-header', file: 'partials/header.html' },
    { selector: '#partial-page-home', file: 'partials/page-home.html' },
    { selector: '#partial-page-about', file: 'partials/page-about.html' },
    { selector: '#partial-page-skills', file: 'partials/page-skills.html' },
    { selector: '#partial-page-projects', file: 'partials/page-projects.html' },
    { selector: '#partial-page-experience', file: 'partials/page-experience.html' },
    { selector: '#partial-page-contact', file: 'partials/page-contact.html' },
    { selector: '#partial-modal', file: 'partials/modal.html' },
    { selector: '#partial-customizer', file: 'partials/customizer.html' },
    { selector: '#partial-footer', file: 'partials/footer.html' },
  ];

  // Muat semua partial secara paralel
  await Promise.all(partials.map(async ({ selector, file }) => {
    try {
      const res = await fetch(file, { cache: 'no-store' });
      if (!res.ok) throw new Error(`Gagal memuat ${file}: ${res.status}`);
      const html = await res.text();
      const el = document.querySelector(selector);
      if (el) el.innerHTML = html;
    } catch (err) {
      console.error(err);
    }
  }));

  // Setelah semua partial termuat, jalankan script utama
  const scripts = [
    'js/projects-data.js?v=10',
    'js/particles.js?v=10',
    'js/main.js?v=10',
  ];

  for (const src of scripts) {
    await new Promise((resolve, reject) => {
      const s = document.createElement('script');
      s.src = src;
      s.onload = resolve;
      s.onerror = reject;
      document.body.appendChild(s);
    });
  }
})();