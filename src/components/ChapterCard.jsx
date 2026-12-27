import { useEffect, useRef, useState } from "react";
import { fill } from "../lib/content.js";
import ChapterScene from "./ChapterScene.jsx";
import QuoteBlock from "./QuoteBlock.jsx";
import { IconBookmark, IconNext } from "./Icons.jsx";

export default function ChapterCard({ data, book, chapter, saved, onToggleSave, onChapterChange }) {
  const [scene, setScene] = useState(0);
  const [paused, setPaused] = useState(false);
  const touchX = useRef(null);
  const total = chapter.scenes.length;
  const label = fill(data.ui.card.chapterLabelFormat, {
    BOOK: book.name.toUpperCase(),
    n: chapter.number,
    total: book.chapterCount,
  });

  useEffect(() => {
    setScene(0);
  }, [book.slug, chapter.number]);

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce || paused || total < 2) return undefined;
    const timer = window.setInterval(() => {
      setScene((current) => (current + 1) % total);
    }, 8500);
    return () => window.clearInterval(timer);
  }, [paused, total, book.slug, chapter.number]);

  const go = (next) => {
    setPaused(true);
    setScene((next + total) % total);
  };

  const onTouchStart = (event) => {
    touchX.current = event.changedTouches[0].clientX;
  };
  const onTouchEnd = (event) => {
    if (touchX.current == null) return;
    const dx = event.changedTouches[0].clientX - touchX.current;
    touchX.current = null;
    if (Math.abs(dx) < 40) return;
    go(scene + (dx < 0 ? 1 : -1));
  };

  const prevChapter = chapter.number > 1 ? chapter.number - 1 : null;
  const nextChapter = chapter.number < book.chapterCount ? chapter.number + 1 : null;

  return (
    <article className="chapter-card">
      <div className="card-layout">
        <div className="card-art-wrap" onTouchStart={onTouchStart} onTouchEnd={onTouchEnd}>
          <ChapterScene
            data={data}
            slug={book.slug}
            number={chapter.number}
            alt={chapter.title}
            eager
            kenBurns
            sceneIndex={scene}
            className="card-art"
          />
          <div className="card-art-caption">
            <span>{fill(data.ui.card.sceneLabelFormat, { n: scene + 1, total })}</span>
          </div>
        </div>

        <div className="card-body">
          <p className="eyebrow">{label}</p>
          <div className="card-title-row">
            <h2>{chapter.title}</h2>
            <button
              type="button"
              className={`save-btn ${saved ? "is-saved" : ""}`}
              aria-pressed={saved}
              onClick={onToggleSave}
            >
              <IconBookmark />
              <span>{data.ui.card.save}</span>
            </button>
          </div>

          <section
            className="scene-panel"
            onTouchStart={onTouchStart}
            onTouchEnd={onTouchEnd}
            aria-live="polite"
          >
            <p className="scene-kicker">{fill(data.ui.card.sceneLabelFormat, { n: scene + 1, total })}</p>
            <p key={`${book.slug}-${chapter.number}-${scene}`} className="scene-text">
              {chapter.scenes[scene]}
            </p>
            <div className="scene-controls">
              <button type="button" className="ghost-btn" onClick={() => go(scene - 1)} aria-label="Previous scene">
                <IconNext style={{ transform: "scaleX(-1)" }} />
              </button>
              <div className="dots" aria-hidden="true">
                {chapter.scenes.map((_, index) => (
                  <button
                    key={index}
                    type="button"
                    className={`dot ${index === scene ? "is-on" : ""}`}
                    onClick={() => go(index)}
                    aria-label={`Scene ${index + 1}`}
                  />
                ))}
              </div>
              <button type="button" className="ghost-btn" onClick={() => go(scene + 1)} aria-label="Next scene">
                <IconNext />
              </button>
            </div>
          </section>

          <section className="ideas-panel">
            <h3>{data.ui.card.coreIdeas}</h3>
            <ul>
              {chapter.coreIdeas.map((idea) => (
                <li key={idea}>{idea}</li>
              ))}
            </ul>
          </section>

          <section className="retelling">
            {chapter.scenes.map((text, index) => (
              <p key={text} className={index === scene ? "is-current" : ""}>
                {text}
              </p>
            ))}
          </section>

          <section className="quotes">
            {chapter.quotes.map((quote) => (
              <QuoteBlock key={quote.reference} quote={quote} />
            ))}
          </section>

          {onChapterChange && (
            <nav className="chapter-nav" aria-label="Chapters">
              <button type="button" className="ghost-btn" disabled={!prevChapter} onClick={() => onChapterChange(prevChapter)}>
                {book.name} {prevChapter || chapter.number}
              </button>
              <span>
                {fill(data.ui.book.chapterCounterFormat, { n: chapter.number, total: book.chapterCount })}
              </span>
              <button type="button" className="ghost-btn" disabled={!nextChapter} onClick={() => onChapterChange(nextChapter)}>
                {book.name} {nextChapter || chapter.number}
              </button>
            </nav>
          )}
        </div>
      </div>
    </article>
  );
}
