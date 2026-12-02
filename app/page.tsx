import { HomePortfolio } from "@/components/portfolio/HomePortfolio";
import { fetchContributions } from "@/lib/contributions";

export default async function HomePage() {
  const contributions = await fetchContributions();
  return (
    <main id="main-content" className="portfolio">
      <HomePortfolio contributions={contributions} />
    </main>
  );
}
