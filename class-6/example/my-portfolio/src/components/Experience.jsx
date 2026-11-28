// Shows my jobs first, then my education.
export default function Experience({ jobs, education }) {
  return (
    <section id="experience">
      <h2>Experience</h2>
      {/* One card for every job */}
      {jobs.map((job) => (
        <article key={job.id} className="card">
          <h3>
            {job.role}, {job.company}
          </h3>
          <p className="years">{job.years}</p>
          <p>{job.text}</p>
        </article>
      ))}

      <h2>Education</h2>
      {/* One line for every study */}
      {education.map((item) => (
        <p key={item.id}>
          {item.degree}, {item.school}, {item.year}
        </p>
      ))}
    </section>
  );
}
