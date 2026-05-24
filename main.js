/* ══════════════════════════════════════
   main.js — Para Lorenna 💙
   ══════════════════════════════════════ */

// ── ESTRELAS NO CANVAS ──
const canvas = document.getElementById('starCanvas');
const ctx = canvas.getContext('2d');

function resizeCanvas() {
  canvas.width  = window.innerWidth;
  canvas.height = document.body.scrollHeight;
}
resizeCanvas();
window.addEventListener('resize', resizeCanvas);

const stars = Array.from({ length: 200 }, () => ({
  x: Math.random() * canvas.width,
  y: Math.random() * canvas.height,
  r: Math.random() * 1.5 + 0.3,
  o: Math.random() * 0.7 + 0.2,
}));

function drawStars() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  stars.forEach(s => {
    ctx.beginPath();
    ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
    ctx.fillStyle = `rgba(${180 + Math.random() * 30}, ${210 + Math.random() * 20}, 255, ${s.o})`;
    ctx.fill();
    s.o += (Math.random() - 0.5) * 0.02;
    s.o = Math.max(0.1, Math.min(0.9, s.o));
  });
  requestAnimationFrame(drawStars);
}
drawStars();

// ── PARTÍCULAS FLUTUANTES ──
const pc = document.getElementById('particles');
for (let i = 0; i < 18; i++) {
  const p = document.createElement('div');
  p.className = 'particle';
  const size = Math.random() * 5 + 2;
  p.style.cssText = `
    width: ${size}px;
    height: ${size}px;
    left: ${Math.random() * 100}%;
    animation-duration: ${10 + Math.random() * 14}s;
    animation-delay: ${Math.random() * 12}s;
  `;
  pc.appendChild(p);
}

// ── SCROLL REVEAL ──
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      e.target.style.opacity   = '1';
      e.target.style.transform = 'translateY(0)';
    }
  });
}, { threshold: 0.1 });

document.querySelectorAll(
  '.stat-card, .timeline-item, .message-block, .photo-frame, .hino-player'
).forEach(el => {
  el.style.opacity    = '0';
  el.style.transform  = 'translateY(32px)';
  el.style.transition = 'opacity 0.8s ease, transform 0.8s ease';
  revealObserver.observe(el);
});

// ── AUTO-RESIZE TEXTAREA ──
const ta = document.getElementById('personalMsg');
if (ta) {
  ta.addEventListener('input', () => {
    ta.style.height = 'auto';
    ta.style.height = ta.scrollHeight + 'px';
  });
}

// ═══════════════════════════════════════════════
// ── PLAYER DO HINO DO CRUZEIRO ──
// Usa iframe embed do YouTube — funciona local e online
// Para trocar o vídeo, mude o VIDEO_ID abaixo
// ═══════════════════════════════════════════════
const VIDEO_ID = 'aeJzEJ8pcXg';

let isPlaying = false;
const ytWrap  = document.getElementById('ytPlayerFrame');
const playBtn = document.getElementById('hinoPlayBtn');

// Injeta o iframe do YouTube dentro do container
ytWrap.innerHTML = `
  <iframe
    id="ytIframe"
    width="100%" height="160"
    src="https://www.youtube.com/embed/${VIDEO_ID}?rel=0&modestbranding=1"
    frameborder="0"
    allow="autoplay; encrypted-media"
    allowfullscreen
    style="border-radius:12px; display:block; margin-top:16px;">
  </iframe>
`;

// Esconde o iframe inicialmente
ytWrap.style.display    = 'none';
ytWrap.style.opacity    = '0';
ytWrap.style.transition = 'opacity 0.4s ease';

playBtn.addEventListener('click', () => {
  isPlaying = !isPlaying;

  if (isPlaying) {
    ytWrap.style.display = 'block';
    // Pequeno delay para a transição funcionar
    setTimeout(() => { ytWrap.style.opacity = '1'; }, 10);
    activateBars(true);
    updatePlayBtn(true);
  } else {
    // Recarrega o iframe para parar o áudio
    const iframe = document.getElementById('ytIframe');
    iframe.src = iframe.src;
    ytWrap.style.opacity = '0';
    setTimeout(() => { ytWrap.style.display = 'none'; }, 400);
    activateBars(false);
    updatePlayBtn(false);
  }
});

function updatePlayBtn(playing) {
  playBtn.innerHTML = playing
    ? `<svg viewBox="0 0 24 24" fill="white" width="22" height="22">
         <rect x="5" y="3" width="4" height="18" rx="1"/>
         <rect x="15" y="3" width="4" height="18" rx="1"/>
       </svg>`
    : `<svg viewBox="0 0 24 24" fill="white" width="22" height="22" style="margin-left:3px">
         <path d="M6 4l14 8-14 8V4z"/>
       </svg>`;
}

function activateBars(on) {
  document.querySelectorAll('.hino-bar').forEach(b => {
    b.classList.toggle('playing', on);
    if (!on) b.style.height = '6px';
  });
}