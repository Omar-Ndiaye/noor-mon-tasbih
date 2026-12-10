import { NoorState } from "../types";

export const STORAGE_KEY = "noor-mon-tasbih-v1";

export function createInitialState(): NoorState {
  const now = new Date().toISOString();
  return {
    currentCount: 0,
    selectedInvocationId: "subhanallah",
    activeSessionId: crypto.randomUUID(),
    activeSessionStartedAt: now,
    goal: 33,
    continueAfterGoal: true,
    totalCount: 0,
    dailyCounts: {},
    invocationUsage: {},
    history: [],
    favorites: [],
    customInvocations: [],
    preferences: {
      theme: "light",
      sound: false,
      vibration: true,
      language: "fr",
      arabicSize: 42,
      dailyGoal: 100,
    },
  };
}

export function loadState(): NoorState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return createInitialState();
    const parsed = JSON.parse(raw) as Partial<NoorState>;
    return {
      ...createInitialState(),
      ...parsed,
      preferences: {
        ...createInitialState().preferences,
        ...parsed.preferences,
      },
    };
  } catch {
    return createInitialState();
  }
}

export function saveState(state: NoorState): void {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}
