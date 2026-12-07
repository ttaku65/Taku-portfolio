const eyebrow = document.getElementById('introEyebrow');
const nameLine = document.getElementById('introName');
const role = document.querySelector('.intro-role');
const enterButton = document.getElementById('enterButton');
const progress = document.getElementById('introProgress');
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const introParts = [
  { node: eyebrow, text: 'HI, MY NAME IS', speed: 75 },
  { node: nameLine, text: 'Taku.', speed: 145 },
  { node: role, text: 'Application Support & Technical Operations Professional.', speed: 42 }
];
let typingFinished = false;
let totalChars = introParts.reduce((sum, part) => sum + part.text.length, 0);
let typedChars = 0;
function finishIntro() {
  if (typingFinished) return;
  typingFinished = true;
  introParts.forEach(part => part.node.textContent = part.text);
  progress.style.width = '100%';
  enterButton.disabled = false;
  enterButton.style.opacity = '1';
  enterButton.style.pointerEvents = 'auto';
  enterButton.animate([{ opacity: 0, transform: 'translateY(12px)' }, { opacity: 1, transform: 'translateY(0)' }], { duration: 750, easing: 'ease-out', fill: 'both' });
}
function typePart(index) {
  if (index >= introParts.length) {
    window.setTimeout(finishIntro, 450);
    return;
  }
  const part = introParts[index];
  let i = 0;
  function typeCharacter() {
    if (i < part.text.length) {
      part.node.textContent += part.text.charAt(i++);
      typedChars++;
      progress.style.width = `${Math.round((typedChars / totalChars) * 100)}%`;
      const char = part.text.charAt(i - 1);
      const pause = char === ' ' ? 65 : (char === '.' ? 250 : 0);
      window.setTimeout(typeCharacter, part.speed + pause);
    } else {
      window.setTimeout(() => typePart(index + 1), index === 0 ? 300 : 500);
    }
  }
  typeCharacter();
}
if (reducedMotion) finishIntro();
else window.setTimeout(() => typePart(0), 650);

const header = document.getElementById('siteHeader');
const screens = [...document.querySelectorAll('.screen')];
const navPanel = document.getElementById('mobileNavPanel');
function showPage(pageId) {
  screens.forEach(screen => screen.classList.toggle('active', screen.id === pageId));
  const isIntro = pageId === 'intro';
  header.classList.toggle('visible', !isIntro);
  document.querySelectorAll('[data-page]').forEach(button => button.classList.toggle('active', button.dataset.page === pageId));
  navPanel.classList.remove('open');
  window.scrollTo({ top: 0, behavior: 'smooth' });
}
enterButton.addEventListener('click', () => showPage('home'));
document.querySelectorAll('[data-page]').forEach(button => button.addEventListener('click', () => showPage(button.dataset.page)));
document.getElementById('mobileMenu').addEventListener('click', () => navPanel.classList.toggle('open'));

document.getElementById('contactForm').addEventListener('submit', event => {
  event.preventDefault();
  document.getElementById('formHint').textContent = 'The contact form is designed. Add your preferred email or form endpoint in the launch checklist before publishing.';
});
