import { useEffect, useRef } from 'react';
import confetti from 'canvas-confetti';

interface Props {
  active: boolean;
  variant?: 'burst' | 'shower' | 'hearts';
  onComplete?: () => void;
}

const COLORS = ['#ff6b9d', '#ff8a65', '#b388ff', '#64b5f6', '#ffd54f', '#ffffff'];

export default function ConfettiEffect({ active, variant = 'burst', onComplete }: Props) {
  const firedRef = useRef(false);

  useEffect(() => {
    if (!active) {
      firedRef.current = false;
      return;
    }
    if (firedRef.current) return;
    firedRef.current = true;

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const count = reduced ? 40 : 120;

    if (variant === 'burst') {
      const end = Date.now() + 1200;
      const frame = () => {
        confetti({
          particleCount: 6,
          angle: 60,
          spread: 70,
          origin: { x: 0, y: 0.7 },
          colors: COLORS,
          scalar: 0.9,
        });
        confetti({
          particleCount: 6,
          angle: 120,
          spread: 70,
          origin: { x: 1, y: 0.7 },
          colors: COLORS,
          scalar: 0.9,
        });
        if (Date.now() < end) requestAnimationFrame(frame);
        else onComplete?.();
      };
      frame();
    } else if (variant === 'shower') {
      confetti({
        particleCount: count,
        spread: 180,
        origin: { y: 0.3 },
        colors: COLORS,
        scalar: 1,
        ticks: 200,
      });
      setTimeout(() => onComplete?.(), 1800);
    } else if (variant === 'hearts') {
      const heart = confetti.shapeFromPath({
        path: 'M167 72c-28-48-96-48-124 0-28 48 0 108 62 156 62-48 90-108 62-156z',
      });
      confetti({
        shapes: [heart],
        particleCount: reduced ? 20 : 60,
        spread: 100,
        origin: { y: 0.6 },
        colors: ['#ff6b9d', '#ff8a65', '#b388ff'],
        scalar: 1.2,
        ticks: 220,
      });
      setTimeout(() => onComplete?.(), 2000);
    }
  }, [active, variant, onComplete]);

  return null;
}