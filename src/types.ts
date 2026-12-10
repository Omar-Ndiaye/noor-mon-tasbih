export type PageId = "home" | "tasbih" | "invocations" | "stats" | "settings";
export type Language = "fr" | "ar";
export type Theme = "light" | "dark";
export type SourceType = "quran" | "sunna" | "general";
export type InvocationCategory =
  | "tasbih"
  | "istighfar"
  | "salawat"
  | "morning-evening"
  | "general"
  | "custom";

export interface Invocation {
  id: string;
  name: string;
  category: InvocationCategory;
  arabic: string;
  transliteration: string;
  translation: string;
  meaning: string;
  source: string;
  sourceType: SourceType;
  suggestedRepeat?: number;
  custom?: boolean;
}

export interface SessionRecord {
  id: string;
  invocationId: string;
  startedAt: string;
  count: number;
  goal: number;
}

export interface Preferences {
  theme: Theme;
  sound: boolean;
  vibration: boolean;
  language: Language;
  arabicSize: number;
  dailyGoal: number;
}

export interface NoorState {
  currentCount: number;
  selectedInvocationId: string;
  activeSessionId: string;
  activeSessionStartedAt: string;
  goal: number;
  continueAfterGoal: boolean;
  totalCount: number;
  dailyCounts: Record<string, number>;
  invocationUsage: Record<string, number>;
  history: SessionRecord[];
  favorites: string[];
  customInvocations: Invocation[];
  preferences: Preferences;
}
