import { chapterKey } from "../lib/content.js";
import ChapterCard from "../components/ChapterCard.jsx";
import { IconBack } from "../components/Icons.jsx";

export default function CardPage({ data, state, slug, number, navigate, onToggleSave, onOpen }) {
  const book = data.booksBySlug[slug];
  const chapter = book?.chapters.find((item) => item.number === Number(number));
  if (!book || !chapter) return null;

  return (
    <div className="page card-page">
      <button type="button" className="back-link" onClick={() => navigate(`/book/${slug}`)}>
        <IconBack />
        {book.name}
      </button>
      <ChapterCard
        data={data}
        book={book}
        chapter={chapter}
        saved={state.saved.includes(chapterKey(slug, chapter.number))}
        onToggleSave={() => onToggleSave(slug, chapter.number)}
        onChapterChange={(next) => {
          onOpen(slug, next);
          navigate(`/card/${slug}/${next}`);
        }}
      />
    </div>
  );
}
