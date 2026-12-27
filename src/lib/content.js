// Locale files share one shape so a Spanish edition can be added later
// as /data/es.json without changing the screens. English is the only
// locale loaded for now.
const LOCALE_FILES = {
  en: {
    content: "/data/en.json",
    artMap: "/data/art-map.json",
  },
};

export const ACTIVE_LOCALE = "en";

export function artUrl(path) {
  if (!path) return "";
  return path.startsWith("/") ? path : `/${path}`;
}

export function chapterKey(slug, number) {
  return `${slug}-${number}`;
}

function indexContent(content, artMap) {
  const booksBySlug = Object.fromEntries(content.books.map((book) => [book.slug, book]));
  const flatChapters = [];
  for (const book of content.books) {
    for (const chapter of book.chapters) {
      flatChapters.push({
        slug: book.slug,
        bookName: book.name,
        number: chapter.number,
        title: chapter.title,
        key: chapterKey(book.slug, chapter.number),
      });
    }
  }

  const walks = content.walks.map((walk) => normalizeWalk(walk, content.walks[0], content.ui.walk));

  return {
    ...content,
    artMap,
    booksBySlug,
    flatChapters,
    walks,
    walksById: Object.fromEntries(walks.map((walk) => [walk.id, walk])),
  };
}

function normalizeWalk(walk, template, walkUi) {
  const finish = walk.finish || {
    label: walkUi.finishLabel,
    coreIdea: walk.coreIdea,
    message: template.finish?.message || "",
    buttons: template.finish?.buttons || [walkUi.testRecall, walkUi.done],
  };
  return { ...walk, finish };
}

export async function loadLocale(locale = ACTIVE_LOCALE) {
  const files = LOCALE_FILES[locale];
  if (!files) {
    throw new Error(`Locale ${locale} is not available`);
  }
  const [content, artMap, animations] = await Promise.all([
    fetch(files.content).then((res) => {
      if (!res.ok) throw new Error("Could not load cards");
      return res.json();
    }),
    fetch(files.artMap).then((res) => {
      if (!res.ok) throw new Error("Could not load artwork map");
      return res.json();
    }),
    fetch("/animations/index.json")
      .then((res) => (res.ok ? res.json() : { chapters: [] }))
      .catch(() => ({ chapters: [] })),
  ]);
  return { ...indexContent(content, artMap), animations: indexAnimations(animations) };
}

function animationUrl(path) {
  if (!path) return "";
  if (path.startsWith("/") || path.startsWith("http")) return path;
  return `/animations/${path.replace(/^animations\//, "")}`;
}

function indexAnimations(index) {
  const byKey = {};
  for (const entry of index?.chapters || []) {
    if (!entry?.bookSlug || entry.chapter == null || !entry.video) continue;
    byKey[chapterKey(entry.bookSlug, entry.chapter)] = {
      video: animationUrl(entry.video),
      poster: animationUrl(entry.poster),
    };
  }
  return byKey;
}

export function chapterImage(data, slug, number) {
  const entry = data.artMap.chapters[chapterKey(slug, number)];
  if (entry?.image) return artUrl(entry.image);
  return artUrl(data.artMap.bookCovers[slug]);
}

export function chapterAnimation(data, slug, number) {
  return data.animations?.[chapterKey(slug, number)] || null;
}

export function bookCover(data, slug) {
  return artUrl(data.artMap.bookCovers[slug]);
}

export function walkPlaces(data, walkId) {
  return data.artMap.memoryPalace[walkId] || [];
}

export function fill(template, vars) {
  return String(template).replace(/\{(\w+)\}/g, (_, key) => (vars[key] ?? ""));
}

export function retelling(chapter) {
  return chapter.scenes.join(" ");
}

// Today's card begins at Acts 13 and advances one Acts chapter each local day.
const TODAY_EPOCH = Date.UTC(2026, 11, 27);

export function todaysCard(now = new Date()) {
  const today = Date.UTC(now.getFullYear(), now.getMonth(), now.getDate());
  const days = Math.round((today - TODAY_EPOCH) / 86400000);
  const offset = ((days % 28) + 28) % 28;
  const number = ((13 - 1 + offset) % 28) + 1;
  return { slug: "acts", number };
}

export function searchCards(data, query) {
  const q = query.trim().toLowerCase();
  if (!q) return [];
  const results = [];
  for (const book of data.books) {
    for (const chapter of book.chapters) {
      const haystack = [
        book.name,
        chapter.title,
        ...chapter.scenes,
        ...chapter.coreIdeas,
        ...chapter.quotes.map((quote) => `${quote.text} ${quote.reference}`),
      ]
        .join(" ")
        .toLowerCase();
      if (haystack.includes(q)) {
        const sceneHit = chapter.scenes.find((scene) => scene.toLowerCase().includes(q));
        const ideaHit = chapter.coreIdeas.find((idea) => idea.toLowerCase().includes(q));
        results.push({
          slug: book.slug,
          bookName: book.name,
          number: chapter.number,
          title: chapter.title,
          snippet: sceneHit || ideaHit || chapter.scenes[0],
        });
      }
    }
  }
  return results;
}
