import { motion } from 'framer-motion';
import { TOTAL_XP } from '@/data/planets';

interface HeaderProps {
  xp: number;
}

export function Header({ xp }: HeaderProps) {
  const pct = Math.min(100, (xp / TOTAL_XP) * 100);

  return (
    <header className="sticky top-0 z-50 flex items-center justify-between px-6 py-4 border-b border-indigo-900/30 bg-[#03060f]/70 backdrop-blur-xl">
      {/* Logo */}
      <div className="flex items-center gap-2.5 font-bold text-lg text-slate-100 tracking-tight">
        <span className="text-2xl" role="img" aria-label="rocket">🚀</span>
        <span>Spacey Science</span>
      </div>

      {/* XP Bar */}
      <div
        className="flex items-center gap-3 text-sm text-slate-400"
        aria-label={`Experience points: ${xp} of ${TOTAL_XP}`}
      >
        <span className="hidden sm:inline">XP</span>
        <div
          className="w-28 h-2 rounded-full bg-white/10 overflow-hidden"
          role="progressbar"
          aria-valuenow={xp}
          aria-valuemin={0}
          aria-valuemax={TOTAL_XP}
        >
          <motion.div
            className="h-full rounded-full bg-gradient-to-r from-blue-600 to-indigo-500"
            initial={{ width: 0 }}
            animate={{ width: `${pct}%` }}
            transition={{ duration: 0.7, ease: [0.34, 1.56, 0.64, 1] }}
          />
        </div>
        <span className="font-bold text-amber-400 tabular-nums">{xp}/{TOTAL_XP}</span>
      </div>
    </header>
  );
}
