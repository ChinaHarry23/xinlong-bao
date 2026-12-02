"use client";

import { useState } from "react";
import { githubUrl } from "@/lib/bio";
import snapshot from "@/lib/agentic-activity.json";
import type { ContributionDay, Contributions } from "@/lib/contributions";

const size = 11;
const gap = 3;
const labelHeight = 16;
const monthNames = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

const agenticYears = snapshot.map(({ year, total, counts }) => {
  // Match Bossify's quartiles for days with recorded activity.
  const activeCounts = counts.filter((count) => count > 0).sort((a, b) => a - b);
  const thresholds = [0.25, 0.5, 0.75].map((q) => activeCounts[Math.floor((activeCounts.length - 1) * q)] ?? 0);
  const days = counts.map((count, index) => ({
    date: new Date(Date.UTC(year, 0, index + 1)).toISOString().slice(0, 10),
    count,
    level: count === 0 ? 0 : 1 + thresholds.filter((threshold) => count > threshold).length,
  }));
  return { year, total, days };
});

export function Contributions({ github }: { github: Contributions | null }) {
  const [view, setView] = useState<"github" | "agentic">(github ? "github" : "agentic");
  const [year, setYear] = useState(agenticYears[0]?.year);
  const agentic = view === "agentic";
  const data = agentic ? agenticYears.find((entry) => entry.year === year) : github;

  return (
    <>
      <div className="contrib-controls">
        <div className="contrib-switch" role="group" aria-label="Activity source">
          <button type="button" aria-pressed={!agentic} onClick={() => setView("github")}>GitHub</button>
          <button type="button" aria-pressed={agentic} onClick={() => setView("agentic")}>Agentic Activity</button>
        </div>
        {agentic && agenticYears.length > 1 && (
          <select aria-label="Agentic activity year" value={year} onChange={(event) => setYear(Number(event.target.value))}>
            {agenticYears.map((entry) => <option key={entry.year} value={entry.year}>{entry.year}</option>)}
          </select>
        )}
      </div>
      {data && data.days.length
        ? <ContributionGraph key={view} data={data} agentic={agentic} />
        : <p className="contrib-empty" role="status">{agentic ? "Bossify" : "GitHub"} activity is unavailable.</p>}
    </>
  );
}

function ContributionGraph({ data, agentic }: { data: Contributions; agentic: boolean }) {
  const sorted = [...data.days].sort((a, b) => a.date.localeCompare(b.date));
  const first = new Date(`${sorted[0].date}T00:00:00Z`);
  const cells: (ContributionDay | null)[] = [...Array(first.getUTCDay()).fill(null), ...sorted];
  while (cells.length % 7 !== 0) cells.push(null);
  const weeks: (ContributionDay | null)[][] = [];
  for (let index = 0; index < cells.length; index += 7) weeks.push(cells.slice(index, index + 7));

  const labels: { x: number; label: string }[] = [];
  let previous = "";
  weeks.forEach((week, weekIndex) => {
    const head = week.find((day) => day);
    if (!head) return;
    const label = monthNames[Number(head.date.slice(5, 7)) - 1];
    if (label === previous) return;
    labels.push({ x: weekIndex * (size + gap), label });
    previous = label;
  });

  const width = weeks.length * (size + gap) - gap;
  const height = labelHeight + 7 * (size + gap) - gap;
  const start = pretty(sorted[0].date);
  const end = pretty(sorted[sorted.length - 1].date);
  const unit = agentic ? "active session" : "contribution";
  const total = `${data.total.toLocaleString("en-US")} ${unit}${data.total === 1 ? "" : "s"}`;

  return (
    <figure className={agentic ? "contrib contrib-agentic" : "contrib"}>
      <div className="contrib-scroll">
        <svg width={width} height={height} role="img" aria-label={`${total}, ${start} to ${end}`}>
          {labels.map((month) => (
            <text key={`${month.label}-${month.x}`} x={month.x} y="11" className="contrib-month">{month.label}</text>
          ))}
          {weeks.map((week, weekIndex) => week.map((day, dayIndex) => day && (
            <rect
              key={day.date}
              x={weekIndex * (size + gap)}
              y={labelHeight + dayIndex * (size + gap)}
              width={size}
              height={size}
              rx="2"
              className={`contrib-cell contrib-lv-${day.level}`}
            >
              <title>{`${day.count} ${unit}${day.count === 1 ? "" : "s"} on ${pretty(day.date)}`}</title>
            </rect>
          )))}
        </svg>
      </div>
      <figcaption>
        <span>
          {total}, {start} – {end}. Source:{" "}
          {agentic ? "Bossify (Asia/Shanghai)" : <a href={githubUrl} target="_blank" rel="noreferrer">GitHub</a>}.
        </span>
        <span className="contrib-legend" aria-hidden="true">
          Less <i /><i /><i /><i /><i /> More
        </span>
      </figcaption>
    </figure>
  );
}

function pretty(iso: string) {
  const [year, month, day] = iso.split("-");
  return `${Number(day)} ${monthNames[Number(month) - 1]} ${year}`;
}
