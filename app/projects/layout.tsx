export default function ProjectsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <main className="p-4">
      <h1 className="text-xl font-semibold mb-4">Projects</h1>
      {children}
    </main>
  );
}
