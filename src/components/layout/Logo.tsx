/**
 * The brand mark: a key with its eyes closed, the F/J bump as its mouth.
 * Same drawing as in scripts/build-icons.cjs, which builds the icon files.
 */
export function Logo({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
      <rect x="2" y="2" width="60" height="60" rx="15" fill="#3730a3" />
      <rect x="2" y="2" width="60" height="53" rx="15" fill="#6366f1" />
      <path
        d="M13 22a7 7 0 0 0 14 0M37 22a7 7 0 0 0 14 0"
        fill="none"
        stroke="#fff"
        strokeWidth="5.5"
        strokeLinecap="round"
      />
      <rect x="24" y="38" width="16" height="6" rx="3" fill="#fcd34d" />
    </svg>
  );
}
