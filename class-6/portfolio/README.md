# Portfolio Website

A responsive, single-page personal portfolio built with React, Vite, plain JavaScript, CSS, and `react-icons`.

The first version has no server or database, no dark mode, no custom cursor, and no animations.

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

1. Install Node.js 20 or newer.
2. Open Terminal.
3. Change to this project folder.
4. Run `npm install`.

## Windows setup

1. Install Node.js 20 or newer.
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

- `src/components/`: one React file for each page section
- `src/data/portfolioData.js`: centralized visible portfolio text
- `src/styles.css`: page styling and responsive layout
- `src/test/`: test setup
- `src/App.test.jsx`: focused component tests
- `public/`: resume, portrait, and project images
- `docs/`: plans, build instructions, CV source, and project context

## Deploy

Deploy the contents of `dist/` to a static website host such as GitHub Pages, Netlify, or Vercel.
