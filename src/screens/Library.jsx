import { artUrl, bookCover, fill } from "../lib/content.js";
import { bookReadCount, readCount } from "../lib/storage.js";
import KenBurns from "../components/KenBurns.jsx";
import ProgressBar from "../components/ProgressBar.jsx";

export default function Library({ data, state, navigate }) {
  const read = readCount(state);
  return (
    <div className="page library-page">
      <section className="hero">
        <KenBurns src={artUrl(data.artMap.hero)} alt={data.ui.library.title} eager className="hero-art" />
        <div className="hero-copy">
          <p className="eyebrow">{data.ui.appName}</p>
          <h1>{data.ui.library.title}</h1>
          <p>{data.ui.library.subtitle}</p>
          <div className="hero-progress">
            <span>{fill(data.ui.library.progressFormat, { read, total: data.progress.totalChapters })}</span>
            <ProgressBar value={read} max={data.progress.totalChapters} label={data.ui.library.title} />
          </div>
        </div>
      </section>

      {data.library.groups.map((group) => (
        <section key={group.name} className="book-group">
          <h2>{group.name}</h2>
          <div className="book-grid">
            {group.books.map((slug) => {
              const book = data.booksBySlug[slug];
              const done = bookReadCount(state, book);
              return (
                <button key={slug} type="button" className="book-card" onClick={() => navigate(`/book/${slug}`)}>
                  <KenBurns src={bookCover(data, slug)} alt="" className="book-cover" />
                  <div className="book-copy">
                    <h3>{book.name}</h3>
                    <p>{book.summary}</p>
                    <div className="book-progress">
                      <span>{fill(data.ui.library.progressFormat, { read: done, total: book.chapterCount })}</span>
                      <ProgressBar value={done} max={book.chapterCount} label={book.name} />
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </section>
      ))}
    </div>
  );
}
