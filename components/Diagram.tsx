type DiagramProps = { clinical?: boolean };
export function Diagram({ clinical = false }: DiagramProps) {
  const nodes = clinical
    ? [
        "Patient",
        "Doctor",
        "Hospital",
        "Django views",
        "Booking transaction",
        "SQLite",
      ]
    : ["Question", "Dense", "Full text", "Symbol", "Rank fusion", "Rerank"];
  const positions = clinical
    ? [
        [57, 31],
        [180, 31],
        [303, 31],
        [180, 95],
        [180, 155],
        [180, 215],
      ]
    : [
        [180, 31],
        [57, 95],
        [180, 95],
        [303, 95],
        [180, 155],
        [180, 215],
      ];
  const edges = clinical
    ? [
        [0, 3],
        [1, 3],
        [2, 3],
        [3, 4],
        [4, 5],
      ]
    : [
        [0, 1],
        [0, 2],
        [0, 3],
        [1, 4],
        [2, 4],
        [3, 4],
        [4, 5],
      ];
  return (
    <svg
      viewBox="0 0 360 244"
      role="img"
      aria-label={
        clinical
          ? "Patient, doctor and hospital views converge on Django. Booking updates are stored in SQLite."
          : "A question fans out to dense, lexical and symbol retrieval. Ranks are fused before reranking."
      }
    >
      {edges.map(([a, b]) => {
        const [x, y] = positions[a],
          [u, v] = positions[b];
        return (
          <path
            key={a + "-" + b}
            d={`M${x} ${y + 14} V${(v + y) / 2} H${u} V${v - 14}`}
            fill="none"
            stroke="currentColor"
            strokeWidth="1.7"
          />
        );
      })}
      {nodes.map((n, i) => {
        const [x, y] = positions[i];
        const w = n.length > 12 ? 166 : 100;
        return (
          <g key={n}>
            <rect
              x={x - w / 2}
              y={y - 14}
              width={w}
              height="28"
              rx="4"
              fill={i === 4 ? "#233ba6" : "#fbfcff"}
              stroke="currentColor"
            />
            <text
              x={x}
              y={y + 4}
              textAnchor="middle"
              fontFamily="monospace"
              fontSize="11"
              fill={i === 4 ? "white" : "#192757"}
            >
              {n}
            </text>
          </g>
        );
      })}
    </svg>
  );
}
