import fs from "fs";
import path from "path";
import matter from "gray-matter";
import type { Project } from "./project-tracks";

const PROJECTS_DIRECTORY = path.join(process.cwd(), "content/projects");

export function getAllProjects(): Project[] {
  const filenames = fs
    .readdirSync(PROJECTS_DIRECTORY)
    .filter((filename) => filename.endsWith(".md"));

  const projects = filenames.map((filename) => {
    const fileContents = fs.readFileSync(path.join(PROJECTS_DIRECTORY, filename), "utf8");
    const { data, content } = matter(fileContents);

    return {
      slug: filename.replace(/\.md$/, ""),
      title: data.title,
      track: data.track,
      techStack: data.techStack ?? [],
      summary: data.summary,
      coverImage: data.coverImage,
      githubUrl: data.githubUrl,
      content,
    } satisfies Project;
  });

  return projects.sort((a, b) => a.title.localeCompare(b.title));
}
