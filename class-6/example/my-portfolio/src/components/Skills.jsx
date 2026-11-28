// A row of skill labels.
export default function Skills({ skills }) {
  return (
    <section id="skills">
      <h2>Skills</h2>
      <ul className="skills">
        {/* Show one label for every skill in the list */}
        {skills.map((skill) => (
          <li key={skill}>{skill}</li>
        ))}
      </ul>
    </section>
  );
}
