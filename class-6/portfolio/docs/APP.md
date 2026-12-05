# Portfolio Website Application Plan

## Purpose

Create a professional personal portfolio that presents the owner's identity, experience, skills, education, and projects through one shareable link for hiring managers.

The resume and CV are the factual source for the owner's information. No qualifications, employment history, projects, skills, dates, contact details, or achievements should be invented.

## Product Goals

- Make a strong first impression with a concise professional introduction.
- Help a hiring manager quickly understand the owner's background and capabilities.
- Provide direct access to a downloadable resume.
- Present projects with clear descriptions and links.
- Work well across mobile, tablet, and desktop devices.
- Include polished dark mode, animations, transitions, and pointer interactions.
- Keep the site accessible and respectful of personal privacy.

## Current Content Status

The requested CV file is now present at `docs/cv.pdf`. It is explicitly marked in its own text as a sample CV for class and contains placeholder values, so it cannot yet be treated as a source of confirmed public portfolio information.

Do not publish the following values until the owner replaces the sample CV and confirms the final content:

- Full name
- Work experience and dates
- Employer names
- Education and degree details
- Project ownership and repository links
- Email address
- GitHub and LinkedIn links

The only CV text that may be considered provisional, not verified, is:

- The name shown in the sample: "Faisal K"
- The provisional headline: "AI engineer and full-stack developer"
- The provisional location: "Toronto, Canada"
- Provisional skills: Python, FastAPI, JavaScript, React, HTML, CSS, and Git
- Provisional project names: "Linktree clone page" and "To-do API"
- Provisional About summary: A full-stack developer building web apps and AI features

The email, GitHub, and LinkedIn entries shown in the PDF are placeholders and must not be published.

## Privacy and Safety

- Never display a phone number unless the owner explicitly approves it.
- Never display a home address.
- Only use contact methods the owner explicitly chooses to publish.
- Do not expose private or sensitive details in source files or documentation.
- The resume download is allowed to provide the CV as a public PDF.

## Page Structure

### 1. Hero

- Personal photo
- Full name
- Professional title or short role description
- Two- or three-sentence summary
- Primary call-to-action to download the resume
- Secondary call-to-action to view projects or contact the owner
- Optional social or professional profile links

### 2. About

- A longer professional summary
- Career interests or current learning focus
- Verified personal details from the CV
- No unsupported personal claims or generic marketing language

### 3. Skills

Group skills only when they appear in the CV or are confirmed by the owner.

Potential presentation options:

- Skill category cards
- Compact skill tags
- Two-column skill lists
- Grouped tables

The exact categories and labels must be based on confirmed CV or project data.

### 4. Experience

Present each role with:

- Job title
- Employer
- Location, only if public and included in the CV
- Start and end dates
- Responsibilities and achievements
- Technologies or methods used, only if supported by the CV or the owner's work

Entries should appear in reverse chronological order.

### 5. Education

Present each entry with:

- Degree or qualification
- Institution
- Start and end dates
- Relevant details, only when they appear in the CV

### 6. Projects

Each project should include:

- Project name
- Short summary
- Problem or purpose
- Technologies used
- Key responsibilities or features
- Live demo link, if available
- Source-code link, if public
- Screenshots or a preview image

Project entries must come from the CV or be confirmed separately by the owner. The interface should support:

- A project grid on larger screens
- A single-column presentation on phones
- Clear focus and hover states
- External-link labels that indicate the destination

### 7. Resume Download

- Prominent resume button in the hero
- Optional resume link in the navigation or footer
- Download the public PDF directly
- Use clear text such as "Download Resume"
- Verify that the PDF file is the owner's current resume

### 8. Contact

Initial contact area:

- Brief invitation to connect
- Published email address or approved contact links
- Links to professional profiles

The implementation should support a future contact form, but the form is not required for the first version.

### 9. Footer

- Name or wordmark
- Short copyright line
- Navigation links
- Approved social or professional links
- Optional resume link

## Navigation

- Sticky or fixed top navigation
- Desktop links to major sections
- Mobile navigation menu
- Active or selected section indication
- Smooth scrolling
- Back-to-top action where useful
- Dark-mode control

## Design Direction

- Modern, professional, and easy to scan
- Strong visual hierarchy
- Consistent spacing and typography
- High contrast in both themes
- Clear section headings
- Balanced use of white space
- Portfolio imagery and project previews
- No distracting effects that reduce readability

## Dark Mode

- Support light and dark themes
- Provide a visible theme toggle
- Respect the visitor's saved theme preference
- Respect the operating-system preference on first visit
- Preserve readable contrast for text, cards, links, borders, and images
- Avoid abrupt theme changes

## Animation and Interaction

- Subtle reveal animations for sections and cards
- Smooth navigation and scrolling
- Soft hover and press feedback
- Smooth theme transitions
- Reduced-motion support for visitors who request it
- Animations must not block content or delay essential information

### Custom Cursor

The custom cursor should remain an enhancement, not a requirement:

- Visible pointer behavior on interactive elements
- Context changes for links and buttons
- Normal system cursor support on touch devices
- Respect reduced-motion preferences
- Maintain usable browser and keyboard behavior
- Provide sufficient cursor contrast across both themes

## Responsive Behavior

### Mobile

- Readable text without horizontal scrolling
- Touch-friendly navigation and buttons
- Photo and heading arrangement that fits the viewport
- One-column project and content layouts
- Large enough tap areas

### Tablet

- Adapted two-column layouts where appropriate
- Collapsible or compact navigation

### Desktop

- Full navigation
- Multi-column project and skills layouts
- Wider content container with constrained line length

## Accessibility

- Semantic page structure
- Meaningful heading order
- Keyboard navigation
- Visible focus indicators
- Descriptive image alternative text
- Sufficient text and component contrast
- External link labels
- Motion and cursor preferences respected
- Form labels if a contact form is added later

## Performance

- Optimized personal and project images
- Appropriate image sizes and formats
- Minimal layout shift
- Fast initial loading
- Content available without animation as a fallback
- No unnecessary third-party scripts

## Future Features

The first version should leave clear extension points for:

- Blog or articles
- Contact form
- Additional projects
- Case-study pages
- Testimonials
- Analytics with privacy-conscious configuration
- Multi-language content, if requested later

## Assets Needed

Before implementation:

1. `docs/cv.pdf` must be placed in the project.
2. A professional portrait photo must be provided or approved.
3. Project screenshots or preview images must be provided or confirmed.
4. Public project links must be confirmed.
5. Social and professional profile links must be confirmed.
6. The preferred public email or contact method must be confirmed.
7. The owner's full name and preferred professional title must be confirmed from the CV.

Do not source or invent these materials if their content cannot be verified.

## Content Acceptance Criteria

- Every CV-based statement is traceable to `docs/cv.pdf`.
- No phone number or home address is visible.
- The resume download points to a valid public PDF.
- Project claims match confirmed information.
- Names, dates, roles, employers, education, and skills are accurate.
- The user reviews and approves the final public content before release.
