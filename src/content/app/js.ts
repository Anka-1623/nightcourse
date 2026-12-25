/** In TypeScript the semicolons at the ends of lines can be left out. */
export const js = (...answers: string[]) =>
  answers.flatMap((a) => (/;$/m.test(a) ? [a, a.replace(/;$/gm, '')] : [a]));
