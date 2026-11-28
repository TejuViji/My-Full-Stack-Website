# Build document: my portfolio website

The website is built from this document. It comes from [`MVP.md`](MVP.md).

## What we build
A one-page portfolio website about me.

## Who it is for
Recruiters, hiring managers and people I meet.

## Content
- All facts come from `docs/cv.pdf` (class sample: `docs/cv.sample.pdf`)
- Never invent or improve facts. If something is missing, ask
- Put the content in `src/data.js`, so it is easy to change
- Never show a phone number or home address
- Keep `docs/cv.pdf` out of Git (it is in `.gitignore`)
- The download is `public/resume.pdf`: a copy of the CV **without** phone number
  or home address. Anyone can get this file

## Platform
A web app in the browser, on phones and laptops. Developed on Mac or Windows. No
server and no database.

## Tech stack
- React with Vite, plain JavaScript
- npm for packages
- `react-icons` for the contact icons. No other runtime packages
- Tests: Vitest, Testing Library and jsdom (development only)

## Performance
- Opens quickly on a phone
- No packages beyond the list above
- Images are small files

## Folder structure
```
index.html            has <div id="app">; the site is drawn into it
src/main.jsx          starts the app
src/App.jsx           puts the sections together
src/data.js           all my content
src/components/       one component per file
src/index.css         all styles
src/App.test.jsx      tests
public/images/        pictures
public/resume.pdf     the resume visitors download
README.md             at the top
docs/                 context.txt (project memory), cv.pdf, APP.md,
                      MVP.md, BUILD.md
```

## Features, and how to check each one
| # | Feature | Check |
|---|---------|-------|
| 1 | Header menu with my name | each menu link jumps to its section |
| 2 | About me: photo, name, title, location, full description | matches the CV |
| 3 | Skills list | every skill in the CV shows |
| 4 | Experience and education | every job and study shows |
| 5 | Project cards | one card per project; the link opens in a new tab |
| 6 | Contact: email, GitHub, LinkedIn, with icons | each one opens |
| 7 | Resume download button | clicking it saves a PDF that opens |
| 8 | Phone layout | nothing is cut off on a narrow screen |

## Code and comment rules
- Clear names, small functions, one component per file
- A comment **above every function** saying what it does
- A short comment **at each important place** saying what we are doing there:
  reading data, showing a list, opening a link, downloading the resume
- Comments say what and why in plain words

```js
// Draws one card for each project.
export default function Projects({ projects }) {
  // Go through the list and make one card per project.
  return projects.map((project) => <ProjectCard key={project.id} {...project} />);
}
```

## Tests
`npm test` checks that: my name shows, every menu link has a section, there is
one card per project, the email link is correct, and the resume can be
downloaded.

## README must explain
What the site is, the folder structure, how it works, how to run and test it on
Mac and Windows, how to change my content, the packages, and common errors.

## Look and accessibility
Clean, one column, one blue colour, plenty of space. Pictures have alt text and
everything works with the keyboard.

## Do not build now
Anything under "Upcoming versions" or "Out of scope" in the MVP document. In
particular: **no animations, transitions, changing cursor or dark mode** in this
version.

## Build order
1. Project setup and an empty page that runs
2. `data.js` from the CV
3. Header and About me
4. Skills, experience and education
5. Project cards, contact and resume download
6. Phone layout
7. Tests, README

After each step, check that the app still runs, and update `docs/context.txt`.

## Done when
- [ ] Every feature passes its check
- [ ] `npm test` and `npm run build` pass
- [ ] No red errors in the browser Console
- [ ] Every fact matches the CV
- [ ] The README is enough to run the site
