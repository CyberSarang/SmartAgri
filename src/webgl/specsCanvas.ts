// Interactive 3D Rotating Optical Cuvette, Matte-Black Chamber & 405 nm Beam Wireframe
export function initSpecsCanvas(canvas: HTMLCanvasElement | null): () => void {
  if (!canvas) return () => {};
  const ctx = canvas.getContext('2d');
  if (!ctx) return () => {};

  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  let angle = 0.45;
  const targetSpeed = 0.007;
  let hoverBoost = 0;
  let pulsePhase = 0;
  let rafId = 0;

  const resize = () => {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const w = Math.floor(canvas.clientWidth * dpr);
    const h = Math.floor(canvas.clientHeight * dpr);
    if (canvas.width !== w || canvas.height !== h) {
      canvas.width = w;
      canvas.height = h;
    }
  };

  const onEnter = () => {
    hoverBoost = 0.014;
  };
  const onLeave = () => {
    hoverBoost = 0;
  };

  const parent = canvas.parentElement;
  parent?.addEventListener('pointerenter', onEnter);
  parent?.addEventListener('pointerleave', onLeave);
  window.addEventListener('resize', resize, { passive: true });
  resize();

  const project = (
    x: number,
    y: number,
    z: number,
    cx: number,
    cy: number,
    scale: number,
    rotY: number
  ) => {
    const cosY = Math.cos(rotY);
    const sinY = Math.sin(rotY);
    const rx = x * cosY - z * sinY;
    const rz = x * sinY + z * cosY;
    const tilt = 0.34;
    const cosT = Math.cos(tilt);
    const sinT = Math.sin(tilt);
    const ry = y * cosT - rz * sinT;
    const fz = y * sinT + rz * cosT;
    const persp = 3.2 / (3.2 + fz * 0.45);
    return {
      px: cx + rx * scale * persp,
      py: cy - ry * scale * persp,
    };
  };

  const drawBox = (
    halfW: number,
    yMin: number,
    yMax: number,
    halfD: number,
    cx: number,
    cy: number,
    scale: number,
    rotY: number,
    stroke: string,
    lineWidth: number
  ) => {
    const corners = [
      [-halfW, yMin, -halfD],
      [halfW, yMin, -halfD],
      [halfW, yMin, halfD],
      [-halfW, yMin, halfD],
      [-halfW, yMax, -halfD],
      [halfW, yMax, -halfD],
      [halfW, yMax, halfD],
      [-halfW, yMax, halfD],
    ].map(([x, y, z]) => project(x, y, z, cx, cy, scale, rotY));

    const edges = [
      [0, 1], [1, 2], [2, 3], [3, 0],
      [4, 5], [5, 6], [6, 7], [7, 4],
      [0, 4], [1, 5], [2, 6], [3, 7],
    ];

    ctx.beginPath();
    ctx.strokeStyle = stroke;
    ctx.lineWidth = lineWidth;
    for (const [a, b] of edges) {
      ctx.moveTo(corners[a].px, corners[a].py);
      ctx.lineTo(corners[b].px, corners[b].py);
    }
    ctx.stroke();
  };

  const draw = () => {
    resize();
    const w = canvas.width;
    const h = canvas.height;
    ctx.clearRect(0, 0, w, h);

    const isDark = document.documentElement.getAttribute('data-theme') !== 'light';
    const strokeMain = isDark
      ? 'rgba(239, 243, 241, 0.28)'
      : 'rgba(17, 22, 20, 0.24)';
    const strokeAccent = isDark
      ? 'rgba(124, 108, 246, 0.92)'
      : 'rgba(91, 75, 219, 0.85)';
    const strokeAmber = isDark
      ? 'rgba(217, 154, 56, 0.72)'
      : 'rgba(168, 102, 24, 0.68)';

    const cx = w * 0.66;
    const cy = h * 0.44;
    const scale = Math.min(w, h) * 0.42;

    if (!prefersReduced) {
      angle += targetSpeed + hoverBoost;
      pulsePhase += 0.05;
    }

    const baseLw = Math.max(1.2, w / 420);

    // Outer optical chamber wireframe
    drawBox(0.92, -0.58, 0.52, 0.62, cx, cy, scale, angle, strokeMain, baseLw);

    // Inner flat-sided glass cuvette
    drawBox(0.28, -0.52, 0.72, 0.28, cx, cy, scale, angle, strokeAccent, baseLw * 1.15);

    // Liquid meniscus level inside cuvette
    drawBox(0.26, -0.5, 0.22, 0.26, cx, cy, scale, angle, strokeAmber, baseLw);

    // Optical beam axis: 405 nm LED (left) -> Cuvette -> 5 mm LDR (right)
    const ledPt = project(-1.18, -0.05, 0, cx, cy, scale, angle);
    const entryPt = project(-0.28, -0.05, 0, cx, cy, scale, angle);
    const exitPt = project(0.28, -0.05, 0, cx, cy, scale, angle);
    const ldrPt = project(1.18, -0.05, 0, cx, cy, scale, angle);

    // Incident full-strength 405 nm beam
    ctx.beginPath();
    ctx.strokeStyle = strokeAccent;
    ctx.lineWidth = baseLw * 2.1;
    ctx.moveTo(ledPt.px, ledPt.py);
    ctx.lineTo(entryPt.px, entryPt.py);
    ctx.stroke();

    // Attenuated transmitted beam
    ctx.save();
    ctx.setLineDash([baseLw * 4, baseLw * 3]);
    ctx.beginPath();
    ctx.strokeStyle = strokeAmber;
    ctx.lineWidth = baseLw * 1.6;
    ctx.moveTo(exitPt.px, exitPt.py);
    ctx.lineTo(ldrPt.px, ldrPt.py);
    ctx.stroke();
    ctx.restore();

    // Animated photon packet along optical axis
    const t = (Math.sin(pulsePhase) * 0.5 + 0.5);
    const photonX = -1.1 + t * 2.2;
    const pPt = project(photonX, -0.05, 0, cx, cy, scale, angle);
    ctx.beginPath();
    ctx.fillStyle = photonX < 0 ? strokeAccent : strokeAmber;
    ctx.arc(pPt.px, pPt.py, baseLw * 2.8, 0, Math.PI * 2);
    ctx.fill();

    // LED & LDR aperture rings
    for (const endX of [-1.18, 1.18]) {
      const endPt = project(endX, -0.05, 0, cx, cy, scale, angle);
      ctx.beginPath();
      ctx.strokeStyle = endX < 0 ? strokeAccent : strokeMain;
      ctx.lineWidth = baseLw * 1.5;
      ctx.arc(endPt.px, endPt.py, baseLw * 5.2, 0, Math.PI * 2);
      ctx.stroke();
    }

    if (!prefersReduced) {
      rafId = requestAnimationFrame(draw);
    }
  };

  rafId = requestAnimationFrame(draw);

  return () => {
    cancelAnimationFrame(rafId);
    parent?.removeEventListener('pointerenter', onEnter);
    parent?.removeEventListener('pointerleave', onLeave);
    window.removeEventListener('resize', resize);
  };
}
