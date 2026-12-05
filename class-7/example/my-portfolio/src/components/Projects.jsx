import { useEffect, useState } from "react";
import { Section } from "./Section";
import { ProjectCard } from "./ProjectCard";
import { TechFilter } from "./TechFilter";

// This component loads the projects, lets the visitor filter them, and shows the cards.
export function Projects() {
  // React topic: State. Three pieces of state for loading data, one for the filter.
  const [projects, setProjects] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");
  const [selectedTech, setSelectedTech] = useState("All");

  // React topic: Fetching data with useEffect.
  // The empty list [] means: load once, when Projects first appears.
  // Today the file is public/data/projects.json. Next, the same code can call your FastAPI backend.
  useEffect(() => {
    // If the component goes away before the answer arrives, we ignore the answer.
    let ignore = false;

    // This function downloads the project list and saves it in state.
    async function loadProjects() {
      try {
        const response = await fetch("/data/projects.json");
        if (!response.ok) throw new Error(`Request failed: ${response.status}`);
        const data = await response.json();
        if (!ignore) setProjects(data);
      } catch {
        if (!ignore) setError("Projects could not be loaded. Please try again later.");
      } finally {
        if (!ignore) setIsLoading(false);
      }
    }

    loadProjects();
    // Cleanup.
    return () => {
      ignore = true;
    };
  }, []);

  // React topic: Derived values. These are worked out from state on every render.
  // We do NOT keep them in extra state: they can never get out of date this way.
  const allTechs = ["All", ...new Set(projects.flatMap((project) => project.technologies ?? []))];
  const visibleProjects =
    selectedTech === "All"
      ? projects
      : projects.filter((project) => project.technologies?.includes(selectedTech));

  // React topic: Conditional rendering with an early return.
  if (isLoading) {
    return (
      <Section id="projects" title="Projects">
        <p className="section-note">Loading projects...</p>
      </Section>
    );
  }

  if (error) {
    return (
      <Section id="projects" title="Projects">
        <p className="error-text" role="alert">
          {error}
        </p>
      </Section>
    );
  }

  return (
    <Section id="projects" title="Projects" note={`Showing ${visibleProjects.length} of ${projects.length}`}>
      {/* React topic: Passing a function as a prop. setSelectedTech goes down as onSelect. */}
      <TechFilter options={allTechs} selected={selectedTech} onSelect={setSelectedTech} />
      <div className="project-grid">
        {/* React topic: Lists. The id from the data is the best key. */}
        {visibleProjects.map((project) => (
          <ProjectCard
            key={project.id}
            name={project.name}
            description={project.description}
            technologies={project.technologies}
            url={project.url}
          />
        ))}
      </div>
    </Section>
  );
}
