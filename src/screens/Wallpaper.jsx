import { useEffect, useState } from "react";
import { artUrl, walkPlaces } from "../lib/content.js";
import { canvasToBlob, composeWallpaper } from "../lib/wallpaper.js";
import { IconDownload } from "../components/Icons.jsx";

const MODE_TITLE = {
  full: "Wallpaper",
  places: "Places only",
  pictures: "Pictures only",
};

export default function Wallpaper({ data, walkId, mode, navigate }) {
  const walk = data.walksById[walkId];
  const [url, setUrl] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    if (!walk) return undefined;
    let objectUrl = "";
    let cancelled = false;
    const places = walkPlaces(data, walk.id);
    composeWallpaper({
      mode,
      title: `${data.booksBySlug[walk.book].name} ${walk.chapter}`,
      places: walk.steps.map((step) => step.place),
      images: places.map((place) => artUrl(place.image)),
    })
      .then((canvas) => canvasToBlob(canvas))
      .then((blob) => {
        if (cancelled || !blob) return;
        objectUrl = URL.createObjectURL(blob);
        setUrl(objectUrl);
      })
      .catch(() => {
        if (!cancelled) setError("The picture could not be composed.");
      });
    return () => {
      cancelled = true;
      if (objectUrl) URL.revokeObjectURL(objectUrl);
    };
  }, [data, walk, mode]);

  if (!walk) return null;
  const book = data.booksBySlug[walk.book];

  return (
    <div className="page wallpaper-page">
      <header className="subhead">
        <button type="button" className="back-link" onClick={() => navigate("/practice")}>
          {data.ui.walk.back}
        </button>
        <h1>
          {book.name} {walk.chapter} · {MODE_TITLE[mode] || data.ui.practice.wallpaperButtons[0]}
        </h1>
      </header>
      <p className="lede">{data.ui.wallpaper.instructions}</p>
      {error && <p className="lede">{error}</p>}
      {url && (
        <>
          <img className="wallpaper-preview" src={url} alt={`${book.name} ${walk.chapter} wallpaper`} />
          <div className="btn-row">
            <a className="secondary-btn" href={url} target="_blank" rel="noreferrer">
              {data.ui.wallpaper.openFullSize}
            </a>
            <a className="primary-btn" href={url} download={`wallpaper-${walk.id}-${mode}.jpg`} aria-label={data.ui.wallpaper.openFullSize}>
              <IconDownload />
              {data.ui.practice.wallpaperButtons[mode === "places" ? 1 : mode === "pictures" ? 2 : 0]}
            </a>
          </div>
        </>
      )}
    </div>
  );
}
