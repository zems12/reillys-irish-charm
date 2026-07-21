export function CelticKnot({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 64 64"
      className={className}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      aria-hidden="true"
    >
      <path d="M32 4 C 20 16, 20 24, 32 32 C 44 40, 44 48, 32 60 C 20 48, 20 40, 32 32 C 44 24, 44 16, 32 4 Z" />
      <path d="M4 32 C 16 20, 24 20, 32 32 C 40 44, 48 44, 60 32 C 48 20, 40 20, 32 32 C 24 44, 16 44, 4 32 Z" />
      <circle cx="32" cy="32" r="4" />
    </svg>
  );
}

export function CelticDivider() {
  return (
    <div className="celtic-divider my-12">
      <CelticKnot className="w-10 h-10" />
    </div>
  );
}
