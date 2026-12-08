import { videoUrl, checkoutUrl } from './config.js';

document.getElementById('year').textContent = String(new Date().getFullYear());
if (videoUrl) {
  const url = new URL(videoUrl, window.location.href);
  if (['https:', 'http:'].includes(url.protocol)) {
    const isFile = /\.(mp4|webm)(?:$|[?#])/i.test(url.href);
    const player = document.createElement(isFile ? 'video' : 'iframe');
    player.src = url.href;
    if (isFile) {
      player.controls = true;
      player.playsInline = true;
      player.preload = 'metadata';
    } else {
      player.title = 'Apresentação da turma comemorativa do MBA IDA';
      player.id = 'panda-508be159-6d57-44b2-91f3-c635da62caca';
      player.allow = 'accelerometer; gyroscope; autoplay; encrypted-media; picture-in-picture; fullscreen';
      player.setAttribute('fetchpriority', 'high');
      player.allowFullscreen = true;
    }
    document.getElementById('video-container').replaceChildren(player);
  }
}
if (checkoutUrl) {
  const url = new URL(checkoutUrl, window.location.href);
  if (['https:', 'http:'].includes(url.protocol)) {
    document.querySelectorAll('#enrollment-button, [data-checkout]').forEach((button) => {
      button.href = url.href;
      button.removeAttribute('aria-disabled');
    });
  }
}

const hero = document.querySelector('.vsl-hero');
const floatingButton = document.getElementById('floating-enrollment');
if (hero && floatingButton) {
  const observer = new IntersectionObserver(([entry]) => {
    floatingButton.hidden = entry.boundingClientRect.bottom > 0 || !floatingButton.hasAttribute('href');
  }, { threshold: 0 });
  observer.observe(hero);
}

// Desconta a altura real do cabeçalho sem afastar o botão do vídeo.
const pageHeader = document.querySelector('body > header');
if (pageHeader) {
  const updateHeaderHeight = () => {
    document.documentElement.style.setProperty('--vsl-header-height', `${pageHeader.getBoundingClientRect().height}px`);
  };
  updateHeaderHeight();
  new ResizeObserver(updateHeaderHeight).observe(pageHeader);
}

const facultyCarousel = document.getElementById('faculty-carousel');
if (facultyCarousel) {
  const cards = [...facultyCarousel.children];
  const previous = document.getElementById('faculty-prev');
  const next = document.getElementById('faculty-next');
  const position = document.getElementById('faculty-position');
  const mobile = window.matchMedia('(max-width:600px)');
  const currentCard = () => {
    const start = cards[0].offsetLeft;
    return cards.reduce((closest, card, index) =>
      Math.abs(card.offsetLeft - start - facultyCarousel.scrollLeft) <
      Math.abs(cards[closest].offsetLeft - start - facultyCarousel.scrollLeft) ? index : closest, 0);
  };
  const update = () => {
    const index = currentCard();
    position.textContent = `${index + 1} de ${cards.length}`;
    previous.disabled = index === 0;
    next.disabled = index === cards.length - 1;
  };
  const move = (direction) => {
    const index = Math.max(0, Math.min(cards.length - 1, currentCard() + direction));
    facultyCarousel.scrollTo({
      left: cards[index].offsetLeft - cards[0].offsetLeft,
      behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth',
    });
  };
  previous.addEventListener('click', () => move(-1));
  next.addEventListener('click', () => move(1));
  facultyCarousel.addEventListener('scroll', update, { passive: true });
  mobile.addEventListener('change', update);
  update();
}

// Prazo fixo no fuso de Brasília, sem reiniciar a contagem a cada visita.
const bonusDeadline = Date.parse('2026-12-10T23:59:00-03:00');
const bonusBanner = document.getElementById('bonus-banner');
const bonusCountdown = document.getElementById('bonus-countdown');
if (bonusBanner && bonusCountdown) {
  let countdownInterval;
  const updateCountdown = () => {
    const remaining = Math.max(0, Math.floor((bonusDeadline - Date.now()) / 1000));
    if (remaining === 0) {
      bonusCountdown.removeAttribute('role');
      bonusCountdown.removeAttribute('aria-label');
      bonusCountdown.textContent = 'Prazo encerrado';
      bonusBanner.classList.add('bonus-ended');
      window.clearInterval(countdownInterval);
      return;
    }
    const values = {
      days: Math.floor(remaining / 86400),
      hours: Math.floor(remaining / 3600) % 24,
      minutes: Math.floor(remaining / 60) % 60,
      seconds: remaining % 60,
    };
    Object.entries(values).forEach(([unit, value]) => {
      bonusCountdown.querySelector(`[data-countdown="${unit}"]`).textContent = String(value).padStart(2, '0');
    });
  };
  countdownInterval = window.setInterval(updateCountdown, 1000);
  updateCountdown();
  const updateBannerHeight = () => {
    document.documentElement.style.setProperty('--bonus-banner-height', `${bonusBanner.getBoundingClientRect().height}px`);
  };
  updateBannerHeight();
  new ResizeObserver(updateBannerHeight).observe(bonusBanner);
}
