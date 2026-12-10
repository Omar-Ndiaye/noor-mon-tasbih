export function incrementCount(count: number): number {
  return count + 1;
}

export function undoCount(count: number): number {
  return Math.max(0, count - 1);
}

export function goalProgress(count: number, goal: number): number {
  if (goal <= 0) return 0;
  return Math.min(100, Math.round((count / goal) * 100));
}

export function todayKey(date = new Date()): string {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

export function getWeekKeys(date = new Date()): string[] {
  const keys: string[] = [];
  for (let offset = 6; offset >= 0; offset -= 1) {
    const day = new Date(date);
    day.setDate(date.getDate() - offset);
    keys.push(todayKey(day));
  }
  return keys;
}
