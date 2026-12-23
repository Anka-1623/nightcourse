# Nightforce Learning Center

Learn how the [Midnight](https://midnight.network) blockchain works in 23 short interactive lessons.
Every lesson is an hour on the clock, and the final exam is at 00:00.

**Live: [nightforce-learning-center.vercel.app](https://nightforce-learning-center.vercel.app)**

> An unofficial community concept. Not affiliated with or endorsed by the Midnight Foundation,
> Shielded Technologies or the team behind midnightlife.net.

- 23 lessons with ASCII diagrams, quizzes, sorting, ordering and a little Compact
- Two practice exams and a final, with questions drawn at random
- A 3D scene made of ASCII characters, in plain WebGL2
- No accounts and no tracking. Progress stays in your browser
- XP and DUST are points inside the site. They have no value and can't be exchanged

## Run it

Needs Node 22 or later.

```bash
npm install
npm run dev      # http://localhost:3000
npm run check    # lint, types and tests
```

## How it is built

Next.js (App Router), React, TypeScript and [Motion](https://motion.dev). Every page is static.

| Path                  | What it holds                                              |
| --------------------- | ---------------------------------------------------------- |
| `src/content/lessons` | One file per lesson. Plain data, no UI                     |
| `src/content`         | Modules, exams and the content types                       |
| `src/lib/session.ts`  | The quiz engine: pure functions, no React                  |
| `src/lib/progress.ts` | XP, streak and DUST rules. `use-progress.ts` saves them    |
| `src/lib/scene.ts`    | The WebGL2 scene                                           |
| `src/components`      | The interface                                              |
| `tests`               | Checks every lesson can be finished and every diagram fits |

## Fix or add a lesson

Edit the file in `src/content/lessons`. Two rules:

- In multiple-choice questions the **first option is the correct one**. The site shuffles them.
- Diagrams are at most 36 characters wide. Wrap text in `«` and `»` to highlight it.

Then run `npm run check`. Please link a source for technical claims, preferably
[docs.midnight.network](https://docs.midnight.network).

## Credits and license

The code is under the [MIT license](LICENSE). The license does **not** cover:

- **Lesson text** in `src/content/lessons`, adapted from the
  [Nightforce Learning Center on midnightlife.net](https://midnightlife.net/learn). Quiz and exam
  questions were written for this project.
- **The Midnight name and logo**, which belong to their owners.
