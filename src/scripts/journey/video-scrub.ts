// Vídeo que avanza con el scroll: en vez de reproducirse, salta al fotograma
// que toca. Los clips están codificados a 1080 px con un fotograma clave cada 12
// para que saltar sea rápido, y sin sonido. Hasta que se pide, solo se ve el póster.

export interface VideoScrubber {
  load: () => void;
  seek: (progress: number) => void;
}

const FRAME = 1 / 48;

export function createVideoScrubber(video: HTMLVideoElement): VideoScrubber {
  let loaded = false;
  let duration = 0;
  let target = 0;
  let frame = 0;

  function apply() {
    frame = 0;
    if (!duration) return;
    // Mientras el navegador busca un fotograma no se le pide otro: se espera.
    if (video.seeking) {
      frame = requestAnimationFrame(apply);
      return;
    }
    const time = Math.min(duration - 0.05, Math.max(0, target * duration));
    if (Math.abs(video.currentTime - time) > FRAME) video.currentTime = time;
  }

  function load() {
    if (loaded) return;
    loaded = true;
    // En pantallas verticales, el recorte vertical (más nítido y más ligero).
    const portrait = window.matchMedia('(max-aspect-ratio: 1/1)').matches;
    const source = (portrait && video.dataset.srcMobile) || video.dataset.src;
    if (!source) return;
    video.addEventListener(
      'loadedmetadata',
      () => {
        duration = video.duration;
        apply();
      },
      { once: true },
    );
    video.preload = 'auto';
    video.src = source;
    video.load();
  }

  return {
    load,
    seek(progress: number) {
      target = progress;
      load();
      if (!frame) frame = requestAnimationFrame(apply);
    },
  };
}
