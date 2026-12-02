export const metadata = { title: "Live · Usyd Mastery" };
const usydMasteryUrl = "https://chinaharry23.github.io/Usyd-Mastery/";

export default function LivePage() {
  return (
    <main id="main-content" className="page-content">
      <div className="page-heading">
        <h1 className="page-title">Usyd Mastery</h1>
        <p>A bilingual study hub for University of Sydney computer science courses, with study guides, quizzes, and flashcards.</p>
      </div>
      <section className="live-section" aria-label="Usyd Mastery course hub">
        <div className="live-heading">
          <a href={usydMasteryUrl} className="button">Open Usyd Mastery <span aria-hidden="true">↗</span></a>
        </div>
        <div className="iframe-shell">
          <iframe title="Usyd Mastery course hub" src={usydMasteryUrl} loading="lazy" />
        </div>
      </section>
    </main>
  );
}
