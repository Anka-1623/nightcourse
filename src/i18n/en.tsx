import type { ReactNode } from 'react';
import { workshopEn } from './workshop';

/** Turns a piece of a sentence into a link. */
type Wrap = (text: string) => ReactNode;
const days = (n: number) => `${n} day${n === 1 ? '' : 's'}`;

/** Everything the interface says. `tr.tsx` has to provide the same entries. */
export const en = {
  site: {
    tagline: 'Unofficial Nightforce community project',
    unofficial: 'unofficial',
    description:
      'Learn how the Midnight blockchain works in 23 short interactive lessons. An unofficial Nightforce community project.',
  },
  nav: {
    course: 'Course',
    daily: 'Daily',
    question: 'Question',
    practice: 'Practice',
    lab: 'Lab',
    workshop: 'Workshop',
    league: 'League',
    signIn: 'Sign in',
    account: 'Account',
    back: 'Back to the course',
    seeCourse: 'See the course',
    finalExam: 'Take the final exam',
  },
  notFound: 'There’s no lesson at this hour.',
  home: {
    card: 'Learn the Midnight ecosystem. 23 lessons to midnight.',
    title: 'Learn the Midnight ecosystem.',
    intro:
      'Midnight is a blockchain where apps can prove something is true without showing the data behind it. Find out how it works, one short lesson at a time.',
    start: 'Start learning',
    continueAt: (hour: string) => `Continue at ${hour}`,
    topics: [
      {
        title: 'How blockchains work',
        text: 'Blocks, consensus, wallets and smart contracts, from zero.',
      },
      { title: 'Zero-knowledge proofs', text: 'Prove a fact and keep the reason private.' },
      { title: 'NIGHT and DUST', text: 'What you hold, and what pays the fees.' },
    ],
    closeTitle: (n: number) => `${n} lessons to midnight.`,
    closeText: 'Each one moves the clock an hour. The final exam is at 00:00.',
  },
  start: {
    title: 'Your path',
    description: 'Two questions, and you know which lesson to start with.',
    clock: 'You start at',
    step: (at: number, n: number) => `Question ${at} of ${n}`,
    back: 'Back',
    goalQuestion: 'What brings you here?',
    goals: {
      midnight: {
        name: 'Understand Midnight',
        text: 'Blockchains, proofs, NIGHT and DUST, step by step.',
      },
      ecosystem: {
        name: 'Use Midnight',
        text: 'Wallets, test networks, fees and staying safe.',
      },
      compact: {
        name: 'Write contracts',
        text: 'Learn Compact, Midnight’s contract language.',
      },
      app: {
        name: 'Build an app',
        text: 'Compact first, then the TypeScript around it: tests, wallet and network.',
      },
      all: { name: 'All of it', text: 'Every lesson, one after the other.' },
    },
    levelQuestion: 'Do you know how blockchains work?',
    levels: {
      new: {
        name: 'Not really',
        text: 'Then we start from zero: what crypto, a wallet and a contract are.',
      },
      known: { name: 'Yes', text: 'Then you skip them. They stay open if you need them.' },
    },
    ready: (n: number, done: number) =>
      done ? `${n} lessons, and ${done} of them are already done.` : `${n} lessons.`,
    first: (title: string) => `First up: ${title}.`,
    changeNote: 'You can change your path at any time. Nothing you finished gets lost.',
    invite: 'Not sure where to start?',
    questions: 'Two questions',
    change: 'Change path',
    finished: 'You finished this path.',
    chooseNext: 'Choose the next one',
  },
  tryOne: {
    question: 'Sam’s name was hidden. What gave Sam away?',
    art: `
 on-chain
   member  ########
   proof   verified
   time    14:02:11

 public post, 14:02
   "«thanks @sam!»"`,
    artLabel:
      'A verified on-chain proof with a hidden member name at 14:02:11, next to a public post at 14:02 saying: thanks @sam!',
    options: ['The proof', 'The hidden name on the chain', 'The thank-you post in the same minute'],
    wrong: ['The proof held up. It only says “a member”.', 'The chain only shows ########.'],
    how: 'This is how every lesson works: look at the diagram, then answer.',
    solved:
      'The proof was perfect, the clue around it wasn’t. Spotting that is part of what you’ll learn.',
    link: 'Go to that lesson',
  },
  modules: [
    'Lessons 1–3',
    'Core Concepts',
    'Technical Foundations',
    'Smart Contracts',
    'Zero-Knowledge Proofs',
    'Midnight’s Architecture',
    'Transactions, NIGHT, DUST, and Swaps',
  ],
  exams: {
    e1: 'Foundations Practice Exam',
    e2: 'Midnight Practice Exam',
    e3: 'Comprehensive Final Exam',
  },
  course: {
    title: 'The course',
    description:
      '23 short lessons on blockchains, zero-knowledge proofs, NIGHT and DUST, with two practice exams and a final, plus 8 from zero, 21 on Compact, 9 on building an app, 8 on using Midnight, 4 projects and a lab.',
    intro: (n: number) => `${n} lessons, one for each hour. Most take a few minutes.`,
    progress: (done: number, n: number) => `${done} of ${n} lessons done.`,
    startAt: (hour: string) => `Start at ${hour}`,
    today: 'Today',
    dailyRow: 'Five questions a day',
    dailyDone: (right: number) => `${right} of 5 today`,
    keepStreak: (n: number) => `Keep your ${n}-day streak`,
    questionRow: 'Question of the day',
    answered: 'Answered',
    practiceRow: 'Go over it again',
    toPractise: (n: number) => (n ? `${n} to go over` : ''),
    ready: 'Ready',
    leagueRow: 'This week’s table',
    workshopRow: 'Learn together, in one room',
    labsText: 'Real contracts from the lessons, running in your browser. Try to break them.',
    labDone: (done: number, n: number) => (done === n ? 'Done' : done ? `${done} of ${n}` : ''),
    best: (score: number) => `Best ${score}%`,
    questions: (n: number) => `${n} questions`,
    again: (score: number) => `Best ${score}%. Try again`,
    takeExam: 'Take the exam',
    done: 'Done',
    startHere: 'Start here',
    tracks: {
      basics: {
        title: 'The evening before: from zero',
        text: (n: number) =>
          `${n} lessons for complete beginners: crypto, wallets, sending, tokens and contracts. Nothing to know beforehand.`,
      },
      compact: {
        title: 'After midnight: Compact',
        text: (n: number) =>
          `${n} lessons on Midnight’s contract language. All the code was checked with the real compiler.`,
      },
      app: {
        title: 'In the small hours: build an app',
        text: (n: number) =>
          `${n} lessons on the TypeScript between a button and your contract: witnesses, tests, wallet, deploy and fees.`,
      },
      ecosystem: {
        title: 'At dawn: using Midnight',
        text: (n: number) =>
          `${n} lessons on wallets, networks, fees and privacy, for everyone who wants to try it out.`,
      },
      project: {
        title: 'In the morning: projects',
        text: (n: number) =>
          `${n} bigger tasks, one at the end of every path. Finish one and you get a card to share.`,
      },
    },
    hourDone: ', done',
  },
  player: {
    leave: 'Leave',
    of: (at: number, n: number) => `${at} of ${n}`,
    diagram: (heading: string) => `Diagram: ${heading}`,
    hint: 'Hint, 1 DUST',
    refilling: 'DUST refilling',
    continue: 'Continue',
    back: 'Back',
    skip: 'Skip',
    fresh: 'Start over',
    again: 'Explain it again',
    answer: 'Answer',
    show: 'Show the answer',
    yourCode: 'Your code',
    symbols: 'Symbols',
    check: 'Check',
    order: 'Tap them in order.',
    feedback: {
      right: ['Right.', ''],
      badSort: ['Almost.', 'Move the crossed-out ones.'],
      badOrder: ['Not quite.', 'The ones you got right are still in place.'],
      wrong: ['Not that one.', 'Try another.'],
      hintSort: ['', 'One is sorted for you.'],
      hintOrder: ['', 'The next one is in place.'],
      hintPick: ['', 'One wrong answer is out.'],
      badStart: ['Not yet.', 'It goes wrong at the very beginning.'],
      badCode: ['Not yet.', 'It’s right up to here:'],
      unfinished: ['Right so far.', 'Something is still missing at the end.'],
      hintCode: ['', 'The next piece is written for you.'],
      shown: ['This is one way to write it.', ''],
    },
  },
  report: {
    ask: 'Something wrong with this question?',
    title: 'What’s wrong with it?',
    reasons: { wrong: 'The answer is wrong', unclear: 'I don’t understand it', typo: 'A typo' },
    more: 'Explain it on GitHub',
    thanks: 'Thank you. We’ll look at it.',
    failed: 'That didn’t get through. Try again.',
  },
  calculator: {
    hold: 'NIGHT you hold',
    perDay: 'DUST per day',
    cap: 'DUST cap',
    full: 'Days to full',
  },
  lesson: {
    onTo: (time: string) => `On to ${time}`,
    practiceExam: 'Take the practice exam',
    done: 'Done',
    practice: 'You already have the XP for this one. This run was practice.',
    docs: 'Read more in Midnight’s docs',
    full: 'Read the full lesson on midnightlife.net',
    contract: 'Your contract',
    contractNote: 'It compiles with toolchain 0.37.0. Copy it and build on it.',
    app: 'Your app',
    appNote: (example: string) => (
      <>
        This is the whole file. The rest of the app is <a href={example}>on GitHub</a>. It was
        type-checked with Midnight.js 6.0.0 but never run on a public network, so try it on Preprod
        first.
      </>
    ),
    copyCode: 'Copy the code',
    card: 'I can read Compact',
    cardLine: (n: number) => `${n} lessons on Midnight’s contract language`,
    post: 'I worked through the Compact lessons on Nightcourse: Midnight’s contract language, one small contract at a time.',
  },
  projects: [
    {
      card: 'I planned a private vote',
      line: 'Everyone can count, nobody sees who',
      post: 'I finished my path on Nightcourse by planning a vote on Midnight: everyone can check the count, and nobody learns who picked whom.',
    },
    {
      card: 'I know my way around Midnight',
      line: 'From no wallet to a first transaction',
      post: 'I finished my path on Nightcourse: wallets, networks, DUST and staying safe on Midnight. Need help with your first transaction?',
    },
    {
      card: 'I wrote a Compact contract',
      line: 'Tickets without names, sold on Midnight',
      post: 'I wrote a Compact contract on Nightcourse: it sells one ticket each, never more than there are seats, and keeps names off the chain.',
    },
    {
      card: 'I connected a contract to an app',
      line: 'From a button to Midnight and back',
      post: 'I went from a Compact contract to the app around it on Nightcourse: secrets, tests, wallet, deploy and fees, in TypeScript.',
    },
  ],
  exam: {
    description: (count: number, from: number, to: number, pass: number) =>
      `${count} questions from lessons ${from} to ${to}. ${pass}% to pass.`,
    failed: (pass: number) => `You need ${pass}% to pass. Review these and try again.`,
    final: 'It’s midnight. You passed the final.',
    passed: 'You passed.',
    cardLine: (score: number) => `Passed with ${score}%`,
    post: (title: string, score: number) => `I passed the ${title} on Nightcourse with ${score}%.`,
    lesson: (n: number) => `Lesson ${n}`,
  },
  daily: {
    title: 'Daily Five',
    description: 'Five questions about Midnight, new every day. The ones you miss come back.',
    card: 'Daily Five. New questions every midnight.',
    score: (right: number, n: number) => `${right} of ${n}`,
    result: (xp: number, streak: number) => `+${xp} XP. Your streak is ${days(streak)}.`,
    comeBack: 'The ones you missed will come back.',
    freezes: (n: number) =>
      `You have ${n} streak freeze${n > 1 ? 's' : ''}. Each one covers a missed day.`,
    noFreeze: 'Every seventh day in a row earns a streak freeze, which covers a missed day.',
    cardTitle: (right: number, n: number) => `Daily Five: ${right} of ${n}`,
    cardLine: (streak: number) => `${days(streak)} in a row`,
    post: (right: number, n: number, streak: number) =>
      `Daily Five on Nightcourse: ${right} of ${n}. Streak: ${days(streak)}.`,
    dayDone: ', done',
    dayMissed: ', not done',
    countdown: 'New questions in',
    hours: (left: string) => `${left} hours`,
  },
  question: {
    title: 'Question of the day',
    heading: (n: number) => `Question ${n}`,
    description: 'One question about Midnight, the same for everyone. You get one try.',
    card: 'One question a day, the same for everyone.',
    right: 'You got it.',
    wrong: 'Not this time.',
    votes: (n: number) => (n === 1 ? 'You’re the first to answer.' : `${n} answers so far.`),
    noVotes: 'The other answers didn’t load.',
    yours: 'your answer',
    source: 'From this lesson:',
    streak: 'This counts for your streak.',
    cardRight: (n: number) => `Question ${n}: got it`,
    cardWrong: (n: number) => `Question ${n}: caught me out`,
    cardLine: (share: number | null) =>
      share === null ? 'What would you say?' : `${share}% got it right so far`,
    post: (n: number, right: boolean, share: number | null) =>
      `Nightcourse, question ${n}: ${right ? 'I got it' : 'it caught me out'}.${share === null ? '' : ` ${share}% got it right so far.`} And you?`,
    countdown: 'Next question in',
    more: 'Play the Daily Five',
  },
  practice: {
    title: 'Practice',
    description: 'Go over the questions you missed and write Compact from memory.',
    intro: 'No XP here, just another go. A day with practice counts for your streak.',
    modes: {
      missed: { name: 'What you missed', text: 'Get it right and it leaves the list.' },
      code: { name: 'Write code', text: 'Lines from the Compact lessons you finished.' },
      mixed: { name: 'A bit of everything', text: 'Ten questions from your finished lessons.' },
    },
    have: (n: number) => `${n} question${n === 1 ? '' : 's'}`,
    empty: {
      missed: 'Nothing to go over',
      code: 'Finish a Compact lesson first',
      mixed: 'Finish a lesson first',
    },
    score: (right: number, n: number) => `${right} of ${n}`,
    clean: 'All right on the first try.',
    again: 'The ones that didn’t work stay on your list.',
    back: 'Back to practice',
  },
  lab: {
    title: 'The lab',
    description:
      'Run real Compact contracts in your browser. Be Ana, Ben or Cem, and see what the network sees.',
    link: 'Try this contract in the lab',
    loading: 'Starting the contract.',
    failed: 'The contract didn’t start. Refresh the page to try again.',
    ledger: 'The ledger, for everyone',
    empty: 'empty',
    answers: 'What you know so far',
    tasks: 'Try this',
    allDone: 'You tried everything here. The contract is still yours to play with.',
    who: 'You are',
    device: 'The device',
    honest: 'Honest',
    lying: 'Lying',
    yes: 'yes',
    no: 'no',
    call: (circuit: string) => `Call ${circuit}`,
    accepted: (who: string, circuit: string) => `${who} called ${circuit}, and it went through.`,
    refused: (who: string) => `Refused on ${who}’s device. Nothing was sent.`,
    late: (who: string) => `The network refused ${who}. The number in that proof is out of date.`,
    gave: 'The app gets:',
    together: (a: string, b: string, circuit: string) => `${a} and ${b} at once: ${circuit}`,
    sees: 'Everyone sees',
    keeps: (who: string) => `Stays with ${who}`,
    theCall: 'the call',
    nothing: 'nothing',
    reset: 'Start over',
    source: 'Read the contract',
    note: 'This is what the 0.37.0 compiler made of the contract, run by Midnight’s own runtime. There’s no network here, no proof and no fee.',
    toLesson: 'Go to the lesson',
    number: 'That isn’t a whole number from 0 to 1,000,000.',
  },
  numbers: {
    title: 'Numbers',
    description: 'How many people learn here. Totals only.',
    intro:
      'These are totals. The site doesn’t know who visited, and it doesn’t count people who asked it not to.',
    visits: 'Visits, once a day per browser',
    learners: 'Accounts',
    done: 'Lessons finished',
    answers: 'Answers to the question of the day',
    workshops: 'Workshops',
    people: 'People at workshops',
    perDay: 'Visits per day',
    from: 'Where links were shared',
    lessons: 'Lessons',
    startedDone: (started: number, done: number) => `${started} started, ${done} finished`,
    reports: 'Reported questions',
    none: 'Nothing yet.',
    failed: 'The numbers didn’t load. Refresh the page to try again.',
    loading: 'Loading the numbers.',
  },
  workshop: workshopEn,
  reminder: {
    title: 'Remind me in the evening',
    note: 'A notification around 7 pm on this device, only if you haven’t studied that day.',
    on: 'On. You’ll hear from us around 7 pm on days you haven’t studied. After a week without you it goes quiet.',
    denied: 'Your browser blocks notifications from this site. Allow them in its site settings.',
    failed: 'That didn’t work. Try again.',
    unable: 'This browser can’t show notifications from this site.',
  },
  stats: {
    streak: days,
    dust: 'Hints cost 1 DUST. One comes back every minute.',
    dustOf: (n: number, max: number) => `${n} of ${max}`,
  },
  share: {
    post: 'Post on X',
    copy: 'Copy text',
    copied: 'Copied',
    save: 'Save image',
    failed: 'Couldn’t save it',
  },
  cards: {
    exam: (title: string) => `Passed the ${title}`,
    compact: 'Finished the Compact lessons',
    text: 'Someone shared this from Nightcourse. The lessons are free and need no account.',
    start: 'Start at 01:00',
    there: 'Go straight there',
  },
  league: {
    title: 'The league',
    description: 'This week’s table and the five moons.',
    card: 'The weekly league. A new table every Monday.',
    intro:
      'Lessons and the Daily Five earn XP. The table starts over every week, your moon keeps growing.',
    toNext: (xp: number, name: string) => `${xp} XP to ${name}.`,
    top: 'The whole moon is lit. There is nothing above this.',
    join: 'Sign in to join',
    pickName: 'Pick a name to join',
    play: 'Play the Daily Five',
    week: 'This week',
    ends: (when: string) => `Ends ${when}, your time.`,
    loading: 'Loading the table.',
    failed: 'The table didn’t load. Refresh the page to try again.',
    empty: 'Nobody has earned XP this week yet. You could be first.',
    moons: 'The moons',
    here: 'You are here',
    names: {
      new: 'New Moon',
      crescent: 'Crescent',
      half: 'Half Moon',
      gibbous: 'Gibbous',
      full: 'Full Moon',
    },
    yours: 'Your week',
    yoursText: 'A card with your place, ready to share.',
    cardTitle: (place: number) => `Number ${place} this week`,
    cardLine: (xp: number, moon: string) => `${xp} XP in the ${moon} league`,
    post: (place: number, xp: number) =>
      `Number ${place} in this week’s league on Nightcourse with ${xp} XP, learning how Midnight works.`,
  },
  profile: {
    title: 'Profile',
    line: (moon: string, xp: number) => `${moon}, ${xp} XP`,
    since: (month: string) => `Here since ${month}`,
    moon: 'Your moon',
    moonText: 'It stands next to your name in the league. Take it with you as a profile picture.',
    pattern: 'Pattern',
    phase: 'Phase',
    tone: 'Colour',
    patterns: ['Craters', 'Bands', 'Rings', 'Checks', 'Spiral', 'Bits', 'Petals', 'Hidden'],
    phaseOf: (n: number, of: number) => `Phase ${n} of ${of}`,
    tones: ['White on blue', 'White on black', 'Blue on white'],
    unlock: (how: string) => `Badges open more patterns. Next: ${how}`,
    shuffle: 'Surprise me',
    download: 'Save as picture',
    downloadNote: 'The picture is square, so it fits Discord and X.',
    notes: {
      saving: 'Saving…',
      saved: 'Saved.',
      failed: 'That wasn’t saved. Change it again to retry.',
    },
    badgesTitle: 'Badges',
    badgeCount: (n: number, of: number) => `${n} of ${of}`,
    pinHelp: (n: number) => `Tap up to ${n} to show them under your name.`,
    pin: 'Show under my name',
    pinnedNote: 'Shown under your name',
    badges: {
      first: { name: 'First hour', how: 'Finish a lesson.' },
      noon: { name: 'Noon', how: 'Finish 12 hours of the clock.' },
      midnight: { name: 'All 23 hours', how: 'Finish the 23 hours of the clock.' },
      compact: { name: 'Contract reader', how: 'Finish 10 Compact lessons.' },
      writer: { name: 'Contract writer', how: 'Finish 16 Compact lessons.' },
      starter: { name: 'First evening', how: 'Finish the lessons from zero.' },
      builder: { name: 'App builder', how: 'Finish the lessons on building an app.' },
      local: { name: 'At home here', how: 'Finish the lessons on using Midnight.' },
      maker: { name: 'Morning shift', how: 'Finish a project.' },
      e1: { name: 'Foundations', how: 'Pass the first practice exam.' },
      e2: { name: 'Inside Midnight', how: 'Pass the second practice exam.' },
      e3: { name: 'Final exam', how: 'Pass the final exam.' },
      flawless: { name: 'Flawless', how: 'Score 100% on an exam.' },
      week: { name: 'Seven nights', how: 'Keep a 7-day streak.' },
      month: { name: 'Thirty nights', how: 'Keep a 30-day streak.' },
      regular: { name: 'Regular', how: 'Play 10 Daily Fives.' },
      five: { name: 'Clean five', how: 'Get a whole Daily Five right.' },
    },
    activity: 'Your days',
    activeDays: (n: number, weeks: number) => `${days(n)} in the last ${weeks} weeks`,
    numbers: 'Numbers',
    lessons: 'Lessons',
    basicsLessons: 'Lessons from zero',
    compactLessons: 'Compact lessons',
    appLessons: 'Lessons on building an app',
    ecosystemLessons: 'Lessons on using Midnight',
    projects: 'Projects',
    dailies: 'Daily Fives played',
    best: 'Longest streak',
    notTaken: (time: string) => `Waiting at ${time}`,
    settings: 'Settings',
    open: 'Open profile',
    openText:
      'Anyone can see your name, moon, XP, badges, numbers and the month you joined. Your days stay private.',
    view: 'See it',
    copy: 'Copy link',
    copied: 'Copied',
    notCopied: 'The link wasn’t copied. Open the page and copy its address.',
    closedTitle: 'Nobody here.',
    closedText: 'This profile is closed, or the name is spelled differently.',
    failedTitle: 'That didn’t load.',
    failedText: 'Refresh the page to try again.',
  },
  account: {
    title: 'Your profile',
    signIn: 'Sign in',
    intro:
      'Keep your progress on every device and join the weekly league. You don’t need an account to learn here.',
    cancelled: 'That sign-in was cancelled or the link has expired. Try again.',
    continueWith: (provider: string) => `Continue with ${provider}`,
    closed: 'Sign-in isn’t open yet. Check back soon.',
    notLoaded: 'Sign-in didn’t load. Refresh the page to try again.',
    privacy: (a: Wrap) => <>What we store and how to delete it: {a('Privacy')}</>,
    pickName: 'Pick a name',
    nameNote: 'The league shows this name to everyone. It doesn’t have to be your real one.',
    unsaved: 'Your last change isn’t saved yet. We’ll try again.',
    seeLeague: 'See the league',
    signOut: 'Sign out',
    stillIn: 'Your progress couldn’t be saved, so you’re still signed in. Try again.',
    remove: 'Delete my account',
    removeSure: 'Tap again to delete your account and progress for good',
    notRemoved: 'The account wasn’t deleted. Try again.',
    leagueName: 'League name',
    save: 'Save',
    savedNote: 'Saved.',
    nameRule: '3 to 20 letters, numbers or underscores.',
    email: 'Email',
    password: 'Password',
    newPassword: (n: number) => `Password, at least ${n} characters`,
    noReset: 'We can’t reset a forgotten password, so keep it somewhere safe.',
    create: 'Create an account',
    createButton: 'Create account',
    created:
      'We sent you an email. Open the link in it, then come back here and sign in. Nothing there? Look in spam, or maybe you already have an account.',
    forgot: 'Forgot your password?',
    forgotButton: 'Email me a reset link',
    forgotSent: 'If that address has an account, a link is on its way. Open it in this browser.',
    resetTitle: 'New password',
    resetLabel: (n: number) => `At least ${n} characters`,
    resetButton: 'Save password',
  },
  errors: {
    failed: 'That didn’t work. Try again.',
    user_already_exists: 'That address already has an account. Sign in instead.',
    invalid_credentials: 'That email and password don’t match.',
    email_not_confirmed: 'Open the link we emailed you first, then sign in.',
    email_address_invalid: 'That doesn’t look like an email address we can use.',
    weak_password: 'That password is too easy to guess. Try a longer one.',
    same_password: 'That is your current password. Pick a new one.',
    over_email_send_rate_limit: 'Too many emails right now. Try again in an hour.',
    over_request_rate_limit: 'Too many tries. Wait a few minutes.',
    bad_name: 'Use 3 to 20 letters, numbers or underscores.',
    reserved_name: 'That name could be mistaken for an official account. Pick another.',
    name_taken: 'Someone already has that name.',
  },
  reset: {
    button: 'Reset my progress',
    sure: 'Tap again to erase lessons, exams and XP',
  },
  footer: {
    unofficial:
      'An unofficial Nightforce community project. Not affiliated with or endorsed by the Midnight Foundation, Shielded Technologies or the team behind midnightlife.net. Midnight and its logo belong to their owners.',
    sources: (source: Wrap, docs: Wrap) => (
      <>
        The 23 lessons of the clock are adapted from the {source('Nightforce Learning Center')} on
        midnightlife.net. The other lessons and all questions were written for this site and follow{' '}
        {docs('Midnight’s docs')}.
      </>
    ),
    data: (accounts: boolean, privacy: Wrap, issues: Wrap) => (
      <>
        Your progress stays in this browser{accounts && ' unless you sign in'}. {privacy('Privacy')}
        . Found a mistake? {issues('Tell us on GitHub')}.
      </>
    ),
  },
  privacy: {
    title: 'Privacy',
    description: 'What this site stores and how to delete it.',
    without: 'Without an account',
    withoutText:
      'Lessons, lab tasks, XP, streak, DUST and the path you chose are saved in your browser and nowhere else, unless you turn on the reminder below. There are no ads and no cookies, and nobody follows what you do. The site runs on Vercel, which handles your requests and sees your IP address like any web host. “Reset my progress” on the course page erases what is saved.',
    with: 'With an account',
    providers:
      'You sign in through Google, Discord or GitHub. They pass on your account id, name, picture and email address, and our database at Supabase keeps them as part of the sign-in. We never show them to anyone.',
    password:
      'You can also use an email address and a password. Supabase stores the password only as a hash, so we can’t read it.',
    sends: 'We email you to confirm the address or to reset the password, and for nothing else.',
    neverSends: 'We never send you email, which also means we can’t reset a forgotten password.',
    progress:
      'We also store your progress, your path and the league name you choose. That name, your XP and your place are public. If you don’t choose a name, you aren’t listed. The moon you draw stands next to your name in the league. Your profile page is closed until you open it in the settings. An open one also shows your badges, exam scores, longest streak and the month you joined.',
    deleting: 'Deleting it',
    deletingText:
      '“Delete my account” on the account page removes your sign-in, email address, progress, league name and place in the league right away, and clears this browser too. Another device keeps its own copy until you reset it there.',
    reminder: 'Evening reminder',
    reminderText:
      'It’s off until you turn it on, and you don’t need an account. Then our database keeps three things: the address your browser’s maker (Google, Mozilla, Apple or Microsoft) gives out for notifications to this browser, your time zone and the last day you studied. We also note the day of the last reminder. None of it is linked to your account or your name. The notification travels through that company without any content. Switching it off, resetting your progress or deleting your account here erases it, and so do 90 days without studying.',
    workshop: 'Workshops',
    workshopText:
      'You take part with your account and under the name you chose for the league. Everyone in the room can see it, also on the big screen. While a workshop runs, our database keeps that your account is in the room, your number there, your team, what the team has finished, which hints it opened, what you chose in votes and in your team’s design, whether you’re on a phone or a computer, and when your device was last there. The room only sees how many people chose what. What you type stays on your device, apart from a code that you find or guess in the game. The room is deleted within about a day of being opened. Your browser remembers your place in the room, and for a week which team’s goal your finished lessons count towards. Only a total is kept for that. Whoever opened the room needs an account and keeps a report with totals: the date, how many people and teams, and how much got done. It’s deleted with the account, or earlier if they want.',
    counting: 'What we count',
    countingText: (numbers: Wrap) => (
      <>
        We count visits, started and finished lessons, answers to the question of the day, reports
        about a question, workshops and how many people came. Only totals are stored: nothing that
        says who or where you are. So that nobody counts twice, your browser remembers the date of
        your last visit. If a link to us ends in something like{' '}
        <span className="whole-word">?from=discord</span>, that counts too. Everyone can see the{' '}
        {numbers('numbers')}.
      </>
    ),
    counted: 'Count me',
    countedNote:
      'Switch this off and nothing from this browser is counted, except answers and reports you send yourself. “Do Not Track” and Global Privacy Control switch it off too.',
    questions: 'Questions',
    questionsText: (a: Wrap) => (
      <>Open an issue {a('on GitHub')}. Issues are public, so leave personal details out.</>
    ),
  },
};
export type Dict = typeof en;
