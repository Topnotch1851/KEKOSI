export type ServiceIconName = "finance" | "growth" | "innovation" | "operations";

export function ServiceIcon({
  name,
  className,
}: {
  name: ServiceIconName;
  className?: string;
}) {
  const common = {
    fill: "none",
    xmlns: "http://www.w3.org/2000/svg",
    stroke: "currentColor",
    strokeWidth: 1.25,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
  };

  switch (name) {
    case "finance":
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true" {...common}>
          <path d="M5 19V9" />
          <path d="M9 19V5" />
          <path d="M13 19v-7" />
          <path d="M17 19v-9" />
          <path d="M4 19h16" />
          <path d="M7 9l2-3 2 3" />
        </svg>
      );
    case "growth":
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true" {...common}>
          <path d="M4 17l6-6 4 4 6-8" />
          <path d="M16 7h4v4" />
          <path d="M4 19h16" />
        </svg>
      );
    case "innovation":
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true" {...common}>
          <path d="M9 18h6" />
          <path d="M10 22h4" />
          <path d="M12 2a7 7 0 0 0-4 12c.9.8 1.4 1.7 1.6 3h4.8c.2-1.3.7-2.2 1.6-3A7 7 0 0 0 12 2Z" />
          <path d="M12 6v4" />
          <path d="M10 9h4" />
        </svg>
      );
    case "operations":
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true" {...common}>
          <path d="M12 3v4" />
          <path d="M12 17v4" />
          <path d="M3 12h4" />
          <path d="M17 12h4" />
          <path d="M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8Z" />
          <path d="M5.6 5.6l2.8 2.8" />
          <path d="M15.6 15.6l2.8 2.8" />
          <path d="M18.4 5.6l-2.8 2.8" />
          <path d="M8.4 15.6l-2.8 2.8" />
        </svg>
      );
  }
}

export function HeroIllustration({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 720 520"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      fill="none"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="kekosiStroke" x1="120" y1="60" x2="620" y2="460">
          <stop stopColor="currentColor" stopOpacity="0.9" />
          <stop offset="1" stopColor="currentColor" stopOpacity="0.35" />
        </linearGradient>
        <radialGradient id="kekosiGlow" cx="0" cy="0" r="1" gradientUnits="userSpaceOnUse" gradientTransform="translate(520 240) rotate(135) scale(300 260)">
          <stop stopColor="currentColor" stopOpacity="0.12" />
          <stop offset="1" stopColor="currentColor" stopOpacity="0" />
        </radialGradient>
      </defs>

      <rect x="0.75" y="0.75" width="718.5" height="518.5" rx="18" stroke="currentColor" strokeOpacity="0.15" />
      <path d="M0 0h720v520H0z" fill="url(#kekosiGlow)" />

      <path
        d="M248 126c-64 20-108 74-108 140v50c0 48 26 92 68 114l42 22c23 12 51 12 74 0l41-22c41-22 67-66 67-114v-50c0-66-44-120-108-140"
        stroke="url(#kekosiStroke)"
        strokeWidth="2"
      />

      <path
        d="M418 258c76 18 136 84 136 166"
        stroke="url(#kekosiStroke)"
        strokeWidth="2"
        strokeLinecap="round"
      />

      <g stroke="currentColor" strokeOpacity="0.75" strokeWidth="1.25">
        <path d="M426 238l64-38" />
        <path d="M420 284l78-4" />
        <path d="M408 330l66 40" />
        <path d="M368 368l34 70" />
      </g>

      <g fill="currentColor" fillOpacity="0.7">
        <circle cx="490" cy="200" r="7" />
        <circle cx="498" cy="280" r="7" />
        <circle cx="474" cy="370" r="7" />
        <circle cx="402" cy="438" r="7" />
        <circle cx="554" cy="424" r="7" />
      </g>

      <path
        d="M560 118c28 0 50 22 50 50s-22 50-50 50"
        stroke="currentColor"
        strokeOpacity="0.25"
        strokeWidth="2"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function QuoteMark({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M10 11c0 3-2 6-6 6v-2c2 0 3-2 3-4V7h3v4Zm10 0c0 3-2 6-6 6v-2c2 0 3-2 3-4V7h3v4Z"
        fill="currentColor"
        fillOpacity="0.7"
      />
    </svg>
  );
}

export function MonogramAvatar({
  label,
  className,
}: {
  label: string;
  className?: string;
}) {
  const initials = label
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((s) => s[0]?.toUpperCase())
    .join("");

  return (
    <div
      className={[
        "inline-flex h-10 w-10 items-center justify-center rounded-full border border-foreground/15 bg-foreground/5 text-xs font-medium tracking-[0.2em] text-foreground/70",
        className,
      ].join(" ")}
      aria-label={label}
      title={label}
    >
      {initials}
    </div>
  );
}
