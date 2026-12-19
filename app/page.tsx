import words from "@/data/words.json";
import Study from "./Study";
import type { Word } from "@/lib/types";

export default function Home() {
  return <Study words={words as Word[]} />;
}
