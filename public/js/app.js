/* ===========================
   PORTFOLIO APP.JS
   =========================== */

// ── State ──────────────────────────────────────────────
const state = { projects: [], currentFilter: 'all' };

// ── DOM helpers ────────────────────────────────────────
const $ = id => document.getElementById(id);
const $$ = sel => document.querySelectorAll(sel);

// ── Cursor ─────────────────────────────────────────────
(function initCursor() {
  const cursor = $('cursor'), follower = $('cursorFollower');
  if (!cursor) return;
  let fx = 0, fy = 0, mx = 0, my = 0;
  document.addEventListener('mousemove', e => { mx = e.clientX; my = e.clientY; cursor.style.cssText = `left:${mx}px;top:${my}px`; });
  (function loop() { fx += (mx - fx) * 0.12; fy += (my - fy) * 0.12; follower.style.cssText = `left:${fx}px;top:${fy}px`; requestAnimationFrame(loop); })();
  document.querySelectorAll('a,button,.project-card,.filter-tab').forEach(el => {
    el.addEventListener('mouseenter', () => { cursor.style.transform = 'translate(-50%,-50%) scale(2)'; follower.style.opacity = '0.3'; });
    el.addEventListener('mouseleave', () => { cursor.style.transform = 'translate(-50%,-50%) scale(1)'; follower.style.opacity = '0.6'; });
  });
})();

// ── Particles ──────────────────────────────────────────
(function initParticles() {
  const canvas = document.getElementById('particleCanvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  let W, H, particles = [];
  function resize() { W = canvas.width = window.innerWidth; H = canvas.height = window.innerHeight; }
  resize();
  window.addEventListener('resize', resize);
  for (let i = 0; i < 60; i++) {
    particles.push({ x: Math.random() * W, y: Math.random() * H, r: Math.random() * 2 + 0.5, vx: (Math.random() - 0.5) * 0.4, vy: (Math.random() - 0.5) * 0.4, a: Math.random() * 0.5 + 0.1 });
  }
  function draw() {
    ctx.clearRect(0, 0, W, H);
    particles.forEach(p => {
      p.x += p.vx; p.y += p.vy;
      if (p.x < 0) p.x = W; if (p.x > W) p.x = 0;
      if (p.y < 0) p.y = H; if (p.y > H) p.y = 0;
      ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(124,58,237,${p.a})`; ctx.fill();
    });
    requestAnimationFrame(draw);
  }
  draw();
})();

// ── Typed Text ─────────────────────────────────────────
(function initTyped() {
  const el = $('typedText');
  if (!el) return;
  const words = ['Web Apps', 'REST APIs', 'Scalable Systems', 'Great UX', 'Full-Stack Magic'];
  let wi = 0, ci = 0, deleting = false;
  function type() {
    const w = words[wi];
    el.textContent = deleting ? w.substring(0, ci--) : w.substring(0, ci++);
    let speed = deleting ? 60 : 110;
    if (!deleting && ci > w.length) { speed = 1800; deleting = true; }
    else if (deleting && ci < 0) { deleting = false; wi = (wi + 1) % words.length; ci = 0; speed = 400; }
    setTimeout(type, speed);
  }
  type();
})();

// ── Navbar ─────────────────────────────────────────────
(function initNavbar() {
  const nav = $('navbar'), ham = $('hamburger'), menu = $('navMenu');
  window.addEventListener('scroll', () => { nav.classList.toggle('scrolled', window.scrollY > 60); });
  ham && ham.addEventListener('click', () => { menu.classList.toggle('open'); ham.classList.toggle('active'); });
  $$('.nav-link').forEach(link => {
    link.addEventListener('click', () => { menu.classList.remove('open'); });
  });
  // Active link on scroll
  const sections = $$('section[id]');
  const observer = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        $$('.nav-link').forEach(l => l.classList.toggle('active', l.dataset.section === e.target.id));
      }
    });
  }, { threshold: 0.4 });
  sections.forEach(s => observer.observe(s));
})();

// ── Counter Animation ──────────────────────────────────
(function initCounters() {
  const counters = $$('.stat-number');
  const obs = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (!e.isIntersecting) return;
      const el = e.target, target = +el.dataset.target;
      let cur = 0;
      const inc = target / 60;
      const step = () => { cur = Math.min(cur + inc, target); el.textContent = Math.floor(cur); if (cur < target) requestAnimationFrame(step); };
      step();
      obs.unobserve(el);
    });
  }, { threshold: 0.5 });
  counters.forEach(c => obs.observe(c));
})();

// ── Skill Bars ─────────────────────────────────────────
(function initSkillBars() {
  const obs = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) { e.target.querySelectorAll('.skill-fill').forEach(b => b.classList.add('animated')); obs.unobserve(e.target); }
    });
  }, { threshold: 0.3 });
  $$('.skill-category').forEach(c => obs.observe(c));
})();

// ── Projects ───────────────────────────────────────────
const FALLBACK_PROJECTS = [
  { _id: '1', title: 'AI Task Manager', description: 'Smart task app with AI-based priority suggestions and NLP.', longDescription: 'Full-stack task management using OpenAI GPT-4 for auto-prioritization, drag-and-drop Kanban boards, and real-time collaboration.', technologies: ['React', 'Node.js', 'MongoDB', 'OpenAI API', 'Socket.io'], category: 'fullstack', featured: true, stars: 128, liveUrl: '#', githubUrl: '#' },
  { _id: '2', title: 'E-Commerce Platform', description: 'Scalable e-commerce with Stripe payments and analytics.', longDescription: 'Complete e-commerce solution supporting thousands of products, Stripe integration, and a rich analytics dashboard.', technologies: ['Next.js', 'PostgreSQL', 'Stripe', 'Redis', 'Docker'], category: 'fullstack', featured: true, stars: 89, liveUrl: '#', githubUrl: '#' },
  { _id: '3', title: 'Real-Time Chat App', description: 'E2E encrypted messaging with rooms and video calls.', longDescription: 'Secure messaging platform featuring end-to-end encryption, group rooms, file sharing, and WebRTC video calls.', technologies: ['React', 'Socket.io', 'WebRTC', 'Node.js', 'CryptoJS'], category: 'fullstack', featured: true, stars: 210, liveUrl: '#', githubUrl: '#' },
  { _id: '4', title: 'ML Stock Predictor', description: 'LSTM + BERT sentiment analysis predicts stock trends.', longDescription: 'Python ML app using LSTM neural networks and BERT for financial news sentiment to predict stock movements.', technologies: ['Python', 'TensorFlow', 'BERT', 'Flask', 'Plotly'], category: 'ai', featured: false, stars: 56, liveUrl: '', githubUrl: '#' },
  { _id: '5', title: 'DevOps CI/CD Pipeline', description: 'Automated pipeline with Docker, K8s & GitHub Actions.', longDescription: 'CI/CD pipeline using GitHub Actions, Docker, and Kubernetes enabling zero-downtime blue-green deployments.', technologies: ['Docker', 'Kubernetes', 'GitHub Actions', 'Terraform', 'AWS'], category: 'backend', featured: false, stars: 44, liveUrl: '', githubUrl: '#' },
  { _id: '6', title: 'Portfolio Website', description: 'This portfolio — Node.js, MongoDB & stunning animations.', longDescription: 'Full-stack portfolio with a REST API backend, MongoDB database, glassmorphism UI, and smooth animations.', technologies: ['Node.js', 'Express', 'MongoDB', 'HTML', 'CSS', 'JavaScript'], category: 'fullstack', featured: false, stars: 33, liveUrl: '#', githubUrl: '#' }
];

const ICONS = { fullstack: '🌐', frontend: '🎨', backend: '⚙️', ai: '🤖', mobile: '📱', other: '💡' };

async function loadProjects(filter = 'all') {
  const grid = $('projectsGrid');
  grid.innerHTML = '<div class="projects-loading"><div class="loading-spinner"></div><p>Loading projects...</p></div>';
  try {
    const url = filter === 'all' ? '/api/projects' : `/api/projects?category=${filter}`;
    const res = await fetch(url);
    if (!res.ok) throw new Error('API error');
    const data = await res.json();
    state.projects = data.data;
  } catch {
    state.projects = filter === 'all' ? FALLBACK_PROJECTS : FALLBACK_PROJECTS.filter(p => p.category === filter);
  }
  renderProjects();
}

function renderProjects() {
  const grid = $('projectsGrid');
  if (!state.projects.length) {
    grid.innerHTML = '<div class="no-projects"><i class="fas fa-folder-open" style="font-size:3rem;margin-bottom:16px;opacity:0.3"></i><p>No projects in this category yet.</p></div>';
    return;
  }
  grid.innerHTML = state.projects.map((p, i) => `
    <div class="project-card" style="animation-delay:${i * 0.08}s" onclick="openModal('${p._id}')" id="projectCard${p._id}">
      <div class="project-thumb" style="background:${getGradient(i)}">
        ${ICONS[p.category] || '💡'}
        <span class="project-category-badge">${p.category}</span>
        <span class="project-stars"><i class="fas fa-star"></i> ${p.stars || 0}</span>
      </div>
      <div class="project-body">
        <div class="project-title">
          ${p.title}
          ${p.featured ? '<span class="featured-badge"><i class="fas fa-star"></i> Featured</span>' : ''}
        </div>
        <p class="project-desc">${p.description}</p>
        <div class="project-techs">${p.technologies.slice(0, 4).map(t => `<span class="tech-tag">${t}</span>`).join('')}</div>
        <div class="project-links">
          ${p.liveUrl ? `<a href="${p.liveUrl}" target="_blank" class="proj-link proj-link-live" onclick="event.stopPropagation()"><i class="fas fa-external-link-alt"></i> Live</a>` : ''}
          ${p.githubUrl ? `<a href="${p.githubUrl}" target="_blank" class="proj-link" onclick="event.stopPropagation()"><i class="fab fa-github"></i> Code</a>` : ''}
        </div>
      </div>
    </div>`).join('');
}

function getGradient(i) {
  const g = ['linear-gradient(135deg,#7c3aed,#06b6d4)', 'linear-gradient(135deg,#7c3aed,#f59e0b)', 'linear-gradient(135deg,#06b6d4,#22c55e)', 'linear-gradient(135deg,#ef4444,#f59e0b)', 'linear-gradient(135deg,#6366f1,#8b5cf6)', 'linear-gradient(135deg,#0ea5e9,#7c3aed)'];
  return g[i % g.length];
}

// ── Filter Tabs ────────────────────────────────────────
$$('.filter-tab').forEach(tab => {
  tab.addEventListener('click', () => {
    $$('.filter-tab').forEach(t => t.classList.remove('active'));
    tab.classList.add('active');
    state.currentFilter = tab.dataset.filter;
    loadProjects(state.currentFilter);
  });
});

// ── Modal ──────────────────────────────────────────────
function openModal(id) {
  const p = state.projects.find(x => x._id == id);
  if (!p) return;
  const idx = state.projects.indexOf(p);
  $('modalContent').innerHTML = `
    <div class="modal-thumb" style="background:${getGradient(idx)}">${ICONS[p.category] || '💡'}</div>
    <div class="modal-title">${p.title} ${p.featured ? '<span class="featured-badge"><i class="fas fa-star"></i> Featured</span>' : ''}</div>
    <p class="modal-desc">${p.longDescription || p.description}</p>
    <div class="modal-section-label">Technologies Used</div>
    <div class="modal-techs">${p.technologies.map(t => `<span class="tech-tag">${t}</span>`).join('')}</div>
    <div class="modal-section-label">Links</div>
    <div class="modal-links">
      ${p.liveUrl ? `<a href="${p.liveUrl}" target="_blank" class="btn btn-primary"><i class="fas fa-external-link-alt"></i> Live Demo</a>` : ''}
      ${p.githubUrl ? `<a href="${p.githubUrl}" target="_blank" class="btn btn-outline"><i class="fab fa-github"></i> View Code</a>` : ''}
    </div>`;
  $('projectModal').classList.add('open');
  document.body.style.overflow = 'hidden';
}

$('modalClose') && $('modalClose').addEventListener('click', closeModal);
$('projectModal') && $('projectModal').addEventListener('click', e => { if (e.target === $('projectModal')) closeModal(); });
document.addEventListener('keydown', e => { if (e.key === 'Escape') closeModal(); });
function closeModal() { $('projectModal').classList.remove('open'); document.body.style.overflow = ''; }

// ── Contact Form ───────────────────────────────────────
$('contactForm') && $('contactForm').addEventListener('submit', async function (e) {
  e.preventDefault();
  const btn = $('submitContactBtn'), txt = btn.querySelector('.btn-text'), ldr = btn.querySelector('.btn-loader'), ico = btn.querySelector('.btn-icon');
  const feedback = $('formFeedback');
  // Clear errors
  ['nameError','emailError','subjectError','messageError'].forEach(id => $(id).textContent = '');
  feedback.className = 'form-feedback';

  const data = { name: $('contactName').value.trim(), email: $('contactEmail').value.trim(), subject: $('contactSubject').value.trim(), message: $('contactMessage').value.trim() };
  let valid = true;
  if (!data.name) { $('nameError').textContent = 'Name is required'; valid = false; }
  if (!data.email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) { $('emailError').textContent = 'Valid email required'; valid = false; }
  if (!data.subject) { $('subjectError').textContent = 'Subject is required'; valid = false; }
  if (!data.message || data.message.length < 10) { $('messageError').textContent = 'Message must be at least 10 characters'; valid = false; }
  if (!valid) return;

  txt.style.display = 'none'; ldr.style.display = 'inline'; ico.style.display = 'none'; btn.disabled = true;
  try {
    const res = await fetch('/api/contact', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(data) });
    const result = await res.json();
    if (result.success) {
      feedback.textContent = result.message; feedback.className = 'form-feedback success';
      this.reset(); showToast('Message sent successfully!');
    } else {
      feedback.textContent = result.message || 'Something went wrong.'; feedback.className = 'form-feedback error';
    }
  } catch {
    feedback.textContent = 'Network error. Please try again.'; feedback.className = 'form-feedback error';
  } finally {
    txt.style.display = 'inline'; ldr.style.display = 'none'; ico.style.display = 'inline'; btn.disabled = false;
  }
});

// ── Toast ──────────────────────────────────────────────
function showToast(msg) {
  const t = $('toast'); $('toastMsg').textContent = msg; t.classList.add('show');
  setTimeout(() => t.classList.remove('show'), 3500);
}

// ── Scroll Reveal ──────────────────────────────────────
(function initReveal() {
  const style = document.createElement('style');
  style.textContent = '.reveal{opacity:0;transform:translateY(40px);transition:opacity 0.6s ease,transform 0.6s ease}.reveal.visible{opacity:1;transform:translateY(0)}';
  document.head.appendChild(style);
  $$('.skill-category,.about-grid,.contact-grid,.tech-icon-item,.section-header').forEach(el => el.classList.add('reveal'));
  const obs = new IntersectionObserver(entries => entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('visible'); obs.unobserve(e.target); } }), { threshold: 0.15 });
  $$('.reveal').forEach(el => obs.observe(el));
})();

// ── Smooth Scroll ──────────────────────────────────────
$$('a[href^="#"]').forEach(a => {
  a.addEventListener('click', e => {
    const target = document.querySelector(a.getAttribute('href'));
    if (target) { e.preventDefault(); target.scrollIntoView({ behavior: 'smooth', block: 'start' }); }
  });
});

// ── Footer Year ────────────────────────────────────────
const yearEl = $('year'); if (yearEl) yearEl.textContent = new Date().getFullYear();

// ── Init ───────────────────────────────────────────────
loadProjects();
