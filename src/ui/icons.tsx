export const Arrow = () => (
  <svg aria-hidden="true" width="18" height="18" viewBox="0 0 18 18" fill="none" stroke="currentColor" strokeWidth="1.6">
    <path d="M2 9h13M10 4l5 5-5 5" />
  </svg>
);

export const ArrowBack = () => (
  <svg aria-hidden="true" width="16" height="16" viewBox="0 0 18 18" fill="none" stroke="currentColor" strokeWidth="1.6">
    <path d="M16 9H3M8 4L3 9l5 5" />
  </svg>
);

export const Speaker = ({ color }: { color: string }) => (
  <svg aria-hidden="true" width="16" height="16" viewBox="0 0 16 16" fill="none" stroke={color} strokeWidth="1.5">
    <path d="M2 6v4h3l4 3V3L5 6H2z" />
    <path d="M11.5 5.5a3.5 3.5 0 010 5" />
  </svg>
);

export const TourArrow = () => (
  <svg aria-hidden="true" width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="1.5">
    <path d="M2 7h9M7.5 3.5L11 7l-3.5 3.5" />
  </svg>
);
