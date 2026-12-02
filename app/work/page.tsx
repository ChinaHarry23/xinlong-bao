"use client";

import { useMemo, useState } from "react";
import { categories, type Category, projects, projectsInOrder } from "@/lib/projects";
import { ProjectRows } from "@/components/ProjectRows";

export default function WorkPage() {
  const [filter, setFilter] = useState<Category | "all">("all");
  const list = useMemo(
    () => projectsInOrder(filter === "all" ? projects : projects.filter((project) => project.category === filter)),
    [filter],
  );
  const label = filter === "all" ? "Full collection" : categories.find((category) => category.id === filter)?.label;

  return (
    <main id="main-content" className="page-content">
      <div className="page-heading">
        <p className="eyebrow">Projects</p>
        <h1 className="page-title">Driven by curiosity.</h1>
        <p>Wearable hardware, software, games, and research. The case studies stay specific about what works and what does not.</p>
      </div>
      <div className="filter-bar" role="group" aria-label="Filter projects by category">
        {[{ id: "all" as const, label: "All work" }, ...categories].map((category) => (
          <button
            key={category.id}
            type="button"
            onClick={() => setFilter(category.id)}
            aria-pressed={filter === category.id}
            className="filter-tab"
          >
            {category.label}
          </button>
        ))}
      </div>
      <p className="results-count" role="status">{String(list.length).padStart(2, "0")} projects / {label}</p>
      <ProjectRows projects={list} heading="h2" />
    </main>
  );
}
