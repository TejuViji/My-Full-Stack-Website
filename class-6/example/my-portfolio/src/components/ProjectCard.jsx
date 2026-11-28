// Draws one card for one project.
export default function ProjectCard({ name, text, url }) {
  return (
    <article className="card">
      <h3>{name}</h3>
      <p>{text}</p>
      {/* Opens the project in a new tab. The label names it for screen readers */}
      <a href={url} target="_blank" rel="noopener" aria-label={`See the code of ${name}`}>
        See the code
      </a>
    </article>
  );
}
