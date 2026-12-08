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
