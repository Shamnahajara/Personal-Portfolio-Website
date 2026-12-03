export function ArrowRightIcon({ size = 13, className = '' }: { size?: number; className?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 13 13" fill="none" className={className} aria-hidden="true">
      <path d="M1.5 6.5h10M6.5 1.5l5 5-5 5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function MailIcon({ size = 14 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 14 14" fill="none" aria-hidden="true">
      <path d="M1.5 3.5L7 7.5l5.5-4M1.5 3.5h11v8h-11v-8z" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function CopyIcon({ size = 14 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <rect x="5" y="5" width="9" height="9" rx="1.5" stroke="currentColor" strokeWidth="1.4" />
      <path d="M11 3.5V3a1.5 1.5 0 0 0-1.5-1.5H3A1.5 1.5 0 0 0 1.5 3v6.5A1.5 1.5 0 0 0 3 11h.5" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
    </svg>
  );
}

export function CheckIcon({ size = 14 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <path d="M3.2 8.4L6.4 11.6L12.8 4.8" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function LinkedInIcon({ size = 14 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 14 14" fill="none" aria-hidden="true">
      <rect x="1" y="1" width="3.5" height="12" rx="0.5" stroke="currentColor" strokeWidth="1.4" />
      <circle cx="2.75" cy="2.75" r="1" fill="currentColor" />
      <path d="M6.5 5.5v8M6.5 7.5C6.5 6 8 5 9.5 5c1.5 0 3 1 3 3v4.5" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
    </svg>
  );
}

export function GitHubIcon({ size = 14 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 14 14" fill="none" aria-hidden="true">
      <path
        d="M7 .5C3.41.5.5 3.41.5 7c0 2.9 1.88 5.37 4.49 6.24.33.06.45-.14.45-.32v-1.13c-1.83.4-2.21-.88-2.21-.88-.3-.76-.73-.97-.73-.97-.6-.41.05-.4.05-.4.66.05 1.01.68 1.01.68.59 1.01 1.54.72 1.92.55.06-.43.23-.72.42-.89-1.46-.16-2.99-.73-2.99-3.24 0-.71.25-1.3.67-1.76-.07-.17-.29-.83.06-1.73 0 0 .55-.18 1.8.67A6.3 6.3 0 017 4.5c.56 0 1.12.08 1.64.22 1.25-.85 1.8-.67 1.8-.67.36.9.13 1.56.06 1.73.42.46.67 1.04.67 1.76 0 2.52-1.53 3.07-2.99 3.23.24.21.44.61.44 1.23v1.82c0 .18.12.38.45.32A6.52 6.52 0 0013.5 7C13.5 3.41 10.59.5 7 .5z"
        fill="currentColor"
      />
    </svg>
  );
}
