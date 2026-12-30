(() => {
  const root = document.getElementById('top-widgets');
  const canvas = document.getElementById('top-glass-bg');
  const player = document.getElementById('media-player');
  const weather = document.getElementById('weather-widget');
  if (!root || !canvas || !player || !weather) return;

  const TAU = Math.PI * 2;
  let instance = null;
  let paintFrame = 0;

  function drawGlow(ctx, rect, cx, cy, rx, ry, stops) {
    ctx.save();
    ctx.translate(cx - rect.left, cy - rect.top);
    ctx.scale(rx, ry);

    const gradient = ctx.createRadialGradient(0, 0, 0, 0, 0, 1);
    for (const [position, color] of stops) gradient.addColorStop(position, color);

    ctx.fillStyle = gradient;
    ctx.beginPath();
    ctx.arc(0, 0, 1, 0, TAU);
    ctx.fill();
    ctx.restore();
  }

  function paintBackdrop() {
    const rect = canvas.getBoundingClientRect();
    const width = Math.round(rect.width);
    const height = Math.round(rect.height);

    if (width < 2 || height < 2) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const pixelWidth = Math.round(width * dpr);
    const pixelHeight = Math.round(height * dpr);

    if (canvas.width !== pixelWidth || canvas.height !== pixelHeight) {
      canvas.width = pixelWidth;
      canvas.height = pixelHeight;
    }

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, width, height);

    const viewWidth = window.innerWidth;
    const viewHeight = window.innerHeight;

    ctx.fillStyle = '#04060b';
    ctx.fillRect(0, 0, width, height);

    drawGlow(ctx, rect,
      viewWidth * 0.5, viewHeight * 0.42, 1500, 1100,
      [[0, '#080b13'], [0.58, '#04060b'], [1, '#000000']]);
    drawGlow(ctx, rect,
      viewWidth * 0.12, viewHeight * 0.18, 1200, 800,
      [[0, 'rgba(48, 96, 190, 0.14)'], [0.62, 'rgba(48, 96, 190, 0)'], [1, 'rgba(48, 96, 190, 0)']]);
    drawGlow(ctx, rect,
      viewWidth * 0.84, viewHeight * 0.78, 1000, 800,
      [[0, 'rgba(104, 66, 190, 0.12)'], [0.64, 'rgba(104, 66, 190, 0)'], [1, 'rgba(104, 66, 190, 0)']]);

    const stars = document.querySelectorAll('#stars .star');
    const margin = 8;

    for (const star of stars) {
      const starRect = star.getBoundingClientRect();

      if (starRect.right < rect.left - margin ||
          starRect.left > rect.right + margin ||
          starRect.bottom < rect.top - margin ||
          starRect.top > rect.bottom + margin) {
        continue;
      }

      const x = starRect.left + starRect.width / 2 - rect.left;
      const y = starRect.top + starRect.height / 2 - rect.top;
      const radius = Math.max(0.45, starRect.width * 0.55);
      const opacity = parseFloat(getComputedStyle(star).opacity) || 0.8;
      const bright = star.classList.contains('star--bright');

      ctx.save();
      ctx.globalAlpha = Math.min(1, opacity * (bright ? 0.95 : 0.72));

      if (bright) {
        ctx.shadowColor = 'rgba(160, 200, 255, 0.55)';
        ctx.shadowBlur = 7;
      }

      ctx.fillStyle = '#ffffff';
      ctx.beginPath();
      ctx.arc(x, y, radius, 0, TAU);
      ctx.fill();
      ctx.restore();
    }
  }

  function refreshBackdrop() {
    cancelAnimationFrame(paintFrame);
    paintFrame = requestAnimationFrame(() => {
      paintBackdrop();
      if (instance) instance.markChanged(canvas);
    });
  }

  function setupConfig() {
    player.dataset.config = JSON.stringify({
      blurAmount: 0.14,
      refraction: 0.58,
      chromAberration: 0.035,
      edgeHighlight: 0.065,
      specular: 0.32,
      fresnel: 0.85,
      distortion: 0.015,
      cornerRadius: 24,
      zRadius: 42,
      opacity: 1,
      saturation: 0.08,
      tintStrength: 0.04,
      brightness: 0.02,
      shadowOpacity: 0.32,
      shadowSpread: 10,
      shadowOffsetY: 5
    });

    weather.dataset.config = JSON.stringify({
      blurAmount: 0.16,
      refraction: 0.55,
      chromAberration: 0.03,
      edgeHighlight: 0.06,
      specular: 0.3,
      fresnel: 0.82,
      distortion: 0.012,
      cornerRadius: 22,
      zRadius: 36,
      opacity: 1,
      saturation: 0.08,
      tintStrength: 0.04,
      brightness: 0.02,
      shadowOpacity: 0.3,
      shadowSpread: 8,
      shadowOffsetY: 4
    });
  }

  async function start() {
    const bundle = window.LiquidGlassBundle;
    if (!bundle || !bundle.LiquidGlass) return;

    if (getComputedStyle(root).position === 'static') {
      root.style.position = 'relative';
    }

    setupConfig();
    paintBackdrop();

    try {
      const liquid = await bundle.LiquidGlass.init({
        root,
        glassElements: [player, weather]
      });

      instance = liquid;
      player.classList.add('is-liquid-glass');
      weather.classList.add('is-liquid-glass');
      paintBackdrop();
      instance.markChanged(canvas);
    } catch {
      player.classList.remove('is-liquid-glass');
      weather.classList.remove('is-liquid-glass');
    }
  }

  if (document.readyState === 'complete') {
    void start();
  } else {
    window.addEventListener('load', () => void start(), { once: true });
  }

  const observer = new ResizeObserver(refreshBackdrop);
  observer.observe(root);
  window.addEventListener('resize', refreshBackdrop);
})();
