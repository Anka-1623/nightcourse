/** Compares typed Compact or TypeScript code with the accepted answers. Spaces, line breaks and comments don't count. */

type Token = { text: string; end: number };
const TOKEN =
  /\/\/[^\n]*|\/\*[\s\S]*?\*\/|"(?:[^"\\\n]|\\.)*"|'(?:[^'\\\n]|\\.)*'|[A-Za-z_$][\w$]*|\d+|\.\.\.?|[=!<>+-]=|&&|\|\||=>|\S/g;

/** Phones like to type curly quotes. */
const straight = (code: string) => code.replace(/[“”„]/g, '"').replace(/[‘’]/g, "'");
/** TypeScript takes both kinds of quotes. */
const sameQuotes = (text: string) => text.replace(/^'(.*)'$/, '"$1"');

function tokens(code: string): Token[] {
  return [...straight(code).matchAll(TOKEN)]
    .filter(([text]) => !text.startsWith('//') && !text.startsWith('/*'))
    .map((m) => ({ text: sameQuotes(m[0]), end: m.index + m[0].length }));
}

/** The message at the end of an assert. People may word it as they like. */
function isMessage(code: Token[], i: number): boolean {
  if (!code[i].text.startsWith('"') || code[i - 1]?.text !== ',' || code[i + 1]?.text !== ')')
    return false;
  if (code[i + 2] && code[i + 2].text !== ';') return false;
  let start = i;
  while (start > 0 && !';{}'.includes(code[start - 1].text)) start--;
  return code[start].text === 'assert' || code.slice(start, i).some((t) => t.text === 'assert');
}

export type Comparison = {
  ok: boolean;
  /** How far the typed text agrees with the closest answer. */
  upTo: number;
  /** Everything typed is right, but there is more to come. */
  unfinished: boolean;
  /** The right part of the typed text, plus the next piece of the closest answer. */
  next: string;
};

export function compareCode(typed: string, answers: string[]): Comparison {
  const mine = tokens(typed);
  let best = { answer: answers[0], code: tokens(answers[0]), same: -1 };
  for (const answer of answers) {
    const code = tokens(answer);
    let same = 0;
    while (
      same < Math.min(mine.length, code.length) &&
      (mine[same].text === code[same].text ||
        (isMessage(code, same) && /^".+"$/.test(mine[same].text)))
    )
      same++;
    if (same === mine.length && same === code.length)
      return { ok: true, upTo: typed.length, unfinished: false, next: typed };
    if (same > best.same) best = { answer, code, same };
  }
  const { answer, code, same } = best;
  const upTo = same ? mine[same - 1].end : 0;
  const from = same ? code[same - 1].end : 0;
  return {
    ok: false,
    upTo,
    unfinished: same > 0 && same === mine.length,
    next: straight(typed).slice(0, upTo) + answer.slice(from, code[same]?.end ?? from),
  };
}
