export function OrnamentDivider() {
  return (
    <div
      className="flex items-center justify-center gap-4 py-2 select-none"
      aria-hidden="true"
    >
      <span className="h-px w-full max-w-[140px] bg-lilac-border" />
      <svg
        width="36"
        height="14"
        viewBox="0 0 36 14"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="text-lilac-ornament shrink-0"
      >
        <path
          d="M18 1L23.5 7L18 13L12.5 7L18 1Z"
          stroke="currentColor"
          strokeWidth="1.25"
        />
        <circle cx="18" cy="7" r="2" fill="currentColor" />
        <path d="M2 7H9M27 7H34" stroke="currentColor" strokeWidth="1.25" strokeLinecap="round" />
      </svg>
      <span className="h-px w-full max-w-[140px] bg-lilac-border" />
    </div>
  );
}
