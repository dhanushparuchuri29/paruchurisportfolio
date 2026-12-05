import React, { useEffect, useMemo, useRef, useState } from 'react';
import { cdn } from '../utils/cdn';
import { Scissors } from 'lucide-react';
import { EditBreakdownData } from '../types/portfolio';
import { soundManager } from '../utils/audio';

interface Props {
  data: EditBreakdownData;
  videoRef: React.RefObject<HTMLVideoElement | null>;
}

const fmt = (t: number) => {
  const s = Math.max(0, t);
  const m = Math.floor(s / 60);
  const sec = Math.floor(s % 60);
  const f = Math.floor((s % 1) * 30);
  return `${String(m).padStart(2, '0')}:${String(sec).padStart(2, '0')}:${String(f).padStart(2, '0')}`;
};

/**
 * Shot-by-shot cut map of an edit. Each block is one shot, sized by its length and showing its
 * frame. A playhead follows the video, and clicking a shot jumps the video to it.
 */
export const EditBreakdown: React.FC<Props> = ({ data, videoRef }) => {
  const { duration, shotStarts, spriteUrl } = data;
  const [time, setTime] = useState(0);
  const [hovered, setHovered] = useState<number | null>(null);
  const trackRef = useRef<HTMLDivElement>(null);

  const shots = useMemo(
    () =>
      shotStarts.map((start, i) => {
        const end = i < shotStarts.length - 1 ? shotStarts[i + 1] : duration;
        return { start, end, length: end - start };
      }),
    [shotStarts, duration]
  );

  const cuts = shots.length - 1;
  const avgShot = duration / shots.length;

  // Follow the video smoothly while it plays.
  useEffect(() => {
    let raf = 0;
    const tick = () => {
      const v = videoRef.current;
      if (v) setTime(v.currentTime);
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [videoRef]);

  const activeShot = shots.findIndex((s) => time >= s.start && time < s.end);

  const seek = (t: number) => {
    const v = videoRef.current;
    if (!v) return;
    soundManager.playClick();
    v.currentTime = t + 0.05;
    v.play().catch(() => {});
  };

  const spritePos = (i: number) => `${shots.length > 1 ? (i / (shots.length - 1)) * 100 : 0}% 50%`;
  const spriteSize = `${shots.length * 100}% 100%`;

  return (
    <div className="mb-8 p-5 sm:p-6 rounded-2xl bg-white/[0.02] border border-white/10">
      <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
        <h4 className="text-xs font-mono uppercase tracking-wider text-[#A5A5A5] flex items-center gap-2">
          <Scissors className="w-4 h-4 text-[#B58CFF]" />
          <span>Edit Breakdown</span>
        </h4>
        <div className="flex flex-wrap items-center gap-2 text-[11px] font-mono">
          <span className="px-2.5 py-1 rounded bg-[#B58CFF]/10 text-[#B58CFF] border border-[#B58CFF]/20">{cuts} cuts</span>
          <span className="px-2.5 py-1 rounded bg-white/5 text-[#F5F5F5] border border-white/10">{shots.length} shots</span>
          <span className="px-2.5 py-1 rounded bg-white/5 text-[#F5F5F5] border border-white/10">
            avg shot {avgShot.toFixed(1)}s
          </span>
        </div>
      </div>

      {/* Shot track */}
      <div ref={trackRef} className="relative">
        <div className="flex h-14 sm:h-16 rounded-lg overflow-hidden ring-1 ring-white/10">
          {shots.map((s, i) => {
            const isActive = i === activeShot;
            return (
              <button
                key={i}
                type="button"
                onClick={() => seek(s.start)}
                onMouseEnter={() => setHovered(i)}
                onMouseLeave={() => setHovered((h) => (h === i ? null : h))}
                onFocus={() => setHovered(i)}
                onBlur={() => setHovered((h) => (h === i ? null : h))}
                aria-label={`Shot ${i + 1}, starts at ${fmt(s.start)}`}
                className={`relative h-full border-r border-black/70 last:border-r-0 transition-[filter,opacity] duration-200 ${
                  isActive ? 'opacity-100 brightness-110' : 'opacity-60 hover:opacity-100'
                }`}
                style={{
                  flexGrow: s.length,
                  flexBasis: 0,
                  backgroundImage: `url(${cdn(spriteUrl)})`,
                  backgroundSize: spriteSize,
                  backgroundPosition: spritePos(i),
                }}
              >
                {isActive && <span className="absolute inset-0 ring-2 ring-inset ring-[#B58CFF]" />}
              </button>
            );
          })}
        </div>

        {/* Playhead */}
        <div
          className="absolute -top-1.5 -bottom-1.5 w-0.5 bg-white shadow-[0_0_8px_rgba(181,140,255,0.9)] pointer-events-none"
          style={{ left: `${Math.min(time / duration, 1) * 100}%` }}
        >
          <span className="absolute -top-1 left-1/2 -translate-x-1/2 w-2.5 h-2.5 rotate-45 bg-white" />
        </div>

        {/* Hover peek: full vertical frame of the shot */}
        {hovered !== null && (
          <div
            className="hidden sm:block absolute bottom-full mb-3 -translate-x-1/2 pointer-events-none z-10"
            style={{
              left: `${Math.min(Math.max(((shots[hovered].start + shots[hovered].length / 2) / duration) * 100, 6), 94)}%`,
            }}
          >
            <div className="p-1.5 rounded-xl bg-[#0E1015] border border-white/15 shadow-2xl">
              <div
                className="w-[72px] h-32 rounded-lg"
                style={{ backgroundImage: `url(${cdn(spriteUrl)})`, backgroundSize: spriteSize, backgroundPosition: spritePos(hovered) }}
              />
              <div className="mt-1 text-center text-[10px] font-mono text-[#A5A5A5]">
                #{hovered + 1} · {shots[hovered].length.toFixed(1)}s
              </div>
            </div>
          </div>
        )}
      </div>

      <div className="mt-3 flex items-center justify-between text-[10px] font-mono text-[#A5A5A5]">
        <span>{fmt(time)}</span>
        <span className="hidden sm:inline">Click a shot to jump to it</span>
        <span>{fmt(duration)}</span>
      </div>
    </div>
  );
};
