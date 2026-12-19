"use client";

import { useEffect, useMemo, useState } from "react";
import { pickWord } from "@/lib/pick";
import { loadProgress, recordResult, saveProgress, seenCount } from "@/lib/progress";
import type { Progress, Result, Word } from "@/lib/types";

type StudyProps = {
  words: Word[];
};

export default function Study({ words }: StudyProps) {
  const [ready, setReady] = useState(false);
  const [progress, setProgress] = useState<Progress>({ histories: {}, streak: 0 });
  const [current, setCurrent] = useState<Word | null>(null);
  const [revealed, setRevealed] = useState(false);

  const seen = useMemo(() => seenCount(progress.histories), [progress.histories]);

  useEffect(() => {
    const loaded = loadProgress(words.length);
    setProgress(loaded);
    setCurrent(pickWord(words, loaded.histories));
    setReady(true);
  }, [words]);

  function reveal() {
    setRevealed(true);
  }

  function mark(result: Result) {
    if (!current || !revealed) return;
    const next = recordResult(progress, current.id, result);
    saveProgress(next, words.length);
    setProgress(next);
    setCurrent(pickWord(words, next.histories, current.id));
    setRevealed(false);
  }

  useEffect(() => {
    function onKey(event: KeyboardEvent) {
      if (event.key === " " || event.key === "Enter") {
        event.preventDefault();
        if (!revealed) reveal();
      }
      if (revealed && (event.key === "1" || event.key === "ArrowRight")) mark("correct");
      if (revealed && (event.key === "2" || event.key === "ArrowLeft")) mark("wrong");
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  });

  if (!ready || !current) {
    return (
      <main className="shell">
        <p className="muted">Loading your deck…</p>
      </main>
    );
  }

  return (
    <main className="shell">
      <header className="top">
        <div className="brand">
          <p className="eyebrow">Spanish study</p>
          <h1>Say it, then reveal</h1>
          <p className="meta">
            {current.level} · {current.theme} · #{current.id}
          </p>
        </div>
        <div className="streak" aria-live="polite">
          <span className="streak-label">Streak</span>
          <strong>{progress.streak}</strong>
        </div>
      </header>

      <section className="card">
        <div className="pane english">
          <p className="pane-label">English</p>
          <p className="sentence prompt">{current.sentenceEn}</p>
          {revealed ? <p className="meaning">{current.en}</p> : null}
        </div>

        <div className="pane spanish">
          <p className="pane-label">Spanish</p>
          {revealed ? (
            <>
              <h2>{current.es}</h2>
              <p className="meaning">{current.en}</p>
              <p className="sentence">{current.sentenceEs}</p>
            </>
          ) : (
            <div className="hidden-block">
              <p>Hidden until you reveal</p>
            </div>
          )}
        </div>
      </section>

      <div className="actions">
        <button className="btn reveal" onClick={reveal} disabled={revealed}>
          Reveal
        </button>
        <button className="btn correct" onClick={() => mark("correct")} disabled={!revealed}>
          Correct
        </button>
        <button className="btn wrong" onClick={() => mark("wrong")} disabled={!revealed}>
          Wrong
        </button>
      </div>

      <p className="seen">
        {seen}/{words.length} seen
      </p>
    </main>
  );
}
