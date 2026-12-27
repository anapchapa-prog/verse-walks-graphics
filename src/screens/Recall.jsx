import { useMemo, useState } from "react";
import { artUrl, fill, walkPlaces } from "../lib/content.js";
import { shufflePlaces } from "../lib/quiz.js";
import KenBurns from "../components/KenBurns.jsx";

export default function Recall({ data, walkId, navigate, onComplete }) {
  const walk = data.walksById[walkId];
  const places = walk ? walkPlaces(data, walk.id) : [];
  const [index, setIndex] = useState(0);
  const [picked, setPicked] = useState(null);
  const [score, setScore] = useState(0);
  const [done, setDone] = useState(false);
  const options = useMemo(() => (walk ? shufflePlaces(walk.steps.map((step) => step.place)) : []), [walk, index]);

  if (!walk) return null;
  const book = data.booksBySlug[walk.book];
  const current = walk.steps[index];
  const image = places.find((place) => place.step === current.step);

  const choose = (place) => {
    if (picked) return;
    setPicked(place);
    if (place === current.place) setScore((value) => value + 1);
  };

  const advance = () => {
    if (index === walk.steps.length - 1) {
      onComplete(walk.id);
      setDone(true);
      return;
    }
    setIndex(index + 1);
    setPicked(null);
  };

  if (done) {
    return (
      <div className="page recall-page">
        <header className="subhead">
          <button type="button" className="back-link" onClick={() => navigate("/practice")}>
            {data.ui.walk.back}
          </button>
          <h1>{fill(data.ui.recall.headerFormat, { book: book.name, chapter: walk.chapter })}</h1>
        </header>
        <section className="finish-card">
          <p className="eyebrow">{data.ui.recall.prompt}</p>
          <h2>
            {score} / {walk.steps.length}
          </h2>
          <button type="button" className="primary-btn" onClick={() => navigate("/practice")}>
            {data.ui.walk.done}
          </button>
        </section>
      </div>
    );
  }

  return (
    <div className="page recall-page">
      <header className="subhead">
        <button type="button" className="back-link" onClick={() => navigate("/practice")}>
          {data.ui.walk.back}
        </button>
        <h1>{fill(data.ui.recall.headerFormat, { book: book.name, chapter: walk.chapter })}</h1>
      </header>

      <p className="eyebrow">{fill(data.ui.recall.pictureFormat, { n: index + 1, total: walk.steps.length })}</p>
      <KenBurns src={artUrl(image?.image)} alt="" eager className="recall-art" />
      <h2 className="recall-prompt">{data.ui.recall.prompt}</h2>

      <div className="choice-list">
        {options.map((place) => {
          let stateClass = "";
          if (picked) {
            if (place === current.place) stateClass = "is-correct";
            else if (place === picked) stateClass = "is-wrong";
          }
          return (
            <button key={place} type="button" className={`choice ${stateClass}`} onClick={() => choose(place)}>
              {place}
            </button>
          );
        })}
      </div>

      {picked && (
        <button type="button" className="primary-btn" onClick={advance}>
          {index === walk.steps.length - 1 ? data.ui.walk.finish : data.ui.walk.next}
        </button>
      )}

      <div className="dots" aria-hidden="true">
        {walk.steps.map((step, stepIndex) => (
          <span key={step.step} className={`dot ${stepIndex === index ? "is-on" : ""}`} />
        ))}
      </div>
    </div>
  );
}
