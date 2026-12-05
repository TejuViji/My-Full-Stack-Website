import { portfolioData } from "../data/portfolioData";

// This function renders the verified project list.
export function Projects() {
  return (
    <section className="section-shell" id="projects">
      <div className="section-heading">
        <h2>{portfolioData.projectsHeading}</h2>
        {portfolioData.projects.length === 0 && (
          <p className="empty-note">Content will be added from the real CV.</p>
        )}
      </div>
      {portfolioData.projects.length > 0 && (
        <div className="project-grid">
          {portfolioData.projects.map((project) => (
            // This card displays one confirmed project.
            <article className="project-card" key={project.name}>
              <h3>{project.name}</h3>
              <p>{project.description}</p>
              {project.technologies && (
                <p className="project-technologies">{project.technologies.join(" · ")}</p>
              )}
              {project.url && (
                // This link opens only a confirmed public project URL.
                <a href={project.url} target="_blank" rel="noopener noreferrer">
                  View project
                </a>
              )}
            </article>
          ))}
        </div>
      )}
    </section>
  );
}
