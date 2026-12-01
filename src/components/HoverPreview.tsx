import React, { useEffect, useState } from 'react';

const canHover = () =>
  typeof window !== 'undefined' &&
  window.matchMedia('(hover: hover) and (pointer: fine)').matches &&
  !window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/**
 * Silent looping clip that fades in over a project thumbnail while the card is hovered.
 * The video is only mounted while hovered, so nothing downloads until a visitor shows interest.
 */
export const HoverPreview: React.FC<{ src: string; active: boolean }> = ({ src, active }) => {
  const [enabled, setEnabled] = useState(false);
  const [ready, setReady] = useState(false);

  useEffect(() => setEnabled(canHover()), []);
  useEffect(() => {
    if (!active) setReady(false);
  }, [active]);

  if (!enabled || !active) return null;

  return (
    <video
      src={src}
      muted
      autoPlay
      loop
      playsInline
      preload="auto"
      aria-hidden="true"
      onPlaying={() => setReady(true)}
      className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-500 ${
        ready ? 'opacity-100' : 'opacity-0'
      }`}
    />
  );
};
