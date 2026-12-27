import { chapterKey, fill, todaysCard } from "../lib/content.js";
import { readCount } from "../lib/storage.js";
import AnimatedNumber from "../components/AnimatedNumber.jsx";
import ChapterCard from "../components/ChapterCard.jsx";
import ProgressBar from "../components/ProgressBar.jsx";
import { IconBook, IconFlame, IconInfo, IconWalk } from "../components/Icons.jsx";

export default function Today({ data, state, navigate, onToggleSave }) {
  const today = todaysCard();
  const book = data.booksBySlug[today.slug];
  const chapter = book.chapters.find((item) => item.number === today.number);
  const read = readCount(state);
  const last = state.lastChapter;
  const continueBook = last ? data.booksBySlug[last.slug] : data.booksBySlug.matthew;
  const continueNumber = last ? last.number : 1;
  const links = data.ui.today.links;

  return (
    <div className="page today-page">
      <header className="page-head">
        <h1>{data.ui.today.title}</h1>
      </header>

      <section className="stat-row">
        <div className="stat-card">
          <strong>
            <AnimatedNumber value={read} /> / {data.progress.totalChapters}
          </strong>
          <span>{data.ui.today.chaptersReadLabel}</span>
          <ProgressBar value={read} max={data.progress.totalChapters} label={data.ui.today.chaptersReadLabel} />
        </div>
        <div className="stat-card">
          <strong className="stat-streak">
            <IconFlame />
            <AnimatedNumber value={state.streak.count} />
          </strong>
          <span>{data.ui.today.dayStreakLabel}</span>
        </div>
      </section>

      <ChapterCard
        data={data}
        book={book}
        chapter={chapter}
        saved={state.saved.includes(chapterKey(book.slug, chapter.number))}
        onToggleSave={() => onToggleSave(book.slug, chapter.number)}
      />

      <div className="action-stack">
        <button type="button" className="primary-btn" onClick={() => navigate(`/book/${book.slug}`)}>
          <IconBook />
          {fill(links[0], { n: today.number })}
        </button>
        <button type="button" className="secondary-btn" onClick={() => navigate("/practice")}>
          <IconWalk />
          {links[1]}
        </button>
        <button
          type="button"
          className="secondary-btn"
          onClick={() => navigate(`/card/${continueBook.slug}/${continueNumber}`)}
        >
          <IconBook />
          {fill(links[2], { book: continueBook.name, chapter: continueNumber })}
        </button>
        <button type="button" className="text-btn" onClick={() => navigate("/about")}>
          <IconInfo />
          {links[3]}
        </button>
      </div>

    </div>
  );
}
