// All the content of the website, taken from the CV. Change it here.
import { FaEnvelope, FaGithub, FaLinkedin } from "react-icons/fa6";

// Who I am. Used at the top of the page.
export const profile = {
  name: "Faisal K",
  title: "AI engineer and full-stack developer",
  location: "Toronto, Canada",
  photo: "/images/avatar.svg",
  resume: "/resume.pdf", // the file is public/resume.pdf
  about:
    "I am a full-stack developer who likes building web apps and AI features. " +
    "I enjoy turning an idea into something people can use, and explaining how " +
    "it works so that beginners can follow. I care about small steps, clear " +
    "code and testing what I build.",
};

// The tools I use.
export const skills = ["Python", "FastAPI", "JavaScript", "React", "HTML", "CSS", "Git"];

// My jobs, newest first.
export const experience = [
  {
    id: "ai-engineer",
    role: "AI engineer",
    company: "[Company name]",
    years: "[year] to now",
    text: "[What you built, and who it helped]",
  },
  {
    id: "software-engineer",
    role: "Software engineer",
    company: "[Company name]",
    years: "[year] to [year]",
    text: "[What you built, and who it helped]",
  },
];

// My studies.
export const education = [
  { id: "degree", degree: "[Degree]", school: "[School name]", year: "[year]" },
];

// What I have built. Each one becomes a card.
export const projects = [
  {
    id: "linktree-clone",
    name: "Linktree clone page",
    text: "A Linktree clone page built with HTML, CSS and JavaScript.",
    url: "https://github.com/your-name",
  },
  {
    id: "todo-api",
    name: "To-do API",
    text: "A small FastAPI backend that lists, adds and deletes tasks.",
    url: "https://github.com/your-name",
  },
];

// How to reach me. Each one becomes a link with an icon.
export const contacts = [
  { id: "email", label: "you@example.com", url: "mailto:you@example.com", icon: FaEnvelope },
  { id: "github", label: "GitHub", url: "https://github.com/your-name", icon: FaGithub },
  {
    id: "linkedin",
    label: "LinkedIn",
    url: "https://www.linkedin.com/in/your-name",
    icon: FaLinkedin,
  },
];
