# aryan_mern_sessions

Class notes and live-coded demos from Aryan's MERN Stack sessions.

Every file in this repository is **heavily commented line by line**, so the code
itself doubles up as the notes. Read the comments top to bottom — they explain
not only *what* the line does, but also *why* it is written that way.

## Repository contents

| File | What it covers |
| --- | --- |
| `index.html` | DOCTYPE, `<html>` root, `<head>` vs `<body>`, charset, viewport / responsive meta, `<title>`, headings, and why the `<script>` tag sits at the bottom of the body |
| `script.js` | **Session 01** — Output (`console.log`, `alert`), Input (`prompt`), Variables (`var` / `let` / `const`), declaration vs initialization, variable naming rules and naming conventions (camelCase, snake_case, PascalCase, kebab-case) |

## How to run this

No build tools, no installation — plain HTML and JavaScript.

1. Clone or download the repository.
2. Open `index.html` in any browser (double-click is enough).
3. Open DevTools to see the `console.log` output:
   - Windows / Linux — `F12` or `Ctrl + Shift + I`
   - macOS — `Cmd + Option + I`
4. Switch to the **Console** tab.

> Tip: if you are using VS Code, install the **Live Server** extension and
> click *Go Live*. The page will then auto-reload on every save.

## Quick revision — Session 01

- HTML gives **structure**, CSS gives **styling**, JavaScript gives **behaviour**.
- `console.log()` is for developers (debugging); `alert()` is visible to the user
  but it *blocks* the page until OK is clicked.
- `prompt()` always returns a **string**, so convert it with `Number()` or
  `parseInt()` before doing any maths. Pressing Cancel returns `null`.
- A variable is a labelled container in memory. *Declaration* reserves the space,
  *initialization* puts the value in. A declared-but-unassigned variable holds
  `undefined`.
- `=` is the **assignment** operator, not "is equal to".
- Naming **rules** (breaking these throws a `SyntaxError`): no spaces, cannot
  start with a digit, no special symbols other than `_` and `$`, and reserved
  keywords are not allowed.
- Naming **conventions** (good practice): start lowercase, keep names meaningful,
  and use `camelCase` — the official standard for JavaScript.

## Roadmap

- [x] Session 01 — Output, Input, Variables & Naming
- [ ] Data types, type conversion and operators
- [ ] Conditionals and loops
- [ ] Functions and scope
- [ ] Arrays and objects
- [ ] DOM manipulation and events
- [ ] React → Node.js → Express → MongoDB (the full MERN stack)

---

Maintained by **[WebiGeeks](https://github.com/rohnshrma)** · Happy coding!
