const base = { viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', strokeWidth: 1.8, 'aria-hidden': true };

export const SearchIcon = ({ size = 18 }) => (
  <svg width={size} height={size} {...base}><circle cx="11" cy="11" r="7" /><path d="m20 20-4-4" /></svg>
);
export const SlidersIcon = () => (
  <svg width="20" height="20" {...base}><path d="M4 7h10M18 7h2M4 17h2M10 17h10" /><circle cx="16" cy="7" r="2" /><circle cx="8" cy="17" r="2" /></svg>
);
export const PinIcon = () => (
  <svg width="28" height="28" {...base} stroke="#D77950"><path d="M12 21s7-6.2 7-11.5A7 7 0 0 0 5 9.5C5 14.8 12 21 12 21z" /><circle cx="12" cy="9.5" r="2.5" /></svg>
);
