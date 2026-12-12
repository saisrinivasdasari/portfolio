import React, { useEffect, useRef, useState } from 'react';
import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from 'framer-motion';
import { ArrowDown, ArrowRight, Github, Linkedin, Mail, Plus } from 'lucide-react';
import { motionTokens, springs } from '../../lib/motion-tokens';

interface HeroV2Props {
  onViewProjects?: () => void;
  onContact?: () => void;
}

interface MagneticPillProps {
  children: React.ReactNode;
  disabled?: boolean;
  strength?: number;
}

const MagneticPill: React.FC<MagneticPillProps> = ({
  children,
  disabled = false,
  strength = 0.24,
}) => {
  const ref = useRef<HTMLDivElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, springs.snappy);
  const springY = useSpring(y, springs.snappy);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (disabled || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    x.set((e.clientX - (rect.left + rect.width / 2)) * strength);
    y.set((e.clientY - (rect.top + rect.height / 2)) * strength);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={disabled ? undefined : { x: springX, y: springY }}
      className="inline-block"
    >
      {children}
    </motion.div>
  );
};

/**
 * Lusion-inspired cipher/text-scramble reveal on mount (respects reduced-motion).
 */
const CIPHER_CHARS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789/#&';

const ScrambleText: React.FC<{ text: string; disabled?: boolean; delayMs?: number }> = ({
  text,
  disabled = false,
  delayMs = 260,
}) => {
  const [display, setDisplay] = useState(text);

  useEffect(() => {
    if (disabled) {
      setDisplay(text);
      return;
    }

    let frame = 0;
    const totalFrames = text.length * 2;
    let rafId = 0;

    const timer = window.setTimeout(() => {
      const tick = () => {
        frame += 1;
        const resolvedCount = Math.floor(frame / 2);
        const next = text
          .split('')
          .map((char, idx) => {
            if (char === ' ') return ' ';
            if (idx < resolvedCount) return char;
            return CIPHER_CHARS[Math.floor(Math.random() * CIPHER_CHARS.length)];
          })
          .join('');

        setDisplay(next);
        if (frame < totalFrames) {
          rafId = window.requestAnimationFrame(tick);
        } else {
          setDisplay(text);
        }
      };

      rafId = window.requestAnimationFrame(tick);
    }, delayMs);

    return () => {
      window.clearTimeout(timer);
      window.cancelAnimationFrame(rafId);
    };
  }, [text, disabled, delayMs]);

  return <>{display}</>;
};

interface AmbientParticle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  alpha: number;
  hue: 'blue' | 'amber' | 'slate';
}

export const HeroV2: React.FC<HeroV2Props> = ({ onViewProjects, onContact }) => {
  const sectionRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const headlineBoxRef = useRef<HTMLDivElement>(null);
  const portraitRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  const prefersReduced = useReducedMotion();
  const [isFinePointer, setIsFinePointer] = useState(false);
  const [stageHover, setStageHover] = useState(false);
  const [headlineHover, setHeadlineHover] = useState(false);
  const [portraitHover, setPortraitHover] = useState(false);

  // Stage-relative cursor coordinates (zero React re-renders)
  const cursorX = useMotionValue(-500);
  const cursorY = useMotionValue(-500);
  const smoothCursorX = useSpring(cursorX, springs.cursor);
  const smoothCursorY = useSpring(cursorY, springs.cursor);

  // Headline-relative coordinates for Minh Pham-inspired X-ray spotlight mask
  const maskX = useMotionValue(-300);
  const maskY = useMotionValue(-300);
  const smoothMaskX = useSpring(maskX, springs.cursor);
  const smoothMaskY = useSpring(maskY, springs.cursor);
  const maskRadius = useSpring(headlineHover ? 135 : 0, springs.snappy);
  const clipPath = useMotionTemplate`circle(${maskRadius}px at ${smoothMaskX}px ${smoothMaskY}px)`;

  // Multi-plane 3D portrait tilt + specular rim-light sheen
  const normX = useMotionValue(0);
  const normY = useMotionValue(0);
  const smoothNormX = useSpring(normX, springs.gentle);
  const smoothNormY = useSpring(normY, springs.gentle);
  const rotateY = useTransform(smoothNormX, [-0.5, 0.5], [-7, 7]);
  const rotateX = useTransform(smoothNormY, [-0.5, 0.5], [7, -7]);
  const imgShiftX = useTransform(smoothNormX, [-0.5, 0.5], [6, -6]);
  const imgShiftY = useTransform(smoothNormY, [-0.5, 0.5], [6, -6]);

  const sheenX = useMotionValue(50);
  const sheenY = useMotionValue(50);
  const smoothSheenX = useSpring(sheenX, springs.cursor);
  const smoothSheenY = useSpring(sheenY, springs.cursor);
  const portraitSheen = useMotionTemplate`radial-gradient(280px circle at ${smoothSheenX}% ${smoothSheenY}%, rgba(255,255,255,0.22), transparent 65%)`;

  // Scroll-linked stage depth + Lusion-style rotating + -> x crosshairs
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });
  const stageScale = useTransform(scrollYProgress, [0, 1], [1, prefersReduced ? 1 : 0.96]);
  const stageOpacity = useTransform(scrollYProgress, [0, 0.9], [1, prefersReduced ? 1 : 0.35]);
  const crosshairRotate = useTransform(scrollYProgress, [0, 0.7], [0, prefersReduced ? 0 : 45]);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const mq = window.matchMedia('(hover: hover) and (pointer: fine)');
    const sync = () => setIsFinePointer(mq.matches);
    sync();
    mq.addEventListener('change', sync);
    return () => mq.removeEventListener('change', sync);
  }, []);

  const enableInteractive = isFinePointer && !prefersReduced;

  // Lightweight 60fps canvas particle field with cursor repulsion inside dark stage
  useEffect(() => {
    const canvas = canvasRef.current;
    const stage = stageRef.current;
    if (!canvas || !stage) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let rafId = 0;
    let width = 0;
    let height = 0;
    let particles: AmbientParticle[] = [];

    const initParticles = () => {
      const count = width < 640 ? 20 : 42;
      particles = Array.from({ length: count }, (_, idx) => ({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.28,
        vy: (Math.random() - 0.5) * 0.28,
        radius: Math.random() * 1.6 + 0.8,
        alpha: Math.random() * 0.45 + 0.15,
        hue: idx % 7 === 0 ? 'amber' : idx % 3 === 0 ? 'blue' : 'slate',
      }));
    };

    const resize = () => {
      const rect = stage.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = rect.width;
      height = rect.height;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      initParticles();
    };

    resize();
    window.addEventListener('resize', resize);

    const drawFrame = () => {
      ctx.clearRect(0, 0, width, height);
      const pointerX = cursorX.get();
      const pointerY = cursorY.get();

      for (const p of particles) {
        if (!prefersReduced) {
          p.x += p.vx;
          p.y += p.vy;

          if (p.x < 0) p.x = width;
          if (p.x > width) p.x = 0;
          if (p.y < 0) p.y = height;
          if (p.y > height) p.y = 0;

          if (enableInteractive && pointerX > 0 && pointerY > 0) {
            const dx = p.x - pointerX;
            const dy = p.y - pointerY;
            const dist = Math.hypot(dx, dy);
            if (dist < 130 && dist > 0.1) {
              const force = ((130 - dist) / 130) * 0.55;
              p.x += (dx / dist) * force;
              p.y += (dy / dist) * force;
            }
          }
        }

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        if (p.hue === 'blue') {
          ctx.fillStyle = `rgba(51, 143, 255, ${p.alpha})`;
        } else if (p.hue === 'amber') {
          ctx.fillStyle = `rgba(245, 158, 11, ${p.alpha * 0.8})`;
        } else {
          ctx.fillStyle = `rgba(226, 232, 240, ${p.alpha * 0.45})`;
        }
        ctx.fill();
      }

      if (!prefersReduced) {
        rafId = window.requestAnimationFrame(drawFrame);
      }
    };

    drawFrame();

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
    };
  }, [cursorX, cursorY, enableInteractive, prefersReduced]);

  const handleStageMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!enableInteractive || !stageRef.current) return;
    const rect = stageRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    cursorX.set(x);
    cursorY.set(y);
    normX.set(x / rect.width - 0.5);
    normY.set(y / rect.height - 0.5);
    if (!stageHover) setStageHover(true);
  };

  const handleStageMouseLeave = () => {
    setStageHover(false);
    setHeadlineHover(false);
    setPortraitHover(false);
    normX.set(0);
    normY.set(0);
  };

  const handleHeadlineMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!enableInteractive || !headlineBoxRef.current) return;
    const rect = headlineBoxRef.current.getBoundingClientRect();
    maskX.set(e.clientX - rect.left);
    maskY.set(e.clientY - rect.top);
    if (!headlineHover) setHeadlineHover(true);
  };

  const handlePortraitMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!enableInteractive || !portraitRef.current) return;
    const rect = portraitRef.current.getBoundingClientRect();
    sheenX.set(((e.clientX - rect.left) / rect.width) * 100);
    sheenY.set(((e.clientY - rect.top) / rect.height) * 100);
    if (!portraitHover) setPortraitHover(true);
  };

  const handlePrimaryClick = () => {
    if (onViewProjects) {
      onViewProjects();
      return;
    }
    const target = document.getElementById('projects') || document.getElementById('preview-next');
    target?.scrollIntoView({ behavior: prefersReduced ? 'auto' : 'smooth' });
  };

  const handleSecondaryClick = () => {
    if (onContact) {
      onContact();
      return;
    }
    const target = document.getElementById('contact') || document.getElementById('preview-next');
    target?.scrollIntoView({ behavior: prefersReduced ? 'auto' : 'smooth' });
  };

  const baseLines = [
    { text: 'CRAFTING', accent: false, scramble: false },
    { text: 'PRODUCTION', accent: false, scramble: false },
    { text: 'WEB SYSTEMS', accent: true, scramble: true },
    { text: 'THAT SCALE.', accent: false, scramble: false },
  ];

  const xrayLines = ['NEXT.JS 15', 'RAZORPAY', 'DRIZZLE ORM', '15+ LIVE'];

  return (
    <section
      ref={sectionRef}
      id="home-v2"
      aria-label="Hero Introduction"
      className="relative min-h-screen flex flex-col justify-between bg-[#F0F1FA] dark:bg-[#07090E] pt-16 pb-4 md:pt-[70px] md:pb-5 transition-colors duration-200"
    >
      {/* Top Editorial Identity Strip — w-full fixes flex-col shrink so justify-between spans full container */}
      <div className="w-full container-custom mb-2.5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1.5 text-xs font-mono tracking-wider uppercase text-gray-600 dark:text-gray-400">
          <div className="flex items-center gap-2.5 flex-wrap">
            <span className="relative flex h-2 w-2" aria-hidden="true">
              {!prefersReduced && (
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
              )}
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
            </span>
            <span className="font-semibold text-gray-900 dark:text-gray-100">
              Dasari Sai Srinivas
            </span>
            <span className="text-gray-400 dark:text-gray-600" aria-hidden="true">
              /
            </span>
            <span>Full-Stack Developer</span>
          </div>

          <div className="flex items-center gap-2.5 text-[11px] text-gray-500 dark:text-gray-400">
            <span>Hyderabad, IN</span>
            <span aria-hidden="true">•</span>
            <span className="text-emerald-600 dark:text-emerald-400 font-semibold">
              Available for Roles
            </span>
          </div>
        </div>
      </div>

      {/* Framed Dark Interactive Stage (Lusion + Active Theory + Minh Pham synthesis) */}
      <motion.div
        style={{ scale: stageScale, opacity: stageOpacity }}
        className="w-full container-custom flex-grow flex flex-col"
      >
        <div
          ref={stageRef}
          onMouseMove={handleStageMouseMove}
          onMouseLeave={handleStageMouseLeave}
          className="relative flex-grow rounded-3xl bg-[#0D1017] text-white overflow-hidden border border-gray-800/80 shadow-2xl flex flex-col justify-between p-5 sm:p-8 lg:px-11 lg:py-7"
        >
          {/* Ambient 60fps particle canvas */}
          <canvas
            ref={canvasRef}
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 w-full h-full z-0"
          />

          {/* Volumetric edge light leaks */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-32 -left-24 h-80 w-80 rounded-full bg-primary-500/15 blur-3xl z-0"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-32 -right-24 h-80 w-80 rounded-full bg-amber-500/10 blur-3xl z-0"
          />

          {/* Desktop smooth trailing cursor spotlight + contextual badge */}
          {enableInteractive && (
            <>
              <motion.div
                aria-hidden="true"
                style={{
                  x: smoothCursorX,
                  y: smoothCursorY,
                  translateX: '-50%',
                  translateY: '-50%',
                }}
                animate={{ opacity: stageHover ? 1 : 0 }}
                transition={{ duration: motionTokens.duration.fast }}
                className="pointer-events-none absolute top-0 left-0 z-0 h-[380px] w-[380px] rounded-full bg-[radial-gradient(circle,rgba(0,112,243,0.16)_0%,rgba(0,112,243,0.03)_45%,transparent_72%)]"
              />
              <motion.div
                aria-hidden="true"
                style={{
                  x: smoothCursorX,
                  y: smoothCursorY,
                  translateX: '-50%',
                  translateY: '-50%',
                }}
                animate={{
                  opacity: stageHover ? 1 : 0,
                  scale: headlineHover ? 1.05 : stageHover ? 1 : 0.7,
                }}
                transition={{ duration: motionTokens.duration.fast }}
                className="pointer-events-none absolute top-0 left-0 z-30 flex items-center justify-center"
              >
                {headlineHover ? (
                  <span className="px-2.5 py-0.5 rounded-full bg-gray-950/90 border border-primary-400/60 text-[10px] font-mono tracking-widest uppercase text-primary-300 shadow-lg -translate-y-8">
                    X-Ray Stack
                  </span>
                ) : (
                  <span className="h-7 w-7 rounded-full border border-primary-400/60 block" />
                )}
              </motion.div>
            </>
          )}

          {/* Main Stage Grid */}
          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center my-auto py-1">
            {/* Left 7 Columns: Dual-Layer Spotlight Headline + Copy + Magnetic Pill CTAs */}
            <div className="lg:col-span-7 space-y-5">
              {enableInteractive && (
                <span className="hidden lg:inline-flex items-center gap-2 text-[11px] font-mono uppercase tracking-[0.2em] text-gray-400">
                  <span className="w-1.5 h-1.5 rounded-full bg-primary-400" aria-hidden="true" />
                  Move cursor over headline to inspect stack
                </span>
              )}

              {/* Dual-layer interactive headline */}
              <div
                ref={headlineBoxRef}
                onMouseMove={handleHeadlineMouseMove}
                onMouseEnter={() => enableInteractive && setHeadlineHover(true)}
                onMouseLeave={() => setHeadlineHover(false)}
                className="relative select-none"
              >
                <h1 className="text-4xl sm:text-5xl md:text-[3.5rem] xl:text-[4rem] font-extrabold tracking-[-0.03em] leading-[0.93]">
                  {baseLines.map((line, i) => (
                    <span key={line.text} className="block overflow-hidden py-0.5">
                      <motion.span
                        className={`block ${
                          line.accent
                            ? 'text-primary-400 italic font-black tracking-[-0.02em]'
                            : 'text-[#ECEEF4]'
                        }`}
                        initial={{
                          opacity: 0,
                          y: prefersReduced ? 0 : '105%',
                        }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{
                          duration: prefersReduced
                            ? motionTokens.duration.fast
                            : motionTokens.duration.slow,
                          delay: prefersReduced ? 0 : 0.06 + i * motionTokens.stagger.normal,
                          ease: motionTokens.easing.smooth,
                        }}
                      >
                        {line.scramble ? (
                          <ScrambleText text={line.text} disabled={!!prefersReduced} />
                        ) : (
                          line.text
                        )}
                      </motion.span>
                    </span>
                  ))}
                </h1>

                {/* Spotlight X-Ray Layer (pixel-aligned with base h1, desktop fine-pointer only) */}
                {enableInteractive && (
                  <motion.div
                    aria-hidden="true"
                    style={{ clipPath }}
                    className="pointer-events-none absolute inset-0 bg-primary-500 rounded-2xl flex flex-col justify-center"
                  >
                    <div className="text-4xl sm:text-5xl md:text-[3.5rem] xl:text-[4rem] font-extrabold tracking-[-0.03em] leading-[0.93] text-gray-950 px-2">
                      {xrayLines.map((xLine) => (
                        <span key={xLine} className="block py-0.5">
                          {xLine}
                        </span>
                      ))}
                    </div>
                  </motion.div>
                )}
              </div>

              {/* Concise Editorial Bio */}
              <motion.p
                initial={{ opacity: 0, y: prefersReduced ? 0 : motionTokens.distance.md }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: motionTokens.duration.normal,
                  delay: prefersReduced ? 0 : 0.34,
                  ease: motionTokens.easing.smooth,
                }}
                className="text-sm sm:text-base text-gray-300/90 max-w-xl leading-relaxed"
                style={{ textWrap: 'pretty' }}
              >
                Full-Stack Developer building end-to-end React & Next.js platforms—combining
                booking workflows, Razorpay verification, Firebase OTP, and Drizzle/MongoDB
                architectures.
              </motion.p>

              {/* Magnetic Lusion-Style Dot-to-Arrow Pill CTAs + Socials */}
              <motion.div
                initial={{ opacity: 0, y: prefersReduced ? 0 : motionTokens.distance.md }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: motionTokens.duration.normal,
                  delay: prefersReduced ? 0 : 0.44,
                  ease: motionTokens.easing.smooth,
                }}
                className="flex flex-wrap items-center gap-3.5 pt-1"
              >
                <MagneticPill disabled={!enableInteractive}>
                  <motion.button
                    type="button"
                    onClick={handlePrimaryClick}
                    whileTap={prefersReduced ? undefined : { scale: motionTokens.scale.press }}
                    transition={springs.snappy}
                    className="group inline-flex items-center gap-3 min-h-[46px] px-6 py-2.5 rounded-full bg-white text-gray-950 hover:bg-primary-500 hover:text-white font-semibold text-xs sm:text-sm tracking-wider uppercase transition-[background-color,color] duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-400 focus-visible:ring-offset-2 focus-visible:ring-offset-[#0D1017]"
                  >
                    <span className="inline-flex items-center justify-center w-0 overflow-hidden opacity-0 group-hover:w-4 group-hover:opacity-100 transition-[width,opacity] duration-200">
                      <ArrowRight size={15} aria-hidden="true" />
                    </span>
                    <span>View Projects</span>
                    <span
                      aria-hidden="true"
                      className="w-2 h-2 rounded-full bg-primary-500 group-hover:w-0 group-hover:opacity-0 transition-[width,opacity] duration-200"
                    />
                  </motion.button>
                </MagneticPill>

                <MagneticPill disabled={!enableInteractive}>
                  <motion.button
                    type="button"
                    onClick={handleSecondaryClick}
                    whileTap={prefersReduced ? undefined : { scale: motionTokens.scale.press }}
                    transition={springs.snappy}
                    className="inline-flex items-center gap-2 min-h-[46px] px-6 py-2.5 rounded-full border border-gray-700 hover:border-gray-400 text-gray-100 hover:bg-white/5 font-semibold text-xs sm:text-sm tracking-wider uppercase transition-[border-color,background-color] duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-400 focus-visible:ring-offset-2 focus-visible:ring-offset-[#0D1017]"
                  >
                    <Mail size={15} aria-hidden="true" />
                    <span>Contact Me</span>
                  </motion.button>
                </MagneticPill>

                {/* Social Links (44x44px hit targets) */}
                <div className="flex items-center gap-2 sm:pl-2">
                  <a
                    href="https://github.com/saisrinivasdasari"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Visit Sai Srinivas on GitHub"
                    className="inline-flex items-center justify-center w-11 h-11 rounded-full border border-gray-800 bg-gray-900/70 text-gray-300 hover:text-white hover:border-gray-500 hover:-translate-y-0.5 transition-[color,border-color,transform] duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-400"
                  >
                    <Github size={18} aria-hidden="true" />
                  </a>
                  <a
                    href="https://www.linkedin.com/in/saisrinivas-dasari/"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Visit Sai Srinivas on LinkedIn"
                    className="inline-flex items-center justify-center w-11 h-11 rounded-full border border-gray-800 bg-gray-900/70 text-gray-300 hover:text-primary-400 hover:border-primary-500/60 hover:-translate-y-0.5 transition-[color,border-color,transform] duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-400"
                  >
                    <Linkedin size={18} aria-hidden="true" />
                  </a>
                </div>
              </motion.div>
            </div>

            {/* Right 5 Columns: Multi-plane 3D Perspective Portrait with Rim-Light Sheen */}
            <div className="lg:col-span-5 flex justify-center lg:justify-end">
              <motion.div
                ref={portraitRef}
                onMouseMove={handlePortraitMouseMove}
                onMouseEnter={() => enableInteractive && setPortraitHover(true)}
                onMouseLeave={() => setPortraitHover(false)}
                initial={{ opacity: 0, y: prefersReduced ? 0 : motionTokens.distance.lg }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: motionTokens.duration.slow,
                  delay: prefersReduced ? 0 : 0.2,
                  ease: motionTokens.easing.smooth,
                }}
                style={
                  enableInteractive
                    ? {
                        rotateX,
                        rotateY,
                        transformPerspective: 900,
                      }
                    : undefined
                }
                className="w-full max-w-[280px] sm:max-w-[310px]"
              >
                {/* Concentric frame (outer rounded-3xl = inner rounded-2xl + p-2) */}
                <div className="relative rounded-3xl p-2 bg-white/[0.04] border border-white/10 shadow-2xl">
                  <div className="relative aspect-[4/4.6] rounded-2xl overflow-hidden bg-gray-900">
                    <motion.img
                      src="/assets/IMG_2348.png"
                      alt="Dasari Sai Srinivas, Full-Stack Developer"
                      style={enableInteractive ? { x: imgShiftX, y: imgShiftY, scale: 1.05 } : undefined}
                      className="w-full h-full object-cover outline outline-1 -outline-offset-1 outline-white/10"
                    />

                    {/* Cursor-linked specular rim-light sheen */}
                    {enableInteractive && (
                      <motion.div
                        aria-hidden="true"
                        style={{ background: portraitSheen }}
                        animate={{ opacity: portraitHover ? 1 : 0 }}
                        transition={{ duration: motionTokens.duration.fast }}
                        className="pointer-events-none absolute inset-0"
                      />
                    )}

                    <div
                      aria-hidden="true"
                      className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-gray-950/90 via-gray-950/35 to-transparent"
                    />
                    <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between gap-2 text-[11px] font-mono">
                      <span className="px-2.5 py-1 rounded-full bg-gray-950/80 border border-white/15 text-primary-300 whitespace-nowrap">
                        Ananya Hi Solutions
                      </span>
                      <span className="text-gray-200 tabular-nums whitespace-nowrap">
                        15+ Sites • 3 Apps
                      </span>
                    </div>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>

          {/* Bottom Architectural Rotating + Crosshair Baseline (Lusion-inspired) */}
          <div className="relative z-10 pt-3.5 border-t border-white/10 flex items-center justify-between text-gray-500">
            <motion.span style={{ rotate: crosshairRotate }} className="inline-flex">
              <Plus size={14} aria-hidden="true" className="text-gray-500" />
            </motion.span>
            <motion.span
              style={{ rotate: crosshairRotate }}
              className="hidden sm:inline-flex"
            >
              <Plus size={14} aria-hidden="true" className="text-gray-500" />
            </motion.span>

            <button
              type="button"
              onClick={handlePrimaryClick}
              aria-label="Scroll to explore projects"
              className="group inline-flex items-center gap-2 px-3 py-1 rounded-full text-[11px] font-mono uppercase tracking-[0.2em] text-gray-300 hover:text-primary-400 transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-400"
            >
              <span>Scroll to Explore</span>
              <motion.span
                animate={prefersReduced ? undefined : { y: [0, 3, 0] }}
                transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
              >
                <ArrowDown size={13} aria-hidden="true" />
              </motion.span>
            </button>

            <motion.span
              style={{ rotate: crosshairRotate }}
              className="hidden sm:inline-flex"
            >
              <Plus size={14} aria-hidden="true" className="text-gray-500" />
            </motion.span>
            <motion.span style={{ rotate: crosshairRotate }} className="inline-flex">
              <Plus size={14} aria-hidden="true" className="text-gray-500" />
            </motion.span>
          </div>
        </div>
      </motion.div>
    </section>
  );
};
