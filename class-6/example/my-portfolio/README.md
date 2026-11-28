# My portfolio website

A one-page website about me: who I am, my skills, experience, projects and how to
contact me. Built from [`docs/BUILD.md`](docs/BUILD.md).

## Run it on your computer

You need Node.js 22.12 or newer. Same commands on Mac and Windows, in a terminal
inside this folder:

```
npm install
npm run dev
```

Open the address it prints (usually <http://localhost:5173/>). Stop with
`Ctrl + C`.

Run the tests, or make the version for a web host:

```
npm test
npm run build
npm run preview
```

## Folder structure

```
my-portfolio/
  docs/
    context.txt        the memory for AI chats
    cv.sample.pdf      sample CV (your real one: cv.pdf, never pushed)
    APP.md             the whole website
    MVP.md             what comes first
    BUILD.md           exactly what to build
  index.html           the one HTML page, with an empty <div id="app">
  public/images/       pictures
  public/resume.pdf    the resume visitors download
  src/
    main.jsx           draws <App /> into #app
    App.jsx            puts the sections together
    data.js            all the content
    index.css          all the styles
    App.test.jsx       the tests
    components/        Header, About, Skills, Experience, Projects,
                       ProjectCard, Contact
```

## How it works

`index.html` loads `src/main.jsx`, which draws `App` into the `#app` div. `App`
reads `data.js` and passes it to one component per section.

## Change my content

Edit `src/data.js`. Put your photo in `public/images/` and change `photo`. Change
the page title in `index.html`.

Replace `public/resume.pdf` with your own resume. **Anyone can download it**, so
remove your phone number and home address first.

## Packages

| Package | Used for |
|---------|----------|
| `react`, `react-dom` | the app |
| `react-icons` | the contact icons |
| `vite`, `@vitejs/plugin-react` | running and building (development only) |
| `vitest`, `jsdom`, `@testing-library/*` | tests (development only) |

## Common errors

| Message | Fix |
|---------|-----|
| no `package.json` | open a terminal inside this folder |
| `vite: command not found` or "not recognized" | run `npm install` first |
| Port 5173 is in use | use the other address it prints |
| White page | open the browser Console and read the first red error |
