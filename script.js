const revealItems = document.querySelectorAll('.reveal');
if ('IntersectionObserver' in window) {
  const observer = new IntersectionObserver((entries, obs) => {
    entries.forEach(entry => { if (entry.isIntersecting) { entry.target.classList.add('visible'); obs.unobserve(entry.target); } });
  }, { threshold: 0.12 });
  revealItems.forEach(item => observer.observe(item));
} else revealItems.forEach(item => item.classList.add('visible'));

const progress = document.querySelector('.scroll-progress');
const updateProgress = () => {
  const max = document.documentElement.scrollHeight - window.innerHeight;
  progress.style.width = `${max > 0 ? (window.scrollY / max) * 100 : 0}%`;
};
window.addEventListener('scroll', updateProgress, { passive: true }); updateProgress();

const menuToggle = document.querySelector('.menu-toggle');
const nav = document.querySelector('.desktop-nav');
menuToggle.addEventListener('click', () => {
  const expanded = menuToggle.getAttribute('aria-expanded') === 'true';
  menuToggle.setAttribute('aria-expanded', String(!expanded));
  menuToggle.setAttribute('aria-label', expanded ? 'Open navigation' : 'Close navigation');
  nav.classList.toggle('open', !expanded);
});
nav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
  nav.classList.remove('open'); menuToggle.setAttribute('aria-expanded', 'false'); menuToggle.setAttribute('aria-label', 'Open navigation');
}));

document.querySelectorAll('.filter-btn').forEach(button => button.addEventListener('click', () => {
  document.querySelectorAll('.filter-btn').forEach(btn => btn.classList.remove('active'));
  button.classList.add('active');
  const filter = button.dataset.filter;
  document.querySelectorAll('.project-card').forEach(card => {
    card.hidden = filter !== 'all' && card.dataset.status !== filter;
  });
}));

const projectDetails = {
  resolvedesk: { kicker:'PROJECT BRIEF / 001', title:'ResolveDesk', description:'A support operations platform for teams that need a clearer way to receive, prioritise, assign and resolve requests. The experience is designed around visibility: what needs attention, who owns it and how service is performing.', intent:'Build a realistic ticket lifecycle with role-aware views, searchable requests, status changes, internal notes and a service-performance dashboard.', stack:'React · TypeScript · Python / FastAPI · PostgreSQL · authentication · automated tests', status:'IN DEVELOPMENT' },
  tyche: { kicker:'PROJECT BRIEF / 002', title:'Tyche Beauty', description:'A digital booking experience for a beauty studio. The product direction brings services, availability and appointment requests into one polished mobile-first journey.', intent:'Create a service catalogue, booking flow, admin appointment view and an assisted nail-design estimate experience that can be refined with real business rules.', stack:'Responsive frontend · JavaScript / TypeScript · booking logic · API integration · AI-assisted estimation exploration', status:'IN DEVELOPMENT' },
  assettrack: { kicker:'PROJECT BRIEF / 003', title:'AssetTrack', description:'An inventory and asset-management concept focused on helping small teams understand what they own, where it is, who is responsible for it and when it needs attention.', intent:'Model assets and assignment history, expose searchable inventory, calculate lifecycle indicators and present useful operational summaries.', stack:'Python · SQL · PostgreSQL · REST API · data visualisation · testing', status:'CONCEPT' }
};
const modal = document.getElementById('project-modal');
const openModal = key => {
  const item = projectDetails[key]; if (!item) return;
  document.getElementById('modal-kicker').textContent = item.kicker;
  document.getElementById('modal-title').textContent = item.title;
  document.getElementById('modal-description').textContent = item.description;
  document.getElementById('modal-intent').textContent = item.intent;
  document.getElementById('modal-stack').textContent = item.stack;
  document.getElementById('modal-status-text').textContent = item.status;
  modal.classList.add('open'); modal.setAttribute('aria-hidden', 'false'); document.body.classList.add('modal-open');
  modal.querySelector('.modal-close').focus();
};
const closeModal = () => { modal.classList.remove('open'); modal.setAttribute('aria-hidden', 'true'); document.body.classList.remove('modal-open'); };
document.querySelectorAll('.project-open').forEach(button => button.addEventListener('click', () => openModal(button.dataset.project)));
modal.querySelectorAll('[data-close-modal]').forEach(el => el.addEventListener('click', closeModal));
document.addEventListener('keydown', event => { if (event.key === 'Escape' && modal.classList.contains('open')) closeModal(); });

const terminalOutput = document.getElementById('terminal-output');
const terminalInput = document.getElementById('terminal-input');
const commands = {
  help: 'Available commands: whoami · about · projects · focus · contact · clear',
  whoami: 'TAKU — a product-minded digital engineer, building with curiosity and intention.',
  about: 'Computer Science background. Currently deepening my software engineering practice across frontend, backend, databases and testing.',
  projects: 'Current index: ResolveDesk (in development), Tyche Beauty (in development), AssetTrack (concept). Scroll to Selected Work for the briefs.',
  focus: 'Current focus: React, TypeScript, Python, FastAPI, PostgreSQL, Git and automated testing.',
  contact: 'Find my public work on GitHub: github.com/ttaku65',
  clear: '__CLEAR__'
};
function runCommand(raw) {
  const command = raw.trim().toLowerCase(); if (!command) return;
  if (command === 'clear') { terminalOutput.innerHTML = '<p class="terminal-muted">Terminal cleared. Type <b>help</b> to see available commands.</p>'; return; }
  const result = commands[command] || `Command not found: ${command}. Type "help" to see what is available.`;
  const line = document.createElement('p'); line.innerHTML = `<span class="terminal-prompt">taku@digital:~$</span> `; const typed = document.createElement('span'); typed.textContent = command; line.appendChild(typed);
  const response = document.createElement('p'); response.className = 'terminal-response'; response.textContent = result;
  terminalOutput.append(line, response); terminalOutput.scrollTop = terminalOutput.scrollHeight;
}
document.getElementById('terminal-form').addEventListener('submit', event => { event.preventDefault(); runCommand(terminalInput.value); terminalInput.value = ''; });
document.querySelectorAll('.terminal-hint button').forEach(button => button.addEventListener('click', () => runCommand(button.dataset.command)));
