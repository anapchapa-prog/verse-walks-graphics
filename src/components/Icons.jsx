const base = {
  width: 22,
  height: 22,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.7,
  strokeLinecap: "round",
  strokeLinejoin: "round",
  "aria-hidden": true,
};

export function IconToday(props) {
  return (
    <svg {...base} {...props}>
      <circle cx="12" cy="12" r="4" />
      <path d="M12 3v2M12 19v2M4.2 4.2l1.4 1.4M18.4 18.4l1.4 1.4M3 12h2M19 12h2M4.2 19.8l1.4-1.4M18.4 5.6l1.4-1.4" />
    </svg>
  );
}

export function IconLibrary(props) {
  return (
    <svg {...base} {...props}>
      <path d="M5 4h5v16H5zM14 4h5v16h-5z" />
      <path d="M10 7h4" />
    </svg>
  );
}

export function IconPractice(props) {
  return (
    <svg {...base} {...props}>
      <path d="M4 18c3-8 5-8 8 0 3-8 5-8 8 0" />
      <circle cx="7" cy="8" r="1.4" fill="currentColor" stroke="none" />
      <circle cx="12" cy="6" r="1.4" fill="currentColor" stroke="none" />
      <circle cx="17" cy="8" r="1.4" fill="currentColor" stroke="none" />
    </svg>
  );
}

export function IconSaved(props) {
  return (
    <svg {...base} {...props}>
      <path d="M7 4h10v16l-5-3-5 3z" />
    </svg>
  );
}

export function IconSearch(props) {
  return (
    <svg {...base} {...props}>
      <circle cx="11" cy="11" r="6" />
      <path d="M16 16l4 4" />
    </svg>
  );
}

export function IconBookmark(props) {
  return (
    <svg {...base} {...props}>
      <path d="M7 4h10v16l-5-3-5 3z" />
    </svg>
  );
}

export function IconBack(props) {
  return (
    <svg {...base} {...props}>
      <path d="M15 5l-7 7 7 7" />
    </svg>
  );
}

export function IconNext(props) {
  return (
    <svg {...base} {...props}>
      <path d="M9 5l7 7-7 7" />
    </svg>
  );
}

export function IconBook(props) {
  return (
    <svg {...base} {...props}>
      <path d="M4 5h7a3 3 0 0 1 3 3v11H7a3 3 0 0 0-3 3z" />
      <path d="M20 5h-7a3 3 0 0 0-3 3v11h7a3 3 0 0 1 3 3z" />
    </svg>
  );
}

export function IconWalk(props) {
  return (
    <svg {...base} {...props}>
      <circle cx="12" cy="5" r="2" />
      <path d="M9 21l2-7-2-3 4-2 3 3 2 1" />
      <path d="M11 14l-3 3" />
    </svg>
  );
}

export function IconFlame(props) {
  return (
    <svg {...base} {...props}>
      <path d="M12 3c2 4-1 5 1 8 3-1 5-4 4-7 4 3 5 8 2 12a7 7 0 1 1-12-2c1-3 3-4 5-11z" />
    </svg>
  );
}

export function IconInfo(props) {
  return (
    <svg {...base} {...props}>
      <circle cx="12" cy="12" r="8" />
      <path d="M12 11v5M12 8h.01" />
    </svg>
  );
}

export function IconDownload(props) {
  return (
    <svg {...base} {...props}>
      <path d="M12 4v11M8 11l4 4 4-4M5 19h14" />
    </svg>
  );
}
