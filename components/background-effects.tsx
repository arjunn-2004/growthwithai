import type { CSSProperties } from "react";

const stars = [
  { x: 5, y: 16, size: 2, duration: 33, delay: -7 },
  { x: 13, y: 72, size: 2, duration: 28, delay: -21 },
  { x: 19, y: 38, size: 3, duration: 37, delay: -13 },
  { x: 26, y: 9, size: 2, duration: 31, delay: -25 },
  { x: 32, y: 61, size: 2, duration: 35, delay: -4 },
  { x: 39, y: 25, size: 2, duration: 29, delay: -18 },
  { x: 45, y: 84, size: 3, duration: 38, delay: -29 },
  { x: 51, y: 48, size: 2, duration: 32, delay: -11 },
  { x: 58, y: 13, size: 2, duration: 27, delay: -23 },
  { x: 63, y: 69, size: 3, duration: 36, delay: -6 },
  { x: 69, y: 33, size: 2, duration: 30, delay: -16 },
  { x: 75, y: 91, size: 2, duration: 34, delay: -27 },
  { x: 81, y: 21, size: 3, duration: 39, delay: -9 },
  { x: 87, y: 57, size: 2, duration: 28, delay: -20 },
  { x: 94, y: 40, size: 2, duration: 32, delay: -3 },
  { x: 9, y: 93, size: 3, duration: 36, delay: -31 },
  { x: 23, y: 82, size: 2, duration: 29, delay: -12 },
  { x: 36, y: 46, size: 3, duration: 37, delay: -24 },
  { x: 48, y: 6, size: 2, duration: 31, delay: -5 },
  { x: 61, y: 87, size: 2, duration: 35, delay: -19 },
  { x: 73, y: 52, size: 3, duration: 27, delay: -28 },
  { x: 91, y: 77, size: 2, duration: 34, delay: -14 },
];

export function BackgroundEffects() {
  return (
    <div aria-hidden="true" className="background-effects">
      {stars.map((star, index) => {
        const style = {
          "--star-x": `${star.x}%`,
          "--star-y": `${star.y}%`,
          "--star-size": `${star.size}px`,
          "--star-duration": `${star.duration}s`,
          "--star-delay": `${star.delay}s`,
        } as CSSProperties;

        return <span className="background-star" key={index} style={style} />;
      })}
      <span className="background-orb background-orb-primary" />
      <span className="background-orb background-orb-secondary" />
    </div>
  );
}
