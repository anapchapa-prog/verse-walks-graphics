import { useMemo, useState } from "react";
import { fill, retelling } from "../lib/content.js";
import { buildQuiz } from "../lib/quiz.js";

export default function Quiz({ data, slug, navigate, onFinish }) {
  const book = data.booksBySlug[slug];
  const questions = useMemo(() => (book ? buildQuiz(data, book) : []), [data, book]);
  const [index, setIndex] = useState(0);
  const [picked, setPicked] = useState(null);
  const [score, setScore] = useState(0);
  const [done, setDone] = useState(false);

  if (!book) return null;
  const ui = data.ui.quiz;
  const question = questions[index];

  const choose = (option) => {
    if (picked) return;
    setPicked(option);
    if (option === question.correct) setScore((value) => value + 1);
  };

  const next = () => {
    if (index === questions.length - 1) {
      onFinish(slug, score, questions.length);
      setDone(true);
      return;
    }
    setIndex(index + 1);
    setPicked(null);
  };

  if (done) {
    return (
      <div className="page quiz-page">
        <header className="subhead">
          <button type="button" className="back-link" onClick={() => navigate("/practice")}>
            {data.ui.walk.back}
          </button>
          <h1>{fill(ui.headerFormat, { book: book.name })}</h1>
        </header>
        <section className="finish-card">
          <h2>
            {score} / {questions.length}
          </h2>
          <button type="button" className="primary-btn" onClick={() => navigate("/practice")}>
            {data.ui.walk.done}
          </button>
        </section>
      </div>
    );
  }

  if (!question) return null;

  return (
    <div className="page quiz-page">
      <header className="subhead">
        <button type="button" className="back-link" onClick={() => navigate("/practice")}>
          {data.ui.walk.back}
        </button>
        <h1>{fill(ui.headerFormat, { book: book.name })}</h1>
      </header>
      <p className="eyebrow">{fill(ui.questionFormat, { n: index + 1, total: questions.length })}</p>
      <h2 className="quiz-prompt">
        {fill(ui.questionPromptFormat, {
          book: book.name,
          chapter: question.chapter.number,
          title: question.chapter.title,
        })}
      </h2>
      <div className="choice-list">
        {question.options.map((option) => {
          let stateClass = "";
          if (picked) {
            if (option === question.correct) stateClass = "is-correct";
            else if (option === picked) stateClass = "is-wrong";
          }
          return (
            <button key={option} type="button" className={`choice ${stateClass}`} onClick={() => choose(option)}>
              {option}
            </button>
          );
        })}
      </div>
      {picked && (
        <section className="quiz-feedback">
          <p>
            {picked === question.correct ? `${ui.correctPrefix} ` : ""}
            {retelling(question.chapter)}
          </p>
          <button type="button" className="primary-btn" onClick={next}>
            {index === questions.length - 1 ? data.ui.walk.done : ui.nextQuestion}
          </button>
        </section>
      )}
    </div>
  );
}
