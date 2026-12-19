import React, { useEffect, useRef } from 'react';
import type { MotionValue } from 'framer-motion';

const FRAME_COUNT = 64;

const getFrameUrl = (idx: number) =>
  `/images/hero-frames/frame_${String(idx).padStart(2, '0')}.webp`;

interface HeroFrameSequenceProps {
  progress: MotionValue<number>;
}

export const HeroFrameSequence: React.FC<HeroFrameSequenceProps> = ({
  progress,
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    const canvas = canvasRef.current;
    if (!container || !canvas) return;
    const ctx = canvas.getContext('2d', { alpha: false });
    if (!ctx) return;

    let cancelled = false;
    let rafId: number | null = null;
    const images: (HTMLImageElement | null)[] = new Array(FRAME_COUNT).fill(null);

    let width = 0;
    let height = 0;
    let drawRect = { dx: 0, dy: 0, dw: 0, dh: 0 };
    const vignetteCanvas = document.createElement('canvas');

    let targetFrame = progress.get() * (FRAME_COUNT - 1);
    let smoothFrame = targetFrame;
    let lastDrawnFloat = -1;

    const unsubscribe = progress.on('change', (v) => {
      const clamped = Math.max(0, Math.min(1, v));
      targetFrame = clamped * (FRAME_COUNT - 1);
    });

    const buildLayoutAndVignette = () => {
      const rect = container.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = Math.max(1, Math.floor(rect.width));
      height = Math.max(1, Math.floor(rect.height));

      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.imageSmoothingEnabled = true;
      ctx.imageSmoothingQuality = 'high';

      // Keep portrait crisply scaled (avoid over-stretching beyond native detail)
      // and vertically centered right inside the prime visible band between
      // the top heading (~19vh) and bottom dock (~83vh).
      const aspect = 540 / 960;
      const dh = Math.min(height * 0.78, 720);
      let dw = dh * aspect;
      if (width < dw * 1.02) {
        dw = width * 0.96;
      }
      const finalDh = dw / aspect;
      const dx = (width - dw) / 2;
      // Nudge down slightly so eyes, glasses & hands sit squarely in open view
      const dy = (height - finalDh) / 2 + height * 0.045;
      drawRect = { dx, dy, dw, dh: finalDh };

      // Pre-render smooth studio radial/linear feather into #0C0C0C
      vignetteCanvas.width = Math.floor(width * dpr);
      vignetteCanvas.height = Math.floor(height * dpr);
      const vctx = vignetteCanvas.getContext('2d');
      if (vctx) {
        vctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        vctx.clearRect(0, 0, width, height);

        const fadeX = Math.min(dw * 0.42, 190);
        const leftGrad = vctx.createLinearGradient(dx, 0, dx + fadeX, 0);
        leftGrad.addColorStop(0, '#0C0C0C');
        leftGrad.addColorStop(0.45, 'rgba(12, 12, 12, 0.55)');
        leftGrad.addColorStop(1, 'rgba(12, 12, 12, 0)');
        vctx.fillStyle = leftGrad;
        vctx.fillRect(0, 0, dx + fadeX + 2, height);

        const rightGrad = vctx.createLinearGradient(dx + dw - fadeX, 0, dx + dw, 0);
        rightGrad.addColorStop(0, 'rgba(12, 12, 12, 0)');
        rightGrad.addColorStop(0.55, 'rgba(12, 12, 12, 0.55)');
        rightGrad.addColorStop(1, '#0C0C0C');
        vctx.fillStyle = rightGrad;
        vctx.fillRect(dx + dw - fadeX - 2, 0, width - (dx + dw - fadeX) + 2, height);

        const topGrad = vctx.createLinearGradient(0, dy, 0, dy + finalDh * 0.24);
        topGrad.addColorStop(0, '#0C0C0C');
        topGrad.addColorStop(0.5, 'rgba(12, 12, 12, 0.45)');
        topGrad.addColorStop(1, 'rgba(12, 12, 12, 0)');
        vctx.fillStyle = topGrad;
        vctx.fillRect(0, 0, width, dy + finalDh * 0.24 + 2);

        const botStart = dy + finalDh * 0.62;
        const botGrad = vctx.createLinearGradient(0, botStart, 0, dy + finalDh);
        botGrad.addColorStop(0, 'rgba(12, 12, 12, 0)');
        botGrad.addColorStop(0.55, 'rgba(12, 12, 12, 0.52)');
        botGrad.addColorStop(1, '#0C0C0C');
        vctx.fillStyle = botGrad;
        vctx.fillRect(0, botStart, width, height - botStart + 2);
      }

      lastDrawnFloat = -1;
    };

    const drawBlendedFrame = (f: number) => {
      const idxA = Math.max(0, Math.min(FRAME_COUNT - 1, Math.floor(f)));
      const idxB = Math.max(0, Math.min(FRAME_COUNT - 1, Math.ceil(f)));
      const frac = f - idxA;

      const imgA = images[idxA];
      const imgB = images[idxB];
      if (!imgA && !imgB) return;

      const { dx, dy, dw, dh } = drawRect;

      ctx.globalAlpha = 1;
      ctx.fillStyle = '#0C0C0C';
      ctx.fillRect(0, 0, width, height);

      if (imgA) {
        ctx.globalAlpha = 1;
        ctx.drawImage(imgA, dx, dy, dw, dh);
      }
      if (imgB && idxB !== idxA && frac > 0.02) {
        ctx.globalAlpha = frac;
        ctx.drawImage(imgB, dx, dy, dw, dh);
      }

      ctx.globalAlpha = 1;
      ctx.drawImage(vignetteCanvas, 0, 0, width, height);
      lastDrawnFloat = f;
    };

    const loadFrame = async (i: number) => {
      const img = new Image();
      img.src = getFrameUrl(i);
      try {
        await img.decode();
      } catch {
        // Ignore decode fallback
      }
      if (cancelled || !img.naturalWidth) return;
      images[i] = img;
      if (i === 0 && lastDrawnFloat === -1) {
        drawBlendedFrame(0);
      }
    };

    const tick = () => {
      if (cancelled) return;

      const diff = targetFrame - smoothFrame;
      if (Math.abs(diff) > 0.015) {
        smoothFrame += diff * 0.22;
      } else {
        smoothFrame = targetFrame;
      }

      const quantized = Math.round(smoothFrame * 20) / 20;
      if (quantized !== lastDrawnFloat) {
        drawBlendedFrame(quantized);
      }

      rafId = window.requestAnimationFrame(tick);
    };

    buildLayoutAndVignette();

    loadFrame(0).then(() => {
      for (let i = 1; i < FRAME_COUNT; i += 1) {
        void loadFrame(i);
      }
    });

    window.addEventListener('resize', buildLayoutAndVignette, { passive: true });
    rafId = window.requestAnimationFrame(tick);

    return () => {
      cancelled = true;
      unsubscribe();
      if (rafId !== null) window.cancelAnimationFrame(rafId);
      window.removeEventListener('resize', buildLayoutAndVignette);
    };
  }, [progress]);

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="absolute inset-0 z-0 pointer-events-none select-none overflow-hidden bg-[#0C0C0C]"
    >
      {/* Subtle studio backlight halo behind portrait */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 34% 44% at 50% 52%, rgba(187, 204, 215, 0.12) 0%, rgba(118, 33, 176, 0.08) 45%, transparent 78%)',
        }}
      />
      <canvas
        ref={canvasRef}
        className="relative z-10 block w-full h-full opacity-[0.82] contrast-[1.08] brightness-[1.03]"
      />
      {/* Softer enveloping vignette melting portrait deeply into #0C0C0C */}
      <div
        className="absolute inset-0 z-20"
        style={{
          background:
            'radial-gradient(ellipse 46% 54% at 50% 52%, transparent 20%, rgba(12, 12, 12, 0.56) 62%, #0C0C0C 92%)',
        }}
      />
    </div>
  );
};
