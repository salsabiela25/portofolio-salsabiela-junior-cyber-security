function initApp() {
  const data = window.portfolioData;

  // State Management
  const state = {
    currentTheme: localStorage.getItem('portfolio_theme') || 'default',
    soundEnabled: localStorage.getItem('portfolio_sound') !== 'false',
    activePage: 'home',
    currentFilter: 'all'
  };

  // Sound Synthesizer (Web Audio API)
  let audioCtx = null;
  let hasUserInteracted = false;
  let lastBeepTime = 0;

  function ensureAudioCtx() {
    if (!audioCtx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (AudioCtx) audioCtx = new AudioCtx();
    }
    if (audioCtx && audioCtx.state === 'suspended') {
      return audioCtx.resume().catch(() => { });
    }
    return Promise.resolve();
  }

  function markUserInteraction() {
    hasUserInteracted = true;
    ensureAudioCtx();
  }
  document.addEventListener('pointerdown', markUserInteraction, { capture: true, once: true });
  document.addEventListener('keydown', markUserInteraction, { capture: true, once: true });

  function playBeep(freq = 660, type = 'triangle', duration = 0.16) {
    if (!state.soundEnabled || !hasUserInteracted) return;
    const nowMs = Date.now();
    if (nowMs - lastBeepTime < 65) return;
    lastBeepTime = nowMs;

    try {
      ensureAudioCtx().then(() => {
        if (!audioCtx || audioCtx.state !== 'running') return;
        const len = Math.max(duration, 0.16);
        const now = audioCtx.currentTime;
        const osc = audioCtx.createOscillator();
        const gain = audioCtx.createGain();
        const compressor = audioCtx.createDynamicsCompressor();

        osc.type = type === 'sine' ? 'triangle' : type;
        osc.frequency.setValueAtTime(freq, now);

        // Hold volume steady before smooth fade-out so loudness is always consistent
        gain.gain.setValueAtTime(0.01, now);
        gain.gain.linearRampToValueAtTime(0.65, now + 0.015);
        gain.gain.setValueAtTime(0.65, now + 0.075);
        gain.gain.exponentialRampToValueAtTime(0.001, now + len);

        osc.connect(gain);
        gain.connect(compressor);
        compressor.connect(audioCtx.destination);
        osc.start(now);
        osc.stop(now + len);
      });
    } catch (e) {
      // Audio not permitted or not supported
    }
  }

  // Global click sound (capture phase)
  document.addEventListener('click', (e) => {
    if (e.target.closest('#sound-toggle-btn')) return;
    hasUserInteracted = true;
    const isHeader = Boolean(e.target.closest('.header, .mobile-menu'));
    playBeep(isHeader ? 780 : 660, 'triangle', 0.16);
  }, true);

  // Toast Notification
  function showToast(message, icon = 'ri-checkbox-circle-fill') {
    const toast = document.getElementById('toast');
    const toastMsg = document.getElementById('toast-msg');
    const toastIcon = document.getElementById('toast-icon');
    if (!toast) return;

    toastIcon.className = icon;
    toastMsg.textContent = message;
    toast.classList.add('show');

    setTimeout(() => {
      toast.classList.remove('show');
    }, 3800);
  }

  // Theme Management
  function applyTheme(themeName) {
    state.currentTheme = themeName;
    localStorage.setItem('portfolio_theme', themeName);

    if (themeName === 'default') {
      document.documentElement.removeAttribute('data-theme');
    } else {
      document.documentElement.setAttribute('data-theme', themeName);
    }

    // Update active state in theme buttons
    document.querySelectorAll('.theme-opt-btn').forEach(btn => {
      btn.classList.toggle('active', btn.dataset.theme === themeName);
    });
  }

  // Page Routing (SPA)
  function navigateTo(pageId) {
    const pages = document.querySelectorAll('.page-view');
    const targetPage = document.getElementById(`page-${pageId}`);
    if (!targetPage) return;

    state.activePage = pageId;

    pages.forEach(p => p.classList.remove('active'));
    targetPage.classList.add('active');

    // Update nav links
    document.querySelectorAll('.nav-link').forEach(link => {
      link.classList.toggle('active', link.dataset.target === pageId);
    });

    // Close mobile menu if open
    const mobileMenu = document.getElementById('mobile-menu');
    if (mobileMenu) mobileMenu.classList.remove('open');

    // Scroll to top smoothly
    window.scrollTo({ top: 0, behavior: 'smooth' });

    // Update URL Hash without reload
    window.location.hash = pageId;

    // Trigger skills bar animation if on skills page
    if (pageId === 'skills') {
      animateSkillBars();
    }
  }

  // Handle URL Hash change
  function handleHash() {
    const hash = window.location.hash.replace('#', '');
    if (hash && document.getElementById(`page-${hash}`)) {
      navigateTo(hash);
    } else {
      navigateTo('home');
    }
  }

  // Typing Effect on Hero
  const typingWords = [
    "Cyber Security Enthusiast",
    "Information Security Learner",
    "System Analysis",
    "UI/UX Design"
  ];
  let wordIdx = 0;
  let charIdx = 0;
  let isDeleting = false;
  const typingElement = document.getElementById('typing-text') || document.getElementById('typingElement');

  function typeEffect() {
    if (!typingElement) return;
    const currentWord = typingWords[wordIdx];

    if (isDeleting) {
      typingElement.textContent = currentWord.substring(0, charIdx - 1);
      charIdx--;
    } else {
      typingElement.textContent = currentWord.substring(0, charIdx + 1);
      charIdx++;
    }

    let delay = isDeleting ? 40 : 90;

    if (!isDeleting && charIdx === currentWord.length) {
      delay = 2000; // Pause at full word
      isDeleting = true;
    } else if (isDeleting && charIdx === 0) {
      isDeleting = false;
      wordIdx = (wordIdx + 1) % typingWords.length;
      delay = 400;
    }

    setTimeout(typeEffect, delay);
  }

  // Populate Hero & Profile Info
  function renderProfile() {
    const p = data.profile;
    document.querySelectorAll('.profile-name').forEach(el => el.textContent = p.name);
    document.querySelectorAll('.profile-title').forEach(el => el.textContent = p.title);

    const bioEl = document.getElementById('hero-bio');
    if (bioEl) bioEl.textContent = p.shortBio;

    const statusEl = document.getElementById('profile-status');
    if (statusEl) statusEl.textContent = p.status;

    // Contact info
    const emailEl = document.getElementById('contact-email-text');
    if (emailEl) emailEl.textContent = p.email;
    const phoneEl = document.getElementById('contact-phone-text');
    if (phoneEl) phoneEl.textContent = p.phone;
    const locEl = document.getElementById('contact-loc-text');
    if (locEl) locEl.textContent = p.location;

    // About details
    const aboutFullEl = document.getElementById('about-story-text');
    if (aboutFullEl) aboutFullEl.textContent = p.about;

    // Render Stats Grid
    const statsContainer = document.getElementById('stats-grid');
    if (statsContainer && p.stats) {
      statsContainer.innerHTML = p.stats.map(s => `
        <div class="stat-card">
          <div class="stat-icon"><i class="${s.icon}"></i></div>
          <div>
            <div class="stat-number">${s.value}</div>
            <div class="stat-label">${s.label}</div>
          </div>
        </div>
      `).join('');
    }
  }

  // Render Skills
  function renderSkills() {
    const cybersecurityContainer = document.getElementById('skills-cybersecurity');
    const analysisContainer = document.getElementById('skills-analysis');
    const toolsContainer = document.getElementById('skills-tools');

    function createSkillCards(list) {
      if (!Array.isArray(list)) return '';
      return list.map(item => `
        <div class="skill-bar-card">
          <div class="skill-info">
            <div class="skill-info-left">
              <i class="${item.icon}" style="color: ${item.color}"></i>
              <span>${item.name}</span>
            </div>
            <span class="skill-percent">${item.level}%</span>
          </div>
          <div class="progress-track">
            <div class="progress-fill" data-level="${item.level}" style="width: 0%"></div>
          </div>
        </div>
      `).join('');
    }

    if (cybersecurityContainer) cybersecurityContainer.innerHTML = createSkillCards(data.skills.cybersecurity || data.skills.frontend);
    if (analysisContainer) analysisContainer.innerHTML = createSkillCards(data.skills.analysis || data.skills.backend);
    if (toolsContainer) toolsContainer.innerHTML = createSkillCards(data.skills.tools);
  }

  function animateSkillBars() {
    const bars = document.querySelectorAll('.progress-fill');
    bars.forEach(bar => {
      const level = bar.getAttribute('data-level');
      bar.style.width = `${level}%`;
    });
  }

  // Render Projects
  function renderProjects(filter = 'all', containerId = 'projects-grid') {
    const container = document.getElementById(containerId);
    if (!container) return;

    let items = data.projects;
    if (filter !== 'all') {
      items = items.filter(p =>
        Array.isArray(p.category) ? p.category.includes(filter) : p.category === filter
      );
    }

    if (containerId === 'home-projects-grid') {
      items = items.slice(0, 3); // Display only top 3 on Home view
    }

    container.innerHTML = items.map(p => `
      <div class="project-card" data-id="${p.id}">
        <div class="project-thumb">
          <img src="${p.image}" alt="${p.title}" loading="lazy" onerror="this.onerror=null; this.src='data:image/svg+xml;utf8,<svg xmlns=\\\'http://www.w3.org/2000/svg\\\' width=\\\'800\\\' height=\\\'500\\\' viewBox=\\\'0 0 800 500\\\'><defs><linearGradient id=\\\'bgf\\\' x1=\\\'0%\\\' y1=\\\'0%\\\' x2=\\\'100%\\\' y2=\\\'100%\\\'><stop offset=\\\'0%\\\' stop-color=\\\'%230f172a\\\'/><stop offset=\\\'100%\\\' stop-color=\\\'%231e1b4b\\\'/></linearGradient></defs><rect width=\\\'100%\\\' height=\\\'100%\\\' fill=\\\'url(%23bgf)\\\'/><rect x=\\\'40\\\' y=\\\'40\\\' width=\\\'720\\\' height=\\\'420\\\' rx=\\\'16\\\' fill=\\\'%231e293b\\\' stroke=\\\'%23334155\\\' stroke-width=\\\'2\\\'/><text x=\\\'400\\\' y=\\\'240\\\' fill=\\\'%23c7d2fe\\\' font-family=\\\'sans-serif\\\' font-weight=\\\'bold\\\' font-size=\\\'24\\\' text-anchor=\\\'middle\\\'>🛡️ Studi Kasus Teknis</text><text x=\\\'400\\\' y=\\\'280\\\' fill=\\\'%2394a3b8\\\' font-family=\\\'sans-serif\\\' font-size=\\\'15\\\' text-anchor=\\\'middle\\\'>${p.categoryLabel}</text></svg>';" />
          <div class="project-overlay">
            <button class="overlay-btn view-project-btn" data-id="${p.id}" title="Lihat Detail Proyek">
              <i class="ri-eye-line"></i>
            </button>
            ${p.demoUrl && p.demoUrl.trim() !== '' ? `
            <a href="${p.demoUrl}" target="_blank" rel="noopener noreferrer" class="overlay-btn" title="Kunjungi Live Demo">
              <i class="ri-external-link-line"></i>
            </a>` : ''}
          </div>
        </div>
        <div class="project-body">
          <div class="project-meta-top">
            <span class="project-category">${p.categoryLabel}</span>
            ${p.featured ? '<span class="section-badge" style="margin-bottom:0; font-size:0.7rem; padding:2px 8px;">★ Featured</span>' : ''}
          </div>
          <h3 class="project-title">${p.title}</h3>
          <p class="project-desc">${p.description}</p>
          <div class="project-tags">
            ${p.tags.map(t => `<span class="tech-tag">${t}</span>`).join('')}
          </div>
          <div class="project-footer">
            <button class="btn-detail view-project-btn" data-id="${p.id}">
              <i class="ri-eye-line"></i> Lihat Foto &amp; Detail
            </button>
            <div style="display:flex; align-items:center; gap:12px;">
              ${p.demoUrl && p.demoUrl.trim() !== '' ? `
              <a href="${p.demoUrl}" target="_blank" rel="noopener noreferrer" style="color:var(--accent-primary); font-size:1.15rem;" title="Buka Link Web / Demo">
                <i class="ri-external-link-line"></i>
              </a>` : ''}
              ${p.githubUrl && p.githubUrl.trim() !== '' ? `
              <a href="${p.githubUrl}" target="_blank" rel="noopener noreferrer" style="color:var(--text-muted); font-size:1.15rem;" title="Source Code GitHub">
                <i class="ri-github-fill"></i>
              </a>` : ''}
            </div>
          </div>
        </div>
      </div>
    `).join('');

    // Attach click listeners to view project buttons
    container.querySelectorAll('.view-project-btn').forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        const pid = btn.getAttribute('data-id');
        openProjectModal(pid);
      });
    });
  }

  // Project Modal
  function openProjectModal(projectId) {
    const project = data.projects.find(p => p.id === projectId);
    if (!project) return;

    const modal = document.getElementById('project-modal');
    if (!modal) return;

    const modalImg = document.getElementById('modal-img');
    modalImg.src = project.image;
    modalImg.onerror = function () {
      this.onerror = null;
      this.src = "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='800' height='500' viewBox='0 0 800 500'><defs><linearGradient id='bgf' x1='0%' y1='0%' x2='100%' y2='100%'><stop offset='0%' stop-color='%230f172a'/><stop offset='100%' stop-color='%231e1b4b'/></linearGradient></defs><rect width='100%' height='100%' fill='url(%23bgf)'/><rect x='40' y='40' width='720' height='420' rx='16' fill='%231e293b' stroke='%23334155' stroke-width='2'/><text x='400' y='240' fill='%23c7d2fe' font-family='sans-serif' font-weight='bold' font-size='24' text-anchor='middle'>🛡️ " + project.categoryLabel + "</text></svg>";
    };
    document.getElementById('modal-cat').textContent = project.categoryLabel;
    document.getElementById('modal-title').textContent = project.title;
    document.getElementById('modal-desc').textContent = project.longDescription || project.description;

    // Tags
    const tagsContainer = document.getElementById('modal-tags');
    tagsContainer.innerHTML = project.tags.map(t => `<span class="tech-tag">${t}</span>`).join('');

    // Features
    const featuresContainer = document.getElementById('modal-features');
    if (project.features) {
      featuresContainer.innerHTML = project.features.map(f => `
        <li><i class="ri-checkbox-circle-line"></i> ${f}</li>
      `).join('');
    } else {
      featuresContainer.innerHTML = '';
    }

    // Links
    const demoLink = document.getElementById('modal-demo-link');
    if (demoLink) {
      if (project.demoUrl && project.demoUrl.trim() !== '') {
        demoLink.href = project.demoUrl;
        demoLink.style.display = 'inline-flex';
      } else {
        demoLink.style.display = 'none';
      }
    }

    const ghLink = document.getElementById('modal-github-link');
    if (ghLink) {
      if (project.githubUrl && project.githubUrl.trim() !== '') {
        ghLink.href = project.githubUrl;
        ghLink.style.display = 'inline-flex';
      } else {
        ghLink.style.display = 'none';
      }
    }

    modal.classList.add('open');
    document.body.style.overflow = 'hidden';
  }

  function closeProjectModal() {
    const modal = document.getElementById('project-modal');
    if (modal) {
      modal.classList.remove('open');
      document.body.style.overflow = '';
    }
  }

  // Render Experience & Timeline
  function renderExperience() {
    const container = document.getElementById('timeline-experience');
    if (!container) return;

    container.innerHTML = data.experience.map((exp, idx) => `
      <div class="timeline-item">
        <div class="timeline-marker"></div>
        <div class="timeline-card">
          <div class="timeline-header">
            <div>
              <div class="timeline-role">${exp.role}</div>
              <div class="timeline-company"><i class="ri-building-line"></i> ${exp.company} &bull; ${exp.location}</div>
            </div>
            <span class="timeline-badge">${exp.period}</span>
          </div>
          <p class="timeline-desc">${exp.description}</p>
          <ul class="timeline-highlights">
            ${exp.highlights.map(h => `<li><i class="ri-check-line"></i> ${h}</li>`).join('')}
          </ul>
          ${exp.certificate ? `
          <div class="timeline-cert-actions">
            <button type="button" class="btn-exp-cert" data-exp-idx="${idx}">
              <i class="ri-award-line"></i> Lihat Sertifikat Magang
            </button>
            <button type="button" class="btn-exp-cert-link" data-cert-id="${exp.certificate.id || ''}">
              <i class="ri-links-line"></i> Lihat di Daftar Sertifikat
            </button>
          </div>` : ''}
        </div>
      </div>
    `).join('');

    container.querySelectorAll('.btn-exp-cert').forEach(btn => {
      btn.addEventListener('click', () => {
        const idx = btn.getAttribute('data-exp-idx');
        const exp = data.experience[idx];
        if (exp && exp.certificate) {
          const linkedCert = exp.certificate.id
            ? data.certifications.find(c => c.id === exp.certificate.id)
            : null;
          openCertModal(linkedCert || exp.certificate);
        }
      });
    });

    container.querySelectorAll('.btn-exp-cert-link').forEach(btn => {
      btn.addEventListener('click', () => {
        const certId = btn.getAttribute('data-cert-id');
        const targetCard = certId
          ? document.querySelector(`#certifications-grid .cert-card[data-cert-id="${certId}"]`)
          : document.getElementById('certifications-grid');
        if (targetCard) {
          targetCard.scrollIntoView({ behavior: 'smooth', block: 'center' });
          targetCard.classList.remove('cert-card-highlight');
          void targetCard.offsetWidth;
          targetCard.classList.add('cert-card-highlight');
        }
      });
    });
  }

  // Render Certifications
  function renderCertifications() {
    const container = document.getElementById('certifications-grid');
    if (!container) return;

    container.innerHTML = data.certifications.map((c, idx) => `
      <div class="cert-card ${c.image ? 'cert-card-clickable' : ''}" data-cert-idx="${idx}" data-cert-id="${c.id || ''}" style="${c.image ? 'cursor:pointer;' : ''}">
        ${c.image
        ? `<div class="cert-thumb-preview" style="width:48px; height:48px; border-radius:var(--radius-sm); overflow:hidden; flex-shrink:0; border:1px solid var(--border-glass);">
               <img src="${c.image}" alt="${c.name}" style="width:100%; height:100%; object-fit:cover;" onerror="this.onerror=null; this.src='data:image/svg+xml;utf8,<svg xmlns=\\\'http://www.w3.org/2000/svg\\\' width=\\\'100\\\' height=\\\'100\\\' viewBox=\\\'0 0 100 100\\\'><rect width=\\\'100\\\' height=\\\'100\\\' fill=\\\'%231e293b\\\'/><text x=\\\'50\\\' y=\\\'56\\\' fill=\\\'%2394a3b8\\\' font-family=\\\'sans-serif\\\' font-size=\\\'28\\\' text-anchor=\\\'middle\\\'>🏆</text></svg>';">
             </div>`
        : `<div class="cert-icon"><i class="ri-award-line"></i></div>`
      }
        <div style="flex:1;">
          <div class="cert-name" style="display:flex; align-items:center; justify-content:space-between; gap:6px;">
            <span>${c.name}</span>
            ${c.image ? '<span style="font-size:0.75rem; color:var(--accent-primary); display:inline-flex; align-items:center; gap:3px;"><i class="ri-image-line"></i> Lihat</span>' : ''}
          </div>
          <div class="cert-issuer">${c.issuer} &bull; ${c.year}</div>
        </div>
      </div>
    `).join('');

    container.querySelectorAll('.cert-card-clickable').forEach(card => {
      card.addEventListener('click', () => {
        const idx = card.getAttribute('data-cert-idx');
        const cert = data.certifications[idx];
        if (cert && cert.image) {
          openCertModal(cert);
        }
      });
    });
  }

  function openCertModal(cert) {
    const modal = document.getElementById('cert-modal');
    if (!modal) return;
    const modalImg = document.getElementById('cert-modal-img');
    modalImg.src = cert.image;
    modalImg.onerror = function () {
      this.onerror = null;
      this.src = "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='800' height='500' viewBox='0 0 800 500'><rect width='100%' height='100%' fill='%230f172a'/><rect x='40' y='40' width='720' height='420' rx='16' fill='%231e293b' stroke='%23334155' stroke-width='2'/><text x='400' y='230' fill='%23c7d2fe' font-family='sans-serif' font-weight='bold' font-size='22' text-anchor='middle'>🏆 " + cert.name + "</text><text x='400' y='270' fill='%2394a3b8' font-family='sans-serif' font-size='15' text-anchor='middle'>Letakkan file gambar di: " + cert.image + "</text></svg>";
    };
    document.getElementById('cert-modal-title').textContent = cert.name;
    document.getElementById('cert-modal-issuer').textContent = `${cert.issuer} • ${cert.year}`;

    const certLink = document.getElementById('cert-modal-link');
    if (certLink) {
      if (cert.link && cert.link.trim() !== '') {
        certLink.href = cert.link;
        certLink.style.display = 'inline-flex';
      } else {
        certLink.style.display = 'none';
      }
    }

    modal.classList.add('open');
    document.body.style.overflow = 'hidden';
  }

  function closeCertModal() {
    const modal = document.getElementById('cert-modal');
    if (modal) {
      modal.classList.remove('open');
      document.body.style.overflow = '';
    }
  }

  // Contact Form Submission & WhatsApp Forwarding
  function initContactForm() {
    const form = document.getElementById('contact-form');
    if (!form) return;

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = document.getElementById('form-name').value.trim();
      const email = document.getElementById('form-email').value.trim();
      const subject = document.getElementById('form-subject').value.trim();
      const message = document.getElementById('form-message').value.trim();

      if (!name || !email || !message) {
        showToast('Mohon lengkapi nama, email, dan pesan Anda!', 'ri-alert-line');
        return;
      }

      // Save to localStorage as a demonstration of storage
      const savedMessages = JSON.parse(localStorage.getItem('sent_messages') || '[]');
      savedMessages.push({ name, email, subject, message, date: new Date().toISOString() });
      localStorage.setItem('sent_messages', JSON.stringify(savedMessages));

      // Show success
      showToast(`Terima kasih ${name}! Pesan Anda telah terkirim.`, 'ri-checkbox-circle-fill');
      playBeep(783.99, 'triangle', 0.2);

      // Offer WhatsApp option
      const waText = encodeURIComponent(`Halo ${data.profile.name}, saya ${name} (${email}). Ingin mendiskusikan tentang: ${subject || 'Proyek Web'}. Pesan: ${message}`);
      const waUrl = `https://wa.me/${data.profile.whatsapp}?text=${waText}`;

      // Open WA confirmation dialog
      setTimeout(() => {
        if (confirm("Ingin langsung meneruskan pesan ini ke WhatsApp pribadi saya sekarang?")) {
          window.open(waUrl, '_blank');
        }
      }, 500);

      form.reset();
    });
  }

  // Quick Customizer Drawer
  function initCustomizer() {
    const openBtn = document.getElementById('open-customizer-btn');
    const closeBtn = document.getElementById('close-customizer-btn');
    const drawer = document.getElementById('customizer-drawer');
    const saveBtn = document.getElementById('save-profile-btn');

    if (openBtn && drawer) {
      openBtn.addEventListener('click', () => {
        drawer.classList.add('open');
        playBeep(523.25, 'sine', 0.05);
        // Pre-fill inputs
        document.getElementById('input-name').value = data.profile.name;
        document.getElementById('input-title').value = data.profile.title;
        document.getElementById('input-whatsapp').value = data.profile.whatsapp;
      });
    }

    if (closeBtn && drawer) {
      closeBtn.addEventListener('click', () => {
        drawer.classList.remove('open');
      });
    }

    if (saveBtn) {
      saveBtn.addEventListener('click', () => {
        const newName = document.getElementById('input-name').value.trim();
        const newTitle = document.getElementById('input-title').value.trim();
        const newWa = document.getElementById('input-whatsapp').value.trim();

        if (newName) data.profile.name = newName;
        if (newTitle) data.profile.title = newTitle;
        if (newWa) data.profile.whatsapp = newWa;

        renderProfile();
        drawer.classList.remove('open');
        showToast('Profil portofolio berhasil diperbarui secara live!', 'ri-magic-line');
      });
    }
  }

  // Avatar Management (Upload from Device & LocalStorage Persistence)
  function initAvatarManager() {
    const heroSvg = document.getElementById('default-hero-svg');
    const heroImg = document.getElementById('custom-hero-img');
    const aboutSvg = document.getElementById('default-about-svg');
    const aboutImg = document.getElementById('custom-about-img');
    const heroInput = document.getElementById('avatar-file-input');
    const drawerInput = document.getElementById('drawer-avatar-file');
    const resetBtn = document.getElementById('reset-avatar-btn');

    function applyAvatar(photoDataUrl) {
      if (photoDataUrl) {
        if (heroSvg) heroSvg.style.display = 'none';
        if (heroImg) {
          heroImg.src = photoDataUrl;
          heroImg.style.display = 'block';
        }
        if (aboutSvg) aboutSvg.style.display = 'none';
        if (aboutImg) {
          aboutImg.src = photoDataUrl;
          aboutImg.style.display = 'block';
        }
      } else {
        if (heroSvg) heroSvg.style.display = 'block';
        if (heroImg) {
          heroImg.style.display = 'none';
          heroImg.src = '';
        }
        if (aboutSvg) aboutSvg.style.display = 'block';
        if (aboutImg) {
          aboutImg.src = 'img/profil.jpg';
          aboutImg.style.display = 'block';
        }
      }
    }

    // Load saved photo if exists
    const savedPhoto = localStorage.getItem('portfolio_user_photo');
    if (savedPhoto) {
      applyAvatar(savedPhoto);
    }

    function handleFile(file) {
      if (!file || !file.type.startsWith('image/')) {
        showToast('Pilih file gambar yang valid (JPG, PNG, atau WebP)!', 'ri-alert-line');
        return;
      }

      const reader = new FileReader();
      reader.onload = function (e) {
        const img = new Image();
        img.onload = function () {
          // Compress / resize to max 600x600 for optimal localStorage footprint
          const maxDim = 600;
          let w = img.width;
          let h = img.height;
          if (w > maxDim || h > maxDim) {
            if (w > h) {
              h = Math.round((h * maxDim) / w);
              w = maxDim;
            } else {
              w = Math.round((w * maxDim) / h);
              h = maxDim;
            }
          }

          const canvas = document.createElement('canvas');
          canvas.width = w;
          canvas.height = h;
          const ctx = canvas.getContext('2d');
          ctx.drawImage(img, 0, 0, w, h);

          const compressedDataUrl = canvas.toDataURL('image/jpeg', 0.88);
          try {
            localStorage.setItem('portfolio_user_photo', compressedDataUrl);
            applyAvatar(compressedDataUrl);
            showToast('Foto profil dari perangkat berhasil dipasang & disimpan!', 'ri-checkbox-circle-fill');
            playBeep(659.25, 'triangle', 0.15);
          } catch (err) {
            showToast('Ukuran foto terlalu besar untuk disimpan di browser!', 'ri-error-warning-line');
          }
        };
        img.src = e.target.result;
      };
      reader.readAsDataURL(file);
    }

    if (heroInput) {
      heroInput.addEventListener('change', (e) => {
        if (e.target.files && e.target.files[0]) {
          handleFile(e.target.files[0]);
        }
      });
    }

    if (drawerInput) {
      drawerInput.addEventListener('change', (e) => {
        if (e.target.files && e.target.files[0]) {
          handleFile(e.target.files[0]);
        }
      });
    }

    if (resetBtn) {
      resetBtn.addEventListener('click', () => {
        localStorage.removeItem('portfolio_user_photo');
        applyAvatar(null);
        showToast('Foto profil dikembalikan ke avatar default.', 'ri-information-line');
        playBeep(440, 'sine', 0.1);
      });
    }
  }

  // Event Listeners for Nav Links
  document.querySelectorAll('[data-nav-target]').forEach(el => {
    el.addEventListener('click', (e) => {
      e.preventDefault();
      const target = el.getAttribute('data-nav-target');
      navigateTo(target);
    });
  });

  // Mobile Menu Toggle
  const mobileToggle = document.getElementById('mobile-toggle');
  const mobileMenu = document.getElementById('mobile-menu');
  if (mobileToggle && mobileMenu) {
    mobileToggle.addEventListener('click', () => {
      mobileMenu.classList.toggle('open');
    });
  }

  // Back to Categories Button in Projects Sub-view
  const backToCatBtn = document.getElementById('btn-back-to-categories');
  if (backToCatBtn) {
    backToCatBtn.addEventListener('click', closeCategoryView);
  }

  // Filter Buttons on Projects Page
  document.querySelectorAll('.filter-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const cat = btn.dataset.filter;
      state.currentFilter = cat;
      renderProjects(cat, 'projects-grid');
    });
  });

  // Sound Toggle
  const soundBtn = document.getElementById('sound-toggle-btn');
  if (soundBtn) {
    const initIcon = soundBtn.querySelector('i');
    if (initIcon) {
      initIcon.className = state.soundEnabled ? 'ri-volume-up-line' : 'ri-volume-mute-line';
    }
    soundBtn.addEventListener('click', () => {
      hasUserInteracted = true;
      state.soundEnabled = !state.soundEnabled;
      localStorage.setItem('portfolio_sound', state.soundEnabled);
      const icon = soundBtn.querySelector('i');
      if (state.soundEnabled) {
        icon.className = 'ri-volume-up-line';
        showToast('Suara efek diaktifkan 🔊');
        playBeep(600, 'triangle', 0.16);
        setTimeout(() => playBeep(880, 'triangle', 0.16), 90);
      } else {
        icon.className = 'ri-volume-mute-line';
        showToast('Suara efek dimatikan 🔇');
      }
    });
  }

  // Theme Select Buttons
  document.querySelectorAll('.theme-opt-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const theme = btn.dataset.theme;
      applyTheme(theme);
      showToast(`Tema diubah ke: ${btn.textContent.trim()}`);
    });
  });

  // Modal Close
  const modalClose = document.getElementById('modal-close-btn');
  const modalBackdrop = document.getElementById('project-modal');
  if (modalClose) modalClose.addEventListener('click', closeProjectModal);
  if (modalBackdrop) {
    modalBackdrop.addEventListener('click', (e) => {
      if (e.target === modalBackdrop) closeProjectModal();
    });
  }

  // Cert Modal Close
  const certModalClose = document.getElementById('cert-modal-close-btn');
  const certModalBackdrop = document.getElementById('cert-modal');
  if (certModalClose) certModalClose.addEventListener('click', closeCertModal);
  if (certModalBackdrop) {
    certModalBackdrop.addEventListener('click', (e) => {
      if (e.target === certModalBackdrop) closeCertModal();
    });
  }

  // Header Scroll Effect
  window.addEventListener('scroll', () => {
    const header = document.querySelector('.header');
    if (header) {
      if (window.scrollY > 40) {
        header.classList.add('scrolled');
      } else {
        header.classList.remove('scrolled');
      }
    }
  });

  // Quick Copy buttons (Email / Phone)
  window.copyToClipboard = function (text, label) {
    navigator.clipboard.writeText(text).then(() => {
      showToast(`${label} disalin ke clipboard: ${text}`, 'ri-file-copy-line');
    });
  };

  // Resume Generator / Printer
  window.generateResumePDF = function () {
    window.print();
  };

  // Interactive Quick-Connect Card (Contact Page)
  function initContactInteractiveCard() {
    const card = document.getElementById('contact-interactive-card');
    const orbScene = document.getElementById('contact-orb-scene');
    const pingBtn = document.getElementById('contact-ping-btn');
    const terminalOut = document.getElementById('contact-terminal-output');
    const cmdButtons = document.querySelectorAll('.term-cmd-btn');

    if (card && orbScene) {
      card.addEventListener('mousemove', (e) => {
        const rect = card.getBoundingClientRect();
        const x = (e.clientX - rect.left) / rect.width - 0.5;
        const y = (e.clientY - rect.top) / rect.height - 0.5;
        orbScene.style.transform = `translate3d(${x * 14}px, ${y * 10}px, 0)`;
      });
      card.addEventListener('mouseleave', () => {
        orbScene.style.transform = 'translate3d(0, 0, 0)';
      });
    }

    if (pingBtn && terminalOut) {
      pingBtn.addEventListener('click', () => {
        const latency = Math.floor(Math.random() * 15) + 12;
        terminalOut.innerHTML = `
          <div class="term-line"><span class="term-prompt">$</span> ping kontak --dyanti</div>
          <div class="term-line term-output"><i class="ri-checkbox-circle-fill"></i> Koneksi aktif (${latency}ms) &bull; Siap dihubungi</div>
          <div class="term-line term-output"><i class="ri-mail-send-line"></i> Email &amp; WhatsApp tersedia untuk diskusi</div>
        `;
        showToast('Status koneksi aktif! Siap dihubungi.', 'ri-radar-line');
      });
    }

    cmdButtons.forEach(btn => {
      btn.addEventListener('click', () => {
        cmdButtons.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        const cmd = btn.dataset.cmd;

        if (!terminalOut) return;
        if (cmd === 'status') {
          terminalOut.innerHTML = `
            <div class="term-line"><span class="term-prompt">$</span> cek_status</div>
            <div class="term-line term-output"><i class="ri-checkbox-circle-fill"></i> Online &amp; siap dihubungi (WFO / Hybrid / Remote)</div>
            <div class="term-line term-output"><i class="ri-time-line"></i> Estimasi balasan: &lt; 2 jam via WhatsApp / Email</div>
          `;
        } else if (cmd === 'email') {
          window.copyToClipboard(data.profile.email, 'Email');
          terminalOut.innerHTML = `
            <div class="term-line"><span class="term-prompt">$</span> salin_email</div>
            <div class="term-line term-output"><i class="ri-file-copy-line"></i> Tersalin: ${data.profile.email}</div>
          `;
        } else if (cmd === 'wa') {
          window.copyToClipboard(data.profile.phone, 'WhatsApp');
          terminalOut.innerHTML = `
            <div class="term-line"><span class="term-prompt">$</span> salin_wa</div>
            <div class="term-line term-output"><i class="ri-whatsapp-line"></i> Tersalin: ${data.profile.phone}</div>
          `;
        } else if (cmd === 'linkedin') {
          terminalOut.innerHTML = `
            <div class="term-line"><span class="term-prompt">$</span> buka_linkedin</div>
            <div class="term-line term-output"><i class="ri-external-link-line"></i> Membuka profil LinkedIn di tab baru...</div>
          `;
          window.open('https://www.linkedin.com/in/dyanti-s-451a20275', '_blank', 'noopener,noreferrer');
        }
      });
    });
  }

  // Init sequence
  applyTheme(state.currentTheme);
  renderProfile();
  renderSkills();
  renderProjects('all', 'projects-grid');
  renderProjects('all', 'home-projects-grid');
  renderExperience();
  renderCertifications();
  initContactForm();
  initContactInteractiveCard();
  initCustomizer();
  initAvatarManager();
  typeEffect();

  // Watch URL hash
  window.addEventListener('hashchange', handleHash);
  handleHash();
}
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initApp);
} else {
  initApp();
}