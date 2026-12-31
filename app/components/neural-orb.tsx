// Deterministic geometry keeps the server-rendered artwork stable during hydration.
export function NeuralOrb() {
  const points = Array.from({ length: 210 }, (_, i) => {
    const y = 1 - (i / 209) * 2;
    const radius = Math.sqrt(1 - y * y);
    const angle = i * Math.PI * (3 - Math.sqrt(5));
    const x = Math.cos(angle) * radius;
    const z = Math.sin(angle) * radius;
    return {
      x: 250 + x * 157 + z * 26,
      y: 245 + y * 157,
      z,
      r: 1.1 + (z + 1) * 0.9,
    };
  });

  return (
    <div className="neural-art" aria-hidden="true">
      <span className="art-coordinate coordinate-top">
        FIG. 01 — CONNECTED THINKING
      </span>
      <div className="orb-glow" />
      <svg viewBox="0 0 500 490" className="orb-svg" fill="none">
        <defs>
          <radialGradient id="orb-fill">
            <stop offset="0" stopColor="#b8f4ce" stopOpacity=".035" />
            <stop offset=".8" stopColor="#b8f4ce" stopOpacity=".01" />
            <stop offset="1" stopColor="#b8f4ce" stopOpacity="0" />
          </radialGradient>
          <linearGradient id="orbit-gradient">
            <stop stopColor="#b9edce" stopOpacity=".05" />
            <stop offset=".5" stopColor="#b9edce" stopOpacity=".5" />
            <stop offset="1" stopColor="#b9edce" stopOpacity=".05" />
          </linearGradient>
        </defs>
        <path
          d="M250 30v430M35 245h430"
          stroke="#b9edce"
          strokeOpacity=".07"
          strokeDasharray="3 7"
        />
        <circle
          cx="250"
          cy="245"
          r="194"
          stroke="#b9edce"
          strokeOpacity=".07"
        />
        <circle
          cx="250"
          cy="245"
          r="157"
          fill="url(#orb-fill)"
          stroke="#b9edce"
          strokeOpacity=".11"
        />
        <g className="orb-network">
          {points.flatMap((point, i) =>
            points.slice(i + 1).map((other, j) => {
              const distance = Math.hypot(point.x - other.x, point.y - other.y);
              if (
                distance < 43 &&
                distance > 15 &&
                point.z > -0.4 &&
                other.z > -0.4
              )
                return (
                  <line
                    key={`${i}-${j}`}
                    x1={point.x}
                    y1={point.y}
                    x2={other.x}
                    y2={other.y}
                    stroke="#b4eac6"
                    strokeOpacity={0.12 * (1 - distance / 60)}
                  />
                );
              return null;
            }),
          )}
          {points.map((point, i) => (
            <circle
              key={i}
              cx={point.x}
              cy={point.y}
              r={point.r}
              fill="#c6f4d6"
              opacity={0.17 + (point.z + 1) * 0.35}
            />
          ))}
        </g>
        <ellipse
          cx="250"
          cy="245"
          rx="220"
          ry="62"
          transform="rotate(-32 250 245)"
          stroke="url(#orbit-gradient)"
        />
        <ellipse
          cx="250"
          cy="245"
          rx="205"
          ry="70"
          transform="rotate(48 250 245)"
          stroke="#b9edce"
          strokeOpacity=".16"
        />
        <g className="orb-satellite">
          <circle cx="250" cy="51" r="4" fill="#c6f4d6" />
          <circle cx="250" cy="51" r="9" stroke="#c6f4d6" strokeOpacity=".2" />
        </g>
        <path
          d="M47 78h12m-6-6v12M439 400h12m-6-6v12"
          stroke="#b9edce"
          strokeOpacity=".35"
        />
      </svg>
      <span className="art-tag tag-one">
        <span /> language
      </span>
      <span className="art-tag tag-two">
        <span /> systems
      </span>
      <span className="art-tag tag-three">
        <span /> curiosity
      </span>
      <span className="art-coordinate coordinate-bottom">
        ALWAYS LEARNING. ALWAYS CONNECTING.
      </span>
    </div>
  );
}
