export function Logo({ compact = false }: { compact?: boolean }) {
  return (
    <span className="logo">
      <svg
        className="logo-mark"
        viewBox="0 0 40 40"
        width="34"
        height="34"
        role="img"
        aria-label="Nabd"
      >
        <rect width="40" height="40" rx="12" fill="currentColor" />
        <path
          d="M7 21h6.4l2.6-7 4.2 14 3.4-9.5 2 2.5H33"
          fill="none"
          stroke="#FBF8F3"
          strokeWidth="2.6"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
      {!compact && (
        <span className="logo-text">
          <span className="logo-name">Nabd</span>
          <span className="logo-ar" lang="ar" dir="rtl">
            نبض
          </span>
        </span>
      )}
    </span>
  );
}
