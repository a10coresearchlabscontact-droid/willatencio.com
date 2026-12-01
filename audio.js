const labels = document.documentElement.lang === 'es'
  ? { play: 'Reproducir música', pause: 'Pausar música', retry: 'Reintentar música' }
  : { play: 'Play music', pause: 'Pause music', retry: 'Retry music' };
const music = document.querySelector('audio');
const toggle = document.querySelector('.audio-toggle');
music.volume = .28;
function updateMusicButton() {
  const playing = !music.paused;
  toggle.textContent = playing ? labels.pause : labels.play;
  toggle.setAttribute('aria-pressed', String(playing));
}
music.addEventListener('play', updateMusicButton);
music.addEventListener('pause', updateMusicButton);
toggle.addEventListener('click', async () => {
  if (!music.paused) {
    music.pause();
    return;
  }
  try {
    await music.play();
  } catch {
    toggle.textContent = labels.retry;
  }
});
toggle.hidden = false;
