// Puts the sections of the portfolio together.
// Run: npm install, then npm run dev
import About from "./components/About.jsx";
import Contact from "./components/Contact.jsx";
import Experience from "./components/Experience.jsx";
import Header from "./components/Header.jsx";
import Projects from "./components/Projects.jsx";
import Skills from "./components/Skills.jsx";
import { contacts, education, experience, profile, projects, skills } from "./data.js";

// The whole page: a header, then one section after another.
export default function App() {
  // Each section gets the part of data.js that it needs.
  return (
    <>
      {/* The menu stays at the top */}
      <Header name={profile.name} />
      {/* The sections, in the order the visitor reads them */}
      <main>
        <About profile={profile} />
        <Skills skills={skills} />
        <Experience jobs={experience} education={education} />
        <Projects projects={projects} />
        <Contact contacts={contacts} />
      </main>
      {/* A small closing line */}
      <footer className="footer">
        <p>{profile.name}</p>
      </footer>
    </>
  );
}
