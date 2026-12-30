import { useEffect, useRef, useState } from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';

export function ScrollProgressBar() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  });

  return (
    <motion.div
      style={{ scaleX, transformOrigin: '0% 50%' }}
      className="fixed top-0 left-0 right-0 z-[70] h-[2px] bg-gradient-to-r from-[#FF3B30] via-[#FF6B35] to-[#FF3B30] shadow-[0_0_12px_rgba(255,59,48,0.85)] pointer-events-none"
      aria-hidden="true"
    />
  );
}

export function ParticleCanvas() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animId = 0;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const count = Math.min(48, Math.floor((width * height) / 28000));
    const particles = Array.from({ length: count }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      r: Math.random() * 1.6 + 0.5,
      vx: (Math.random() - 0.5) * 0.22,
      vy: (Math.random() - 0.5) * 0.22 - 0.06,
      alpha: Math.random() * 0.4 + 0.1,
      tint: Math.random() > 0.6 ? '#FF3B30' : Math.random() > 0.5 ? '#FF6B35' : '#F5F5F5',
    }));

    const onResize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };

    window.addEventListener('resize', onResize, { passive: true });

    const draw = () => {
      ctx.clearRect(0, 0, width, height);
      for (const p of particles) {
        p.x += p.vx;
        p.y += p.vy;
        if (p.x < -10) p.x = width + 10;
        if (p.x > width + 10) p.x = -10;
        if (p.y < -10) p.y = height + 10;
        if (p.y > height + 10) p.y = -10;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.globalAlpha = p.alpha;
        ctx.fillStyle = p.tint;
        ctx.fill();
      }
      ctx.globalAlpha = 1;
      animId = window.requestAnimationFrame(draw);
    };

    draw();
    return () => {
      window.cancelAnimationFrame(animId);
      window.removeEventListener('resize', onResize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 z-0 pointer-events-none opacity-65 no-print"
      aria-hidden="true"
    />
  );
}

export function MouseSpotlightAndCursor() {
  const [enabled, setEnabled] = useState(false);
  const [hovering, setHovering] = useState(false);
  const [pressed, setPressed] = useState(false);
  const glowRef = useRef<HTMLDivElement | null>(null);
  const ringRef = useRef<HTMLDivElement | null>(null);
  const dotRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const fine = window.matchMedia('(pointer: fine)').matches;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!fine || reduced) return;

    setEnabled(true);
    document.body.classList.add('custom-cursor-active');

    let mouseX = window.innerWidth / 2;
    let mouseY = window.innerHeight / 2;
    let ringX = mouseX;
    let ringY = mouseY;
    let rafId = 0;

    const onMove = (e: MouseEvent) => {
      mouseX = e.clientX;
      mouseY = e.clientY;

      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${mouseX}px, ${mouseY}px, 0) translate(-50%, -50%)`;
      }
      if (glowRef.current) {
        glowRef.current.style.background = `radial-gradient(520px circle at ${mouseX}px ${mouseY}px, rgba(255, 59, 48, 0.095), rgba(255, 107, 53, 0.035) 40%, transparent 72%)`;
      }

      const target = e.target as HTMLElement | null;
      const isInteractive = Boolean(
        target?.closest('a, button, input, textarea, [data-cursor="interactive"]')
      );
      setHovering(isInteractive);
    };

    const onDown = () => setPressed(true);
    const onUp = () => setPressed(false);

    const loop = () => {
      ringX += (mouseX - ringX) * 0.16;
      ringY += (mouseY - ringY) * 0.16;
      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(${ringX}px, ${ringY}px, 0) translate(-50%, -50%)`;
      }
      rafId = window.requestAnimationFrame(loop);
    };

    window.addEventListener('mousemove', onMove, { passive: true });
    window.addEventListener('mousedown', onDown);
    window.addEventListener('mouseup', onUp);
    loop();

    return () => {
      document.body.classList.remove('custom-cursor-active');
      window.removeEventListener('mousemove', onMove);
      window.removeEventListener('mousedown', onDown);
      window.removeEventListener('mouseup', onUp);
      window.cancelAnimationFrame(rafId);
    };
  }, []);

  if (!enabled) return null;

  return (
    <div className="no-print" aria-hidden="true">
      {/* Mouse-following crimson atmospheric spotlight */}
      <div
        ref={glowRef}
        className="fixed inset-0 z-[1] pointer-events-none transition-opacity duration-300"
      />
      {/* Trailing magnetic ring */}
      <div
        ref={ringRef}
        className={`fixed top-0 left-0 z-[100] pointer-events-none rounded-full border transition-[width,height,border-color,background-color] duration-200 ease-out ${
          hovering
            ? 'h-12 w-12 border-[#FF3B30] bg-[#FF3B30]/10 backdrop-blur-[1px]'
            : 'h-7 w-7 border-[#FF6B35]/60 bg-transparent'
        } ${pressed ? 'scale-90' : 'scale-100'}`}
      />
      {/* Crisp inner dot */}
      <div
        ref={dotRef}
        className={`fixed top-0 left-0 z-[101] pointer-events-none rounded-full transition-[width,height,background-color] duration-150 ${
          hovering ? 'h-1.5 w-1.5 bg-[#FF6B35]' : 'h-2 w-2 bg-[#FF3B30]'
        } shadow-[0_0_10px_rgba(255,59,48,0.9)]`}
      />
    </div>
  );
}
