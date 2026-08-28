export interface MemoryGapItem {
  id: string;
  sentenceWithBlanks: string; // e.g. "Reception into full communion brings an already baptised Christian into full [visible communion] with the Catholic Church."
  gaps: {
    index: number;
    word: string;
    options: string[];
    hint?: string;
  }[];
  explanation?: string;
}

export interface EssentialQA {
  id: number;
  question: string;
  answer: string;
  keyTerms?: string[];
  gapVersion?: {
    textWithBlanks: string;
    missingWords: string[];
    options: string[];
  };
}

export interface Conversation {
  id: number;
  number: number;
  title: string;
  purpose: string;
  remember: string;
  rememberGaps?: MemoryGapItem;
  teachingParagraphs: string[];
  talkAboutIt: string;
  essentials: EssentialQA[];
  prayer: string;
  thisWeek: string;
  scriptureReferences?: string;
}

export interface CandidateProfile {
  name: string;
  baptismTradition: string;
  sponsor: string;
  receptionDate: string;
  parishName: string;
  isSet: boolean;
}

export interface ConversationProgress {
  isRead: boolean;
  completedAt?: string;
  reflectionNotes: string;
  weeklyTaskDone: boolean;
  weeklyTaskNotes: string;
  prayerDone: boolean;
  memoryGapsMastered: string[]; // ids of mastered memory gaps
  qaMastered: number[]; // ids of mastered QAs
}

export interface AppendixItemCheck {
  id: string;
  area: string;
  notes: string;
  isDiscussedWithPriest: boolean;
}

export interface ExamOfConscienceItem {
  id: string;
  area: string;
  prompt: string;
  reflected: boolean;
  personalNotes?: string;
}

export interface RuleOfLifeHabit {
  id: string;
  rhythm: string;
  practice: string;
  committed: boolean;
  userCommitmentNote?: string;
}

export interface UserProgressState {
  profile: CandidateProfile;
  conversations: Record<number, ConversationProgress>;
  thingsToKnowMastery: Record<number, { mastered: boolean; lastTested?: string; attempts: number }>;
  appendixAChecks: Record<string, AppendixItemCheck>;
  examOfConscienceChecks: Record<string, boolean>;
  examOfConscienceNotes: Record<string, string>;
  readinessSelfChecks: Record<string, { confident: boolean; questionsToAsk: string }>;
  ruleOfLifeHabits: Record<string, RuleOfLifeHabit>;
  savedBookmarkedQAs: number[];
}
