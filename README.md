# Verse Walks

Verse Walks: the New Testament in 260 cards.

This is the redesigned reading app: chapter cards, memory-palace walks, wallpapers, and book quizzes. Content is English only. A later Spanish edition can use the same data shape as `public/data/es.json`.

## Where things live

- Images: `public/art/` holds the painterly illustrations the app loads (book covers, chapter scenes, memory-palace places, and the Library hero). `public/og.jpg` is the link-preview image, and `public/favicon.svg` is the site icon. The same 63 illustrations are also in `graphics/art/`.
- Art map: `public/data/art-map.json` says which image belongs to each book cover, chapter, and memory-palace place. `graphics/art-map.json` is the same map, with paths relative to `graphics/`.
- Card text: `public/data/en.json` holds all 27 books, 260 chapters, the three walks, About text, and UI labels.
- Components: `src/components/` (`Ambient`, `AnimatedNumber`, `ChapterCard`, `Icons`, `KenBurns`, `ProgressBar`, `QuoteBlock`).
- Screens: `src/screens/` (Today, Library, Book, chapter card, Practice, Walk, Recall, Wallpaper, Quiz, Saved, Search, About).
- App shell and styles: `src/App.jsx`, `src/main.jsx`, `src/styles.css`.
- Helpers: `src/lib/` (`content.js`, `storage.js`, `quiz.js`, `wallpaper.js`).

## Run

```bash
npm install
npm run dev
```

Progress, streak, and saved cards stay in the browser. There are no accounts and no server.
