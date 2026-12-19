export type Result = "correct" | "wrong";

export type Word = {
  id: number;
  level: string;
  theme: string;
  es: string;
  en: string;
  sentenceEs: string;
  sentenceEn: string;
};

export type HistoryMap = Record<number, Result[]>;

export type Progress = {
  histories: HistoryMap;
  streak: number;
};
