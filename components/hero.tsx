'use client';
import Image from 'next/image';
import { useRef } from 'react';
import { motion, useReducedMotion, useScroll, useSpring, useTransform, useMotionValue } from 'motion/react';
import { profile } from '@/data/profile';
import { MorphArrow } from './editorial-motion';

export function Hero() {
  const ref = useRef<HTMLElement>(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });
  const textY = useTransform(scrollYProgress, [0, 1], [0, 95]);
  const portraitY = useTransform(scrollYProgress, [0, 1], [0, 35]);
  const pointer = useMotionValue(0);
  const x = useSpring(pointer, { stiffness: 80, damping: 24 });
  return <section ref={ref} className="editorial-hero" aria-labelledby="hero-title" onPointerMove={e => { if (!reduced && e.pointerType === 'mouse' && matchMedia('(min-width: 900px)').matches) pointer.set((e.clientX / innerWidth - 0.5) * 14); }} onPointerLeave={() => pointer.set(0)}>
    <div className="hero-edition"><span>SOFTWARE ENGINEERING / PORTFOLIO</span><span>DELHI, IN · 28.61° N, 77.20° E</span></div>
    <motion.div className="hero-name-layer" style={{ y: reduced ? 0 : textY }}><h1 id="hero-title"><span className="name-reveal">HARSHIT JOSHI</span><span className="sr-only"> — Software engineer</span></h1></motion.div>
    <motion.div className="portrait-depth" style={{ y: reduced ? 0 : portraitY, x: reduced ? 0 : x }}><div className="portrait-reveal"><Image src="/images/hero-portrait.png" alt="Harshit Joshi wearing glasses and a navy suit" width={1254} height={1254} sizes="(max-width: 600px) 100vw, (max-width: 1100px) 65vw, 720px" preload className="hero-portrait"/></div></motion.div>
    <div className="hero-role"><span className="small-index">01 / INTRODUCTION</span><h2>Software Engineer</h2><p>Full-stack · Backend · AI</p><p className="hero-location">Based in Delhi, India.</p></div>
    <div className="hero-availability">{profile.available && <p><span className="tiny-dot"/>Open to opportunities</p>}<a href="#projects" className="scroll-link"><span>SCROLL TO EXPLORE</span><MorphArrow/></a></div>
    <div className="hero-baseline"><span>APPLICATIONS, SYSTEMS & EXPERIMENTS</span><span>A SELECTED BODY OF WORK ↓</span></div>
  </section>;
}
