function shuffle(list) {
  const copy = [...list];
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

export function buildQuiz(data, book) {
  const ideaPool = [];
  for (const other of data.books) {
    for (const chapter of other.chapters) {
      for (const idea of chapter.coreIdeas) {
        ideaPool.push({
          idea,
          slug: other.slug,
          number: chapter.number,
        });
      }
    }
  }

  const order = shuffle(book.chapters);
  const questions = [];
  let cursor = 0;
  while (questions.length < 5 && cursor < 40) {
    const chapter = order[cursor % order.length];
    cursor += 1;
    const correct = chapter.coreIdeas[questions.length % chapter.coreIdeas.length];
    const distractors = [];
    for (const item of shuffle(ideaPool)) {
      if (item.idea === correct) continue;
      if (item.slug === book.slug && item.number === chapter.number) continue;
      if (distractors.includes(item.idea)) continue;
      distractors.push(item.idea);
      if (distractors.length === 3) break;
    }
    if (distractors.length < 3) continue;
    questions.push({
      chapter,
      correct,
      options: shuffle([correct, ...distractors]),
    });
  }
  return questions;
}

export function shufflePlaces(places) {
  return shuffle(places);
}
