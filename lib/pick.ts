import type { HistoryMap, Result, Word } from "./types";

const RECENCY = [1, 2, 3];

function resultScore(result: Result): number {
  return result === "wrong" ? 1 : -1;
}

export function historyWeight(history: Result[] | undefined): number {
  const recent = (history || []).slice(-3);
  let score = 0;
  for (let slot = 0; slot < 3; slot += 1) {
    const historyIndex = recent.length - 3 + slot;
    const result = historyIndex >= 0 ? recent[historyIndex] : null;
    const value = result ? resultScore(result) : 0;
    score += RECENCY[slot] * value;
  }
  const normalized = score / 6;
  return Math.pow(10, normalized);
}

export function pickWord(
  words: Word[],
  histories: HistoryMap,
  avoidId?: number
): Word {
  const pool = words.filter((word) => word.id !== avoidId);
  const choices = pool.length ? pool : words;
  const weights = choices.map((word) => historyWeight(histories[word.id]));
  const total = weights.reduce((sum, weight) => sum + weight, 0);
  let ticket = Math.random() * total;
  for (let i = 0; i < choices.length; i += 1) {
    ticket -= weights[i];
    if (ticket <= 0) return choices[i];
  }
  return choices[choices.length - 1];
}
