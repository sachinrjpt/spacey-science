import { useState } from 'react';
import { motion } from 'framer-motion';
import { OrbitCanvas } from '@/components/OrbitCanvas';
import type { Planet } from '@/types';

interface StepInteractiveProps {
  planet: Planet;
  onNext: () => void;
  onBack: () => void;
}

function SliderField({
  id,
  label,
  min,
  max,
  step,
  value,
  unit,
  onChange,
  leftLabel,
  rightLabel,
}: {
  id: string;
  label: string;
  min: number;
  max: number;
  step: number;
  value: number;
  unit: string;
  onChange: (v: number) => void;
  leftLabel?: string;
  rightLabel?: string;
}) {
  return (
    <div className="flex-1 min-w-[150px]">
      <label htmlFor={id} className="block text-xs font-bold uppercase tracking-widest text-slate-500 mb-2">
        {label}
      </label>
      <div className="flex justify-between items-center text-xs text-slate-500 mb-1.5">
        <span>{leftLabel}</span>
        <span className="text-amber-400 font-bold text-base">{value}{unit}</span>
        <span>{rightLabel}</span>
      </div>
      <input
        id={id}
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        aria-label={label}
      />
    </div>
  );
}

export function StepInteractive({ planet, onNext, onBack }: StepInteractiveProps) {
  const [orbitSpeed, setOrbitSpeed] = useState(1);
  const [planetSize, setPlanetSize] = useState(18);
  const [weight, setWeight] = useState(60);

  const planetWeight = ((weight * planet.gravity) / 9.81).toFixed(1);
  const ratio = planet.gravity / 9.81;
  const heavier = ratio > 1;

  return (
    <motion.div
      key="interactive"
      initial={{ opacity: 0, y: 28 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      className="glass rounded-2xl p-8 w-full"
    >
      <h2 className="text-2xl sm:text-3xl font-black text-slate-100 tracking-tight mb-2">
        {planet.emoji} Explore {planet.name}
      </h2>
      <p className="text-slate-400 text-sm leading-relaxed mb-6">
        Interact with the simulation to understand how {planet.name} orbits the Sun and what its gravity would feel like.
      </p>

      {/* Orbit Simulation */}
      <div className="w-full rounded-xl overflow-hidden border border-white/[0.07] bg-black/30 mb-6" style={{ aspectRatio: '16/9', maxHeight: 340 }}>
        <OrbitCanvas planet={planet} orbitSpeed={orbitSpeed} planetSize={planetSize} />
      </div>

      {/* Sim Controls */}
      <div className="flex flex-wrap gap-5 mb-6">
        <SliderField
          id="orbit-speed"
          label="Orbit Speed"
          min={0.1} max={5} step={0.1}
          value={Number(orbitSpeed.toFixed(1))}
          unit="×"
          onChange={setOrbitSpeed}
          leftLabel="Slow"
          rightLabel="Fast"
        />
        <SliderField
          id="planet-size"
          label="Planet Size"
          min={8} max={40} step={1}
          value={planetSize}
          unit="px"
          onChange={setPlanetSize}
          leftLabel="Tiny"
          rightLabel="Huge"
        />
      </div>

      {/* Divider */}
      <div className="h-px bg-white/7 mb-6" />

      {/* Gravity Calculator */}
      <div className="mb-7">
        <div className="text-xs font-bold uppercase tracking-widest text-blue-400 mb-3">
          ⚖️ Gravity Calculator
        </div>
        <p className="text-slate-400 text-sm mb-4 leading-relaxed">
          Gravity on {planet.name} is{' '}
          <strong className="text-slate-200">{planet.gravity} m/s²</strong>{' '}
          (Earth = 9.81 m/s²). See how your weight would change!
        </p>
        <SliderField
          id="weight-slider"
          label="Your weight on Earth"
          min={10} max={150} step={1}
          value={weight}
          unit=" kg"
          onChange={setWeight}
        />
        <motion.div
          key={planetWeight}
          initial={{ scale: 0.97, opacity: 0.6 }}
          animate={{ scale: 1, opacity: 1 }}
          className="mt-4 rounded-xl p-4 bg-blue-600/8 border border-blue-600/20 flex items-center gap-4"
        >
          <span className="text-3xl">{heavier ? '🏋️' : '🪶'}</span>
          <div>
            <div className="text-slate-400 text-xs mb-0.5">Your weight on {planet.name}</div>
            <div className="flex items-baseline gap-2">
              <span className="text-amber-400 text-2xl font-black">{planetWeight} kg</span>
              <span className="text-slate-500 text-sm">
                {heavier ? `↑ ${(ratio).toFixed(1)}× heavier!` : ratio < 1 ? `↓ ${(1 / ratio).toFixed(1)}× lighter!` : '= same as Earth!'}
              </span>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Navigation */}
      <div className="flex justify-between items-center gap-3 flex-wrap">
        <motion.button
          whileTap={{ scale: 0.97 }}
          onClick={onBack}
          className="px-6 py-3 rounded-full text-sm font-bold text-slate-400 border border-white/10 bg-white/5 hover:bg-white/10 hover:text-slate-200 transition-colors"
        >
          ← Back
        </motion.button>
        <motion.button
          whileHover={{ scale: 1.04, y: -1 }}
          whileTap={{ scale: 0.97 }}
          onClick={onNext}
          className="px-7 py-3 rounded-full text-sm font-bold text-white bg-gradient-to-r from-blue-600 to-indigo-500 shadow-[0_4px_20px_rgba(99,102,241,0.35)]"
        >
          Take the Quiz →
        </motion.button>
      </div>
    </motion.div>
  );
}
