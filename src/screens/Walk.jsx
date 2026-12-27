import { useState } from "react";
import { artUrl, fill, walkPlaces } from "../lib/content.js";
import KenBurns from "../components/KenBurns.jsx";
import QuoteBlock from "../components/QuoteBlock.jsx";
import { IconNext } from "../components/Icons.jsx";

export default function Walk({ data, walkId, navigate, onComplete }) {
  const walk = data.walksById[walkId];
  const [step, setStep] = useState(0);
  const [finished, setFinished] = useState(false);
  if (!walk) return null;

  const book = data.booksBySlug[walk.book];
  const places = walkPlaces(data, walk.id);
  const current = walk.steps[step];
  const image = places.find((place) => place.step === current.step);
  const last = step === walk.steps.length - 1;

  const finishWalk = () => {
    onComplete(walk.id);
    setFinished(true);
  };

  if (finished) {
    return (
      <div className="page walk-page">
        <header className="subhead">
          <button type="button" className="back-link" onClick={() => navigate("/practice")}>
            {data.ui.walk.back}
          </button>
          <h1>{fill(data.ui.walk.headerFormat, { book: book.name, chapter: walk.chapter })}</h1>
        </header>
        <section className="finish-card">
          <p className="eyebrow">{walk.finish.label}</p>
          <h2>{walk.finish.coreIdea}</h2>
          <p>{walk.finish.message}</p>
          <div className="btn-row">
            <button type="button" className="primary-btn" onClick={() => navigate(`/recall/${walk.id}`)}>
              {data.ui.walk.testRecall}
            </button>
            <button type="button" className="secondary-btn" onClick={() => navigate("/practice")}>
              {data.ui.walk.done}
            </button>
          </div>
        </section>
      </div>
    );
  }

  return (
    <div className="page walk-page">
      <header className="subhead">
        <button type="button" className="back-link" onClick={() => navigate("/practice")}>
          {data.ui.walk.back}
        </button>
        <h1>{fill(data.ui.walk.headerFormat, { book: book.name, chapter: walk.chapter })}</h1>
      </header>

      <ol className="walk-path">
        {walk.steps.map((item, index) => (
          <li key={item.step} className={index === step ? "is-on" : index < step ? "is-done" : ""}>
            <button type="button" onClick={() => setStep(index)} aria-label={item.place}>
              <img src={artUrl(places[index]?.image)} alt="" loading="lazy" decoding="async" />
              <span>{index + 1}</span>
            </button>
          </li>
        ))}
      </ol>

      <article className="walk-step">
        <KenBurns src={artUrl(image?.image)} alt={current.place} eager sceneIndex={step} className="walk-art" />
        <div className="walk-copy">
          <span className="gold-badge">{current.step}</span>
          <p className="eyebrow">{current.place}</p>
          <h2>{current.cue}</h2>
          {current.verses && <p className="verse-range">{book.name} {walk.chapter}:{current.verses}</p>}
          <QuoteBlock quote={current.quote} highlight={current.highlight} />
        </div>
      </article>

      <div className="dots walk-dots" aria-hidden="true">
        {walk.steps.map((item, index) => (
          <span key={item.step} className={`dot ${index === step ? "is-on" : ""}`} />
        ))}
      </div>

      <div className="btn-row">
        <button type="button" className="secondary-btn" disabled={step === 0} onClick={() => setStep(step - 1)}>
          {data.ui.walk.back}
        </button>
        <button
          type="button"
          className="primary-btn"
          onClick={() => (last ? finishWalk() : setStep(step + 1))}
        >
          {last ? data.ui.walk.finish : data.ui.walk.next}
          {!last && <IconNext />}
        </button>
      </div>
    </div>
  );
}
