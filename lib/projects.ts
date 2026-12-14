export type Project = {
  slug: string;
  name: string;
  description: string;
};

export const projects: Project[] = [
  { slug: "portfolio", name: "Portfolio", description: "My personal portfolio site built with Next.js" },
  { slug: "personalsite", name: "Personal Site", description: "A personal website showcasing my work" },
  { slug: "bookingsystem", name: "Booking System", description: "An appointment booking and scheduling app" },
];

export function getProject(slug: string) {
  return projects.find((p) => p.slug === slug);
}
