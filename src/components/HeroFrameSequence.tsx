import React, { useEffect, useRef } from 'react';
import type { MotionValue } from 'framer-motion';

const FRAME_COUNT = 64;

const getFrameUrl = (idx: number) =>
  `${import.meta.env.BASE_URL}images/hero-frames/frame_${String(idx).padStart(2, '0')}.webp`;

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
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let cancelled = false;
    let rafId: number | null = null;
    const images: (HTMLImageElement | null)[] = new Array(FRAME_COUNT).fill(null);

    let width = 0;
    let height = 0;
    let drawRect = { dx: 0, dy: 0, dw: 0, dh: 0 };
    const maskCanvas = document.createElement('canvas');

    let targetFrame = progress.get() * (FRAME_COUNT - 1);
    let smoothFrame = targetFrame;
    let lastDrawnFloat = -1;

    const unsubscribe = progress.on('change', (v) => {
      const clamped = Math.max(0, Math.min(1, v));
      targetFrame = clamped * (FRAME_COUNT - 1);
    });

    const buildLayoutAndMask = (force = false) => {
      const rect = container.getBoundingClientRect();
      const nextW = Math.max(1, Math.floor(rect.width));
      const nextH = Math.max(1, Math.floor(rect.height));

      // Ignore mobile URL-bar height-only resizes while scrolling
      if (!force && width > 0 && Math.abs(nextW - width) < 2 && Math.abs(nextH - height) < 130) {
        return;
      }

      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = nextW;
      height = nextH;

      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.imageSmoothingEnabled = true;
      ctx.imageSmoothingQuality = 'high';

      const aspect = 640 / 830;
      const isMobile = width < 640;
      let dh = isMobile ? Math.min(height * 0.52, 460) : Math.min(height * 0.62, 620);
      let dw = dh * aspect;
      if (dw > width * 0.92) {
        dw = width * 0.92;
        dh = dw / aspect;
      }
      const dx = (width - dw) / 2;
      const topClearance = isMobile ? height * 0.23 : height * 0.25;
      const dy = Math.max(topClearance, (height - dh) / 2 + height * 0.055);
      drawRect = { dx, dy, dw, dh };

      // Build transparent alpha mask so portrait edges dissolve into transparent
      // revealing the heading behind your sides while keeping face & suit solid.
      maskCanvas.width = Math.floor(width * dpr);
      maskCanvas.height = Math.floor(height * dpr);
      const mctx = maskCanvas.getContext('2d');
      if (mctx) {
        mctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        mctx.clearRect(0, 0, width, height);

        mctx.fillStyle = '#000000';
        mctx.fillRect(dx, dy, dw, dh);

        mctx.globalCompositeOperation = 'destination-out';

        // Stronger side feathering so the wide "Hi, i'm prajwal" letters stay legible on both flanks
        const fadeX = Math.min(dw * 0.34, 155);
        const leftGrad = mctx.createLinearGradient(dx, 0, dx + fadeX, 0);
        leftGrad.addColorStop(0, 'rgba(0,0,0,1)');
        leftGrad.addColorStop(0.55, 'rgba(0,0,0,0.55)');
        leftGrad.addColorStop(1, 'rgba(0,0,0,0)');
        mctx.fillStyle = leftGrad;
        mctx.fillRect(dx - 2, dy - 2, fadeX + 4, dh + 4);

        const rightGrad = mctx.createLinearGradient(dx + dw - fadeX, 0, dx + dw, 0);
        rightGrad.addColorStop(0, 'rgba(0,0,0,0)');
        rightGrad.addColorStop(0.45, 'rgba(0,0,0,0.55)');
        rightGrad.addColorStop(1, 'rgba(0,0,0,1)');
        mctx.fillStyle = rightGrad;
        mctx.fillRect(dx + dw - fadeX - 2, dy - 2, fadeX + 4, dh + 4);

        // Gentle top fade above crown of hair so heading isn't blocked by empty top studio wall
        const topFade = dh * 0.14;
        const topGrad = mctx.createLinearGradient(0, dy, 0, dy + topFade);
        topGrad.addColorStop(0, 'rgba(0,0,0,1)');
        topGrad.addColorStop(0.55, 'rgba(0,0,0,0.55)');
        topGrad.addColorStop(1, 'rgba(0,0,0,0)');
        mctx.fillStyle = topGrad;
        mctx.fillRect(dx - 2, dy - 2, dw + 4, topFade + 4);

        // Smooth bottom fade into #0C0C0C above bottom dock
        const botStart = dy + dh * 0.72;
        const botGrad = mctx.createLinearGradient(0, botStart, 0, dy + dh);
        botGrad.addColorStop(0, 'rgba(0,0,0,0)');
        botGrad.addColorStop(0.5, 'rgba(0,0,0,0.55)');
        botGrad.addColorStop(1, 'rgba(0,0,0,1)');
        mctx.fillStyle = botGrad;
        mctx.fillRect(dx - 2, botStart, dw + 4, dy + dh - botStart + 4);

        mctx.globalCompositeOperation = 'source-over';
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

      ctx.globalCompositeOperation = 'source-over';
      ctx.globalAlpha = 1;
      ctx.clearRect(0, 0, width, height);

      if (imgA) {
        ctx.globalAlpha = 1;
        ctx.drawImage(imgA, dx, dy, dw, dh);
      }
      if (imgB && idxB !== idxA && frac > 0.02) {
        ctx.globalAlpha = frac;
        ctx.drawImage(imgB, dx, dy, dw, dh);
      }

      ctx.globalAlpha = 1;
      ctx.globalCompositeOperation = 'destination-in';
      ctx.drawImage(maskCanvas, 0, 0, width, height);
      ctx.globalCompositeOperation = 'source-over';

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

    const handleResize = () => buildLayoutAndMask(false);

    buildLayoutAndMask(true);

    loadFrame(0).then(() => {
      for (let i = 1; i < FRAME_COUNT; i += 1) {
        void loadFrame(i);
      }
    });

    window.addEventListener('resize', handleResize, { passive: true });
    rafId = window.requestAnimationFrame(tick);

    return () => {
      cancelled = true;
      unsubscribe();
      if (rafId !== null) window.cancelAnimationFrame(rafId);
      window.removeEventListener('resize', handleResize);
    };
  }, [progress]);

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="absolute inset-0 z-30 pointer-events-none select-none overflow-hidden bg-transparent"
    >
      <canvas
        ref={canvasRef}
        className="relative z-10 block w-full h-full opacity-100"
      />
    </div>
  );
};
