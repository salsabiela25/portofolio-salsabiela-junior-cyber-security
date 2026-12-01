(function () {
  const canvas = document.getElementById('bg-canvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');

  let width, height;
  let particles = [];
  let packets = [];
  let ripples = [];
  let mouse = { x: null, y: null, radius: 150 };
  let cursorTarget = { x: window.innerWidth / 2, y: window.innerHeight * 0.35 };
  let cursorCurrent = { x: cursorTarget.x, y: cursorTarget.y };

  // Theme-aware color palette
  let currentColors = {
    p1: 'rgba(99, 102, 241, 0.85)',
    p2: 'rgba(6, 182, 212, 0.85)',
    line: 'rgba(129, 140, 248, ',
    spark: '#ffffff',
    isLight: false
  };

  function updateThemeColors() {
    const theme = document.documentElement.getAttribute('data-theme') || 'default';
    const isLight = theme === 'sky' || theme === 'pink' || theme === 'gray';

    if (theme === 'aurora') {
      currentColors = {
        p1: 'rgba(16, 185, 129, 0.85)',
        p2: 'rgba(45, 212, 191, 0.85)',
        line: 'rgba(52, 211, 153, ',
        spark: '#a7f3d0',
        isLight: false
      };
    } else if (theme === 'violet') {
      currentColors = {
        p1: 'rgba(168, 85, 247, 0.85)',
        p2: 'rgba(236, 72, 153, 0.85)',
        line: 'rgba(192, 132, 252, ',
        spark: '#fbcfe8',
        isLight: false
      };
    } else if (theme === 'sky') {
      currentColors = {
        p1: 'rgba(37, 99, 235, 0.75)',
        p2: 'rgba(2, 132, 199, 0.75)',
        line: 'rgba(59, 130, 246, ',
        spark: '#1d4ed8',
        isLight: true
      };
    } else if (theme === 'pink') {
      currentColors = {
        p1: 'rgba(219, 39, 119, 0.75)',
        p2: 'rgba(244, 63, 94, 0.75)',
        line: 'rgba(244, 114, 182, ',
        spark: '#be185d',
        isLight: true
      };
    } else if (theme === 'gray') {
      currentColors = {
        p1: 'rgba(71, 85, 105, 0.75)',
        p2: 'rgba(99, 102, 241, 0.75)',
        line: 'rgba(100, 116, 139, ',
        spark: '#334155',
        isLight: true
      };
    } else {
      // Default Cyber Midnight
      currentColors = {
        p1: 'rgba(99, 102, 241, 0.85)',
        p2: 'rgba(6, 182, 212, 0.85)',
        line: 'rgba(129, 140, 248, ',
        spark: '#e0e7ff',
        isLight: false
      };
    }
  }

  // Observe theme attribute changes live
  const observer = new MutationObserver(updateThemeColors);
  observer.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });
  updateThemeColors();

  function resize() {
    width = canvas.width = window.innerWidth;
    height = canvas.height = window.innerHeight;
  }

  window.addEventListener('resize', () => {
    resize();
    initParticles();
  });

  // Mouse Spotlight & Particle tracking
  window.addEventListener('mousemove', (e) => {
    mouse.x = e.clientX;
    mouse.y = e.clientY;
    cursorTarget.x = e.clientX;
    cursorTarget.y = e.clientY;
  });

  window.addEventListener('mouseleave', () => {
    mouse.x = null;
    mouse.y = null;
  });

  // Interactive Click Shockwave
  window.addEventListener('click', (e) => {
    ripples.push({
      x: e.clientX,
      y: e.clientY,
      radius: 0,
      maxRadius: 180,
      strength: 6,
      alpha: 0.8
    });
  });

  class Particle {
    constructor() {
      this.reset(true);
    }

    reset(initial = false) {
      this.x = initial ? Math.random() * width : (Math.random() > 0.5 ? 0 : width);
      this.y = Math.random() * height;
      this.vx = (Math.random() - 0.5) * 0.75;
      this.vy = (Math.random() - 0.5) * 0.75;
      this.radius = Math.random() * 2 + 1.2;
      this.baseRadius = this.radius;
      this.alpha = Math.random() * 0.5 + 0.35;
      this.pulseSpeed = Math.random() * 0.03 + 0.015;
      this.pulseAngle = Math.random() * Math.PI * 2;
      this.colorType = Math.random() > 0.5 ? 1 : 2;
      this.isSpark = Math.random() > 0.82;
    }

    update() {
      this.pulseAngle += this.pulseSpeed;
      this.radius = this.baseRadius + Math.sin(this.pulseAngle) * 0.7;

      this.x += this.vx;
      this.y += this.vy;

      if (this.x < -20 || this.x > width + 20) this.vx = -this.vx;
      if (this.y < -20 || this.y > height + 20) this.vy = -this.vy;

      // Mouse repulsion physics
      if (mouse.x !== null && mouse.y !== null) {
        const dx = mouse.x - this.x;
        const dy = mouse.y - this.y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < mouse.radius && dist > 0) {
          const force = (mouse.radius - dist) / mouse.radius;
          const angle = Math.atan2(dy, dx);
          this.x -= Math.cos(angle) * force * 3.5;
          this.y -= Math.sin(angle) * force * 3.5;
        }
      }

      // Ripple shockwaves
      for (let r of ripples) {
        const dx = this.x - r.x;
        const dy = this.y - r.y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (Math.abs(dist - r.radius) < 25) {
          const angle = Math.atan2(dy, dx);
          this.x += Math.cos(angle) * r.strength;
          this.y += Math.sin(angle) * r.strength;
        }
      }
    }

    draw() {
      ctx.beginPath();
      ctx.arc(this.x, this.y, Math.max(0.5, this.radius), 0, Math.PI * 2);

      if (this.isSpark) {
        ctx.fillStyle = currentColors.spark;
        ctx.shadowBlur = 10;
        ctx.shadowColor = currentColors.p1;
      } else {
        ctx.fillStyle = this.colorType === 1 ? currentColors.p1 : currentColors.p2;
        ctx.shadowBlur = 0;
      }

      ctx.fill();
      ctx.shadowBlur = 0;
    }
  }

  // Luminous data packet traveling on line connections
  class DataPacket {
    constructor(from, to) {
      this.from = from;
      this.to = to;
      this.progress = 0;
      this.speed = Math.random() * 0.02 + 0.015;
      this.alive = true;
    }

    update() {
      this.progress += this.speed;
      if (this.progress >= 1) {
        this.alive = false;
      }
    }

    draw() {
      const curX = this.from.x + (this.to.x - this.from.x) * this.progress;
      const curY = this.from.y + (this.to.y - this.from.y) * this.progress;
      ctx.beginPath();
      ctx.arc(curX, curY, 2.4, 0, Math.PI * 2);
      ctx.fillStyle = currentColors.spark;
      ctx.shadowBlur = 8;
      ctx.shadowColor = currentColors.p2;
      ctx.fill();
      ctx.shadowBlur = 0;
    }
  }

  function initParticles() {
    const isMobile = window.innerWidth < 768;
    const count = isMobile ? 32 : 65;
    particles = [];
    packets = [];
    for (let i = 0; i < count; i++) {
      particles.push(new Particle());
    }
  }

  function drawConnections() {
    const maxDist = window.innerWidth < 768 ? 95 : 125;
    const connectedPairs = [];

    // Particle to particle connections
    for (let i = 0; i < particles.length; i++) {
      for (let j = i + 1; j < particles.length; j++) {
        const dx = particles[i].x - particles[j].x;
        const dy = particles[i].y - particles[j].y;
        const dist = Math.sqrt(dx * dx + dy * dy);

        if (dist < maxDist) {
          connectedPairs.push([particles[i], particles[j]]);
          const alphaRatio = (1 - dist / maxDist);
          const alpha = currentColors.isLight ? alphaRatio * 0.28 : alphaRatio * 0.22;

          ctx.beginPath();
          ctx.moveTo(particles[i].x, particles[i].y);
          ctx.lineTo(particles[j].x, particles[j].y);
          ctx.strokeStyle = `${currentColors.line}${alpha.toFixed(3)})`;
          ctx.lineWidth = alphaRatio * 1.5;
          ctx.stroke();
        }
      }

      // Particle to Mouse connections (luminous web trailing cursor)
      if (mouse.x !== null && mouse.y !== null) {
        const mdx = particles[i].x - mouse.x;
        const mdy = particles[i].y - mouse.y;
        const mdist = Math.sqrt(mdx * mdx + mdy * mdy);
        if (mdist < 140) {
          const mAlpha = (1 - mdist / 140) * 0.35;
          ctx.beginPath();
          ctx.moveTo(particles[i].x, particles[i].y);
          ctx.lineTo(mouse.x, mouse.y);
          ctx.strokeStyle = `${currentColors.line}${mAlpha.toFixed(3)})`;
          ctx.lineWidth = 1.2;
          ctx.stroke();
        }
      }
    }

    // Spawn random data packets along existing lines
    if (connectedPairs.length > 0 && packets.length < 5 && Math.random() < 0.06) {
      const pair = connectedPairs[Math.floor(Math.random() * connectedPairs.length)];
      packets.push(new DataPacket(pair[0], pair[1]));
    }
  }

  function updateRipples() {
    for (let i = ripples.length - 1; i >= 0; i--) {
      const r = ripples[i];
      r.radius += 5.5;
      r.alpha -= 0.022;

      if (r.alpha > 0) {
        ctx.beginPath();
        ctx.arc(r.x, r.y, r.radius, 0, Math.PI * 2);
        ctx.strokeStyle = `${currentColors.line}${r.alpha.toFixed(3)})`;
        ctx.lineWidth = 1.8;
        ctx.stroke();
      } else {
        ripples.splice(i, 1);
      }
    }
  }

  function updatePackets() {
    for (let i = packets.length - 1; i >= 0; i--) {
      packets[i].update();
      if (packets[i].alive) {
        packets[i].draw();
      } else {
        packets.splice(i, 1);
      }
    }
  }

  // Smooth lerp for CSS cursor spotlight
  function updateSpotlight() {
    cursorCurrent.x += (cursorTarget.x - cursorCurrent.x) * 0.08;
    cursorCurrent.y += (cursorTarget.y - cursorCurrent.y) * 0.08;
    document.documentElement.style.setProperty('--cursor-x', `${cursorCurrent.x.toFixed(1)}px`);
    document.documentElement.style.setProperty('--cursor-y', `${cursorCurrent.y.toFixed(1)}px`);
  }

  function animate() {
    ctx.clearRect(0, 0, width, height);

    updateSpotlight();

    for (let p of particles) {
      p.update();
      p.draw();
    }

    drawConnections();
    updatePackets();
    updateRipples();

    requestAnimationFrame(animate);
  }

  resize();
  initParticles();
  animate();
})();
