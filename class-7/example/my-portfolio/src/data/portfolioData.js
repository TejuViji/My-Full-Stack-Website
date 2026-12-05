// React topic: Modules (export).
// All the visible text of the website lives in this one file.
// The values come from the sample CV in docs/cv.pdf. Replace them with your own.
// Projects are not here: they load from public/data/projects.json (see Projects.jsx).
export const portfolioData = {
  name: "Faisal K",
  headline: "AI engineer and full-stack developer",
  introduction:
    "A full-stack developer who likes building web apps and AI features. I enjoy turning an idea into something people can use, and explaining how it works so beginners can follow.",
  // Put a photo in public/ and write its path here, like "/profile.jpg".
  profileImage: null,
  resumeFile: "/resume.pdf",

  navigation: [
    { label: "Skills", href: "#skills" },
    { label: "Experience", href: "#experience" },
    { label: "Projects", href: "#projects" },
    { label: "Contact", href: "#contact" },
  ],

  skills: ["Python", "FastAPI", "JavaScript", "React", "HTML", "CSS", "Git"],

  experience: [
    {
      title: "AI engineer",
      place: "Company name",
      period: "2024 to now",
      description: "What you built, and who it helped.",
    },
    {
      title: "Software engineer",
      place: "Company name",
      period: "2021 to 2024",
      description: "What you built, and who it helped.",
    },
  ],

  education: [{ title: "Degree", place: "School name", period: "2021" }],

  contactEmail: "you@example.com",
  contactLinks: [
    { type: "email", label: "Email", url: "mailto:you@example.com" },
    { type: "github", label: "GitHub", url: "https://github.com/your-name" },
    { type: "linkedin", label: "LinkedIn", url: "https://www.linkedin.com/in/your-name" },
  ],
};
