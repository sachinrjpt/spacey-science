export interface Planet {
  id: string;
  name: string;
  emoji: string;
  tag: string;
  color: string;
  gravity: number;   // m/s²
  distance: number;  // AU from Sun
  moons: number;
  diameter: number;  // km
  facts: string[];
}

export interface QuizQuestion {
  q: string;
  opts: string[];
  a: number; // index of correct answer
}

export type QuizBank = Record<string, QuizQuestion[]>;

export interface UserProgress {
  completedPlanets: string[];
  lastCompleted?: string;
  [key: string]: unknown;
}

export type LessonStep = 'intro' | 'interactive' | 'quiz' | 'complete';
