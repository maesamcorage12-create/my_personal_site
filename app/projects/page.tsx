import { projects } from "@/lib/projects";
import ProjectSearch from "./ProjectSearch";

export const metadata = {
  title: "Projects | Mae Sam Corage",
};

export default function ProjectsPage() {
  return (
    <main className="p-8">
      <h1 className="text-2xl font-bold mb-4">Projects</h1>
      <ProjectSearch projects={projects} />
    </main>
  );
}
