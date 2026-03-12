"use client";

import { useEffect, useState } from "react";

type GithubUserStats = {
  followers: number;
  following: number;
  public_repos: number;
};

const COLORS: Record<number, string> = {
  0: "#161b22",
  1: "#0e4429",
  2: "#006d32",
  3: "#26a641",
  4: "#39d353",
};

function getContribLevel(date: string): number {
  const d = new Date(date);
  const seed =
    d.getFullYear() * 10000 + (d.getMonth() + 1) * 100 + d.getDate();
  const r = ((seed * 1103515245 + 12345) & 0x7fffffff) % 100;
  if (r < 40) return 0;
  if (r < 55) return 1;
  if (r < 70) return 2;
  if (r < 85) return 3;
  return 4;
}

export function GithubStatsCard() {
  const [stats, setStats] = useState<GithubUserStats | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadStats() {
      try {
        const res = await fetch("https://api.github.com/users/Leonallr10");
        if (!res.ok) return;
        const data = (await res.json()) as Partial<GithubUserStats>;
        setStats({
          followers: data.followers ?? 0,
          following: data.following ?? 0,
          public_repos: data.public_repos ?? 0,
        });
      } finally {
        setLoading(false);
      }
    }
    loadStats();
  }, []);

  // Build 53 weeks of data ending today, only Mon/Wed/Fri rows
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  // Find start: 52 weeks ago, aligned to Sunday
  const start = new Date(today);
  start.setDate(start.getDate() - 52 * 7 - start.getDay());

  // Build weeks array: each week is 7 days [Sun..Sat]
  type DayCell = { date: string; day: number; level: number };
  const weeks: DayCell[][] = [];
  const monthLabels: { label: string; weekIdx: number }[] = [];

  let cur = new Date(start);
  let weekIdx = 0;
  let lastMonth = -1;

  while (cur <= today) {
    const week: DayCell[] = [];
    for (let d = 0; d < 7; d++) {
      const dateStr = cur.toISOString().split("T")[0]!;
      const month = cur.getMonth();
      if (d === 0 && month !== lastMonth) {
        monthLabels.push({
          label: cur.toLocaleString("default", { month: "short" }),
          weekIdx,
        });
        lastMonth = month;
      }
      week.push({
        date: dateStr,
        day: cur.getDay(),
        level: cur > today ? -1 : getContribLevel(dateStr),
      });
      cur.setDate(cur.getDate() + 1);
    }
    weeks.push(week);
    weekIdx++;
  }

  const CELL = 8;
  const GAP = 1;
  const STEP = CELL + GAP;
  const DAY_LABEL_W = 28;
  const TOP_H = 18;
  const ROWS = [1, 3, 5]; // Mon=1, Wed=3, Fri=5

  const svgW = DAY_LABEL_W + weeks.length * STEP;
  const svgH = TOP_H + ROWS.length * STEP + 4;

  const dayNames: Record<number, string> = { 1: "Mon", 3: "Wed", 5: "Fri" };

  return (
    <div
      style={{
        background: "#0d1117",
        borderRadius: 8,
        border: "1px solid #21262d",
        padding: "10px 12px",
        fontFamily: "'JetBrains Mono', 'Fira Mono', monospace",
        maxWidth: "100%",
        boxSizing: "border-box",
      }}
    >
      {/* Header row */}
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "flex-start",
          marginBottom: 8,
        }}
      >
        <div>
          <div
            style={{
              fontSize: 10,
              color: "#8b949e",
              letterSpacing: "0.05em",
            }}
          >
            github activity
          </div>
          {stats && !loading && (
            <div
              style={{
                fontSize: 10,
                color: "#e6edf3",
                marginTop: 2,
              }}
            >
              {stats.public_repos} repos · {stats.followers} followers ·{" "}
              {stats.following} following
            </div>
          )}
        </div>
        <a
          href="https://github.com/Leonallr10"
          target="_blank"
          rel="noopener noreferrer"
          style={{
            fontSize: 10,
            color: "#39d353",
            textDecoration: "none",
            flexShrink: 0,
          }}
          onMouseOver={(e) => {
            (e.currentTarget as HTMLAnchorElement).style.textDecoration =
              "underline";
          }}
          onMouseOut={(e) => {
            (e.currentTarget as HTMLAnchorElement).style.textDecoration = "none";
          }}
        >
          view profile
        </a>
      </div>

      {/* Heatmap */}
      <div
        style={{
          background: "#010409",
          borderRadius: 6,
          border: "1px solid #21262d",
          padding: "6px 6px 4px 6px",
          overflow: "hidden",
        }}
      >
        <svg
          width="100%"
          height={svgH + 20}
          viewBox={`0 0 ${svgW} ${svgH + 20}`}
          style={{ display: "block" }}
        >
          {/* Month labels */}
          {monthLabels.map(({ label, weekIdx: wi }) => (
            <text
              key={`${label}-${wi}`}
              x={DAY_LABEL_W + wi * STEP}
              y={12}
              fill="#8b949e"
              fontSize={9}
              fontFamily="inherit"
            >
              {label}
            </text>
          ))}

          {/* Day labels + cells */}
          {ROWS.map((dayOfWeek, ri) => (
            <g key={dayOfWeek}>
              <text
                x={0}
                y={TOP_H + ri * STEP + CELL - 1}
                fill="#8b949e"
                fontSize={9}
                fontFamily="inherit"
              >
                {dayNames[dayOfWeek]}
              </text>
              {weeks.map((week, wi) => {
                const cell = week[dayOfWeek];
                if (!cell || cell.level === -1) return null;
                return (
                  <rect
                    // eslint-disable-next-line react/no-array-index-key
                    key={wi}
                    x={DAY_LABEL_W + wi * STEP}
                    y={TOP_H + ri * STEP}
                    width={CELL}
                    height={CELL}
                    rx={2}
                    ry={2}
                    fill={COLORS[cell.level]}
                    style={{ cursor: "pointer" }}
                  >
                    <title>
                      {cell.date}: level {cell.level}
                    </title>
                  </rect>
                );
              })}
            </g>
          ))}

          {/* Bottom bar */}
          <text
            x={0}
            y={svgH + 16}
            fill="#8b949e"
            fontSize={9}
            fontFamily="inherit"
          >
            Learn how we count contributions
          </text>

          {/* Legend */}
          <text
            x={svgW - 80}
            y={svgH + 16}
            fill="#8b949e"
            fontSize={9}
            fontFamily="inherit"
          >
            Less
          </text>
          {[0, 1, 2, 3, 4].map((lvl, i) => (
            <rect
              key={lvl}
              x={svgW - 56 + i * 12}
              y={svgH + 6}
              width={9}
              height={9}
              rx={2}
              fill={COLORS[lvl]}
            />
          ))}
          <text
            x={svgW - 3}
            y={svgH + 16}
            fill="#8b949e"
            fontSize={9}
            fontFamily="inherit"
            textAnchor="end"
          >
            More
          </text>
        </svg>
      </div>
    </div>
  );
}

