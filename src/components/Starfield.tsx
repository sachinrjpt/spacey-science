import { useMemo } from 'react';
import { motion } from 'framer-motion';

interface StarData {
  id: number;
  x: number;
  y: number;
  size: number;
  dur: number;
  delay: number;
}

export function Starfield() {
  const stars = useMemo<StarData[]>(
    () =>
      Array.from({ length: 140 }, (_, i) => ({
        id: i,
        x: Math.random() * 100,
        y: Math.random() * 100,
        size: Math.random() * 2.2 + 0.4,
        dur: Math.random() * 3 + 2,
        delay: Math.random() * 5,
      })),
    [],
  );

  return (
    <div
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
      aria-hidden="true"
    >
      {/* Nebula blobs */}
      <motion.div
        className="absolute rounded-full"
        style={{
          width: 700,
          height: 700,
          top: '-15%',
          left: '-12%',
          background: 'rgba(108,63,197,0.11)',
          filter: 'blur(90px)',
        }}
        animate={{ x: [0, 30, 0], y: [0, 20, 0], scale: [1, 1.08, 1] }}
        transition={{ duration: 20, repeat: Infinity, ease: 'easeInOut' }}
      />
      <motion.div
        className="absolute rounded-full"
        style={{
          width: 600,
          height: 600,
          bottom: '0%',
          right: '-12%',
          background: 'rgba(37,99,235,0.09)',
          filter: 'blur(90px)',
        }}
        animate={{ x: [0, -25, 0], y: [0, -15, 0], scale: [1, 1.06, 1] }}
        transition={{ duration: 16, repeat: Infinity, ease: 'easeInOut', delay: 4 }}
      />

      {/* Stars */}
      {stars.map((s) => (
        <motion.div
          key={s.id}
          className="absolute rounded-full bg-white"
          style={{ left: `${s.x}%`, top: `${s.y}%`, width: s.size, height: s.size }}
          animate={{ opacity: [0.15, 0.9, 0.15] }}
          transition={{ duration: s.dur, repeat: Infinity, ease: 'easeInOut', delay: s.delay }}
        />
      ))}
    </div>
  );
}
