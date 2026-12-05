import { portfolioData } from "../data/portfolioData";

// This function renders verified work experience and education.
export function ExperienceEducation() {
  return (
    <section className="section-shell" id="experience">
      <div className="section-heading">
        <h2>{portfolioData.experienceHeading}</h2>
        {portfolioData.experience.length === 0 && (
          <p className="empty-note">Content will be added from the real CV.</p>
        )}
      </div>
      {portfolioData.experience.length > 0 && (
        <div className="timeline">
          {portfolioData.experience.map((item) => (
            // This card displays one verified experience entry.
            <article className="timeline-card" key={`${item.role}-${item.period}`}>
              <p className="card-period">{item.period}</p>
              <h3>{item.role}</h3>
              <p>{item.company}</p>
              {item.description && <p>{item.description}</p>}
            </article>
          ))}
        </div>
      )}

      <div className="section-heading education-heading">
        <h2>{portfolioData.educationHeading}</h2>
        {portfolioData.education.length === 0 && (
          <p className="empty-note">Content will be added from the real CV.</p>
        )}
      </div>
      {portfolioData.education.length > 0 && (
        <div className="timeline">
          {portfolioData.education.map((item) => (
            // This card displays one verified education entry.
            <article className="timeline-card" key={`${item.qualification}-${item.period}`}>
              <p className="card-period">{item.period}</p>
              <h3>{item.qualification}</h3>
              <p>{item.school}</p>
            </article>
          ))}
        </div>
      )}
    </section>
  );
}
