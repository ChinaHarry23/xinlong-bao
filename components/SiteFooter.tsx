import { chineseName, email, faceitUrl, githubUrl, linkedinUrl, resumePath, scholarUrl, xUrl } from "@/lib/bio";

const links = [
  ["Email", `mailto:${email}`],
  ["Résumé", resumePath],
  ["GitHub", githubUrl],
  ["LinkedIn", linkedinUrl],
  ["Scholar", scholarUrl],
  ["X", xUrl],
  ["FACEIT", faceitUrl],
] as const;

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <p>Xinlong Bao <span className="font-cjk" lang="zh-Hans">{chineseName}</span> <span>Sydney</span></p>
      <nav aria-label="Footer">
        {links.map(([label, href]) => (
          <a key={label} href={href} {...(href.startsWith("http") ? { target: "_blank", rel: "noreferrer" } : {})}>
            {label}
          </a>
        ))}
      </nav>
    </footer>
  );
}
