import { motion, AnimatePresence } from 'framer-motion';
import { PLANETS } from '@/data/planets';
import type { Planet } from '@/types';

interface StepIntroProps {
  selectedPlanet: Planet | null;
  onSelect: (planet: Planet) => void;
  onNext: () => void;
  completedPlanets: string[];
}

export function StepIntro({ selectedPlanet, onSelect, onNext, completedPlanets }: StepIntroProps) {
  return (
    <motion.div
      key="intro"
      initial={{ opacity: 0, y: 28 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      className="glass rounded-2xl p-8 w-full"
    >
      <h1 className="text-2xl sm:text-3xl font-black text-slate-100 tracking-tight mb-2">
        🌌 Choose Your Planet
      </h1>
      <p className="text-slate-400 text-sm leading-relaxed mb-7">
        Select a planet to begin your exploration. You'll learn its secrets, experiment with gravity, and take a quiz!
      </p>

      {/* Planet Grid */}
      <div
        className="grid grid-cols-3 sm:grid-cols-6 gap-3 mb-7"
        role="listbox"
        aria-label="Planet selection"
      >
        {PLANETS.map((p, i) => {
          const done = completedPlanets.includes(p.id);
          const isSelected = selectedPlanet?.id === p.id;
          return (
            <motion.div
              key={p.id}
              role="option"
              aria-selected={isSelected}
              tabIndex={0}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.06 }}
              whileHover={{ y: -4, scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              onClick={() => onSelect(p)}
              onKeyDown={(e) => e.key === 'Enter' && onSelect(p)}
              className={`
                relative rounded-xl p-4 text-center cursor-pointer border-2 transition-colors duration-200 select-none
                ${isSelected
                  ? 'border-blue-500 bg-blue-600/15 shadow-[0_0_20px_rgba(37,99,235,0.3)]'
                  : 'border-white/8 bg-white/[0.03] hover:border-indigo-500/50 hover:bg-indigo-600/10'
                }
              `}
            >
              {done && (
                <span className="absolute top-1.5 right-1.5 text-xs">✅</span>
              )}
              <motion.span
                className="block text-4xl mb-2"
                animate={{ y: [0, -6, 0] }}
                transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut', delay: i * 0.4 }}
                role="img"
                aria-label={p.name}
              >
                {p.emoji}
              </motion.span>
              <div className="text-sm font-bold text-slate-100">{p.name}</div>
              <div className="text-xs text-slate-500 mt-0.5">{done ? 'Done' : p.tag}</div>
            </motion.div>
          );
        })}
      </div>

      {/* Planet fact panel */}
      <AnimatePresence mode="wait">
        {selectedPlanet && (
          <motion.div
            key={selectedPlanet.id}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            className="rounded-xl p-5 mb-6 bg-blue-600/8 border border-blue-600/20"
          >
            <div className="text-xs font-bold uppercase tracking-widest text-blue-400 mb-3">
              ✦ About {selectedPlanet.name}
            </div>
            {/* Info chips */}
            <div className="flex flex-wrap gap-2 mb-4">
              {[
                { icon: '🌍', label: `${selectedPlanet.gravity} m/s²`, sub: 'gravity' },
                { icon: '🌑', label: String(selectedPlanet.moons), sub: 'moons' },
                { icon: '📏', label: `${selectedPlanet.diameter.toLocaleString()} km`, sub: 'diameter' },
                { icon: '☀️', label: `${selectedPlanet.distance} AU`, sub: 'from Sun' },
              ].map((chip) => (
                <div key={chip.sub} className="flex items-center gap-1.5 text-xs rounded-full px-3 py-1 bg-white/5 border border-white/8 text-slate-400">
                  <span>{chip.icon}</span>
                  <strong className="text-slate-200">{chip.label}</strong>
                  <span>{chip.sub}</span>
                </div>
              ))}
            </div>
            {/* Facts */}
            <ul className="space-y-2">
              {selectedPlanet.facts.map((f, i) => (
                <motion.li
                  key={i}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.08 }}
                  className="flex items-start gap-2 text-sm text-slate-300 leading-relaxed"
                >
                  <span className="text-amber-400 text-xs mt-1 flex-shrink-0">✦</span>
                  {f}
                </motion.li>
              ))}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Footer */}
      <div className="flex items-center justify-between flex-wrap gap-3">
        <span className="text-xs text-slate-500">
          {completedPlanets.length}/6 planets explored
        </span>
        <motion.button
          whileHover={{ scale: 1.04, y: -1 }}
          whileTap={{ scale: 0.97 }}
          disabled={!selectedPlanet}
          onClick={onNext}
          className="btn-primary px-7 py-3 rounded-full text-sm font-bold text-white disabled:opacity-40 disabled:cursor-not-allowed bg-gradient-to-r from-blue-600 to-indigo-500 shadow-[0_4px_20px_rgba(99,102,241,0.35)] transition-shadow"
        >
          Start Exploring →
        </motion.button>
      </div>
    </motion.div>
  );
}
