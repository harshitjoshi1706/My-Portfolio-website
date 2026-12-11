'use client';

import { useEffect, useRef, useState, type ReactNode } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react';

export const editorialEase = [0.22, 1, 0.36, 1] as const;

export function Parallax({ children, className = '', distance = 24 }: { children: ReactNode; className?: string; distance?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  const y = useTransform(scrollYProgress, [0, 1], [-distance, distance]);
  return <motion.div ref={ref} className={`parallax ${className}`} style={{ y }}>{children}</motion.div>;
}

export function DrawLine({ className = '' }: { className?: string }) {
  const reduced = useReducedMotion();
  return <motion.svg className={`draw-line ${className}`} viewBox="0 0 1000 2" preserveAspectRatio="none" aria-hidden="true" initial={false} whileInView={reduced ? undefined : 'drawn'} viewport={{ once: true }}><motion.path d="M0 1H1000" stroke="currentColor" strokeWidth="1" fill="none" variants={{ drawn: { strokeDashoffset: [1000, 0] } }} strokeDasharray="1000" transition={{ duration: 1.2, ease: editorialEase }}/></motion.svg>;
}

export function MorphArrow({ className = '' }: { className?: string }) {
  return <svg className={`morph-arrow ${className}`} width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true"><path className="arrow-shaft" d="M4 12H20"/><path className="arrow-head" d="m13 5 7 7-7 7"/></svg>;
}

export function CopyEmail({ email }: { email: string }) {
  const [status, setStatus] = useState('Copy email');
  const timeout = useRef<ReturnType<typeof setTimeout> | null>(null);
  useEffect(() => () => { if (timeout.current) clearTimeout(timeout.current); }, []);
  async function copy() {
    try { await navigator.clipboard.writeText(email); setStatus('Email copied'); }
    catch { setStatus('Copy unavailable — use email link'); }
    if (timeout.current) clearTimeout(timeout.current);
    timeout.current = setTimeout(() => setStatus('Copy email'), 3000);
  }
  return <button className="copy-email" onClick={copy}><span aria-live="polite">{status}</span><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" aria-hidden="true"><path d="M8 8h12v12H8zM4 16V4h12"/></svg></button>;
}

// A tapered, velocity-sensitive ribbon. It sleeps when still or in a hidden tab.
export function LiquidTrail() {
  const canvas = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const media = matchMedia('(pointer:fine) and (hover:hover) and (prefers-reduced-motion:no-preference)');
    let cleanup = () => {};
    function configure() {
      cleanup();
      if (!media.matches || !canvas.current) return;
      const el = canvas.current;
      const ctx = el.getContext('2d');
      if (!ctx) return;
      let frame = 0;
      let last = 0;
      let target = { x: 0, y: 0 };
      let points: { x: number; y: number }[] = [];
      function resize() { const dpr = Math.min(devicePixelRatio || 1, 1.5); el.width = innerWidth * dpr; el.height = innerHeight * dpr; ctx!.setTransform(dpr, 0, 0, dpr, 0, 0); }
      function stop() { cancelAnimationFrame(frame); frame = 0; points = []; ctx!.clearRect(0, 0, innerWidth, innerHeight); }
      function draw(now: number) {
        ctx!.clearRect(0, 0, innerWidth, innerHeight);
        const fade = Math.max(0, 1 - (now - last) / 650);
        for (let i = 0; i < points.length; i++) {
          const next = i === 0 ? target : points[i - 1];
          points[i].x += (next.x - points[i].x) * 0.32;
          points[i].y += (next.y - points[i].y) * 0.32;
        }
        for (let i = points.length - 1; i > 0; i--) {
          const speed = Math.hypot(points[i].x - points[i - 1].x, points[i].y - points[i - 1].y);
          ctx!.beginPath(); ctx!.moveTo(points[i].x, points[i].y); ctx!.lineTo(points[i - 1].x, points[i - 1].y);
          ctx!.lineWidth = Math.min(13, speed * 0.5) * (1 - i / points.length) * fade;
          ctx!.strokeStyle = `rgba(23,72,232,${0.2 * fade})`; ctx!.lineCap = 'round'; ctx!.stroke();
        }
        if (fade > 0 && !document.hidden) frame = requestAnimationFrame(draw); else stop();
      }
      function move(e: PointerEvent) {
        if (e.pointerType !== 'mouse' || document.hidden) return;
        target = { x: e.clientX, y: e.clientY }; last = performance.now();
        if (!points.length) points = Array.from({ length: 18 }, () => ({ ...target }));
        if (!frame) frame = requestAnimationFrame(draw);
      }
      function visibility() { if (document.hidden) stop(); }
      resize(); window.addEventListener('resize', resize); window.addEventListener('pointermove', move, { passive: true }); document.addEventListener('visibilitychange', visibility); document.addEventListener('pointerleave', stop);
      cleanup = () => { stop(); window.removeEventListener('resize', resize); window.removeEventListener('pointermove', move); document.removeEventListener('visibilitychange', visibility); document.removeEventListener('pointerleave', stop); };
    }
    configure(); media.addEventListener('change', configure);
    return () => { cleanup(); media.removeEventListener('change', configure); };
  }, []);
  return <canvas ref={canvas} className="liquid-trail" aria-hidden="true"/>;
}
