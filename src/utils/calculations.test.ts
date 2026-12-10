import { describe, expect, it } from "vitest";
import {
  getWeekKeys,
  goalProgress,
  incrementCount,
  todayKey,
  undoCount,
} from "./calculations";

describe("counter calculations", () => {
  it("increments without an upper limit", () => {
    expect(incrementCount(99)).toBe(100);
    expect(incrementCount(999999)).toBe(1000000);
  });

  it("undoes without going below zero", () => {
    expect(undoCount(3)).toBe(2);
    expect(undoCount(0)).toBe(0);
  });

  it("calculates goal progress safely", () => {
    expect(goalProgress(33, 33)).toBe(100);
    expect(goalProgress(50, 33)).toBe(100);
    expect(goalProgress(10, 0)).toBe(0);
  });

  it("creates stable date keys and seven day ranges", () => {
    const date = new Date(2025, 0, 7);
    expect(todayKey(date)).toBe("2025-01-07");
    expect(getWeekKeys(date)).toHaveLength(7);
  });
});
