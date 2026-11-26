import { useCallback, useEffect, useRef, useState } from 'react';

export default function Intro({ name, onDone }) {
  const [progress, setProgress] = useState(0);
  const [leaving, setLeaving] = useState(false);
  const completed = useRef(false);
  const canvasRef = useRef(null);

  const finish = useCallback(() => {
    if (completed.current) return;
    completed.current = true;
    setLeaving(true);
    onDone();
  }, [onDone]);

  useEffect(() => {
    const start = performance.now();
    const duration = window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 650 : 1900;
    const canvas = canvasRef.current;
    const context = canvas?.getContext('2d', { willReadFrequently: true });
    const image = new Image();
    let sourcePixels;
    let outputPixels;
    let thresholds;
    let grain;
    let lastFrame = 0;
    let frame;

    const prepareCanvas = () => {
      if (!context || !image.complete || !image.naturalWidth) return;
      const aspect = window.innerWidth / window.innerHeight;
      const width = Math.min(720, Math.max(240, Math.round(window.innerWidth * 0.9)));
      const height = Math.round(width / aspect);
      canvas.width = width;
      canvas.height = height;

      const imageAspect = image.naturalWidth / image.naturalHeight;
      let sx = 0;
      let sy = 0;
      let sw = image.naturalWidth;
      let sh = image.naturalHeight;
      if (imageAspect > aspect) {
        sw = sh * aspect;
        sx = (image.naturalWidth - sw) / 2;
      } else {
        sh = sw / aspect;
        sy = (image.naturalHeight - sh) / 2;
      }

      context.drawImage(image, sx, sy, sw, sh, 0, 0, width, height);
      sourcePixels = context.getImageData(0, 0, width, height).data;
      outputPixels = context.createImageData(width, height);
      thresholds = new Float32Array(width * height);
      grain = new Uint8Array(width * height);
      for (let pixel = 0; pixel < thresholds.length; pixel += 1) {
        thresholds[pixel] = Math.random();
        grain[pixel] = Math.random() * 256;
      }
    };

    const revealImage = (amount) => {
      if (!context || !sourcePixels || !outputPixels) return;
      const pixels = outputPixels.data;
      for (let pixel = 0; pixel < thresholds.length; pixel += 1) {
        const source = pixel * 4;
        const reveal = Math.max(0, Math.min(1, (amount - thresholds[pixel] * 0.9) / 0.2));
        const luminance = sourcePixels[source] * 0.2126 + sourcePixels[source + 1] * 0.7152 + sourcePixels[source + 2] * 0.0722;
        const noise = 22 + grain[pixel] * 0.72 + luminance * 0.12;
        pixels[source] = noise + (sourcePixels[source] - noise) * reveal;
        pixels[source + 1] = noise + (sourcePixels[source + 1] - noise) * reveal;
        pixels[source + 2] = noise + (sourcePixels[source + 2] - noise) * reveal;
        pixels[source + 3] = 255;
      }
      context.putImageData(outputPixels, 0, 0);
    };

    image.onload = () => {
      prepareCanvas();
      revealImage(0);
    };
    image.src = '/assets/photo.png';

    const tick = (now) => {
      const value = Math.min((now - start) / duration, 1);
      if (now - lastFrame >= 1000 / 30 || value === 1) {
        lastFrame = now;
        revealImage(value);
        setProgress(value * 100);
      }
      if (value < 1) frame = requestAnimationFrame(tick);
      else finish();
    };
    frame = requestAnimationFrame(tick);
    window.addEventListener('resize', prepareCanvas);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('resize', prepareCanvas);
    };
  }, [finish]);

  const [firstName, ...lastName] = name.split(' ');
  return <div className={`intro ${leaving ? 'is-leaving' : ''}`} aria-label="Ouverture du portfolio">
    <canvas ref={canvasRef} className="intro-canvas" aria-hidden="true" />
    <div className="intro-shade" />
    <div className="intro-topline"><span>AD <i>✳</i></span><span>Portfolio · 2026</span></div>
    <div className="intro-center">
      <p className="intro-kicker"><i /> Développeur full stack · Designer UI/UX</p>
      <h2 className="intro-title"><span><b>{firstName}</b></span><span><b>{lastName.join(' ')}</b></span></h2>
      <p className="intro-location">Dakar, Sénégal <i>—</i> Bienvenue dans mon univers</p>
    </div>
    <div className="intro-bottomline">
      <span>De l’idée à l’expérience numérique.</span>
      <button onClick={finish}>Passer l’intro <b>↗</b></button>
    </div>
    <div className="intro-progress" aria-hidden="true"><i style={{ transform: `scaleX(${progress / 100})` }} /></div>
  </div>;
}
