# Portfolio Website Build Specification

## 1. Build Goal

Build the first portfolio website quickly using React and Vite.

The website will:

- Open in a browser on a laptop or phone.
- Run on macOS and Windows.
- Use npm for dependencies and scripts.
- Use plain JavaScript, not TypeScript.
- Use no server or database.
- Be easy to edit, test, and deploy.

The implementation must follow [docs/MVP.md](MVP.md). The visual and feature scope in [docs/APP.md](APP.md) is broader and should not be treated as required for version one.

## 2. Technology

### Runtime

- React
- React DOM
- Vite
- Plain JavaScript
- CSS
- npm
- `react-icons` for icons

Do not add component libraries, UI frameworks, animation libraries, state libraries, routing libraries, or a backend.

### Development and Testing

- Vitest 5
- A DOM test environment for React component tests
- Testing Library may be added if needed for the few focused interaction tests

Vitest and test-only packages are development dependencies. The production website should remain a lightweight static React build.

## 3. Content Source

All factual personal content must come from the real `docs/cv.pdf`.

Before implementation:

1. Replace the sample `docs/cv.pdf` with the owner's real CV.
2. Read the CV and confirm each public detail.
3. Copy only confirmed text into `src/data/portfolioData.js`.
4. Confirm the public photo and project assets.
5. Add the public resume as `public/resume.pdf`.

Do not use the sample CV text as final public content. Do not invent:

- Name or title
- Summary
- Skills
- Jobs or dates
- Employers
- Education
- Projects
- Achievements
- Email or social links

Do not display a phone number or home address.

## 4. Project Structure

Use this structure:

```text
/
|-- docs/
|   |-- APP.md
|   |-- MVP.md
|   |-- BUILD.md
|   |-- context.txt
|   |-- cv.pdf
|-- public/
|   |-- profile.jpg
|   |-- resume.pdf
|   `-- projects/
|-- src/
|   |-- components/
|   |   |-- Header.jsx
|   |   |-- Hero.jsx
|   |   |-- Skills.jsx
|   |   |-- ExperienceEducation.jsx
|   |   |-- Projects.jsx
|   |   |-- Contact.jsx
|   |   `-- Footer.jsx
|   |-- data/
|   |   `-- portfolioData.js
|   |-- test/
|   |   `-- setup.js
|   |-- App.jsx
|   |-- main.jsx
|   `-- styles.css
|-- index.html
|-- package.json
|-- vite.config.js
|-- README.md
`-- .gitignore
```

Project image names may vary, but project images must remain inside `public/projects/`.

## 5. Text and Content Rules

Keep all visible text in `src/data/portfolioData.js`, including:

- Navigation labels
- Name
- Professional headline
- Hero description
- Section headings
- About or introduction text, if included
- Skills
- Experience entries
- Education entries
- Project names and descriptions
- Email or profile labels
- Resume button text
- Footer text

Components should read data from this file and render it.

Suggested top-level data shape:

```text
portfolioData
|-- navigation
|-- name
|-- headline
|-- introduction
|-- profileImage
|-- resumeFile
|-- skills
|-- experience
|-- education
|-- projects
|-- contact
`-- footer
```

The exact property names may change, but the component data must stay centralized.

Do not put the owner's real text directly in JSX components.

## 6. Component Responsibilities

Keep each page area in its own file.

### `Header.jsx`

- Render the name or wordmark.
- Render navigation links.
- Render a mobile menu toggle.
- Open and close a simple mobile menu.
- Point navigation links to real section IDs.

### `Hero.jsx`

- Read the hero profile, name, headline, introduction, and resume path.
- Render the portrait.
- Render the download resume button.
- Set the resume link to `/resume.pdf`.
- Render no private contact details.

### `Skills.jsx`

- Read the skills list.
- Render one heading and the verified skills.
- Render each skill with simple text or a simple icon where useful.

### `ExperienceEducation.jsx`

- Read verified experience and education.
- Render them in separate sections or clearly separated groups.
- Preserve reverse chronological order for both types of entries.

### `Projects.jsx`

- Read the project list.
- Render project cards or rows.
- Render only confirmed project links.
- Open external links in a new browser tab with safe link behavior.

### `Contact.jsx`

- Read approved email and profile links.
- Render clear contact links.
- Exclude phone and address fields.

### `Footer.jsx`

- Render a short footer.
- Render approved navigation or contact links.
- Use only verified footer text.

### `App.jsx`

- Import the page components.
- Read page-level content when needed.
- Compose the complete page.

### `main.jsx`

- Create the React root.
- Import the global stylesheet.
- Render `<App />`.

## 7. Resume and Links

The resume button must download or open `public/resume.pdf`.

Use this public URL:

```text
/resume.pdf
```

Use a visible label such as "Download Resume".

For external links:

- Open in a new tab.
- Add `target="_blank"`.
- Add `rel="noopener noreferrer"`.
- Use descriptive link text or accessible labels.

Do not use placeholder email or profile URLs.

## 8. Styling

Use plain CSS in `src/styles.css`.

The MVP design:

- Clean and professional.
- One blue brand colour.
- Lots of white space.
- Neutral white, near-white, grey, and text colours.
- Clear heading hierarchy.
- One readable typography choice.
- Simple borders and flat cards.
- Strong text and link contrast.
- Visible keyboard focus states.
- No dark mode.
- No custom cursor.
- No animations or complex transitions.

Use responsive CSS breakpoints for:

- Mobile
- Tablet
- Desktop

The mobile layout must:

- Use one main column.
- Have no horizontal scrolling.
- Use a working menu.
- Make buttons and links easy to tap.
- Stack project and experience content safely.

## 9. Comments

Code must be easy for a beginner to understand.

### Function Comments

Place a comment immediately above every function describing what it does.

For example:

```text
// This function renders the navigation links and mobile menu.
function Header() {
}
```

### Important-Place Comments

Inside functions, add a short comment at important places:

- Where data is read.
- Where a list is mapped.
- Where a mobile menu is opened or closed.
- Where a section link navigates.
- Where an external link is created.
- Where the resume link is rendered.
- Where form-like or interactive behavior is handled.

Keep comments short and useful. Do not comment every line.

## 10. Accessibility

Use:

- A semantic `header`, `nav`, `main`, `section`, and `footer`.
- One clear `h1` in the hero.
- Section headings in a sensible order.
- A mobile menu button with an accessible label.
- `aria-expanded` for the mobile menu state.
- Visible focus styles.
- Alternative text for the profile photo and project images.
- Large mobile tap targets.
- Browser zoom support.

Do not hide essential content behind hover or animation.

## 11. Testing

Use Vitest 5 for a few focused tests.

Suggested test areas:

1. Central content:
   - The portfolio data loads.
   - No required public section is missing.
   - The resume path is `/resume.pdf`.
   - The test data does not contain a phone number or address.
2. Hero:
   - The name and resume link render.
   - The resume link points to `/resume.pdf`.
3. Projects:
   - Project names render.
   - Confirmed external links render safely.
4. Header:
   - The mobile menu opens and closes.

Tests must use final or intentionally fixed test data. They must not generate invented personal details.

Suggested npm scripts:

```text
npm run dev
npm run build
npm run preview
npm test
```

Vitest 5 should be installed as a pinned or at-least-compatible development dependency. Do not add a second test runner.

## 12. README

Create `README.md` with:

- A short website description.
- Technology stack.
- Folder structure.
- How to replace portfolio content.
- Where to add `public/resume.pdf`.
- Where to add the profile photo.
- macOS setup steps.
- Windows setup steps.
- npm install instructions.
- `npm run dev` instructions.
- `npm run build` instructions.
- `npm run preview` instructions.
- `npm test` instructions.
- Basic deployment steps for a static Vite site.

Use npm commands that work in both macOS and Windows terminals.

## 13. Build Order

Build in this order:

### Step 1: Project Setup

- Initialize a Vite React project.
- Install React, React DOM, Vite, and `react-icons`.
- Install Vitest 5 and the minimum test dependencies.
- Verify `npm run dev` starts.

Check:

- The browser opens the starter page.
- The project starts on both macOS and Windows.

### Step 2: Folder and Data Structure

- Create the component folders.
- Create `src/data/portfolioData.js`.
- Add confirmed CV content.
- Add no placeholder public content.

Check:

- Every visible text value has a source.
- No private details are included.
- The resume path is ready.

### Step 3: Assets

- Copy the approved portrait to `public/profile.jpg`.
- Copy the confirmed resume to `public/resume.pdf`.
- Add confirmed project images to `public/projects/`.

Check:

- Each asset opens successfully.
- Each image has an appropriate file name.

### Step 4: Base Layout

- Create `Header.jsx`, `App.jsx`, and `main.jsx`.
- Add global CSS.
- Add section IDs and basic responsive layout.

Check:

- Desktop and phone layouts have no horizontal overflow.
- Header links point to real sections.

### Step 5: Page Components

Build in page order:

1. `Hero.jsx`
2. `Skills.jsx`
3. `ExperienceEducation.jsx`
4. `Projects.jsx`
5. `Contact.jsx`
6. `Footer.jsx`

Check after each component:

- It reads verified data.
- It has useful comments.
- It renders correctly on mobile and desktop.
- It has no invented or private content.

### Step 6: Mobile Navigation

- Add a simple menu state.
- Add menu open and close behavior.
- Close or reset the menu after a navigation link is chosen.

Check:

- A phone-sized viewport can open the menu.
- The menu can be closed.
- Section links work.
- The menu button is keyboard accessible.

### Step 7: Resume and Links

- Add `/resume.pdf`.
- Add profile links.
- Add project links.
- Use safe external-link attributes.

Check:

- The Download Resume button downloads or opens the PDF.
- All links resolve.
- No phone number or address is visible.

### Step 8: Testing

- Configure Vitest 5.
- Add a small DOM test setup.
- Add only a few focused tests.

Check:

- `npm test` passes.
- Tests cover data, hero, projects, and mobile menu.

### Step 9: Production Build

- Run `npm run build`.
- Run `npm run preview`.
- Inspect the built page.

Check:

- The production page loads.
- Assets load.
- Resume and external links work.
- The layout works on phone and desktop.

### Step 10: Documentation

- Finish `README.md`.
- Include setup, build, test, and deployment instructions.
- Keep the file readable on macOS and Windows.

Check:

- A new developer can follow the README without oral instructions.

## 14. Feature Checklists

### Desktop

- Header and navigation are visible.
- Hero photo and name are clear.
- Resume button works.
- Skills, experience, education, projects, and contact are readable.
- No private address or phone number is visible.
- No horizontal overflow exists.

### Phone

- Mobile menu opens and closes.
- Navigation links work.
- Sections appear in the intended order.
- Resume button is easy to tap.
- Project cards and text remain readable.
- No content extends off-screen.

### Keyboard and Accessibility

- The page can be used with Tab and Enter.
- Mobile menu state is announced.
- Focus states are visible.
- Images have alternative text.
- Heading structure is meaningful.

### Production

- `npm run build` succeeds.
- `npm test` succeeds.
- `npm run preview` shows the final assets.
- `public/resume.pdf` is present.
- No sample CV values remain in public-facing text.
- The owner has approved the content.

## 15. Deferred Features

Do not build these in version one:

- Animations
- Scroll transitions
- Custom cursor
- Dark mode
- Theme preference storage
- Blog
- Contact form
- Testimonials
- Case-study pages
- Analytics
- Routing or pages beyond the one-page portfolio
