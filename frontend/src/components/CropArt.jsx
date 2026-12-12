export default function CropArt({ name }) {
  const key = (name || "").toLowerCase();
  if (key.includes("maize")) return <Maize />;
  if (key.includes("potato")) return <Potatoes />;
  if (key.includes("cabbage")) return <Cabbage />;
  if (key.includes("tomato")) return <Tomatoes />;
  if (key.includes("onion")) return <Onions />;
  return <Leaf />;
}

function Maize() {
  return (
    <svg viewBox="0 0 120 90" aria-hidden="true">
      <path d="M58 10c8 10 10 22 6 36-8 2-16 1-22-4 2-12 6-24 16-32z" fill="#3e8f45" />
      <path d="M70 14c10 8 14 20 10 34-2-12-6-24-10-34z" fill="#2f7a38" />
      <rect x="46" y="28" width="28" height="48" rx="14" fill="#f2c14e" />
      <path d="M50 36h6M50 46h6M50 56h6M62 36h6M62 46h6M62 56h6M56 41h6M56 51h6M56 61h6" stroke="#e09a1b" strokeWidth="3" strokeLinecap="round" />
    </svg>
  );
}

function Potatoes() {
  return (
    <svg viewBox="0 0 120 90" aria-hidden="true">
      <ellipse cx="46" cy="50" rx="24" ry="16" fill="#c9844a" transform="rotate(-18 46 50)" />
      <ellipse cx="74" cy="46" rx="22" ry="15" fill="#a86b38" transform="rotate(12 74 46)" />
      <circle cx="40" cy="48" r="1.6" fill="#7a4b28" />
      <circle cx="50" cy="54" r="1.4" fill="#7a4b28" />
      <circle cx="78" cy="44" r="1.5" fill="#6b3e22" />
      <circle cx="70" cy="50" r="1.3" fill="#6b3e22" />
    </svg>
  );
}

function Cabbage() {
  return (
    <svg viewBox="0 0 120 90" aria-hidden="true">
      <ellipse cx="60" cy="50" rx="32" ry="26" fill="#7dbe62" />
      <ellipse cx="60" cy="50" rx="22" ry="18" fill="#d7efc4" />
      <ellipse cx="60" cy="50" rx="12" ry="10" fill="#f4fbea" />
      <path d="M60 24c2 8-2 12 0 18" stroke="#3e8f45" strokeWidth="3" fill="none" />
    </svg>
  );
}

function Tomatoes() {
  return (
    <svg viewBox="0 0 120 90" aria-hidden="true">
      <circle cx="48" cy="52" r="18" fill="#d94a38" />
      <circle cx="74" cy="48" r="16" fill="#c1382c" />
      <path d="M44 36c4 4 8 4 12 0M70 34c3 3 7 3 10 0" stroke="#2f7a38" strokeWidth="3" fill="none" />
      <circle cx="42" cy="48" r="2" fill="#f4b4a8" opacity="0.7" />
    </svg>
  );
}

function Onions() {
  return (
    <svg viewBox="0 0 120 90" aria-hidden="true">
      <ellipse cx="60" cy="54" rx="22" ry="24" fill="#f3e2ef" />
      <ellipse cx="60" cy="56" rx="14" ry="16" fill="#e7c3dc" />
      <path d="M60 30c-2 8 2 12 0 18" stroke="#6b8f4e" strokeWidth="3" fill="none" />
      <path d="M54 32c6-6 12-2 14 4" stroke="#6b8f4e" strokeWidth="2" fill="none" />
    </svg>
  );
}

function Leaf() {
  return (
    <svg viewBox="0 0 120 90" aria-hidden="true">
      <path d="M60 16c10 18 12 32 2 50-16-6-28-8-40-2 6-20 18-36 38-48z" fill="#1f7a45" />
      <path d="M58 24c2 14 2 28-2 40" stroke="#f4f1e8" strokeWidth="2" fill="none" />
    </svg>
  );
}
