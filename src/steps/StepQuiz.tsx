import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { QUIZ_BANK } from '@/data/planets';
import type { Planet } from '@/types';

interface StepQuizProps {
  planet: Planet;
  onComplete: (score: number, total: number) => void;
  onBack: () => void;
}

export function StepQuiz({ planet, onComplete, onBack }: StepQuizProps) {
  const questions = QUIZ_BANK[planet.id] ?? [];
  const [current, setCurrent] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const [answered, setAnswered] = useState(false);
  const [score, setScore] = useState(0);

  const q = questions[current];
  if (!q) return null;

  function pick(i: number) {
    if (answered) return;
    setSelected(i);
    setAnswered(true);
    if (i === q.a) setScore((s) => s + 1);
  }

  function next() {
    const newScore = score + (selected === q.a ? 1 : 0);
    if (current + 1 >= questions.length) {
      onComplete(newScore, questions.length);
    } else {
      setCurrent((c) => c + 1);
      setSelected(null);
      setAnswered(false);
    }
  }

  const pct = ((current) / questions.length) * 100;

  return (
    <motion.div
      key="quiz"
      initial={{ opacity: 0, y: 28 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      className="glass rounded-2xl p-8 w-full"
    >
      {/* Header */}
      <div className="flex items-start justify-between mb-6 gap-4">
        <div>
          <h2 className="text-2xl sm:text-3xl font-black text-slate-100 tracking-tight">
            {planet.emoji} {planet.name} Quiz
          </h2>
          <p className="text-slate-500 text-sm mt-0.5">
            Question {current + 1} of {questions.length}
          </p>
        </div>
        <div className="flex items-center gap-2 bg-amber-400/10 border border-amber-400/25 rounded-full px-4 py-1.5 text-sm font-bold text-amber-400 shrink-0">
          ⭐ {score}/{current}
        </div>
      </div>

      {/* Progress bar */}
      <div className="h-1.5 rounded-full bg-white/8 overflow-hidden mb-7">
        <motion.div
          className="h-full rounded-full bg-gradient-to-r from-blue-600 to-indigo-500"
          animate={{ width: `${pct}%` }}
          transition={{ duration: 0.5, ease: 'easeOut' }}
        />
      </div>

      {/* Question */}
      <AnimatePresence mode="wait">
        <motion.p
          key={current}
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -20 }}
          className="text-lg sm:text-xl font-bold text-slate-100 mb-5 leading-snug"
        >
          {q.q}
        </motion.p>
      </AnimatePresence>

      {/* Answer grid */}
      <div
        className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-5"
        role="radiogroup"
        aria-label="Answer choices"
      >
        {q.opts.map((opt, i) => {
          const isCorrect = i === q.a;
          const isSelected = selected === i;
          let className =
            'w-full rounded-xl p-4 text-left text-sm text-slate-300 border-2 font-medium leading-snug transition-all duration-200 font-sans ';

          if (!answered) {
            className += 'border-white/10 bg-white/[0.03] hover:border-indigo-500/60 hover:bg-indigo-600/10 hover:-translate-y-0.5 cursor-pointer';
          } else if (isCorrect) {
            className += 'border-emerald-500 bg-emerald-500/12 text-emerald-300';
          } else if (isSelected && !isCorrect) {
            className += 'border-red-500 bg-red-500/10 text-red-400';
          } else {
            className += 'border-white/5 bg-white/[0.02] text-slate-500 cursor-default';
          }

          return (
            <motion.button
              key={i}
              className={className}
              onClick={() => pick(i)}
              disabled={answered}
              aria-pressed={isSelected}
              role="radio"
              aria-checked={isSelected}
              whileTap={answered ? {} : { scale: 0.98 }}
              animate={answered && isCorrect ? { scale: [1, 1.03, 1] } : {}}
              transition={{ duration: 0.35 }}
            >
              <span className="text-slate-500 mr-2 font-mono text-xs">
                {String.fromCharCode(65 + i)}.
              </span>
              {opt}
            </motion.button>
          );
        })}
      </div>

      {/* Feedback */}
      <AnimatePresence>
        {answered && (
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className={`rounded-xl px-4 py-3 text-sm font-semibold mb-5 border ${
              selected === q.a
                ? 'bg-emerald-500/12 border-emerald-500/25 text-emerald-300'
                : 'bg-red-500/10 border-red-500/20 text-red-400'
            }`}
          >
            {selected === q.a
              ? '🎉 Correct! Great work, Space Explorer!'
              : `❌ Not quite! The correct answer was: "${q.opts[q.a]}"`}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Navigation */}
      <div className="flex justify-between items-center gap-3 flex-wrap">
        <motion.button
          whileTap={{ scale: 0.97 }}
          onClick={onBack}
          className="px-6 py-3 rounded-full text-sm font-bold text-slate-400 border border-white/10 bg-white/5 hover:bg-white/10 hover:text-slate-200 transition-colors"
        >
          ← Back
        </motion.button>
        <AnimatePresence>
          {answered && (
            <motion.button
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              whileHover={{ scale: 1.04, y: -1 }}
              whileTap={{ scale: 0.97 }}
              onClick={next}
              className="px-7 py-3 rounded-full text-sm font-bold text-white bg-gradient-to-r from-blue-600 to-indigo-500 shadow-[0_4px_20px_rgba(99,102,241,0.35)]"
            >
              {current + 1 >= questions.length ? 'See Results 🚀' : 'Next Question →'}
            </motion.button>
          )}
        </AnimatePresence>
      </div>
    </motion.div>
  );
}
