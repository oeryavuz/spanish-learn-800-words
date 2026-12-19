import { readCookie, writeCookie } from "./cookies";
import type { HistoryMap, Progress, Result } from "./types";

const PROGRESS_COOKIE = "slp";
const STREAK_COOKIE = "sls";

function toBase64(bytes: Uint8Array): string {
  let binary = "";
  for (let i = 0; i < bytes.length; i += 1) {
    binary += String.fromCharCode(bytes[i]);
  }
  return btoa(binary);
}

function fromBase64(value: string): Uint8Array {
  const binary = atob(value);
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i += 1) {
    bytes[i] = binary.charCodeAt(i);
  }
  return bytes;
}

export function encodeHistories(histories: HistoryMap, wordCount: number): string {
  const bytes = new Uint8Array(wordCount);
  for (let id = 1; id <= wordCount; id += 1) {
    const history = (histories[id] || []).slice(-3);
    let packed = history.length & 3;
    history.forEach((result, index) => {
      if (result === "correct") packed |= 1 << (2 + index);
    });
    bytes[id - 1] = packed;
  }
  return toBase64(bytes);
}

export function decodeHistories(value: string, wordCount: number): HistoryMap {
  const histories: HistoryMap = {};
  if (!value) return histories;
  try {
    const bytes = fromBase64(value);
    const limit = Math.min(bytes.length, wordCount);
    for (let i = 0; i < limit; i += 1) {
      const packed = bytes[i];
      const count = packed & 3;
      if (!count) continue;
      const history: Result[] = [];
      for (let n = 0; n < count; n += 1) {
        history.push(packed & (1 << (2 + n)) ? "correct" : "wrong");
      }
      histories[i + 1] = history;
    }
  } catch {
    return {};
  }
  return histories;
}

export function loadProgress(wordCount: number): Progress {
  const histories = decodeHistories(readCookie(PROGRESS_COOKIE), wordCount);
  const streak = Number.parseInt(readCookie(STREAK_COOKIE) || "0", 10);
  return {
    histories,
    streak: Number.isFinite(streak) && streak > 0 ? streak : 0,
  };
}

export function saveProgress(progress: Progress, wordCount: number): void {
  writeCookie(PROGRESS_COOKIE, encodeHistories(progress.histories, wordCount));
  writeCookie(STREAK_COOKIE, String(progress.streak));
}

export function recordResult(
  progress: Progress,
  id: number,
  result: Result
): Progress {
  const previous = progress.histories[id] || [];
  const nextHistory = [...previous, result].slice(-3);
  return {
    histories: {
      ...progress.histories,
      [id]: nextHistory,
    },
    streak: result === "correct" ? progress.streak + 1 : 0,
  };
}

export function seenCount(histories: HistoryMap): number {
  return Object.keys(histories).length;
}
