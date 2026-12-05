import { useMemo, type CSSProperties } from "react";

type PetalStyle = CSSProperties & {
  "--petal-drift": string;
  "--petal-rotate": string;
  "--petal-opacity": string;
};

const COLORS = ["#e8b261", "#d98a3d", "#f2d49b", "#c96b3b", "#edc88a"];

export function Petals({ active }: { active: boolean }) {
  const petals = useMemo(
    () =>
      Array.from({ length: 14 }, (_, index) => {
        const size = 6 + Math.random() * 6;
        return {
          id: index,
          left: `${2 + Math.random() * 96}%`,
          size,
          duration: 15 + Math.random() * 12,
          delay: -(Math.random() * 24),
          drift: Math.round(Math.random() * 240 - 120),
          rotation: Math.round(420 + Math.random() * 540),
          opacity: (0.32 + Math.random() * 0.3).toFixed(2),
          color: COLORS[index % COLORS.length],
          soft: index % 3 === 0,
        };
      }),
    []
  );

  if (!active) return null;

  return (
    <div className="pointer-events-none fixed inset-0 z-[25] overflow-hidden" aria-hidden="true">
      {petals.map((petal) => (
        <span
          key={petal.id}
          className={`petal ${petal.soft ? "petal--soft" : ""}`}
          style={
            {
              left: petal.left,
              width: `${petal.size}px`,
              height: `${petal.size * 1.45}px`,
              backgroundColor: petal.color,
              animationDuration: `${petal.duration}s`,
              animationDelay: `${petal.delay}s`,
              "--petal-drift": `${petal.drift}px`,
              "--petal-rotate": `${petal.rotation}deg`,
              "--petal-opacity": petal.opacity,
            } as PetalStyle
          }
        />
      ))}
    </div>
  );
}
