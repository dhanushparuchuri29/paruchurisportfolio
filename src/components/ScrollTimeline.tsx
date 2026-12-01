import React, { useEffect, useRef, useState } from 'react';

/** Page sections shown as clips on the timeline, in page order. */
const CLIPS = [
  { id: 'home', label: 'INTRO', color: '#8C52FF' },
  { id: 'showreel', label: 'REEL', color: '#B58CFF' },
  { id: 'work', label: 'WORK', color: '#6F8BFF' },
  { id: 'about', label: 'ABOUT', color: '#4FB8A8' },
  { id: 'services', label: 'SERVICES', color: '#8C52FF' },
  { id: 'software', label: 'TOOLS', color: '#B58CFF' },
  { id: 'grading', label: 'COLOR', color: '#6F8BFF' },
  { id: 'process', label: 'PROCESS', color: '#4FB8A8' },
  { id: 'testimonials', label: 'CLIENTS', color: '#8C52FF' },
  { id: 'contact', label: 'CONTACT', color: '#B58CFF' },
];

const FPS = 24;
/** The whole page reads as a 2-minute "edit". */
const RUNTIME_SECONDS = 120;

const timecode = (progress: number) => {
  const totalFrames = Math.round(progress * RUNTIME_SECONDS * FPS);
  const ff = totalFrames % FPS;
  const totalSec = Math.floor(totalFrames / FPS);
  const ss = totalSec % 60;
  const mm = Math.floor(totalSec / 60);
  const p = (n: number) => String(n).padStart(2, '0');
  return `00:${p(mm)}:${p(ss)}:${p(ff)}`;
};

interface Clip {
  id: string;
  label: string;
  color: string;
  start: number; // 0..1 of the page
  size: number; // 0..1 of the page
}

/**
 * Desktop-only editing timeline docked at the bottom of the screen. Sections are clips,
 * a playhead tracks the scroll position with a running timecode, and clicking a clip jumps there.
 */
export const ScrollTimeline: React.FC = () => {
  const [clips, setClips] = useState<Clip[]>([]);
  const [progress, setProgress] = useState(0);
  const [visible, setVisible] = useState(false);
  const raf = useRef(0);

  useEffect(() => {
    const measure = () => {
      const total = document.documentElement.scrollHeight;
      const found = CLIPS.map((c) => {
        const el = document.getElementById(c.id);
        return el ? { ...c, top: el.getBoundingClientRect().top + window.scrollY } : null;
      }).filter(Boolean) as (Clip & { top: number })[];
      setClips(
        found.map((c, i) => {
          const end = i < found.length - 1 ? found[i + 1].top : total;
          return { ...c, start: c.top / total, size: (end - c.top) / total };
        })
      );
    };

    const onScroll = () => {
      cancelAnimationFrame(raf.current);
      raf.current = requestAnimationFrame(() => {
        const max = document.documentElement.scrollHeight - window.innerHeight;
        const p = max > 0 ? window.scrollY / max : 0;
        setProgress(p);
        // Appear once the hero has scrolled away, hide again at the very bottom (footer).
        setVisible(window.scrollY > window.innerHeight * 0.6 && p < 0.985);
      });
    };

    measure();
    onScroll();
    const ro = new ResizeObserver(() => {
      measure();
      onScroll();
    });
    ro.observe(document.body);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      ro.disconnect();
      window.removeEventListener('scroll', onScroll);
      cancelAnimationFrame(raf.current);
    };
  }, []);

  const jump = (id: string) => {
    const el = document.getElementById(id);
    if (!el) return;
    const top = el.getBoundingClientRect().top + window.scrollY - 80;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    window.scrollTo({ top, behavior: reduce ? 'auto' : 'smooth' });
  };

  // Map scroll progress (0..1 of scrollable range) onto the clip track (0..1 of page height).
  const playhead = (() => {
    if (typeof document === 'undefined') return progress;
    const total = document.documentElement.scrollHeight;
    const viewportShare = window.innerHeight / total;
    return progress * (1 - viewportShare) + viewportShare * 0.35;
  })();

  const activeId = [...clips].reverse().find((c) => playhead >= c.start)?.id;

  return (
    <nav
      aria-label="Page timeline"
      className={`hidden lg:flex fixed bottom-5 left-1/2 -translate-x-1/2 z-40 items-center gap-3 pl-3 pr-4 py-2 rounded-2xl bg-[#0A0B10]/80 backdrop-blur-xl border border-white/10 shadow-[0_10px_40px_rgba(0,0,0,0.6)] transition-all duration-500 ${
        visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6 pointer-events-none'
      }`}
    >
      {/* Timecode */}
      <div className="flex items-center gap-2 pr-3 border-r border-white/10">
        <span className="w-1.5 h-1.5 rounded-full bg-red-500 animate-pulse" />
        <span className="font-mono text-[11px] tabular-nums text-[#F5F5F5] tracking-wider">{timecode(progress)}</span>
      </div>

      {/* Track */}
      <div className="relative w-[520px] xl:w-[600px] h-7">
        <div className="absolute inset-0 flex gap-[2px]">
          {clips.map((c) => {
            const isActive = c.id === activeId;
            return (
              <button
                key={c.id}
                type="button"
                onClick={() => jump(c.id)}
                title={c.label}
                aria-label={`Jump to ${c.label.toLowerCase()}`}
                aria-current={isActive ? 'location' : undefined}
                className="relative h-full rounded-[4px] overflow-hidden text-left transition-opacity duration-300"
                style={{
                  flexGrow: c.size,
                  flexBasis: 0,
                  background: `linear-gradient(180deg, ${c.color}${isActive ? 'CC' : '55'}, ${c.color}${isActive ? '88' : '22'})`,
                  boxShadow: isActive ? `inset 0 0 0 1px ${c.color}, 0 0 12px ${c.color}66` : `inset 0 0 0 1px ${c.color}33`,
                }}
              >
                <span
                  className={`absolute left-1.5 top-1/2 -translate-y-1/2 font-mono text-[9px] tracking-wider whitespace-nowrap ${
                    isActive ? 'text-white' : 'text-white/55'
                  }`}
                >
                  {c.label}
                </span>
              </button>
            );
          })}
        </div>

        {/* Playhead */}
        <div
          className="absolute -top-1.5 -bottom-1.5 w-0.5 bg-white shadow-[0_0_8px_rgba(255,255,255,0.8)] pointer-events-none"
          style={{ left: `${Math.min(Math.max(playhead, 0), 1) * 100}%` }}
        >
          <span className="absolute -top-1 left-1/2 -translate-x-1/2 w-2 h-2 rotate-45 bg-white" />
        </div>
      </div>
    </nav>
  );
};
