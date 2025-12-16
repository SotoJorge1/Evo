export interface UserPreferences {
  topic: string;
  level: 'Principiante' | 'Intermedio' | 'Avanzado';
  profile: string;
  goal: string;
  timeAvailable: string;
  format: string;
}

export interface Question {
  question: string;
  options: string[];
  correctAnswer: number; // Index 0-3
}

export interface LessonBlock {
  keyIdea: string;
  example: string;
  activity: string;
  quiz: Question[];
}

export interface Lesson {
  id: string; // e.g., "1.1"
  title: string;
  content: LessonBlock;
}

export interface Unit {
  id: string; // e.g., "1"
  title: string;
  summary: string;
  lessons: Lesson[];
}

export interface ProjectProposal {
  title: string;
  description: string;
}

export interface CourseData {
  title: string;
  subtitle: string;
  level: string;
  duration: string;
  targetProfile: string; // "Perfil objetivo" derived from prompt or input
  objectives: string[];
  units: Unit[];
  finalEvaluation: Question[];
  finalProjects: ProjectProposal[];
  sources: string[];
}
