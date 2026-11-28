// The menu words. Each one matches the id of a section.
const sections = ["About", "Skills", "Experience", "Projects", "Contact"];

// The name and the menu at the top of the page.
export default function Header({ name }) {
  return (
    <header className="site-header">
      <span className="logo">{name}</span>
      <nav>
        <ul className="menu">
          {/* One menu link per section; "#about" jumps to id="about" */}
          {sections.map((section) => (
            <li key={section}>
              <a href={`#${section.toLowerCase()}`}>{section}</a>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
