import { githubUrl } from "@/lib/bio";

export type ContributionDay = {
  date: string;
  count: number;
  level: number;
};

export type Contributions = {
  total: number;
  days: ContributionDay[];
};

const username = githubUrl.split("/").filter(Boolean).pop() ?? "ChinaHarry23";

export async function fetchContributions(): Promise<Contributions | null> {
  try {
    const response = await fetch(
      `https://github-contributions-api.jogruber.de/v4/${username}?y=last`,
      {
        signal: AbortSignal.timeout(8000),
        ...(process.env.GITHUB_PAGES
          ? { cache: "force-cache" as const }
          : { next: { revalidate: 60 * 60 * 12 } }),
      },
    );
    if (!response.ok) return null;
    const data = (await response.json()) as {
      total?: { lastYear?: number };
      contributions?: { date?: string; count?: number; level?: number }[];
    };
    const days = (data.contributions ?? [])
      .filter((day) => typeof day.date === "string")
      .map((day) => ({
        date: day.date as string,
        count: day.count ?? 0,
        level: Math.max(0, Math.min(4, day.level ?? 0)),
      }));
    if (!days.length) return null;
    const total = data.total?.lastYear ?? days.reduce((sum, day) => sum + day.count, 0);
    return { total, days };
  } catch {
    return null;
  }
}
