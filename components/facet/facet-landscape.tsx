import type { SVGProps } from "react";

/**
 * The Facet showcase's night: a faceted moon over two ranges and a ground of
 * flat triangles, with a tall sky so the ranges stay under the hero's copy, lit from the upper left like every Facet solid. Drawn in the
 * scene's own colours (it is illustration, not themed UI), after RecordStuff's
 * website by the same author.
 */

const pines = [
  [110, 780, 1.15],
  [190, 792, 0.85],
  [1400, 782, 1.05],
  [1490, 796, 0.75],
  [1560, 774, 0.95],
] as const;

/** Deterministic, so the server and client draw the same sky. */
function createStars(count: number) {
  let seed = 20261206;
  const random = () => {
    seed = (seed * 1664525 + 1013904223) >>> 0;
    return seed / 4294967296;
  };

  return Array.from({ length: count }, () => {
    const x = Math.round(random() * 1600);
    const y = Math.round(-300 + random() * 740);
    const size = random() < 0.12 ? 2.4 : 1.2 + random() * 0.8;
    const opacity = 0.25 + random() * 0.6;

    return { x, y, size: Math.round(size * 10) / 10, opacity };
  });
}

const stars = createStars(90);

export function FacetLandscape(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 -300 1600 1200"
      preserveAspectRatio="xMidYMax slice"
      aria-hidden="true"
      focusable="false"
      {...props}
    >
      <defs>
        <linearGradient id="facet-landscape-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#07080c" />
          <stop offset="0.6" stopColor="#141922" />
          <stop offset="1" stopColor="#2b3340" />
        </linearGradient>
      </defs>
      <rect
        y="-300"
        width="1600"
        height="1200"
        fill="url(#facet-landscape-sky)"
      />
      <g fill="#f8eed3">
        {stars.map((star, index) => (
          <rect
            key={index}
            x={star.x}
            y={star.y}
            width={star.size}
            height={star.size}
            opacity={star.opacity}
          />
        ))}
      </g>
      {/* A faceted moon with a bite, its facets meeting at one point. */}
      <g transform="translate(1180 40) rotate(-25) scale(1.6)">
        <polygon points="-4,2 21.6,20.8 2.6,29.9" fill="#d8c9a4" />
        <polygon points="-4,2 2.6,29.9 -20.3,22.1" fill="#e8dcbc" />
        <polygon points="-4,2 -20.3,22.1 -30,0" fill="#ece0c2" />
        <polygon points="-4,2 -30,0 -20.3,-22.1" fill="#fff6dd" />
        <polygon points="-4,2 -20.3,-22.1 2.6,-29.9" fill="#f8eed3" />
        <polygon points="-4,2 2.6,-29.9 21.6,-20.8" fill="#f8eed3" />
        <polygon points="-4,2 21.6,-20.8 6.6,-9.4" fill="#e1d4b2" />
        <polygon points="-4,2 6.6,-9.4 6.6,9.4" fill="#eadebf" />
        <polygon points="-4,2 6.6,9.4 21.6,20.8" fill="#d8c9a4" />
      </g>
      {/* Far range. */}
      <g>
        <polygon points="0,900 0,560 140,500 260,560" fill="#232a36" />
        <polygon points="140,500 260,560 380,470 480,540" fill="#2a3240" />
        <polygon points="380,470 480,540 600,440 720,520" fill="#20262f" />
        <polygon points="600,440 720,520 860,430 980,510" fill="#2e3644" />
        <polygon points="860,430 980,510 1100,420 1220,500" fill="#222833" />
        <polygon points="1100,420 1220,500 1360,450 1480,530" fill="#303846" />
        <polygon points="1360,450 1480,530 1600,470 1600,900" fill="#252c38" />
        <polygon points="0,560 140,500 260,560 0,900" fill="#1c222b" />
        <polygon
          points="260,560 380,470 480,540 260,900"
          fill="#1f252f"
          opacity="0.9"
        />
        <polygon points="0,900 0,560 1600,470 1600,900" fill="#1a1f27" />
      </g>
      {/* Near range. */}
      <g>
        <polygon points="0,900 0,660 120,610 240,690" fill="#141820" />
        <polygon points="120,610 240,690 360,600 480,680" fill="#181d25" />
        <polygon points="360,600 480,680 620,590 740,690" fill="#11151b" />
        <polygon points="620,590 740,690 880,610 1000,700" fill="#191e26" />
        <polygon points="880,610 1000,700 1140,620 1260,700" fill="#12161d" />
        <polygon points="1140,620 1260,700 1380,640 1500,710" fill="#1a1f27" />
        <polygon points="1380,640 1500,710 1600,660 1600,900" fill="#14181f" />
        <polygon points="0,900 0,660 1600,660 1600,900" fill="#0f1216" />
      </g>
      {/* Ground facets. */}
      <polygon
        points="0,900 0,790 400,770 800,790 1200,775 1600,790 1600,900"
        fill="#0b0d10"
      />
      <polygon points="0,790 400,770 300,900 0,900" fill="#0d0f13" />
      <polygon points="800,790 1200,775 1300,900 700,900" fill="#0e1014" />
      {pines.map(([x, base, scale]) => (
        <g key={x} transform={`translate(${x} ${base}) scale(${scale})`}>
          <polygon points="0,-170 34,-76 -34,-76" fill="#0a0d12" />
          <polygon points="0,-170 34,-76 0,-76" fill="#10141a" />
          <polygon points="0,-120 60,-6 -60,-6" fill="#090b0f" />
          <polygon points="0,-120 60,-6 0,-6" fill="#0e1116" />
          <rect x="-5" y="-6" width="10" height="26" fill="#06080a" />
        </g>
      ))}
    </svg>
  );
}
