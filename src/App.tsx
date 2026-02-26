import { useState, useRef, useCallback } from 'react';
import { AnimatePresence } from 'framer-motion';

// import { Starfield } from '@/components/Starfield';
import { Header } from '@/components/Header';
import { StepNav } from '@/components/StepNav';
import { Toast } from '@/components/Toast';
import { StepIntro } from '@/steps/StepIntro';
import { StepInteractive } from '@/steps/StepInteractive';
import { StepQuiz } from '@/steps/StepQuiz';
import { CompletionScreen } from '@/steps/CompletionScreen';
import { useProgressStore } from '@/store/useProgressStore';
// import { PLANETS } from '@/data/planets';
import type { Planet, LessonStep } from '@/types';

export default function App() {
  const [lessonStep, setLessonStep] = useState<LessonStep>('intro');
  const [selectedPlanet, setSelectedPlanet] = useState<Planet | null>(null);
  const [quizResult, setQuizResult] = useState<{ score: number; total: number } | null>(null);
  const [toast, setToast] = useState<{ msg: string; visible: boolean }>({ msg: '', visible: false });
  const toastTimer = useRef<ReturnType<typeof setTimeout>>();

  const { progress, xp, markComplete } = useProgressStore();

  const showToast = useCallback((msg: string) => {
    clearTimeout(toastTimer.current);
    setToast({ msg, visible: true });
    toastTimer.current = setTimeout(() => setToast((t) => ({ ...t, visible: false })), 3200);
  }, []);

  // ── Step navigation ────────────────────────────────────────────────────
  function handlePlanetSelect(planet: Planet) {
    setSelectedPlanet(planet);
  }

  function handleIntroNext() {
    if (!selectedPlanet) return;
    setLessonStep('interactive');
  }

  function handleInteractiveNext() {
    setLessonStep('quiz');
  }

  function handleQuizComplete(score: number, total: number) {
    if (!selectedPlanet) return;
    markComplete(selectedPlanet.id, score, total);
    setQuizResult({ score, total });
    const earned = Math.round((score / total) * 100);
    showToast(`🎉 Lesson complete! +${earned} XP earned!`);
    setLessonStep('complete');
  }

  function handleRestart() {
    setQuizResult(null);
    setLessonStep('quiz');
  }

  function handlePickAnother() {
    setSelectedPlanet(null);
    setQuizResult(null);
    setLessonStep('intro');
  }

  // ── Step index for StepNav (0,1,2 = intro,interactive,quiz) ───────────
  const stepIndex: Record<Exclude<LessonStep, 'complete'>, number> = {
    intro: 0,
    interactive: 1,
    quiz: 2,
  };

  return (
    <>
      {/* <Starfield /> */}

      <div className="relative z-10 flex min-h-screen flex-col">
        {/* Header */}
        <Header xp={xp} />

        {/* Step nav (hidden on completion screen) */}
        {lessonStep !== 'complete' && (
          <StepNav step={stepIndex[lessonStep as Exclude<LessonStep, 'complete'>]} />
        )}

        {/* Main content */}
        <main
          id="main-content"
          className="flex flex-1 flex-col items-center px-4 py-8 pb-16 w-full max-w-3xl mx-auto"
          aria-label="Lesson content"
        >
          <AnimatePresence mode="wait">
            {lessonStep === 'intro' && (
              <StepIntro
                key="intro"
                selectedPlanet={selectedPlanet}
                onSelect={handlePlanetSelect}
                onNext={handleIntroNext}
                completedPlanets={progress.completedPlanets}
              />
            )}

            {lessonStep === 'interactive' && selectedPlanet && (
              <StepInteractive
                key="interactive"
                planet={selectedPlanet}
                onNext={handleInteractiveNext}
                onBack={() => setLessonStep('intro')}
              />
            )}

            {lessonStep === 'quiz' && selectedPlanet && (
              <StepQuiz
                key={`quiz-${selectedPlanet.id}`}
                planet={selectedPlanet}
                onComplete={handleQuizComplete}
                onBack={() => setLessonStep('interactive')}
              />
            )}

            {lessonStep === 'complete' && selectedPlanet && quizResult && (
              <CompletionScreen
                key="complete"
                planet={selectedPlanet}
                score={quizResult.score}
                total={quizResult.total}
                completedPlanets={progress.completedPlanets}
                onRestart={handleRestart}
                onPickAnother={handlePickAnother}
              />
            )}
          </AnimatePresence>
        </main>
      </div>

      {/* Toast notifications */}
      <Toast message={toast.msg} visible={toast.visible} />
    </>
  );
}
