import { useEffect, useRef, useState } from "react";
import { chapterAnimation, chapterImage } from "../lib/content.js";
import KenBurns from "./KenBurns.jsx";

export default function ChapterScene({
  data,
  slug,
  number,
  alt = "",
  eager = false,
  sceneIndex = 0,
  kenBurns = false,
  className = "",
}) {
  const animation = chapterAnimation(data, slug, number);
  if (!animation) {
    if (kenBurns) {
      return (
        <KenBurns
          src={chapterImage(data, slug, number)}
          alt={alt}
          eager={eager}
          sceneIndex={sceneIndex}
          className={className}
        />
      );
    }
    return (
      <img
        src={chapterImage(data, slug, number)}
        alt={alt}
        loading={eager ? "eager" : "lazy"}
        decoding="async"
        className={className}
      />
    );
  }

  return (
    <ChapterVideo
      video={animation.video}
      poster={animation.poster}
      alt={alt}
      eager={eager}
      fill={kenBurns}
      className={className}
    />
  );
}

function ChapterVideo({ video, poster, alt, eager, fill, className }) {
  const wrapRef = useRef(null);
  const videoRef = useRef(null);
  const [active, setActive] = useState(Boolean(eager));

  useEffect(() => {
    setActive(Boolean(eager));
  }, [eager, video]);

  useEffect(() => {
    if (eager || active) return undefined;
    const node = wrapRef.current;
    if (!node || typeof IntersectionObserver === "undefined") {
      setActive(true);
      return undefined;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setActive(true);
          observer.disconnect();
        }
      },
      { rootMargin: "160px 0px" },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, [eager, active, video]);

  useEffect(() => {
    const el = videoRef.current;
    if (!el || !active) return undefined;
    el.muted = true;
    el.defaultMuted = true;
    el.playsInline = true;
    el.setAttribute("playsinline", "");
    el.setAttribute("webkit-playsinline", "");
    const play = () => {
      const attempt = el.play();
      if (attempt && typeof attempt.catch === "function") attempt.catch(() => {});
    };
    play();
    el.addEventListener("loadeddata", play);
    el.addEventListener("canplay", play);
    return () => {
      el.removeEventListener("loadeddata", play);
      el.removeEventListener("canplay", play);
    };
  }, [active, video]);

  return (
    <div
      ref={wrapRef}
      className={`chapter-video ${fill ? "chapter-video-fill" : ""} ${className}`.trim()}
    >
      <video
        ref={videoRef}
        poster={poster || undefined}
        muted
        loop
        playsInline
        autoPlay={active}
        preload={active ? "metadata" : "none"}
        disablePictureInPicture
        aria-label={alt || undefined}
        aria-hidden={alt ? undefined : true}
      >
        {active ? <source src={video} type="video/mp4" /> : null}
      </video>
    </div>
  );
}
