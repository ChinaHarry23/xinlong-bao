import { rename, writeFile } from "node:fs/promises";

// Export aggregate counts for the portfolio owner's Bossify account.
const endpoint = new URL("http://127.0.0.1:8787/api/activity");
endpoint.searchParams.set("employee_id", "chinaharry");
endpoint.searchParams.set("timezone", "Asia/Shanghai");

async function activity(year) {
  if (year !== undefined) endpoint.searchParams.set("year", String(year));
  const response = await fetch(endpoint, { signal: AbortSignal.timeout(15_000) });
  if (!response.ok) throw new Error(`Bossify activity request failed (HTTP ${response.status}).`);
  return response.json();
}

const current = await activity();
const years = [];
for (const year of current.years) {
  const data = year === current.year ? current : await activity(year);
  const days = data.days.filter((day) => day.date <= data.today);
  if (
    data.year !== year || !Number.isSafeInteger(data.totals.sessions) || data.totals.sessions < 0 ||
    !days.length || days.some((day, index) => {
      const expected = new Date(Date.UTC(year, 0, index + 1)).toISOString().slice(0, 10);
      return day.date !== expected || !Number.isSafeInteger(day.sessions) || day.sessions < 0;
    })
  ) {
    throw new Error(`Invalid Bossify activity data for ${year}.`);
  }
  years.push({ year, total: data.totals.sessions, counts: days.map((day) => day.sessions) });
}

const output = new URL("../lib/agentic-activity.json", import.meta.url);
const pending = new URL(`${output.href}.tmp`);
await writeFile(pending, `[\n  ${years.map((year) => JSON.stringify(year)).join(",\n  ")}\n]\n`);
await rename(pending, output);
console.log(`Exported Bossify activity for ${years.map(({ year }) => year).join(", ")}.`);
