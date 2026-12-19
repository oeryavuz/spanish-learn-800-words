import { writeFileSync } from "node:fs";
import { A1 } from "../data/raw-a1.mjs";
import { A2 } from "../data/raw-a2.mjs";
import { B1 } from "../data/raw-b1.mjs";
import { EXTRA, PHRASES } from "../data/raw-extra.mjs";

const rows = [...A1, ...A2, ...B1, ...EXTRA];

const words = rows.map((row, index) => ({
  id: index + 1,
  level: row[0],
  theme: row[1],
  es: row[2],
  en: row[3],
  sentenceEs: row[4],
  sentenceEn: row[5],
}));

const phrases = PHRASES.map((row, index) => ({
  id: index + 1,
  level: row[0],
  theme: row[1],
  es: row[2],
  en: row[3],
  sentenceEs: row[4],
  sentenceEn: row[5],
}));

const guide = {
  title: "800 Essential Spanish Words",
  subtitle: "A1 → B1 Complete Vocabulary Guide",
  source: "800 Essential Spanish Words — A1 → B1 Complete Vocabulary Guide",
  tagline: "800 real words • Natural sentences • Every level covered",
  highlights: [
    "800+ Words selected",
    "3 Levels A1 · A2 · B1",
    "20+ Themes of daily life",
    "Real sentences for every word",
  ],
  intro: [
    "Vocabulary is the backbone of language. You can know every grammar rule, but without the right words, you'll struggle to express yourself. That's the truth — and it's also the good news, because vocabulary is something you can improve quickly with the right focus.",
    "This guide gives you 800 carefully chosen Spanish words, organised by level and theme. Every word here was selected because it actually comes up — in conversations, in written tasks, in listening exercises, and in real life. Nothing here is rare, academic, or useless.",
    "You'll find three levels: A1 covers the absolute basics you must have. A2 builds the vocabulary for daily life situations. B1 gives you the tools to express ideas, opinions, and handle more complex interactions.",
    "Each word comes with a real example sentence. Don't just read the translations — say the sentences out loud. Copy them. Change one word and make your own version. That's how vocabulary sticks.",
    "Work through one theme per day. Review it the next day. Keep coming back. Consistency beats cramming, every single time.",
  ],
  howToUse: [
    "Read the Spanish word and its English meaning.",
    "Read the example sentence out loud.",
    "Cover the translation and try on your own.",
    "Write your own sentence with the same word.",
    "Come back the next day and review.",
  ],
  levels: {
    A1: {
      title: "A1 — Essential Words",
      intro:
        "These are your foundation. You should know all of these automatically — no hesitation, no looking them up. If any feel unfamiliar, start here.",
    },
    A2: {
      title: "A2 — Core Vocabulary",
      intro:
        "At this level, vocabulary becomes situational. Focus on the themes that match your daily life first, then work through the rest. Real contexts make words stick.",
    },
    B1: {
      title: "B1 — Survival Vocabulary",
      intro:
        "B1 is where you stop just reacting and start expressing yourself. These words let you give opinions, handle problems, link ideas, and communicate with confidence. Don't skip the connectors — they're what make you sound fluent.",
    },
  },
  phrasesIntro:
    "These phrases are your safety net. When you're stuck, tired, or unsure — these get you through.",
  extraHelp: [
    "We built these tools because we couldn't find resources that felt honest. Most apps are full of points, streaks, and badges — but light on real learning. We wanted something simpler: tools that actually help you progress, without the noise.",
    "Spanish Grammar Master: A focused grammar companion covering the key structures from A1 to B2. Clear explanations, targeted exercises, and real examples — no fluff. If vocabulary is one half of the puzzle, grammar is the other.",
    "Learn Spanish Using Flashcards: A clean, distraction-free flashcard app built around spaced repetition — with a library of 15,000+ words. Study the words that matter, at exactly the right moment. The vocabulary in this guide pairs perfectly with it.",
  ],
  wordCount: words.length,
  phraseCount: phrases.length,
  words,
  phrases,
};

writeFileSync(new URL("../data/words.json", import.meta.url), JSON.stringify(words, null, 2));
writeFileSync(new URL("../data/guide.json", import.meta.url), JSON.stringify(guide, null, 2));

const byLevel = words.reduce((acc, word) => {
  acc[word.level] = (acc[word.level] || 0) + 1;
  return acc;
}, {});

console.log("words", words.length);
console.log("phrases", phrases.length);
console.log("byLevel", byLevel);
console.log("ids", words[0].id, "→", words[words.length - 1].id);
