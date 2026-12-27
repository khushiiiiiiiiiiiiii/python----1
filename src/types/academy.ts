export type Track = "python" | "dsa";

export type Difficulty = "beginner" | "intermediate" | "advanced";

export type ExerciseLevel = "beginner" | "intermediate" | "advanced" | "real-world" | "logic";

export type VisualizerId =
  | "memory"
  | "binary-search"
  | "recursion"
  | "two-pointer"
  | "stack-queue"
  | "sorting"
  | "graph"
  | "dp";

export interface CurriculumTopic {
  id: string;
  track: Track;
  moduleId: string;
  moduleNumber: number;
  order: number;
  title: string;
  subtitle: string;
  difficulty: Difficulty;
  prerequisites: string[];
  crownTitle: string;
  estimatedMinutes: number;
  visualizerId?: VisualizerId;
  hasBuiltInLesson?: boolean;
}

export interface CurriculumModule {
  id: string;
  track: Track;
  number: number;
  title: string;
  description: string;
  tiaraTitle: string;
  prerequisites: string[];
  topics: CurriculumTopic[];
}

export interface LineExplanation {
  line: number;
  code: string;
  explanation: string;
}

export interface KeywordItem {
  term: string;
  meaning: string;
}

export interface MemoryBox {
  label: string;
  value: string;
  note: string;
}

export interface DryRunRow {
  step: string;
  state: string;
  output: string;
}

export interface CommonMistake {
  mistake: string;
  why: string;
  fix: string;
}

export interface ExerciseItem {
  id: string;
  level: ExerciseLevel;
  title: string;
  prompt: string;
  starterCode: string;
  hints: string[];
  solution: string;
}

export interface LessonContent {
  conceptIntro: string;
  whyItExists: string;
  realWorldAnalogy: string;
  technicalExplanation: string;
  syntaxSummary: string;
  basicCode: string;
  lineByLine: LineExplanation[];
  keywordsAndSymbols: KeywordItem[];
  internalExecution: string;
  memoryDiagram: MemoryBox[];
  dryRun: DryRunRow[];
  expectedOutput: string;
  commonMistakes: CommonMistake[];
  complexity: {
    time: string;
    space: string;
    note: string;
  };
  realWorldApplications: string[];
  advancedExample: {
    title: string;
    code: string;
    explanation: string;
  };
  exercises: ExerciseItem[];
  crownTitle: string;
  source?: "built-in" | "ai-generated";
}

export interface EvaluationResult {
  passed: boolean;
  score: number;
  verdictTitle: string;
  encouragement: string;
  mistakes: Array<{ issue: string; why: string; fix: string }>;
  improvedCode: string;
  userComplexity: string;
  optimalComplexity: string;
  comparison: string;
}

export interface VirtualCrown {
  id: string;
  topicId: string;
  crownTitle: string;
  topicTitle: string;
  moduleTitle: string;
  earnedAt: string;
  kind: "lesson" | "module" | "project";
}

export interface ExerciseAttempt {
  code: string;
  passed: boolean;
  score: number;
  updatedAt: string;
}

export interface AcademyProgress {
  completedTopicIds: string[];
  revisionTopicIds: string[];
  weakConcepts: Record<string, string>;
  crowns: VirtualCrown[];
  exerciseAttempts: Record<string, ExerciseAttempt>;
  completedProjectIds: string[];
  passedAssessmentIds: string[];
  cachedLessons: Record<string, LessonContent>;
  lastTopicId: string;
}

export interface ProjectItem {
  id: string;
  level: Difficulty;
  title: string;
  summary: string;
  concepts: string[];
  requirements: string[];
  architecture: string;
  testingTips: string[];
  improvements: string[];
  crownTitle: string;
}

export interface AssessmentQuestion {
  id: string;
  question: string;
  codeSnippet?: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface ModuleAssessment {
  id: string;
  moduleId: string;
  title: string;
  tiaraTitle: string;
  questions: AssessmentQuestion[];
}

export type AppView = "roadmap" | "learn" | "visual-lab" | "projects" | "progress";

export const ASSETS = {
  animeSorcererBg: "/src/assets/images/bg_anime_sorcerer_pink_1798383855924.jpg",
  barbieDeskBg: "/src/assets/images/bg_barbie_dream_desk_1798383857020.jpg",
  professorAvatar: "/src/assets/images/avatar_professor_anime_1798383860328.jpg",
  studentAvatar: "/src/assets/images/avatar_student_barbie_1798383857519.jpg",
  crownHero: "/src/assets/images/crown_showcase_hero_1798383857831.jpg",
} as const;
