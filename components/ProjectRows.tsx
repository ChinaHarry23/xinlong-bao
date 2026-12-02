import Link from "next/link";
import { categories, type Project } from "@/lib/projects";

export function ProjectRows({
  projects,
  heading = "h3",
}: {
  projects: Project[];
  heading?: "h2" | "h3";
}) {
  const Heading = heading;
  return (
    <ul className="project-rows">
      {projects.map((project) => {
        const category = categories.find((item) => item.id === project.category)?.label ?? project.category;
        return (
          <li key={project.slug} className="project-row">
            <span className="row-icon" aria-hidden="true" />
            <div>
              <div className="project-kicker">
                <Heading>
                  <Link href={`/work/${project.slug}`}>{project.title}</Link>
                </Heading>
                <span>{category} · {project.comingSoon ? "Soon" : project.year}</span>
              </div>
              <p>{project.lede}</p>
              <ul className="pills" aria-label={`${project.title} stack`}>
                {project.stack.map((skill) => <li key={skill}>{skill}</li>)}
              </ul>
            </div>
          </li>
        );
      })}
    </ul>
  );
}
