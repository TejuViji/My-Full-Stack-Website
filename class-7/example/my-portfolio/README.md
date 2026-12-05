# Portfolio Website

A responsive, single-page personal portfolio built with React, Vite, plain JavaScript, CSS, and `react-icons`.

This is the Class 6 portfolio, grown for Class 7 so that every React topic appears in real code.
Every place is marked with a `React topic:` comment. Search for it in VS Code (Cmd/Ctrl + Shift + F).

## Where each React topic is

| # | Topic | Open this file |
|---|-------|----------------|
| 1 | How React starts | `index.html`, `src/main.jsx` |
| 2 | JSX: `{ }`, `className`, Fragment `<> </>` | `src/App.jsx`, `src/components/Hero.jsx` |
| 3 | Components | `src/App.jsx` and every file in `src/components/` |
| 4 | Modules: `import` and `export` | `src/App.jsx`, `src/data/portfolioData.js` |
| 5 | Props and destructuring | `src/components/Hero.jsx`, `src/components/ProjectCard.jsx` |
| 6 | Default props, spread props | `src/components/Section.jsx`, `src/components/ExperienceEducation.jsx` |
| 7 | `children` | `src/components/Section.jsx`, `src/components/Skills.jsx` |
| 8 | Lists: `map()` and `key` | `src/components/Skills.jsx`, `src/components/Projects.jsx` |
| 9 | Conditional rendering: `&&`, `? :`, early return | `src/components/Hero.jsx`, `src/components/Projects.jsx` |
| 10 | Events: `onClick`, `onSubmit` | `src/components/Header.jsx`, `src/components/ContactForm.jsx` |
| 11 | State: `useState` | `src/components/Header.jsx` (menu) |
| 12 | Passing a function as a prop (lifting state up) | `src/components/Projects.jsx` and `src/components/TechFilter.jsx` |
| 13 | Derived values | `src/components/Projects.jsx` (filter), `src/components/ContactForm.jsx` (error) |
| 14 | Forms: controlled inputs, state with objects | `src/components/ContactForm.jsx` |
| 15 | `useRef` | `src/components/ContactForm.jsx` |
| 16 | `useEffect`, dependencies, cleanup | `src/components/Header.jsx` (Escape), `src/hooks/useScrollProgress.js` |
| 17 | Fetching data with `useEffect` | `src/components/Projects.jsx` reads `public/data/projects.json` |
| 18 | Context: `createContext`, `useContext` | `src/theme/ThemeContext.jsx`, `src/components/ThemeToggle.jsx` |
| 19 | Custom hooks | `src/hooks/useScrollProgress.js`, `useTheme` in `src/theme/ThemeContext.jsx` |
| 20 | Styling: CSS import, dynamic class, inline `style` | `src/main.jsx`, `src/components/Header.jsx`, `src/components/ScrollProgress.jsx` |
| 21 | Static files in `public/` | `public/resume.pdf`, `public/data/projects.json` |
| 22 | npm packages | `package.json`, `react-icons` in `src/components/Header.jsx` |
| 23 | Tests | `src/App.test.jsx` |

## What is new since Class 6

- Sections receive their data as props from `App.jsx`, and share one `Section` frame.
- Projects load from `public/data/projects.json` and can be filtered by technology.
- A "Say hello" form opens the visitor's email app with the message filled in.
- A light/dark switch that is remembered, a scroll progress bar, and Escape closes the menu.

## Edit portfolio text

Change visible portfolio content in:

```text
src/data/portfolioData.js
```

Keep phone numbers and home addresses out of this file and out of the website.

## Public assets

Place these files in `public/`:

```text
public/resume.pdf
public/profile.jpg
```

Project images can be placed in `public/projects/`.

The CV source remains private in `docs/cv.pdf`, and it is ignored by Git.

## macOS setup

1. Install Node.js 22.12 or newer.
2. Open Terminal.
3. Change to this project folder.
4. Run `npm install`.

## Windows setup

1. Install Node.js 22.12 or newer.
2. Open Command Prompt or PowerShell.
3. Change to this project folder.
4. Run `npm install`.

## Start the website

Run:

```text
npm run dev
```

Open the local address printed by Vite, normally:

```text
http://localhost:5173
```

Stop the development server with `Ctrl+C`.

## Test

Run the focused Vitest tests:

```text
npm test
```

## Create a production build

Run:

```text
npm run build
```

The production files are written to `dist/`.

## Preview the production build

Run:

```text
npm run preview
```

Open the address printed by Vite.

## Folder overview

- `src/components/`: one React file for each page section or piece
- `src/data/portfolioData.js`: centralized visible portfolio text
- `src/theme/`: the light/dark theme, shared with Context
- `src/hooks/`: custom hooks
- `public/data/projects.json`: the project list, loaded with `fetch`
- `src/styles.css`: page styling and responsive layout
- `src/test/`: test setup
- `src/App.test.jsx`: focused component tests
- `public/`: resume, portrait, and project images
- `docs/`: plans, build instructions, CV source, and project context

## Deploy

Deploy the contents of `dist/` to a static website host such as GitHub Pages, Netlify, or Vercel.
