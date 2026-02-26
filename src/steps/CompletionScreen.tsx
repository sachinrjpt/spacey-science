import { motion } from 'framer-motion';
import { PLANETS } from '@/data/planets';
import type { Planet } from '@/types';

interface CompletionScreenProps {
  planet: Planet;
  score: number;
  total: number;
  completedPlanets: string[];
  onRestart: () => void;
  onPickAnother: () => void;
}

export function CompletionScreen({
  planet,
  score,
  total,
  completedPlanets,
  onRestart,
  onPickAnother,
}: CompletionScreenProps) {
  const pct = Math.round((score / total) * 100);
  const stars = pct === 100 ? 3 : pct >= 66 ? 2 : 1;
  const badge = pct === 100 ? '🏆' : pct >= 66 ? '🥈' : '🥉';
  const title = pct === 100 ? 'Perfect Score!' : pct >= 66 ? 'Well Done!' : 'Keep Exploring!';
  const subtitle =
    pct === 100
      ? "You answered every question correctly! You're a true Space Expert!"
      : pct >= 66
      ? 'Great effort! A little more study and you\'ll nail it.'
      : 'Space is hard — keep exploring and you\'ll get there!';

  return (
    <motion.div
      key="completion"
      initial={{ opacity: 0, y: 28 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      className="glass rounded-2xl p-8 w-full"
    >
      <div className="text-center py-4">
        {/* Badge */}
        <div className="relative inline-flex items-center justify-center mb-8">
          <motion.div
            className="absolute inset-[-20px] rounded-full border-2 border-transparent"
            style={{
              background: 'linear-gradient(135deg, #fbbf24, #6c3fc5) border-box',
              WebkitMask: 'linear-gradient(#fff 0 0) padding-box, linear-gradient(#fff 0 0)',
              WebkitMaskComposite: 'destination-out',
              maskComposite: 'exclude',
            }}
            animate={{ rotate: 360 }}
            transition={{ duration: 10, repeat: Infinity, ease: 'linear' }}
          />
          <motion.span
            className="text-8xl"
            initial={{ scale: 0, rotate: -20, opacity: 0 }}
            animate={{ scale: 1, rotate: 0, opacity: 1 }}
            transition={{ type: 'spring', stiffness: 260, damping: 18, delay: 0.1 }}
            role="img"
            aria-label={pct === 100 ? 'Trophy' : pct >= 66 ? 'Silver medal' : 'Bronze medal'}
          >
            {badge}
          </motion.span>
        </div>

        {/* Stars */}
        <div className="flex justify-center gap-2 mb-5" aria-label={`${stars} out of 3 stars`}>
          {[1, 2, 3].map((i) => (
            <motion.span
              key={i}
              className="text-2xl"
              style={{ opacity: i <= stars ? 1 : 0.18 }}
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.3 + i * 0.15, type: 'spring', stiffness: 400, damping: 15 }}
            >
              ⭐
            </motion.span>
          ))}
        </div>

        <h2 className="text-3xl sm:text-4xl font-black text-slate-100 tracking-tight mb-3">
          {title}
        </h2>
        <p className="text-slate-400 text-sm max-w-md mx-auto mb-6 leading-relaxed">
          You completed the{' '}
          <strong className="text-slate-200">{planet.name}</strong> lesson. {subtitle}
        </p>

        {/* Score chip */}
        <div className="inline-flex items-center gap-2 rounded-full px-6 py-2.5 mb-8 bg-amber-400/10 border border-amber-400/25 text-amber-400 font-bold text-base">
          📊 Score: {score}/{total} — {pct}%
        </div>

        {/* Divider */}
        <div className="h-px bg-white/7 mb-7" />

        {/* Badges row */}
        <div className="text-left mb-6">
          <div className="text-xs font-bold uppercase tracking-widest text-slate-500 mb-3">
            🏅 Your Planet Badges
          </div>
          <div className="flex flex-wrap gap-2">
            {PLANETS.map((p) => {
              const earned = completedPlanets.includes(p.id);
              return (
                <motion.div
                  key={p.id}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.05 }}
                  className={`flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-semibold border transition-colors ${
                    earned
                      ? 'bg-amber-400/10 border-amber-400/30 text-amber-400'
                      : 'bg-white/5 border-white/8 text-slate-500'
                  }`}
                >
                  <span>{p.emoji}</span>
                  <span>{p.name}</span>
                </motion.div>
              );
            })}
          </div>
          <p className="text-xs text-slate-600 mt-3">{completedPlanets.length}/6 planets completed</p>
        </div>

        {/* Buttons */}
        <div className="flex gap-3 justify-center flex-wrap">
          <motion.button
            whileTap={{ scale: 0.97 }}
            onClick={onRestart}
            className="px-6 py-3 rounded-full text-sm font-bold text-slate-400 border border-white/10 bg-white/5 hover:bg-white/10 hover:text-slate-200 transition-colors"
          >
            ↩ Try Again
          </motion.button>
          <motion.button
            whileHover={{ scale: 1.04, y: -1 }}
            whileTap={{ scale: 0.97 }}
            onClick={onPickAnother}
            className="px-7 py-3 rounded-full text-sm font-bold text-white bg-gradient-to-r from-blue-600 to-indigo-500 shadow-[0_4px_20px_rgba(99,102,241,0.35)]"
          >
            🚀 Explore Another Planet
          </motion.button>
        </div>
      </div>
    </motion.div>
  );
}
