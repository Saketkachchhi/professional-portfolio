"use client";

import { useMemo, useState } from "react";
import { PROJECT_TRACKS, type Project, type ProjectTrack } from "@/lib/project-tracks";
import ProjectCard from "./ProjectCard";
import ProjectModal from "./ProjectModal";

type Filter = "All" | ProjectTrack;

const FILTERS: Filter[] = ["All", ...PROJECT_TRACKS];

export default function Portfolio({ projects }: { projects: Project[] }) {
  const [activeFilter, setActiveFilter] = useState<Filter>("All");
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  const filteredProjects = useMemo(
    () =>
      activeFilter === "All"
        ? projects
        : projects.filter((project) => project.track === activeFilter),
    [projects, activeFilter],
  );

  return (
    <div className="mx-auto max-w-6xl">
      <h2 className="text-3xl font-bold tracking-tight">Portfolio</h2>
      <p className="mt-3 max-w-2xl text-slate-600">
        A selection of projects spanning healthcare analytics, supply chain optimization,
        fintech risk modeling, and sports and education technology.
      </p>

      <div className="mt-8 flex flex-wrap gap-2">
        {FILTERS.map((filter) => (
          <button
            key={filter}
            type="button"
            onClick={() => setActiveFilter(filter)}
            aria-pressed={activeFilter === filter}
            className={`rounded-full px-4 py-2 text-sm font-medium transition-colors ${
              activeFilter === filter
                ? "bg-accent text-accent-foreground"
                : "bg-gray-100 text-slate-600 hover:bg-gray-200"
            }`}
          >
            {filter}
          </button>
        ))}
      </div>

      {filteredProjects.length > 0 ? (
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filteredProjects.map((project) => (
            <ProjectCard
              key={project.slug}
              project={project}
              onClick={() => setSelectedProject(project)}
            />
          ))}
        </div>
      ) : (
        <p className="mt-10 text-slate-500">No projects in this track yet.</p>
      )}

      {selectedProject && (
        <ProjectModal project={selectedProject} onClose={() => setSelectedProject(null)} />
      )}
    </div>
  );
}
