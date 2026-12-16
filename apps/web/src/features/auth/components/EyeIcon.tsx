type EyeIconProps = {
  hidden: boolean;
};

export function EyeIcon({ hidden }: EyeIconProps) {
  return hidden ? (
    <svg aria-hidden="true" viewBox="0 0 24 24" fill="none">
      <path
        d="M3 3l18 18M10.6 10.7a2 2 0 002.7 2.7M9.9 5.3A10.8 10.8 0 0112 5c5.2 0 8.5 4.4 9.5 6-.4.7-1.4 2.1-3 3.4M6.2 6.3C4.2 7.5 2.9 9.3 2.5 11c.6 1 3.9 6 9.5 6 1.1 0 2.1-.2 3-.6"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="1.6"
      />
    </svg>
  ) : (
    <svg aria-hidden="true" viewBox="0 0 24 24" fill="none">
      <path
        d="M2.5 12s3.3-6 9.5-6 9.5 6 9.5 6-3.3 6-9.5 6-9.5-6-9.5-6z"
        stroke="currentColor"
        strokeLinejoin="round"
        strokeWidth="1.6"
      />
      <circle cx="12" cy="12" r="2.5" stroke="currentColor" strokeWidth="1.6" />
    </svg>
  );
}
