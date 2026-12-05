interface OrnamentProps {
  className?: string;
}

const petalRing = (count: number, radius: number, rx: number, ry: number, opacity: number) =>
  Array.from({ length: count }, (_, index) => (
    <ellipse
      key={`${count}-${radius}-${index}`}
      cx="0"
      cy={-radius}
      rx={rx}
      ry={ry}
      transform={`rotate(${(index * 360) / count})`}
      opacity={opacity}
    />
  ));

export function Mandala({ className = "" }: OrnamentProps) {
  return (
    <svg
      viewBox="-100 -100 200 200"
      className={className}
      fill="none"
      stroke="currentColor"
      strokeWidth="0.75"
      aria-hidden="true"
      focusable="false"
    >
      <circle r="97" strokeWidth="1.1" />
      <circle r="92.5" strokeDasharray="1.5 4.5" />
      <circle r="84" opacity="0.45" />
      {petalRing(32, 78, 7, 3.2, 0.32)}
      {petalRing(24, 73, 3, 13, 0.8)}
      {petalRing(16, 55, 7, 18, 0.85)}
      {petalRing(12, 36, 6, 14, 1)}
      {petalRing(8, 20, 4, 11, 1)}
      <circle r="12" opacity="0.7" />
      <circle r="6" strokeWidth="1" />
      <circle r="2.2" fill="currentColor" stroke="none" />
      {Array.from({ length: 48 }, (_, index) => {
        const angle = (index * Math.PI * 2) / 48;
        const outer = 95.5;
        return (
          <circle
            key={`dot-${index}`}
            cx={Math.cos(angle) * outer}
            cy={Math.sin(angle) * outer}
            r="0.9"
            fill="currentColor"
            stroke="none"
            opacity="0.7"
          />
        );
      })}
    </svg>
  );
}

export function Lotus({ className = "" }: OrnamentProps) {
  return (
    <svg
      viewBox="0 0 100 72"
      className={className}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.15"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
    >
      <ellipse cx="50" cy="35" rx="7.5" ry="23" />
      <ellipse cx="50" cy="35" rx="7.5" ry="23" transform="rotate(38 50 47)" opacity="0.85" />
      <ellipse cx="50" cy="35" rx="7.5" ry="23" transform="rotate(-38 50 47)" opacity="0.85" />
      <ellipse cx="50" cy="35" rx="6.5" ry="20" transform="rotate(70 50 50)" opacity="0.65" />
      <ellipse cx="50" cy="35" rx="6.5" ry="20" transform="rotate(-70 50 50)" opacity="0.65" />
      <path d="M18 49c8.5 13.5 55.5 13.5 64 0" />
      <path d="M25 57.5c7.5 8.5 42.5 8.5 50 0" opacity="0.55" />
      <circle cx="50" cy="44" r="2.5" fill="currentColor" stroke="none" />
    </svg>
  );
}

export function Divider({
  className = "",
  motif = "lotus",
}: OrnamentProps & { motif?: "lotus" | "diamond" }) {
  return (
    <div className={`flex items-center justify-center gap-3 sm:gap-4 ${className}`} aria-hidden="true">
      <span className="h-px w-12 bg-gradient-to-r from-transparent to-current opacity-40 sm:w-20" />
      <span className="h-1.5 w-1.5 rotate-45 border border-current opacity-60" />
      {motif === "lotus" ? (
        <Lotus className="h-6 w-8 text-current opacity-85" />
      ) : (
        <span className="h-2 w-2 rotate-45 border border-current opacity-80" />
      )}
      <span className="h-1.5 w-1.5 rotate-45 border border-current opacity-60" />
      <span className="h-px w-12 bg-gradient-to-l from-transparent to-current opacity-40 sm:w-20" />
    </div>
  );
}

export function Crest({ letter, className = "" }: { letter: string; className?: string }) {
  return (
    <div className={`relative mx-auto grid h-[78px] w-[78px] place-items-center ${className}`} aria-hidden="true">
      <svg viewBox="0 0 100 100" className="absolute inset-0 h-full w-full" fill="none">
        <circle cx="50" cy="50" r="47" stroke="currentColor" strokeWidth="0.9" opacity="0.55" />
        <circle cx="50" cy="50" r="42" stroke="currentColor" strokeWidth="0.7" strokeDasharray="1.5 4" opacity="0.5" />
        <path d="M50 4 55 11 50 17 45 11Z" fill="currentColor" opacity="0.75" />
        <path d="M50 96 55 89 50 83 45 89Z" fill="currentColor" opacity="0.45" />
      </svg>
      <span className="font-display text-[26px] leading-none text-current">{letter}</span>
    </div>
  );
}

export function CornerFlourish({
  className = "",
  flip = false,
}: OrnamentProps & { flip?: boolean }) {
  return (
    <svg
      viewBox="0 0 86 86"
      className={className}
      style={flip ? { transform: "scaleX(-1)" } : undefined}
      fill="none"
      stroke="currentColor"
      strokeWidth="1"
      strokeLinecap="round"
      aria-hidden="true"
      focusable="false"
    >
      <path d="M2 84V33C2 16 16 2 33 2h51" opacity="0.5" />
      <path d="M9 84V35C9 21 21 9 35 9h49" opacity="0.26" />
      <path d="M20 31c0-8 6-14 14-14M31 20c8 0 14 6 14 14" />
      <path d="M36 4c4 7 10 9 17 9-7 4-9 10-9 17-4-7-10-9-17-9 7-4 9-10 9-17Z" opacity="0.85" />
      <circle cx="22" cy="22" r="2" fill="currentColor" stroke="none" opacity="0.7" />
    </svg>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  light = false,
  id,
}: {
  eyebrow: string;
  title: string;
  description?: string;
  light?: boolean;
  id?: string;
}) {
  return (
    <div className="mx-auto max-w-2xl text-center">
      <p
        className={`eyebrow ${
          light ? "text-gold-600" : "text-gold-400/90"
        }`}
      >
        {eyebrow}
      </p>
      <h2
        id={id}
        className={`mt-4 font-display text-[clamp(1.65rem,4.3vw,2.65rem)] leading-[1.3] tracking-[0.02em] ${
          light ? "text-ink-900" : "gold-text"
        }`}
      >
        {title}
      </h2>
      <Divider className={`mt-5 ${light ? "text-gold-600" : "text-gold-400"}`} />
      {description ? (
        <p
          className={`mx-auto mt-5 max-w-xl text-[clamp(1.02rem,1.7vw,1.18rem)] leading-relaxed ${
            light ? "text-ink-900/72" : "text-cream-100/72"
          }`}
        >
          {description}
        </p>
      ) : null}
    </div>
  );
}
