# Homework: your Linktree clone page, in React, with AI

This is the only homework this week. Rebuild the Linktree clone page you made in
Class 5, **the same way we built the portfolio in class**: three documents, one
`docs/context.txt`, then the build.

Want to see a finished example first? Look at the portfolio from class:
[`../example/my-portfolio`](../example/my-portfolio). Copy the idea, not the text:
your documents are about your Linktree clone page.

## Set up

- VS Code, Node.js 22.12 or newer, Git
- One AI tool: **GitHub Copilot** (free plan), **Claude Code** (needs a paid
  Claude plan or Console account) or **Cline** with a Gemini key (18 or older;
  free use may be used by Google)
- A new folder outside the course folder, open in VS Code:

```
my-linktree/
  docs/
    context.txt      empty
    old-site/        copy your Class 5 index.html, style.css, script.js, images
```

Use the mode that can edit files: Copilot **Agent**, Claude Code **Manual**,
Cline **Act**. Copy each prompt, paste it, and read the document before the next
step. The prompts are written like a normal chat: change the story so it is
yours. Never paste passwords, keys or private data.

## Step 0: docs/context.txt (paste first, in every new chat or chatbot)

```
Hey, I'm rebuilding my Linktree clone page and I want you to remember what we are
doing. Please save everything from our conversation inside the docs folder. All
our documents go there, and so does the memory file, docs/context.txt. Don't put
it anywhere else. If docs/context.txt already has something in it, read it first
and tell me where we are. If it is empty or not there yet, create it inside docs
and start writing it as we go. Every time we finish something, update it with what
we talked about, what we are building, what we decided and what comes next, so
that even a new chat or another AI tool can continue from there. Please never put
passwords or private details in it.
```

## Step 1: docs/APP.md

```
In class 5 I made a small Linktree clone page with my photo, my name and buttons
for my links. The files are in docs/old-site. Now I want to build it again in
React and make it better. I want everything it already does, including the dark
mode button. Later I'd love some cool animations, smooth transitions, a changing
cursor and a QR code.

Can you turn this into a proper document called docs/APP.md, with a clear
structure? Don't write any code yet. Then update docs/context.txt.
```

## Step 2: docs/MVP.md

```
I don't want everything at the beginning. For the first version I just want what
my old Linktree clone page does: my photo and short description, my link buttons
with icons, dark mode, and it must look good on a phone. The animations, cursor
and QR code can come later.

Can you write this as docs/MVP.md, with what we build now, what comes later, and
how I can tell it is done? No code yet. Then update docs/context.txt.
```

## Step 3: docs/BUILD.md

```
Now let's decide how to build it. It opens in the browser on a laptop and a phone,
on Mac and Windows. Use React with Vite, plain JavaScript and npm, with
react-icons for the icons and no server. Keep each part in its own file and my
links in one file. Make it look like my old Linktree clone page. Put a comment
above every function that says what it does, and short comments at each important
place that say what we are doing there. Add a few tests with Vitest version 5, and
write a README that tells me how to run it. Don't build the later things yet.

Please put all of this in docs/BUILD.md, clearly enough that anyone could build it
from that file, including how to check each feature. No code yet. Then update
docs/context.txt.
```

## Step 4: build the page

```
The plan is clear now, so let's build it. Read docs/context.txt and the documents
in docs, and build my Linktree clone page the way BUILD.md says. Create it in this
folder, not inside docs, and keep my documents. Then install everything, run the
tests and the build, fix whatever fails, update docs/context.txt and tell me how
to open it.
```

Read each command before you allow it. Then click every feature, open the browser
Console, and commit in **Source Control**.

## Submit

- [ ] `docs/context.txt`
- [ ] `docs/APP.md`, `docs/MVP.md`, `docs/BUILD.md`
- [ ] A React app that runs by following its `README.md`
- [ ] Your "Done when" checks pass
- [ ] Pushed to your GitHub repo (no `node_modules`, no keys)
