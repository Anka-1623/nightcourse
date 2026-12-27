# Contributing

Thanks for helping. A fixed typo, a better question or a clearer Turkish sentence is as welcome as code.
You can write issues and pull requests in English or Turkish.

## If an AI agent did the work

AI agents are welcome here, as long as you say so. **Every pull request and every issue that an AI agent
wrote, or wrote part of, ends with this line:**

```text
AI agent: <tool> (<model>), <what it did>
```

For example:

```text
AI agent: Claude Code (Claude Opus 5.6), wrote the code and this description
AI agent: Cursor (GPT-5), wrote the tests, I wrote the rest
AI agent: none
```

- Name the tool **and** the model. "AI-assisted" isn't enough. If you don't know the model, write
  `model unknown`.
- Used more than one? Give each its own line.
- It's always the last thing in the description, so it's easy to find.
- Autocomplete and spell checkers don't count.
- You're still the author. Read what the agent wrote, run it, and be ready to answer questions about it.

If you **are** an AI agent: add the line yourself, without waiting to be asked. Never write `none`.

## Report something

A wrong answer or an unclear question can be flagged right under the question on the site. For anything
else, [open an issue](https://github.com/Anka-1623/nightcourse/issues/new/choose).

Please don't put secrets in an issue: no seed phrases, private keys or passwords. Nobody from this
project will ever ask you for them.

## Set it up

You need Node 22 or later.

```bash
git clone https://github.com/Anka-1623/nightcourse.git
cd nightcourse
npm install
npm run dev      # http://localhost:3000
npm run check    # lint, types and tests
npm run build
```

It runs without a database. Accounts and the league are hidden then.

## Change a lesson

Each lesson is one plain file, so you don't need to know React.

| Lessons         | English                                          | Turkish                                                  |
| --------------- | ------------------------------------------------ | -------------------------------------------------------- |
| The main course | [`src/content/lessons`](src/content/lessons)     | [`src/content/tr`](src/content/tr)                       |
| Compact         | [`src/content/compact`](src/content/compact)     | [`src/content/tr/compact.ts`](src/content/tr/compact.ts) |
| Building an app | [`src/content/app`](src/content/app)             | [`src/content/tr/app.ts`](src/content/tr/app.ts)         |
| Using Midnight  | [`src/content/ecosystem`](src/content/ecosystem) | [`src/content/tr`](src/content/tr)                       |
| Projects        | [`src/content/project`](src/content/project)     | [`src/content/tr/project.ts`](src/content/tr/project.ts) |

```ts
{
  kind: 'choice',
  prompt: 'Which one is consumed by transaction fees?',
  options: ['DUST', 'NIGHT', 'Both', 'Neither'], // the first one is correct, the site shuffles
  explain: 'You keep the NIGHT, and it keeps generating.',
}
```

- **Explain, let them do it, then ask.** Explanations and exercises go into `learn`, in front of the
  question they prepare.
- **Don't insert, remove or reorder steps** in a lesson that's already online. Saved progress and votes
  are tied to their position. Changing the text is fine.
- **A lesson has at most six questions.** If their number changes, the XP in the database has to change
  too, with a new file in [`supabase/migrations`](supabase/migrations).
- **Change both languages.** Turkish follows the English file step by step. If you don't speak one of
  them, say so in the pull request and we'll sort it out.
- **Diagrams are at most 36 characters wide.** `«text»` is highlighted and can't run over a line break.
- **Link a source for technical claims**, preferably [docs.midnight.network](https://docs.midnight.network).
- Use short sentences and plain words. Don't write as if you spoke for Midnight or its foundation.

## Change code in a lesson

Code that people read has to exist. Every Compact line in a lesson comes from a file in
[`contracts`](contracts), and the TypeScript in the app lessons from
[`examples/ticket-app`](examples/ticket-app). The tests check that.

If you change code that people **type**, run the real compiler on every accepted answer:

```bash
COMPACTC=/path/to/compactc npx vitest run tests/compiler.test.ts
```

It needs toolchain 0.37.0. Files in `contracts/compiled` come out of the compiler, so don't edit them by
hand. Contracts in `contracts/rejected` are meant to fail.

## Add a workshop theme

A theme is one file with the whole evening in it: the stages, what everyone's own screen and the big screen say, and
what the host can say. Everything else works by itself.

1. Copy [`src/content/workshops/open-night.ts`](src/content/workshops/open-night.ts), and give it an `id`, a
   name and a line about it.
2. Change the stages. You can use each kind as often as you like, except `crack`, `seal`, `raid`, `design`
   and `show`:

   | Kind       | What people do                                                           |
   | ---------- | ------------------------------------------------------------------------ |
   | `seats`    | Get drawn into a team and find their table. Always the first stage       |
   | `talk`     | Look up and listen. With `slides` the big screen shows one after another |
   | `vote`     | Answer all at once, then look at the result. Without `answer` it's an    |
   |            | opinion and gives no points                                              |
   | `try`      | Play with an exercise from a lesson, each on their own screen            |
   | `sort`     | Put cards on one of two piles, each for the team                         |
   | `order`    | Play the steps of something in the right order. Everyone holds others    |
   | `quiz`     | Answer questions from the lessons, each for the team                     |
   | `pieces`   | Solve a riddle. Every screen has another clue                            |
   | `crack`    | Find the team's code by trying all 256. `rounds: 2` adds a second one    |
   | `write`    | Write the missing lines of a contract, everyone a different one          |
   | `seal`     | Seal a code of their own: only a hash, a public salt or a secret salt    |
   | `raid`     | Try to open the other teams' seals. Needs `seal` first. `vaults: 4` adds |
   |            | four of the site's own, and one of them holds                            |
   | `design`   | Pick an idea and decide what's private, proved or public                 |
   | `show`     | Present the design while the big screen shows it, then vote for the best |
   | `together` | Answer a question each until the whole room has lit the moon             |

3. Give the hard stages up to three `hints`, from a nudge to nearly the answer. A team pays 10 points for each.
   With `extra` you give people who are done early a question from a lesson or one more line to write.
4. Write for somebody who hosts for the first time: `say` is what they can say out loud, on every slide and
   after every vote, and `asked` holds the questions people will ask, with an answer. Check facts against
   [docs.midnight.network](https://docs.midnight.network/). Say "screen", not "phone": some people bring a
   computer.
5. Add it to `THEMES` in [`src/content/workshops/index.ts`](src/content/workshops/index.ts).
6. Run `npm test`. It tells you if a text, a language or a line of code is missing, or if a drawing is too wide.

Then rehearse it at `/workshop/host`, all the way through. That's the only way to find out if it's any fun.

## Open a pull request

1. Keep it to one topic. For something big, open an issue first so you don't work for nothing.
2. Run `npm run check` and `npm run build`. CI runs both as well.
3. For anything visible, add a screenshot, on a phone width too if the layout changed.
4. Say what you changed, why, and what you tested.
5. End with the `AI agent:` line. A check looks for it and turns red without it. Edit the description,
   and it runs again.

Please leave the words "Unofficial Nightforce community project" where they are.

By contributing you agree that your work is published under the [license of this repository](LICENSE).
