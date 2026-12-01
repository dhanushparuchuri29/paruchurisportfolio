import React, { useCallback, useEffect, useRef, useState } from 'react';
import {
  motion,
  animate,
  useMotionValue,
  useTransform,
  useReducedMotion,
  MotionValue,
  PanInfo,
} from 'motion/react';
import { Sparkles, ChevronLeft, ChevronRight, Star, Quote } from 'lucide-react';
import { TESTIMONIALS_DATA } from '../data/testimonials';
import { Testimonial } from '../types/portfolio';
import { soundManager } from '../utils/audio';

const COUNT = TESTIMONIALS_DATA.length;
// Offset at which a card is fully hidden behind the active card.
const BACK = Math.min(2, COUNT / 2);

const mod = (v: number, m: number) => ((v % m) + m) % m;
/** Signed circular distance of a card from the carousel position, in [-COUNT/2, COUNT/2). */
const wrapOffset = (v: number) => mod(v + COUNT / 2, COUNT) - COUNT / 2;
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;

interface Pose {
  x: number; // % of card width
  z: number; // px
  rotateY: number; // deg
  scale: number;
  opacity: number;
  blur: number; // px
  brightness: number;
}

const CENTER: Pose = { x: 0, z: 0, rotateY: 0, scale: 1, opacity: 1, blur: 0, brightness: 1.08 };
const SIDE_DESKTOP: Pose = { x: 84, z: -260, rotateY: 38, scale: 0.84, opacity: 0.55, blur: 2, brightness: 0.75 };
const SIDE_MOBILE: Pose = { x: 96, z: -220, rotateY: 32, scale: 0.86, opacity: 0.35, blur: 2, brightness: 0.7 };
const BACK_POSE: Pose = { x: 0, z: -620, rotateY: 150, scale: 0.7, opacity: 0, blur: 6, brightness: 0.5 };

/** Continuous pose for a card at signed offset `o` (0 = facing the viewer in the centre). */
function poseFor(o: number, mobile: boolean): Pose {
  const side = mobile ? SIDE_MOBILE : SIDE_DESKTOP;
  const sign = o < 0 ? -1 : 1;
  const a = Math.abs(o);
  const [from, to, t] = a <= 1 ? [CENTER, side, a] : [side, BACK_POSE, Math.min((a - 1) / (BACK - 1 || 1), 1)];
  return {
    x: sign * lerp(from.x, to.x, t),
    z: lerp(from.z, to.z, t),
    // Right-hand cards swing their outer edge away (positive rotateY) so they face the centre; mirrored on the left.
    rotateY: sign * lerp(from.rotateY, to.rotateY, t),
    scale: lerp(from.scale, to.scale, t),
    opacity: lerp(from.opacity, to.opacity, t),
    blur: lerp(from.blur, to.blur, t),
    brightness: lerp(from.brightness, to.brightness, t),
  };
}

function useIsMobile() {
  const query = '(max-width: 639px)';
  const [mobile, setMobile] = useState(() => typeof window !== 'undefined' && window.matchMedia(query).matches);
  useEffect(() => {
    const mql = window.matchMedia(query);
    const onChange = () => setMobile(mql.matches);
    onChange();
    mql.addEventListener('change', onChange);
    return () => mql.removeEventListener('change', onChange);
  }, []);
  return mobile;
}

interface CardProps {
  testimonial: Testimonial;
  index: number;
  progress: MotionValue<number>;
  mobile: boolean;
  slot: number; // integer offset from the active card
  onSelect: () => void;
}

const TestimonialCard: React.FC<CardProps> = ({ testimonial, index, progress, mobile, slot, onSelect }) => {
  const pose = (p: number) => poseFor(wrapOffset(index - p), mobile);
  const x = useTransform(progress, (p) => `${pose(p).x}%`);
  const z = useTransform(progress, (p) => pose(p).z);
  const rotateY = useTransform(progress, (p) => pose(p).rotateY);
  const scale = useTransform(progress, (p) => pose(p).scale);
  const opacity = useTransform(progress, (p) => pose(p).opacity);
  const filter = useTransform(progress, (p) => {
    const { blur, brightness } = pose(p);
    return `blur(${blur.toFixed(2)}px) brightness(${brightness.toFixed(3)})`;
  });
  const zIndex = useTransform(progress, (p) => Math.round(100 - Math.abs(wrapOffset(index - p)) * 10));

  const isActive = slot === 0;
  const isSide = Math.abs(slot) === 1;

  return (
    <motion.article
      style={{ x, z, rotateY, scale, opacity, filter, zIndex }}
      onClick={isSide ? onSelect : undefined}
      aria-hidden={!isActive}
      aria-roledescription="slide"
      aria-label={`Testimonial ${index + 1} of ${COUNT}`}
      className={`[grid-area:1/1] relative w-[min(86vw,600px)] h-full rounded-[28px] will-change-transform ${
        isActive ? 'pointer-events-auto' : isSide ? 'pointer-events-auto cursor-pointer' : 'pointer-events-none'
      }`}
    >
      {/* Glow halo behind the active card */}
      <div
        className={`absolute -inset-px rounded-[29px] transition-opacity duration-700 pointer-events-none ${
          isActive ? 'opacity-100' : 'opacity-0'
        }`}
        style={{
          background: 'linear-gradient(140deg, rgba(181,140,255,0.55), rgba(90,140,255,0.15) 40%, rgba(255,255,255,0.04) 60%, rgba(120,160,255,0.45))',
          boxShadow: '0 30px 80px -20px rgba(140,100,255,0.45), 0 0 60px -10px rgba(90,140,255,0.25)',
        }}
      />

      {/* Glass panel */}
      <div
        className={`relative h-full flex flex-col rounded-[28px] overflow-hidden border backdrop-blur-xl p-7 sm:p-10 transition-colors duration-700 ${
          isActive ? 'border-transparent bg-[#0E0F16]/90' : 'border-white/10 bg-[#0E0F16]/80'
        }`}
      >
        {/* Top sheen + glass reflection */}
        <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/40 to-transparent pointer-events-none" />
        <div className="absolute -top-1/2 -left-1/4 w-[150%] h-full bg-gradient-to-br from-white/[0.07] via-transparent to-transparent rotate-[-8deg] pointer-events-none" />
        <div className="absolute -bottom-24 -right-16 w-64 h-64 rounded-full bg-[#B58CFF]/15 blur-3xl pointer-events-none" />

        <div className="relative flex items-center justify-between mb-6">
          <div className="flex items-center gap-1.5" aria-label={`${testimonial.rating} out of 5 stars`}>
            {[...Array(testimonial.rating)].map((_, i) => (
              <Star key={i} className="w-4 h-4 fill-[#B58CFF] text-[#B58CFF]" />
            ))}
          </div>
          <Quote className="w-9 h-9 text-[#B58CFF]/30" />
        </div>

        <blockquote className="relative flex-1 text-[15px] sm:text-lg md:text-xl font-light text-[#F5F5F5] font-display italic leading-relaxed mb-8 whitespace-pre-line">
          "{testimonial.quote}"
        </blockquote>

        <div className="relative flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-6 border-t border-white/10">
          <div className="min-w-0">
            <h4 className="text-lg font-bold text-[#F5F5F5] font-heading">{testimonial.clientName}</h4>
            <p className="text-xs sm:text-sm text-[#A5A5A5] font-body">
              {testimonial.clientRole} {testimonial.companyOrChannel ? `· ${testimonial.companyOrChannel}` : ''}
            </p>
          </div>
          <div className="px-3 py-1 rounded-full bg-white/5 border border-white/10 text-[11px] font-mono text-[#B58CFF] self-start sm:self-auto">
            {testimonial.projectType}
          </div>
        </div>
      </div>
    </motion.article>
  );
};

export const Testimonials: React.FC = () => {
  const reduceMotion = useReducedMotion();
  const mobile = useIsMobile();
  const progress = useMotionValue(0);
  const [target, setTarget] = useState(0);
  const targetRef = useRef(0);
  const stageRef = useRef<HTMLDivElement>(null);
  const dragStart = useRef(0);
  const dragged = useRef(false);

  const activeIndex = mod(target, COUNT);

  const goTo = useCallback(
    (t: number, velocity = 0) => {
      targetRef.current = t;
      setTarget(t);
      if (reduceMotion) {
        progress.set(t);
        return;
      }
      animate(progress, t, { type: 'spring', stiffness: 110, damping: 19, mass: 1, velocity });
    },
    [progress, reduceMotion]
  );

  const step = useCallback(
    (dir: 1 | -1) => {
      soundManager.playClick();
      goTo(Math.round(targetRef.current) + dir);
    },
    [goTo]
  );

  const goToIndex = (idx: number) => {
    const delta = wrapOffset(idx - mod(targetRef.current, COUNT));
    if (delta === 0) return;
    soundManager.playClick();
    goTo(targetRef.current + delta);
  };

  // Width used to convert drag pixels into carousel steps.
  const cardWidth = () => {
    const w = stageRef.current?.querySelector('article')?.getBoundingClientRect().width;
    return Math.max(w ?? 400, 200) * (mobile ? 0.9 : 0.7);
  };

  const onPanStart = () => {
    dragged.current = true;
    progress.stop();
    dragStart.current = progress.get();
  };

  const onPan = (_: PointerEvent, info: PanInfo) => {
    progress.set(dragStart.current - info.offset.x / cardWidth());
  };

  const onPanEnd = (_: PointerEvent, info: PanInfo) => {
    const w = cardWidth();
    const current = progress.get();
    const v = -info.velocity.x / w; // steps per second
    let dest = Math.round(current + v * 0.15);
    // Never skip more than one card per gesture.
    dest = Math.max(Math.round(dragStart.current) - 1, Math.min(Math.round(dragStart.current) + 1, dest));
    if (dest !== Math.round(dragStart.current)) soundManager.playClick();
    goTo(dest, v);
    setTimeout(() => (dragged.current = false), 0);
  };

  const onKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowRight') {
      e.preventDefault();
      step(1);
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      step(-1);
    }
  };

  return (
    <section
      id="testimonials"
      className="relative py-32 px-6 sm:px-8 lg:px-12 bg-[#08090B] border-t border-white/5 overflow-hidden"
    >
      {/* Violet + blue stage lighting */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/3 w-[720px] h-[380px] bg-[#B58CFF]/12 blur-[150px] pointer-events-none rounded-full" />
      <div className="absolute top-1/3 left-[15%] w-[380px] h-[380px] bg-[#4F7BFF]/10 blur-[140px] pointer-events-none rounded-full" />
      <div className="absolute bottom-10 right-[12%] w-[360px] h-[300px] bg-[#7B5CFF]/10 blur-[140px] pointer-events-none rounded-full" />

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Section Header */}
        <div className="max-w-5xl mx-auto flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-16">
          <div>
            <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-[0.25em] text-[#B58CFF] mb-3">
              <Sparkles className="w-3.5 h-3.5" />
              <span>CLIENT EXPERIENCES</span>
            </div>
            <h2 className="text-4xl sm:text-6xl md:text-7xl font-black font-heading tracking-tighter uppercase text-[#F5F5F5]">
              WORDS FROM CLIENTS.
            </h2>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={() => step(-1)}
              className="p-3 rounded-full border border-white/10 hover:border-[#B58CFF] bg-white/[0.02] hover:bg-white/10 text-[#F5F5F5] transition-all hover:shadow-[0_0_20px_rgba(181,140,255,0.35)]"
              aria-label="Previous testimonial"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              onClick={() => step(1)}
              className="p-3 rounded-full border border-white/10 hover:border-[#B58CFF] bg-white/[0.02] hover:bg-white/10 text-[#F5F5F5] transition-all hover:shadow-[0_0_20px_rgba(181,140,255,0.35)]"
              aria-label="Next testimonial"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* 3D Stage */}
        <motion.div
          ref={stageRef}
          role="region"
          aria-roledescription="carousel"
          aria-label="Client testimonials"
          tabIndex={0}
          onKeyDown={onKeyDown}
          onPanStart={onPanStart}
          onPan={onPan}
          onPanEnd={onPanEnd}
          onClickCapture={(e) => {
            if (dragged.current) {
              e.stopPropagation();
              e.preventDefault();
            }
          }}
          data-cursor="drag"
          className="relative select-none outline-none focus-visible:ring-2 focus-visible:ring-[#B58CFF]/40 rounded-3xl cursor-grab active:cursor-grabbing"
          style={{ perspective: mobile ? 1100 : 1600, touchAction: 'pan-y' }}
        >
          <div className="grid justify-items-center items-stretch py-4 pointer-events-none" style={{ transformStyle: 'preserve-3d' }}>
            {TESTIMONIALS_DATA.map((t, i) => (
              <TestimonialCard
                key={t.id}
                testimonial={t}
                index={i}
                progress={progress}
                mobile={mobile}
                slot={wrapOffset(i - target)}
                onSelect={() => {
                  if (!dragged.current) goToIndex(i);
                }}
              />
            ))}
          </div>

          {/* Floor reflection glow */}
          <div className="absolute left-1/2 -translate-x-1/2 -bottom-6 w-[70%] h-16 bg-[radial-gradient(ellipse_at_center,rgba(181,140,255,0.28),rgba(79,123,255,0.08)_45%,transparent_70%)] blur-xl pointer-events-none" />
        </motion.div>

        <p className="sr-only" aria-live="polite">
          Showing testimonial {activeIndex + 1} of {COUNT}: {TESTIMONIALS_DATA[activeIndex].clientName}
        </p>

        {/* Pagination */}
        <div className="flex items-center justify-center gap-2 mt-12">
          {TESTIMONIALS_DATA.map((t, idx) => {
            const isActive = idx === activeIndex;
            return (
              <button
                key={t.id}
                onClick={() => goToIndex(idx)}
                className="relative h-1.5 rounded-full p-0 transition-[width] duration-500 ease-out"
                style={{ width: isActive ? 32 : 8 }}
                aria-label={`Go to testimonial ${idx + 1}`}
                aria-current={isActive}
              >
                <span className="absolute inset-0 rounded-full bg-white/20 hover:bg-white/40" />
                {isActive && (
                  <motion.span
                    layoutId="testimonial-dot"
                    className="absolute inset-0 rounded-full bg-[#B58CFF] shadow-[0_0_12px_rgba(181,140,255,0.8)]"
                    transition={reduceMotion ? { duration: 0 } : { type: 'spring', stiffness: 300, damping: 30 }}
                  />
                )}
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
};
