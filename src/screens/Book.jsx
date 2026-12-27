import { bookCover, chapterKey, fill } from "../lib/content.js";
import { bookReadCount } from "../lib/storage.js";
import ChapterScene from "../components/ChapterScene.jsx";
import KenBurns from "../components/KenBurns.jsx";
import ProgressBar from "../components/ProgressBar.jsx";

export default function Book({ data, state, slug, navigate }) {
  const book = data.booksBySlug[slug];
  if (!book) return null;
  const done = bookReadCount(state, book);

  return (
    <div className="page book-page">
      <button type="button" className="back-link" onClick={() => navigate("/library")}>
        {data.ui.book.back}
      </button>
      <section className="book-hero">
        <KenBurns src={bookCover(data, slug)} alt={book.name} eager className="book-hero-art" />
        <div>
          <p className="eyebrow">{book.group}</p>
          <h1>{book.name}</h1>
          <p>{book.summary}</p>
          <div className="book-progress">
            <span>{fill(data.ui.library.progressFormat, { read: done, total: book.chapterCount })}</span>
            <ProgressBar value={done} max={book.chapterCount} label={book.name} />
          </div>
        </div>
      </section>
      <ol className="chapter-list">
        {book.chapters.map((chapter) => {
          const read = Boolean(state.read[chapterKey(slug, chapter.number)]);
          return (
            <li key={chapter.number}>
              <button type="button" className={`chapter-row ${read ? "is-read" : ""}`} onClick={() => navigate(`/card/${slug}/${chapter.number}`)}>
                <ChapterScene data={data} slug={slug} number={chapter.number} alt="" />
                <span className="chapter-num">{chapter.number}</span>
                <span className="chapter-title">{chapter.title}</span>
              </button>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
