// Vídeo en bucle para pantallas táctiles. Hacer avanzar un vídeo con el scroll
// obliga a saltar de fotograma en fotograma, y en móvil cada salto decodifica
// desde el fotograma clave anterior: el vídeo va a tirones y le roba GPU al
// scroll. Reproducido de forma normal, lo decodifica el hardware sin coste.
// Solo se reproduce mientras su escena está en pantalla.

export interface VideoLoop {
  load: () => void;
  play: () => void;
  pause: () => void;
}

export function createVideoLoop(video: HTMLVideoElement): VideoLoop {
  let loaded = false;

  function load() {
    if (loaded) return;
    loaded = true;
    // En pantallas verticales, el recorte vertical (más nítido y más ligero).
    const portrait = window.matchMedia('(max-aspect-ratio: 1/1)').matches;
    const source = (portrait && video.dataset.srcMobile) || video.dataset.src;
    if (!source) return;
    video.loop = true;
    video.preload = 'auto';
    video.src = source;
    video.load();
  }

  return {
    load,
    play() {
      load();
      // Con el modo de ahorro de energía de iOS, el navegador no deja
      // reproducir: se queda el póster, que ya está debajo.
      video.play().catch(() => {});
    },
    pause() {
      video.pause();
    },
  };
}
