# Spanish Study

Pure frontend Next.js app. No server, no database. Progress lives in browser cookies.

## Run locally

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

Static build:

```bash
npm run build
npm run preview
```

## GitHub Pages

1. Push this repo to GitHub.
2. In the repo: **Settings → Pages → Source: GitHub Actions**.
3. Push to `main` or `master`, or run the **Deploy to GitHub Pages** workflow.

The site is a static export in `out/`. Project pages work at `https://<user>.github.io/<repo>/`.

## Data

- `data/words.json` — every vocabulary entry from the guide, each with an `id`
- `data/guide.json` — the rest of the guide text, phrases, and the same word list

Rebuild JSON after editing the raw lists:

```bash
node scripts/build-json.mjs
```

## Study flow

1. Read the English sentence. On a phone it sits at the top; on a wide screen it sits on the right.
2. Say the Spanish yourself.
3. Reveal the Spanish word, English meaning, and Spanish sentence.
4. Mark Correct or Wrong.

The phone layout is built to fit one iPhone 17 screen with no scrolling.

The last 3 results for each id change how often that word comes back.
