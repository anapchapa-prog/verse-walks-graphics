import { artUrl, walkPlaces } from "../lib/content.js";
import { walkStatus } from "../lib/storage.js";
import { IconPractice } from "../components/Icons.jsx";

export default function Practice({ data, state, navigate }) {
  const ui = data.ui.practice;
  return (
    <div className="page practice-page">
      <header className="page-head">
        <p className="eyebrow">{data.ui.appName}</p>
        <h1>{ui.title}</h1>
        <p className="lede">{ui.intro}</p>
      </header>

      <section>
        <h2 className="section-label">{ui.memoryPalaces}</h2>
        <div className="palace-grid">
          {data.walks.map((walk) => {
            const places = walkPlaces(data, walk.id);
            return (
              <article key={walk.id} className="palace-card">
                <div className="palace-path" aria-hidden="true">
                  {places.map((place, index) => (
                    <span key={place.step} className="palace-node">
                      <img src={artUrl(place.image)} alt="" loading="lazy" decoding="async" />
                      {index < places.length - 1 && <i />}
                    </span>
                  ))}
                </div>
                <h3>{walk.title}</h3>
                <p className="palace-status">{walkStatus(state, walk.id, ui.notPractised)}</p>
                <p className="palace-places">{walk.placesSummary}</p>
                <div className="btn-row">
                  <button type="button" className="primary-btn" onClick={() => navigate(`/walk/${walk.id}`)}>
                    {ui.walkButtons[0]}
                  </button>
                  <button type="button" className="secondary-btn" onClick={() => navigate(`/recall/${walk.id}`)}>
                    {ui.walkButtons[1]}
                  </button>
                </div>
                <div className="btn-row three">
                  <button type="button" className="ghost-btn" onClick={() => navigate(`/wallpaper/${walk.id}/full`)}>
                    {ui.wallpaperButtons[0]}
                  </button>
                  <button type="button" className="ghost-btn" onClick={() => navigate(`/wallpaper/${walk.id}/places`)}>
                    {ui.wallpaperButtons[1]}
                  </button>
                  <button type="button" className="ghost-btn" onClick={() => navigate(`/wallpaper/${walk.id}/pictures`)}>
                    {ui.wallpaperButtons[2]}
                  </button>
                </div>
              </article>
            );
          })}
        </div>
        <p className="lede">{ui.moreChaptersNote}</p>
      </section>

      <section>
        <h2 className="section-label">{ui.bookQuizzes}</h2>
        <div className="quiz-grid">
          {data.books.map((book) => (
            <button key={book.slug} type="button" className="quiz-row" onClick={() => navigate(`/quiz/${book.slug}`)}>
              <IconPractice />
              <span>
                <strong>{book.name}</strong>
                <em>{ui.quizSubtitle}</em>
              </span>
            </button>
          ))}
        </div>
      </section>
    </div>
  );
}
