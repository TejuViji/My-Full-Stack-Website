// React topic: Modules (import). We bring in each component from its own file.
import { Header } from "./components/Header";
import { ScrollProgress } from "./components/ScrollProgress";
import { Hero } from "./components/Hero";
import { Skills } from "./components/Skills";
import { ExperienceEducation } from "./components/ExperienceEducation";
import { Projects } from "./components/Projects";
import { Contact } from "./components/Contact";
import { Footer } from "./components/Footer";
import { portfolioData } from "./data/portfolioData";

// React topic: Components.
// App is the top component: it puts every page section together, like Lego blocks.
// React topic: Props. App reads the data once and passes each section what it needs.
export default function App() {
  return (
    // React topic: JSX. A component returns ONE outer element.
    // <> ... </> is a Fragment: a wrapper that adds nothing to the page.
    <>
      <ScrollProgress />
      <Header name={portfolioData.name} links={portfolioData.navigation} />
      <main>
        <Hero
          name={portfolioData.name}
          headline={portfolioData.headline}
          introduction={portfolioData.introduction}
          image={portfolioData.profileImage}
          resumeFile={portfolioData.resumeFile}
        />
        <Skills skills={portfolioData.skills} />
        <ExperienceEducation
          experience={portfolioData.experience}
          education={portfolioData.education}
        />
        <Projects />
        <Contact links={portfolioData.contactLinks} email={portfolioData.contactEmail} />
      </main>
      <Footer name={portfolioData.name} />
    </>
  );
}
