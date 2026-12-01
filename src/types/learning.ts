export type CurriculumTrack = 'utbk' | 'mapel' | 'psas';
export type Difficulty = 'mudah' | 'sedang' | 'hots';
export type QuizMode = 'practice' | 'tryout' | 'ai' | 'uploaded';
export type FlashcardStatus = 'needs_review' | 'mastered';
export type UploadedQuizSourceType = 'image' | 'pdf' | 'csv' | 'text' | 'lks';

export interface SubjectMeta {
  id: string;
  name: string;
  shortName: string;
  track: CurriculumTrack;
  tagline: string;
  description: string;
  snbtQuestionCount?: number;
  snbtDurationMinutes?: number;
  accentHex: string;
  chapterIds: string[];
}

export interface ChapterMediaItem {
  type: 'image' | 'video';
  src: string;
  alt: string;
  caption: string;
}

export interface ChapterSection {
  heading: string;
  body: string;
  media?: ChapterMediaItem[];
}

export interface KeyFormula {
  label: string;
  tex: string;
}

export interface ChapterInsight {
  title: string;
  body: string;
}

export interface WorkedExample {
  id: string;
  stem: string;
  hint: string;
  steps: string[];
  takeaway: string;
}

export interface FlashcardItem {
  id: string;
  front: string;
  back: string;
}

export interface Chapter {
  id: string;
  subjectId: string;
  track: CurriculumTrack;
  title: string;
  readMinutes: number;
  objectives: string[];
  diagramId: string;
  diagramCaption: string;
  sections: ChapterSection[];
  keyFormulas: KeyFormula[];
  insights: ChapterInsight[];
  examples: WorkedExample[];
  flashcards: FlashcardItem[];
}

export interface Question {
  id: string;
  chapterId: string;
  subjectId: string;
  topicTag: string;
  difficulty: Difficulty;
  stem: string;
  options: string[];
  answerIndex: number;
  explanationSteps: string[];
  shuffleOptions?: boolean;
  tryoutEligible: boolean;
  source: 'curated' | 'ai' | 'uploaded';
  deprecated?: boolean;
}

export interface SubjectBundle {
  meta: SubjectMeta;
  chapters: Chapter[];
  questions: Question[];
}

export interface QuizStats {
  totalAttempts: number;
  averageScore: number;
  weakTopicTags: string[];
  subjectAverages: Record<string, number>;
}

export interface UserProfileData {
  uid: string;
  displayName: string;
  photoURL: string;
  timezone: string;
  dailyGoalSessions: number;
  currentStreak: number;
  longestStreak: number;
  lastActiveDate: string;
  quizStats: QuizStats;
  schemaVersion: number;
}

export interface DailyActivityData {
  date: string;
  sessions: number;
  readingSessions: number;
  quizSessions: number;
  flashcardSessions: number;
}

export interface LessonProgressData {
  lessonId: string;
  completed: boolean;
  bookmarked: boolean;
  readPercent: number;
  lastAccessedAt: number;
}

export interface QuizAttemptData {
  attemptId: string;
  mode: QuizMode;
  subjectId: string;
  chapterId: string;
  scorePercent: number;
  correctCount: number;
  totalCount: number;
  durationSec: number;
  weakTopicTags: string[];
  wrongQuestionIds: string[];
  createdAt: number;
}

export interface FlashcardCardEntry {
  status: FlashcardStatus;
  count: number;
  lastReviewedAt: number;
}

export interface FlashcardMasteryData {
  chapterId: string;
  cards: Record<string, FlashcardCardEntry>;
}

export interface LessonNoteData {
  lessonId: string;
  text: string;
  updatedAt: number;
}

export interface AiQuizRecord {
  quizId: string;
  subjectId: string;
  chapterId: string;
  difficulty: Difficulty;
  questions: Question[];
  flaggedQuestionIds: string[];
  createdAt: number;
  expireAt: number;
}

export interface UploadedQuizRecord {
  quizId: string;
  title: string;
  subjectId: string;
  sourceType: UploadedQuizSourceType;
  questions: Question[];
  createdAt: number;
  updatedAt: number;
}

export interface LksChunk {
  id: string;
  pageLabel: string;
  heading: string;
  text: string;
  embedding?: number[];
}

export interface LksMaterialRecord {
  materialId: string;
  title: string;
  subjectId: string;
  summary: string;
  keyPoints: string[];
  keyFormulas: KeyFormula[];
  pageCount: number;
  chunks: LksChunk[];
  embeddingModel: string;
  createdAt: number;
  updatedAt: number;
}

export interface RagSourceCitation {
  materialId: string;
  materialTitle: string;
  pageLabel: string;
  heading: string;
  excerpt: string;
  score: number;
}

export interface WebSourceCitation {
  title: string;
  uri: string;
}

export type TutorRole = 'tutor' | 'exam_coach' | 'socratic';

export interface LearningStateSnapshot {
  dailyGoalSessions: number;
  currentStreak: number;
  longestStreak: number;
  lastActiveDate: string;
  dailyActivity: Record<string, DailyActivityData>;
  lessonProgress: Record<string, LessonProgressData>;
  flashcardMastery: Record<string, FlashcardMasteryData>;
  notes: Record<string, LessonNoteData>;
  quizAttempts: QuizAttemptData[];
  aiQuizzes: AiQuizRecord[];
  uploadedQuizzes: UploadedQuizRecord[];
  lksMaterials: LksMaterialRecord[];
  quizStats: QuizStats;
}
