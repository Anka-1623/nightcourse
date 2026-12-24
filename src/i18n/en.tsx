import type { ReactNode } from 'react';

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
      all: { name: 'All of it', text: 'Every lesson, one after the other.' },
    },
    levelQuestion: 'Do you know how blockchains work?',
    levels: {
      new: { name: 'Not really', text: 'Then we start with the basics.' },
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
      '23 short lessons on blockchains, zero-knowledge proofs, NIGHT and DUST, with two practice exams and a final, plus 16 on Compact and 8 on using Midnight.',
    intro: (n: number) => `${n} lessons, one for each hour. Most take a few minutes.`,
    progress: (done: number, n: number) => `${done} of ${n} lessons done.`,
    startAt: (hour: string) => `Start at ${hour}`,
    today: 'Today',
    dailyRow: 'Five questions a day',
    dailyDone: (right: number) => `${right} of 5 today`,
    keepStreak: (n: number) => `Keep your ${n}-day streak`,
    ready: 'Ready',
    leagueRow: 'This week’s table',
    best: (score: number) => `Best ${score}%`,
    questions: (n: number) => `${n} questions`,
    again: (score: number) => `Best ${score}%. Try again`,
    takeExam: 'Take the exam',
    done: 'Done',
    startHere: 'Start here',
    tracks: {
      compact: {
        title: 'After midnight: Compact',
        text: (n: number) =>
          `${n} lessons on Midnight’s contract language. All the code was checked with the real compiler.`,
      },
      ecosystem: {
        title: 'At dawn: using Midnight',
        text: (n: number) =>
          `${n} lessons on wallets, networks, fees and privacy, for everyone who wants to try it out.`,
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
    answer: 'Answer',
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
    },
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
    card: 'I can read Compact',
    cardLine: (n: number) => `${n} lessons on Midnight’s contract language`,
    post: 'I worked through the Compact lessons on Nightcourse: Midnight’s contract language, one small contract at a time.',
  },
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
  stats: {
    streak: days,
    dust: 'Hints cost 1 DUST. One comes back every minute.',
    dustOf: (n: number, max: number) => `${n} of ${max}`,
  },
  share: { post: 'Post on X', save: 'Save image', failed: 'Couldn’t save it' },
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
      writer: { name: 'Contract writer', how: 'Finish every Compact lesson.' },
      local: { name: 'At home here', how: 'Finish the lessons on using Midnight.' },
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
    compactLessons: 'Compact lessons',
    ecosystemLessons: 'Lessons on using Midnight',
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
      'Check your email and open the link in this browser. Already have an account? Sign in instead.',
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
      'Lessons, XP, streak, DUST and the path you chose are saved in your browser and nowhere else. There are no ads and no analytics. The site runs on Vercel, which handles your requests and sees your IP address like any web host. “Reset my progress” on the course page erases what is saved.',
    with: 'With an account',
    providers:
      'You sign in through Discord or GitHub. They pass on your account id, name, picture and email address, and our database at Supabase keeps them as part of the sign-in. We never show them to anyone.',
    password:
      'You can also use an email address and a password. Supabase stores the password only as a hash, so we can’t read it.',
    sends: 'We email you to confirm the address or to reset the password, and for nothing else.',
    neverSends: 'We never send you email, which also means we can’t reset a forgotten password.',
    progress:
      'We also store your progress, your path and the league name you choose. That name, your XP and your place are public. If you don’t choose a name, you aren’t listed. The moon you draw stands next to your name in the league. Your profile page is closed until you open it in the settings. An open one also shows your badges, exam scores, longest streak and the month you joined.',
    deleting: 'Deleting it',
    deletingText:
      '“Delete my account” on the account page removes your sign-in, email address, progress, league name and place in the league right away, and clears this browser too. Another device keeps its own copy until you reset it there.',
    questions: 'Questions',
    questionsText: (a: Wrap) => (
      <>Open an issue {a('on GitHub')}. Issues are public, so leave personal details out.</>
    ),
  },
};
export type Dict = typeof en;
