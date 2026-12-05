import { portfolioData } from "../data/portfolioData";

// This function renders the verified skills list.
export function Skills() {
  return (
    <section className="section-shell" id="skills">
      <h2>{portfolioData.skillsHeading}</h2>
      <ul className="skills-list" aria-label={portfolioData.skillsHeading}>
        {portfolioData.skills.map((skill) => (
          // This item displays one skill from the CV.
          <li key={skill}>{skill}</li>
        ))}
      </ul>
    </section>
  );
}
