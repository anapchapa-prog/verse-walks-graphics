import { useEffect, useMemo, useState } from "react";
import Ambient from "./components/Ambient.jsx";
import {
  IconLibrary,
  IconPractice,
  IconSaved,
  IconSearch,
  IconToday,
} from "./components/Icons.jsx";
import { chapterKey, fill, loadLocale, todaysCard } from "./lib/content.js";
import {
  completeWalk,
  loadState,
  markRead,
  recordQuiz,
  saveState,
  toggleSaved,
  touchStreak,
} from "./lib/storage.js";
import About from "./screens/About.jsx";
import Book from "./screens/Book.jsx";
import CardPage from "./screens/CardPage.jsx";
import Library from "./screens/Library.jsx";
import Practice from "./screens/Practice.jsx";
import Quiz from "./screens/Quiz.jsx";
import Recall from "./screens/Recall.jsx";
import Saved from "./screens/Saved.jsx";
import Search from "./screens/Search.jsx";
import Today from "./screens/Today.jsx";
import Walk from "./screens/Walk.jsx";
import Wallpaper from "./screens/Wallpaper.jsx";

const TABS = [
  { id: "today", path: "/today", icon: IconToday },
  { id: "library", path: "/library", icon: IconLibrary },
  { id: "practice", path: "/practice", icon: IconPractice },
  { id: "saved", path: "/saved", icon: IconSaved },
  { id: "search", path: "/search", icon: IconSearch },
];

function readRoute() {
  const raw = window.location.hash.replace(/^#/, "") || "/today";
  const parts = raw.split("/").filter(Boolean);
  return { parts, path: `/${parts.join("/")}` };
}

function tabFor(parts) {
  const head = parts[0] || "today";
  if (head === "book" || head === "card" || head === "about") return head === "about" ? "today" : "library";
  if (head === "walk" || head === "recall" || head === "wallpaper" || head === "quiz") return "practice";
  if (TABS.some((tab) => tab.id === head)) return head;
  return "today";
}

export default function App() {
  const [data, setData] = useState(null);
  const [error, setError] = useState("");
  const [route, setRoute] = useState(readRoute);
  const [state, setState] = useState(() => touchStreak(loadState()));

  useEffect(() => {
    loadLocale()
      .then(setData)
      .catch((err) => setError(err.message || "Could not load Verse Walks"));
  }, []);

  useEffect(() => {
    const onHash = () => setRoute(readRoute());
    window.addEventListener("hashchange", onHash);
    if (!window.location.hash) window.location.hash = "#/today";
    return () => window.removeEventListener("hashchange", onHash);
  }, []);

  useEffect(() => {
    saveState(state);
  }, [state]);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [route.path]);

  const navigate = (path) => {
    window.location.hash = `#${path}`;
  };

  const update = (fn) => setState((current) => fn(current));

  const openChapter = (slug, number) => {
    update((current) => markRead(current, slug, number));
  };

  useEffect(() => {
    if (!data) return;
    const [head, a, b] = route.parts;
    if (head === "today" || !head) {
      const card = todaysCard();
      openChapter(card.slug, card.number);
    } else if (head === "card" && a && b) {
      openChapter(a, Number(b));
    }
    // Mark the opened card as read once the route and data are ready.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [data, route.path]);

  const activeTab = tabFor(route.parts);

  const screen = useMemo(() => {
    if (!data) return null;
    const [head, a, b] = route.parts;
    const shared = { data, state, navigate };
    if (!head || head === "today") {
      return <Today {...shared} onToggleSave={(slug, number) => update((current) => toggleSaved(current, slug, number))} />;
    }
    if (head === "library") return <Library {...shared} />;
    if (head === "book") return <Book {...shared} slug={a} />;
    if (head === "card") {
      return (
        <CardPage
          {...shared}
          slug={a}
          number={b}
          onOpen={openChapter}
          onToggleSave={(slug, number) => update((current) => toggleSaved(current, slug, number))}
        />
      );
    }
    if (head === "practice") return <Practice {...shared} />;
    if (head === "walk") {
      return <Walk data={data} walkId={a} navigate={navigate} onComplete={(id) => update((current) => completeWalk(current, id))} />;
    }
    if (head === "recall") {
      return <Recall data={data} walkId={a} navigate={navigate} onComplete={(id) => update((current) => completeWalk(current, id))} />;
    }
    if (head === "wallpaper") return <Wallpaper data={data} walkId={a} mode={b || "full"} navigate={navigate} />;
    if (head === "quiz") {
      return <Quiz data={data} slug={a} navigate={navigate} onFinish={(slug, score, total) => update((current) => recordQuiz(current, slug, score, total))} />;
    }
    if (head === "saved") return <Saved {...shared} />;
    if (head === "search") return <Search data={data} navigate={navigate} />;
    if (head === "about") return <About data={data} navigate={navigate} />;
    return <Today {...shared} onToggleSave={(slug, number) => update((current) => toggleSaved(current, slug, number))} />;
  }, [data, route.parts, state]);

  if (error) {
    return (
      <div className="boot">
        <p>{error}</p>
      </div>
    );
  }

  if (!data) {
    return (
      <div className="boot">
        <p>Verse Walks</p>
      </div>
    );
  }

  return (
    <>
      <Ambient />
      <div className="app-shell">
      <header className="topbar">
        <button type="button" className="brand" onClick={() => navigate("/today")}>
          {data.ui.appName}
        </button>
        <span className="streak-pill">{fill(data.ui.streakLabel, { n: state.streak.count })}</span>
      </header>
      <main className="stage" key={route.path}>
        {screen}
      </main>
      <nav className="tabbar" aria-label="Primary">
        {TABS.map((tab, index) => {
          const Icon = tab.icon;
          const label = data.ui.tabs[index];
          const current = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              className={current ? "is-active" : ""}
              aria-current={current ? "page" : undefined}
              onClick={() => navigate(tab.path)}
            >
              <Icon />
              <span>{label}</span>
            </button>
          );
        })}
      </nav>
      </div>
    </>
  );
}
