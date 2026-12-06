/** Book p. 38 — Harbour City Tourism grouped bars (approximate print values). */

const YEARS = ["1970", "1985", "2000"] as const;

const SERIES = [
  { id: "city", label: "city hotel occupancy", color: "#ffffff", stroke: "#666", values: [46, 78, 62] },
  { id: "coastal", label: "coastal hotel occupancy", color: "#c5d4dc", values: [26, 90, 16] },
  { id: "adventure", label: "adventure tourism", color: "#1a1a1a", values: [20, 42, 50] },
  { id: "rail", label: "rail travel", color: "#6b6b6b", values: [58, 50, 25] },
  { id: "air", label: "air travel", color: "#9eb8c8", values: [40, 50, 80] },
] as const;

export function HarbourCityChart() {
  const width = 420;
  const height = 260;
  const pad = { top: 28, right: 12, bottom: 36, left: 36 };
  const plotW = width - pad.left - pad.right;
  const plotH = height - pad.top - pad.bottom;
  const groupW = plotW / YEARS.length;
  const barW = groupW / (SERIES.length + 1.2);

  return (
    <figure className="cv-u7-chart">
      <svg
        viewBox={`0 0 ${width} ${height}`}
        role="img"
        aria-label="Bar chart: Harbour City Tourism for 1970, 1985 and 2000"
      >
        <title>Harbour City Tourism</title>
        <text x={width / 2} y={16} textAnchor="middle" className="cv-u7-chart-title">
          Harbour City Tourism
        </text>
        <text x={10} y={pad.top - 4} className="cv-u7-chart-axis">
          %
        </text>
        {[0, 20, 40, 60, 80, 100].map((tick) => {
          const y = pad.top + plotH - (tick / 100) * plotH;
          return (
            <g key={tick}>
              <line
                x1={pad.left}
                x2={pad.left + plotW}
                y1={y}
                y2={y}
                stroke="#d5e0e4"
                strokeWidth={1}
              />
              <text x={pad.left - 6} y={y + 3} textAnchor="end" className="cv-u7-chart-axis">
                {tick}
              </text>
            </g>
          );
        })}
        {YEARS.map((year, yearIndex) => {
          const groupX = pad.left + yearIndex * groupW + barW * 0.4;
          return (
            <g key={year}>
              {SERIES.map((series, seriesIndex) => {
                const value = series.values[yearIndex]!;
                const barH = (value / 100) * plotH;
                const x = groupX + seriesIndex * barW;
                const y = pad.top + plotH - barH;
                return (
                  <rect
                    key={series.id}
                    x={x}
                    y={y}
                    width={barW * 0.9}
                    height={barH}
                    fill={series.color}
                    stroke={"stroke" in series ? series.stroke : "#4a4a4a"}
                    strokeWidth={0.8}
                  />
                );
              })}
              <text
                x={groupX + (SERIES.length * barW) / 2}
                y={height - 10}
                textAnchor="middle"
                className="cv-u7-chart-axis"
              >
                {year}
              </text>
            </g>
          );
        })}
      </svg>
      <ul className="cv-u7-chart-legend">
        {SERIES.map((series) => (
          <li key={series.id}>
            <span
              className="cv-u7-chart-swatch"
              style={{ background: series.color, borderColor: "stroke" in series ? series.stroke : "#4a4a4a" }}
            />
            {series.label}
          </li>
        ))}
      </ul>
    </figure>
  );
}
