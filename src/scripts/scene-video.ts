// Vídeo de una escena que se reproduce solo mientras se ve (landing 3D).
// Con movimiento reducido no arranca: se queda el póster y el botón permite
// verlo. El botón de pausa cumple WCAG 2.2.2 (lo que se mueve solo más de 5 s
// tiene que poder pararse).
//
// Marcado: un contenedor con un <video data-src data-src-small> y un
// <button data-video-toggle data-label-pause data-label-play>. Al
// reproducirse, el contenedor recibe .is-playing.

const SMALL = '(max-aspect-ratio: 1/1)';

export function initSceneVideo(container: HTMLElement, threshold = 0.35): () => void {
  const video = container.querySelector('video');
  const toggle = container.querySelector<HTMLButtonElement>('[data-video-toggle]');
  if (!video || !toggle) return () => {};

  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  let userPaused = reduceMotion;

  const setToggle = (playing: boolean) => {
    toggle.setAttribute('aria-label', (playing ? toggle.dataset.labelPause : toggle.dataset.labelPlay) ?? '');
    toggle.classList.toggle('is-paused', !playing);
  };

  const play = () => {
    if (!video.src) {
      const small = window.matchMedia(SMALL).matches;
      video.src = (small && video.dataset.srcSmall) || video.dataset.src || '';
    }
    video
      .play()
      .then(() => {
        container.classList.add('is-playing');
        setToggle(true);
      })
      .catch(() => setToggle(false));
  };

  const pause = () => {
    video.pause();
    setToggle(false);
  };

  toggle.hidden = false;
  setToggle(false);
  const onClick = () => {
    if (video.paused) {
      userPaused = false;
      play();
    } else {
      userPaused = true;
      pause();
    }
  };
  toggle.addEventListener('click', onClick);

  const observer = new IntersectionObserver(
    ([entry]) => {
      if (entry.isIntersecting) {
        if (!userPaused) play();
      } else if (!video.paused) {
        video.pause();
      }
    },
    { threshold },
  );
  observer.observe(container);

  return () => {
    observer.disconnect();
    toggle.removeEventListener('click', onClick);
    video.pause();
  };
}
