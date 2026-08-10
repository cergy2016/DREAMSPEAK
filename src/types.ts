export type StoryLevel = 'A2' | 'B1' | 'B2' | 'C1' | 'C2';

export type StoryCategory = 'Classic Fiction' | 'Horror & Mystery' | 'Fairy Tales' | 'Drama';

export interface VocabItem {
  word: string;
  trans: string;
  ex?: string;
}

export interface VocabPractice {
  q: string;
  a: string;
}

export interface QuestionItem {
  q: string;
  a: string;
}

export interface ReviewExpression {
  phrase: string;
  trans: string;
}

export interface ReviewQuestion {
  q: string;
  a: string;
}

export interface Section {
  id: string;
  audioKey: string;
  title: string;
  label: string;
  transcript: string[];
  vocab: VocabItem[];
  vocabPractice?: VocabPractice[];
  questions?: QuestionItem[];
  reviewExpressions?: ReviewExpression[];
  reviewQuestions?: ReviewQuestion[];
  discussion?: string[];
  speakingChallenge?: string;
}

export interface Story {
  id: string;
  title: string;
  author: string;
  category: StoryCategory;
  level: StoryLevel;
  duration: number; // in minutes
  accent: string;
  narrator: string;
  rating: number;
  premium: boolean;
  desc: string;
  cover: string; // CSS background or image URL
  icon: string;
  isRealAudio: boolean;
  sections: Section[];
}

export type PlayerTab = 'chapters' | 'transcript' | 'vocab' | 'questions' | 'ambient';

export type AmbientSoundType = 'none' | 'rain' | 'fire' | 'wind' | 'lullaby';

export interface PlayerState {
  storyId: string;
  chapterIndex: number;
  playing: boolean;
  currentTime: number;
  duration: number;
  speed: number;
  volume: number;
  tab: PlayerTab;
  useSpeechSynthesis: boolean; // Fallback TTS voice
  sleepTimerMinutes: number | null; // null or minutes
  sleepTimerEndsAt: number | null; // timestamp
  ambientSound: AmbientSoundType;
  ambientVolume: number;
}

export interface UserProgress {
  completedSections: Record<string, boolean>; // key: storyId:sectionId
  completedStories: Record<string, boolean>; // key: storyId
  totalListeningSeconds: number;
  lastListenDate: string; // YYYY-MM-DD
  streakDays: number;
  bookmarks: string[]; // storyIds
  quizScores: Record<string, number>;
  userLevel: StoryLevel;
  userName: string;
  preferredAccent: string;
}

export interface OnboardingAnswers {
  level: StoryLevel;
  goal: string;
  topics: string[];
  timeOfDay: string;
  accent: string;
}
