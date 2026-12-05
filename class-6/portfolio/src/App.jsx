import { Header } from "./components/Header";
import { Hero } from "./components/Hero";
import { Skills } from "./components/Skills";
import { ExperienceEducation } from "./components/ExperienceEducation";
import { Projects } from "./components/Projects";
import { Contact } from "./components/Contact";
import { Footer } from "./components/Footer";

// This function combines each page section into the complete website.
export default function App() {
  // This code renders the page sections in the intended reading order.
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Skills />
        <ExperienceEducation />
        <Projects />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
