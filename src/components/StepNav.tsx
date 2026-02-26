import { motion } from 'framer-motion';

const STEPS = ['Intro', 'Explore', 'Quiz'];

interface StepNavProps {
  step: number; // 0 | 1 | 2
}

export function StepNav({ step }: StepNavProps) {
  return (
    <nav className="flex justify-center pt-8 pb-2" aria-label="Lesson progress">
      {STEPS.map((label, i) => {
        const isDone = i < step;
        const isActive = i === step;
        return (
          <div key={i} className="flex items-center">
            {i > 0 && (
              <div className="relative w-12 sm:w-16 h-px mx-0">
                <div className="absolute inset-0 bg-white/10" />
                {isDone && (
                  <motion.div
                    className="absolute inset-0 bg-emerald-500"
                    initial={{ scaleX: 0 }}
                    animate={{ scaleX: 1 }}
                    style={{ originX: 0 }}
                    transition={{ duration: 0.4 }}
                  />
                )}
              </div>
            )}
            <div className="flex flex-col items-center gap-1.5">
              <motion.div
                className={`
                  relative w-10 h-10 rounded-full flex items-center justify-center
                  font-bold text-sm z-10 border-2 transition-colors duration-300
                  ${isActive
                    ? 'bg-gradient-to-br from-blue-600 to-indigo-500 border-transparent text-white shadow-[0_0_20px_rgba(99,102,241,0.55)]'
                    : isDone
                    ? 'bg-emerald-500 border-transparent text-white'
                    : 'bg-[#060d1f] border-indigo-900/40 text-slate-500'
                  }
                `}
                animate={isActive ? { boxShadow: ['0 0 20px rgba(99,102,241,0.5)', '0 0 35px rgba(99,102,241,0.9)', '0 0 20px rgba(99,102,241,0.5)'] } : {}}
                transition={{ duration: 2, repeat: Infinity }}
                aria-current={isActive ? 'step' : undefined}
              >
                {isDone ? '✓' : i + 1}
              </motion.div>
              <span className={`text-xs font-medium transition-colors duration-300 ${isActive ? 'text-slate-200' : 'text-slate-500'}`}>
                {label}
              </span>
            </div>
          </div>
        );
      })}
    </nav>
  );
}
