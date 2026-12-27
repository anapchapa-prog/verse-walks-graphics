# Verse Walks graphics

Illustrations for the Verse Walks app: book covers, chapter scenes, memory-palace places, and the library hero image.

- `art/` holds 63 WebP illustrations.
- `art-map.json` maps each book cover, chapter, and memory-palace place to an image.

Image paths in `art-map.json` are relative to this folder, for example `art/cover-matthew.webp`.

## Animations

Character animations live in `public/animations/` so the app can serve them. Keep a single copy of each video there.

- Clips are silent 1280×720 MP4 files named `<book-slug>-<chapter>.mp4`, for example `matthew-1.mp4`.
- Matching poster stills are WebP files named `<book-slug>-<chapter>.webp`.
- `public/animations/index.json` lists each animated chapter.

Each object in the `chapters` array maps one chapter:

- `bookSlug` and `chapter` identify the chapter (same slug as the rest of this repo, plus the chapter number).
- `video` is the MP4 filename in `public/animations/`.
- `poster` is the WebP filename in `public/animations/`.
- `title`, `mainEvent`, and `durationSeconds` describe the clip.

To add a later batch, drop the new MP4 and WebP files into `public/animations/` and append their entries to `index.json`. Chapters that are not listed keep the still art from `art-map.json`.
