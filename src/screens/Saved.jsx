import { chapterImage } from "../lib/content.js";

export default function Saved({ data, state, navigate }) {
  const cards = state.saved
    .map((key) => {
      const split = key.lastIndexOf("-");
      const slug = key.slice(0, split);
      const number = Number(key.slice(split + 1));
      const book = data.booksBySlug[slug];
      const chapter = book?.chapters.find((item) => item.number === number);
      if (!book || !chapter) return null;
      return { slug, number, book, chapter };
    })
    .filter(Boolean);

  return (
    <div className="page saved-page">
      <header className="page-head">
        <p className="eyebrow">{data.ui.appName}</p>
        <h1>{data.ui.saved.title}</h1>
      </header>
      {cards.length === 0 ? (
        <p className="empty-state">{data.ui.saved.empty}</p>
      ) : (
        <div className="saved-list">
          {cards.map((card) => (
            <button
              key={`${card.slug}-${card.number}`}
              type="button"
              className="saved-card"
              onClick={() => navigate(`/card/${card.slug}/${card.number}`)}
            >
              <img src={chapterImage(data, card.slug, card.number)} alt="" loading="lazy" decoding="async" />
              <span>
                <em>
                  {card.book.name} {card.number}
                </em>
                <strong>{card.chapter.title}</strong>
              </span>
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
