import { useMemo, useState } from "react";
import { searchCards } from "../lib/content.js";
import ChapterScene from "../components/ChapterScene.jsx";
import { IconSearch } from "../components/Icons.jsx";

export default function Search({ data, navigate }) {
  const [query, setQuery] = useState("");
  const results = useMemo(() => searchCards(data, query), [data, query]);

  return (
    <div className="page search-page">
      <header className="page-head">
        <p className="eyebrow">{data.ui.appName}</p>
        <h1>{data.ui.search.title}</h1>
      </header>
      <label className="search-box">
        <IconSearch />
        <input
          type="search"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder={data.ui.search.placeholder}
          aria-label={data.ui.search.accessibleName}
        />
      </label>
      <div className="saved-list">
        {results.map((result) => (
          <button
            key={`${result.slug}-${result.number}`}
            type="button"
            className="saved-card"
            onClick={() => navigate(`/card/${result.slug}/${result.number}`)}
          >
            <ChapterScene data={data} slug={result.slug} number={result.number} alt="" />
            <span>
              <em>
                {result.bookName} {result.number}
              </em>
              <strong>{result.title}</strong>
              <small>{result.snippet}</small>
            </span>
          </button>
        ))}
      </div>
    </div>
  );
}
