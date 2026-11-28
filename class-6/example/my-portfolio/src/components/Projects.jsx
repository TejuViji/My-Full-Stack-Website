import ProjectCard from "./ProjectCard.jsx";

// One card for each project.
export default function Projects({ projects }) {
  return (
    <section id="projects">
      <h2>Projects</h2>
      <div className="grid">
        {/* Go through my projects and give each card its details */}
        {projects.map((project) => (
          <ProjectCard
            key={project.id}
            name={project.name}
            text={project.text}
            url={project.url}
          />
        ))}
      </div>
    </section>
  );
}
