import type { Lang } from '../i18n';

/**
 * Small things to try in a lesson: a chain to break, a wallet to lose. Pure data in, pure data out.
 * Every press returns a new state, and `facts` collects what somebody has managed to do.
 */
export const TOY_IDS = [
  'hash',
  'chain',
  'sign',
  'words',
  'send',
  'coins',
  'fork',
  'dust',
  'tree',
  'cave',
  'swap',
  'price',
  'door',
  'shop',
] as const;
export type ToyId = (typeof TOY_IDS)[number];

export type Control =
  | { kind: 'text' | 'number'; id: string; label: string; value: string }
  | { kind: 'choice'; id: string; label: string; options: string[]; value: number }
  | { kind: 'button'; id: string; label: string; off?: boolean };
/** `board` is a diagram for the blue side, `say` a sentence about what just happened. */
export type View = { controls: Control[]; board: string; say?: string };
export type ToyState = { facts: string[] };
export type Toy = {
  start: () => ToyState | Promise<ToyState>;
  /** `roll` is chance, between 0 and 1. */
  act: (s: ToyState, id: string, value: string, roll: number) => ToyState | Promise<ToyState>;
  view: (s: ToyState, lang: Lang) => View;
};

type Say = (en: string, tr: string) => string;
/** Keeps the type of a toy's state inside its definition. */
function toy<S extends ToyState>(def: {
  start: () => S | Promise<S>;
  act: (s: S, id: string, value: string, roll: number) => S | Promise<S>;
  view: (s: S, say: Say) => View;
}): Toy {
  return {
    start: def.start,
    act: (s, id, value, roll) => def.act(s as S, id, value, roll),
    view: (s, lang) => def.view(s as S, (en, tr) => (lang === 'tr' ? tr : en)),
  };
}

const learn = (facts: string[], ...more: (string | false)[]) => [
  ...new Set([...facts, ...more.filter((f) => f !== false)]),
];
const button = (id: string, label: string, off = false): Control => ({
  kind: 'button',
  id,
  label,
  off,
});
const choice = (id: string, label: string, options: string[], value: number): Control => ({
  kind: 'choice',
  id,
  label,
  options,
  value,
});
const text = (id: string, label: string, value: string): Control => ({
  kind: 'text',
  id,
  label,
  value,
});
const mark = (s: string, on = true) => (on ? `«${s}»` : s);
/** Typed text can't use the signs that mark a highlight. */
const clean = (s: string, most: number) => s.replace(/[«»\n]/g, '').slice(0, most);
const count = (s: string) => Math.min(9999, Number(s.replace(/\D/g, '')) || 0);

const toHex = (bytes: ArrayBuffer) =>
  [...new Uint8Array(bytes)].map((b) => b.toString(16).padStart(2, '0')).join('');
const bytesOf = (s: string) => new TextEncoder().encode(s);
export const sha256 = async (s: string) => toHex(await crypto.subtle.digest('SHA-256', bytesOf(s)));
const groups = (hex: string) => hex.match(/.{8}/g)!.join(' ');

type HashState = ToyState & { text: string; hash: string; before: string | null };
const hashToy = toy<HashState>({
  start: async () => ({ facts: [], text: 'Hello', hash: await sha256('Hello'), before: null }),
  act: async (s, _, value) => {
    const next = value.slice(0, 60);
    if (next === s.text) return s;
    const facts = learn(
      s.facts,
      next !== 'Hello' && 'other',
      next === 'Hello' && s.facts.includes('other') && 'same',
      next.length >= 30 && 'long',
    );
    return { facts, text: next, hash: await sha256(next), before: s.hash };
  },
  view: (s, say) => {
    const two = (h: string, on: boolean) =>
      [h.slice(0, 32), h.slice(32)].map((half) => ` ${mark(groups(half), on)}`).join('\n');
    return {
      controls: [text('text', say('Your text', 'Senin metnin'), s.text)],
      board: `
 ${say('letters going in', 'yazdığın harf sayısı')}   ${s.text.length}

 ${say('the hash', 'hash')}
${two(s.hash, true)}

 ${say('the one before', 'bir önceki')}
${s.before ? two(s.before, false) : ' -'}`,
    };
  },
});

type ChainState = ToyState & { texts: string[]; after: string[]; hashes: string[]; true: string };
const FIRST = '000000';
const linked = async (texts: string[], after: string[]) =>
  Promise.all(texts.map(async (t, i) => (await sha256(after[i] + t)).slice(0, 6)));
const brokenAt = (s: ChainState) => [1, 2].find((i) => s.after[i] !== s.hashes[i - 1]);
const chainToy = toy<ChainState>({
  start: async () => {
    const texts = ['Ana > Ben 5', 'Ben > Cem 2', 'Cem > Ana 1'];
    const after = [FIRST, '', ''];
    for (const i of [1, 2]) after[i] = (await linked(texts, after))[i - 1];
    const hashes = await linked(texts, after);
    return { facts: [], texts, after, hashes, true: hashes[2] };
  },
  act: async (s, id, value) => {
    const texts = [...s.texts];
    const after = [...s.after];
    const broken = brokenAt(s);
    if (id === 'fix' && broken) after[broken] = s.hashes[broken - 1];
    else if (id !== 'fix') texts[Number(id)] = clean(value, 24);
    const next = { ...s, texts, after, hashes: await linked(texts, after) };
    const whole = !brokenAt(next);
    return {
      ...next,
      facts: learn(s.facts, !whole && 'broken', whole && next.hashes[2] !== s.true && 'mended'),
    };
  },
  view: (s, say) => {
    const broken = brokenAt(s);
    return {
      controls: [
        ...s.texts.map((t, i) => text(String(i), say(`Block ${i + 1}`, `Blok ${i + 1}`), t)),
        button('fix', say('Repair the next link', 'Sıradaki bağlantıyı onar'), !broken),
      ],
      board: `
${s.texts
  .map((t, i) => {
    const bad = i > 0 && s.after[i] !== s.hashes[i - 1];
    return ` #${i + 1} ${t}
    ${say('after', 'önce ')} ${s.after[i]}${bad ? ` ${mark(say('doesn’t fit', 'uymuyor'))}` : ''}
    hash  ${s.hashes[i]}`;
  })
  .join('\n\n')}

 ${say('everyone else ', 'diğer herkes  ')} ${s.true}
 ${say('your copy     ', 'senin kopyan  ')} ${mark(s.hashes[2], s.hashes[2] !== s.true)}`,
    };
  },
});

type SignState = ToyState & {
  text: string;
  keys: CryptoKeyPair;
  signed: { bytes: ArrayBuffer; valid: boolean } | null;
};
const CURVE = { name: 'ECDSA', namedCurve: 'P-256', hash: 'SHA-256' };
const signToy = toy<SignState>({
  start: async () => ({
    facts: [],
    text: 'Ana > Ben 5',
    keys: await crypto.subtle.generateKey(CURVE, false, ['sign', 'verify']),
    signed: null,
  }),
  act: async (s, id, value) => {
    if (id === 'sign') {
      const bytes = await crypto.subtle.sign(CURVE, s.keys.privateKey, bytesOf(s.text));
      const again = s.facts.includes('forged');
      return {
        ...s,
        signed: { bytes, valid: true },
        facts: learn(s.facts, 'signed', again && 'again'),
      };
    }
    const next = { ...s, text: clean(value, 30) };
    if (!s.signed) return next;
    const { publicKey } = s.keys;
    const valid = await crypto.subtle.verify(CURVE, publicKey, s.signed.bytes, bytesOf(next.text));
    return { ...next, signed: { ...s.signed, valid }, facts: learn(s.facts, !valid && 'forged') };
  },
  view: (s, say) => ({
    controls: [
      text('text', say('The message', 'Mesaj'), s.text),
      button('sign', say('Sign it with your key', 'Anahtarınla imzala')),
    ],
    board: `
 ${say('message', 'mesaj')}
   ${s.text || '-'}

 ${say('signature', 'imza')}
   ${s.signed ? groups(toHex(s.signed.bytes).slice(0, 24)) : '-'}

 ${say('everyone can check', 'herkes kontrol edebilir')}
   ${s.signed ? mark(s.signed.valid ? say('it fits', 'uyuyor') : say('DOES NOT FIT', 'UYMUYOR')) : '-'}

 ${say('your secret key', 'gizli anahtarın')}
   ${say('stays with you', 'sende kalır')}`,
  }),
});

const WORDS =
  'river candle forest window silver garden pepper bridge orange castle winter rabbit planet button cloud marble tiger lemon anchor violin desert pocket ladder island'.split(
    ' ',
  );
type WordState = ToyState & { words: string[]; saved: string[]; address: string; home: string };
const addressOf = async (words: string[]) => (await sha256(words.join(' '))).slice(0, 16);
const wordsToy = toy<WordState>({
  start: () => ({ facts: [], words: [], saved: [], address: '', home: '' }),
  act: async (s, id, _, roll) => {
    if (id === 'new') {
      const from = Math.floor(roll * WORDS.length);
      const words = [0, 1, 2, 3, 4, 5].map((i) => WORDS[(from + i * 7) % WORDS.length]);
      const address = await addressOf(words);
      return { facts: learn(s.facts, 'made'), words, saved: words, address, home: address };
    }
    const words = [...s.saved];
    if (id === 'swap') words[2] = WORDS[(WORDS.indexOf(words[2]) + 1) % WORDS.length];
    const facts = learn(s.facts, id === 'swap' ? 'other' : s.facts.includes('other') && 'same');
    return { ...s, facts, words, address: await addressOf(words) };
  },
  view: (s, say) => {
    const none = !s.words.length;
    const cell = (i: number) => `${i + 1} ${(s.words[i] ?? '......').padEnd(10)}`;
    return {
      controls: [
        button('new', say('Make a wallet', 'Cüzdan oluştur')),
        button('swap', say('Get one word wrong', 'Bir kelimeyi yanlış yaz'), none),
        button('back', say('New phone, right words', 'Yeni telefon, doğru kelimeler'), none),
      ],
      board: `
 ${say('recovery words', 'kurtarma kelimeleri')}

 ${cell(0)}${cell(3)}
 ${cell(1)}${cell(4)}
 ${cell(2)}${cell(5)}
         |
         v
 ${say('your address', 'adresin')}
 ${none ? '-' : `demo1${mark(s.address, s.address !== s.home)}`}
${none || s.address === s.home ? '' : `\n ${say('a different, empty wallet', 'bambaşka, boş bir cüzdan')}`}`,
    };
  },
});

type SendState = ToyState & {
  to: number;
  amount: number;
  had: [number, number, number];
  fees: number;
  last: 'sent' | 'short' | 'lost' | 'undo' | null;
};
const FEE = 1;
const sendToy = toy<SendState>({
  start: () => ({ facts: [], to: 0, amount: 30, had: [100, 0, 0], fees: 0, last: null }),
  act: (s, id, value) => {
    if (id === 'to') return { ...s, to: Number(value) };
    if (id === 'amount') return { ...s, amount: count(value) };
    if (id === 'undo') return { ...s, last: 'undo', facts: learn(s.facts, 'undo') };
    if (!s.amount) return s;
    if (s.amount + FEE > s.had[0]) return { ...s, last: 'short', facts: learn(s.facts, 'short') };
    const [you, ben, other] = s.had;
    const last = s.to ? 'lost' : 'sent';
    return {
      ...s,
      last,
      fees: s.fees + FEE,
      had: [you - s.amount - FEE, ben + (s.to ? 0 : s.amount), other + (s.to ? s.amount : 0)],
      facts: learn(s.facts, last),
    };
  },
  view: (s, say) => {
    const line = (name: string, n: number) => ` ${name.padEnd(18)}${String(n).padStart(5)}`;
    return {
      controls: [
        choice(
          'to',
          say('To', 'Kime'),
          ['Ben', say('An address from a chat', 'Sohbetten gelen adres')],
          s.to,
        ),
        { kind: 'number', id: 'amount', label: say('Amount', 'Tutar'), value: String(s.amount) },
        button('send', say('Send', 'Gönder')),
        button('undo', say('Take it back', 'Geri al'), s.fees === 0),
      ],
      board: `
${line(say('you', 'sen'), s.had[0])}
${line('Ben', s.had[1])}
${line(say('a stranger', 'tanımadığın biri'), s.had[2])}
${line(say('fees paid', 'ödenen ücret'), s.fees)}`,
      say: {
        sent: say(
          'It’s Ben’s now. The network took a fee of 1.',
          'Coin’ler artık Ben’de. Ağ da 1 birim ücret aldı.',
        ),
        short: say(
          'Refused. You need the amount and the fee.',
          'Reddedildi. Gönderdiğin tutarın yanında ücrete de yetecek kadar coin gerekir.',
        ),
        lost: say(
          'It went through. The network doesn’t know that you were tricked.',
          'İşlem kabul edildi. Ağ, kandırıldığını bilemez.',
        ),
        undo: say(
          'There’s no such button on a blockchain. Only the receiver can send it back.',
          'Blokzincirde “geri al” diye bir şey yoktur. Coin’leri ancak alan kişi isterse geri gönderir.',
        ),
        none: undefined,
      }[s.last ?? 'none'],
    };
  },
});

const COINS = [50, 20, 10];
const PRICE = 60;
type CoinState = ToyState & { used: boolean[]; paid: 'yes' | 'short' | null };
const coinToy = toy<CoinState>({
  start: () => ({ facts: [], used: [false, false, false], paid: null }),
  act: (s, id, value) => {
    if (id !== 'pay')
      return {
        ...s,
        paid: null,
        used: s.used.map((u, i) => (String(i) === id ? value === '1' : u)),
      };
    const sum = COINS.reduce((all, c, i) => all + (s.used[i] ? c : 0), 0);
    const paid = sum >= PRICE + FEE ? 'yes' : 'short';
    return { ...s, paid, facts: learn(s.facts, paid === 'yes' ? 'paid' : 'short') };
  },
  view: (s, say) => {
    const sum = COINS.reduce((all, c, i) => all + (s.used[i] ? c : 0), 0);
    const rest = sum - PRICE - FEE;
    const row = (i: number, name: string, n: string) =>
      ` ${(s.used[i] ? String(COINS[i]) : '').padStart(4)}    |  ${name.padEnd(12)}${n}`;
    return {
      controls: [
        ...COINS.map((c, i) =>
          choice(
            String(i),
            say(`Your piece of ${c}`, `${c} birimlik parçan`),
            [say('Keep', 'Kullanma'), say('Use', 'Kullan')],
            s.used[i] ? 1 : 0,
          ),
        ),
        button('pay', say('Pay 60', '60 öde'), sum === 0),
      ],
      board: `
   ${say('IN     |  OUT', 'GİREN  |  ÇIKAN')}
${row(0, say('shop', 'dükkân'), String(PRICE).padStart(4))}
${row(1, say('fee', 'ücret'), String(FEE).padStart(4))}
${row(2, say('change', 'para üstü'), rest < 0 ? '   ?' : mark(String(rest).padStart(4)))}
 ------------------------------
 ${String(sum).padStart(4)}`,
      say:
        s.paid === 'yes'
          ? say(
              `Paid. ${rest} comes back to you as a new piece.`,
              `Ödendi. ${rest} sana yeni bir parça olarak döner.`,
            )
          : s.paid === 'short'
            ? say(
                'Not enough: 60 for the shop and 1 for the fee.',
                'Yetmiyor. Dükkâna 60, ücrete 1 birim gerekiyor.',
              )
            : undefined,
    };
  },
});

type ForkState = ToyState & { a: number; b: number; on: 'A' | 'B'; moved: boolean };
const LONGEST = 4;
const forkToy = toy<ForkState>({
  start: () => ({ facts: [], a: 1, b: 0, on: 'A', moved: false }),
  act: (s, id) => {
    const a = Math.min(LONGEST, s.a + (id === 'a' ? 1 : 0));
    const b = Math.min(LONGEST, s.b + (id === 'b' ? 1 : 0));
    const on = a > b ? 'A' : b > a ? 'B' : s.on;
    const moved = on !== s.on;
    return { a, b, on, moved, facts: learn(s.facts, a === b && 'tie', moved && 'switch') };
  },
  view: (s, say) => {
    const line = (name: 'A' | 'B', n: number) =>
      Array.from({ length: n }, (_, i) => `--${mark(`[${name}${i + 1}]`, s.on === name)}`).join('');
    return {
      controls: [
        button('a', say('A finds a block', 'A blok buldu'), s.a === LONGEST),
        button('b', say('B finds a block', 'B blok buldu'), s.b === LONGEST),
      ],
      board: `
        +${line('A', s.a)}
        |
 [ 1 ]--+
        |
        +${line('B', s.b)}

 ${say('the network follows', 'ağın takip ettiği')}  ${s.on}`,
      say: s.moved
        ? say(
            'The other side is longer now, so everyone switches. Payments that were only in the old blocks have to wait again.',
            'Diğer taraf artık daha uzun, bu yüzden herkes ona geçti. Yalnızca bırakılan bloklarda yer alan ödemeler yeniden sıraya girer.',
          )
        : s.a === s.b
          ? say(
              'A tie. For now everyone stays with the one they saw first.',
              'İki taraf eşit. Şimdilik herkes ilk gördüğü bloğu takip etmeye devam eder.',
            )
          : undefined,
    };
  },
});

const NIGHTS = [10, 100, 1000];
const DAYS_TO_FULL = 7;
type DustState = ToyState & { night: number; days: number; dust: number; gone: boolean };
const dustToy = toy<DustState>({
  start: () => ({ facts: [], night: 1, days: 0, dust: 0, gone: false }),
  act: (s, id, value) => {
    const cap = NIGHTS[s.night] * 5;
    if (id === 'night') return { ...s, night: Number(value), days: 0, dust: 0, gone: false };
    if (id === 'pay') return { ...s, dust: s.dust - 1, facts: learn(s.facts, 'paid') };
    if (id === 'move') return { ...s, gone: true };
    const step = cap / DAYS_TO_FULL;
    const raw = s.gone ? s.dust - step : s.dust + step;
    const dust = raw < 0.01 ? 0 : raw > cap - 0.01 ? cap : raw;
    return {
      ...s,
      dust,
      days: s.days + 1,
      facts: learn(s.facts, dust === cap && 'full', s.gone && dust === 0 && 'faded'),
    };
  },
  view: (s, say) => {
    const cap = NIGHTS[s.night] * 5;
    const bars = Math.round((s.dust / cap) * 20);
    return {
      controls: [
        choice('night', say('Your NIGHT', 'NIGHT miktarın'), NIGHTS.map(String), s.night),
        button('day', say('One day later', 'Bir gün sonra')),
        button('pay', say('Pay a fee of 1 DUST', '1 DUST’lık ücret öde'), s.dust < 1),
        button(
          'move',
          say('Send all your NIGHT away', 'Bütün NIGHT’ını gönder'),
          s.gone || !s.dust,
        ),
      ],
      board: `
 NIGHT   ${mark(s.gone ? '0' : String(NIGHTS[s.night]))}

 DUST    ${Math.floor(s.dust)} ${say('of', '/')} ${cap}
 [${'#'.repeat(bars)}${'.'.repeat(20 - bars)}]

 ${say('day', 'gün')}     ${s.days}`,
      say: s.gone
        ? s.dust
          ? say(
              'The NIGHT is gone, so its DUST fades day by day.',
              'NIGHT artık sende değil. Ürettiği DUST da her gün biraz azalıyor.',
            )
          : say(
              'Empty. Your NIGHT is what fills it.',
              'DUST bitti. Onu yeniden dolduracak NIGHT da artık yok.',
            )
        : s.dust === cap
          ? say('Full. It doesn’t grow any further.', 'Depo doldu. Bundan sonra artmaz.')
          : undefined,
    };
  },
});

const LEAVES = ['Ana', 'Ben', 'Cem', 'Eda'];
type TreeState = ToyState & { leaf: number; edits: number[]; hashes: string[]; before: string[] };
/** Four leaves, then their two parents, then the root. */
const growTree = async (edits: number[]) => {
  const h = async (s: string) => (await sha256(s)).slice(0, 4);
  const low = await Promise.all(LEAVES.map((l, i) => h(l + edits[i])));
  const mid = [await h(low[0] + low[1]), await h(low[2] + low[3])];
  return [...low, ...mid, await h(mid[0] + mid[1])];
};
const treeToy = toy<TreeState>({
  start: async () => {
    const hashes = await growTree([0, 0, 0, 0]);
    return { facts: [], leaf: 0, edits: [0, 0, 0, 0], hashes, before: hashes };
  },
  act: async (s, id, value) => {
    if (id === 'leaf') return { ...s, leaf: Number(value) };
    const edits = s.edits.map((e, i) => (i === s.leaf ? e + 1 : e));
    return {
      ...s,
      edits,
      before: s.hashes,
      hashes: await growTree(edits),
      facts: learn(s.facts, s.leaf < 2 ? 'left' : 'right'),
    };
  },
  view: (s, say) => {
    const at = (i: number) => mark(s.hashes[i], s.hashes[i] !== s.before[i]);
    const name = (i: number) => `${LEAVES[i]}${s.edits[i] || ''}`.slice(0, 5).padEnd(6);
    return {
      controls: [
        choice('leaf', say('Entry', 'Kayıt'), LEAVES, s.leaf),
        button('change', say('Change this entry', 'Bu kaydı değiştir')),
      ],
      board: `
 ${say('root', 'kök ')}        ${at(6)}
            /    \\
           /      \\
       ${at(4)}      ${at(5)}
       /  \\      /  \\
    ${at(0)}  ${at(1)}  ${at(2)}  ${at(3)}
    ${[0, 1, 2, 3].map(name).join('')}`,
    };
  },
});

const ROUNDS = 5;
type CaveState = ToyState & { bluff: boolean; rounds: number; caught: boolean };
const caveToy = toy<CaveState>({
  start: () => ({ facts: [], bluff: false, rounds: 0, caught: false }),
  act: (s, id, value, roll) => {
    if (id === 'who') return { ...s, bluff: value === '1', rounds: 0, caught: false };
    const rounds = s.caught ? 1 : s.rounds + 1;
    const caught = s.bluff && roll < 0.5;
    const facts = learn(s.facts, caught && 'caught', !s.bluff && rounds >= ROUNDS && 'known');
    return { ...s, rounds, caught, facts };
  },
  view: (s, say) => {
    const good = s.rounds - (s.caught ? 1 : 0);
    const shown = Math.min(good, 9);
    return {
      controls: [
        choice(
          'who',
          say('You', 'Sen'),
          [say('know the code', 'şifreyi biliyorsun'), say('are bluffing', 'şifreyi bilmiyorsun')],
          s.bluff ? 1 : 0,
        ),
        button('round', say('Another round', 'Bir tur daha')),
      ],
      board: `
 ${say('LEFT DOOR      RIGHT DOOR', 'SOL KAPI        SAĞ KAPI')}
    |                |
    +---- [CODE] ----+

 ${say('rounds passed', 'geçilen tur')}  ${good}
 ${'[x]'.repeat(shown)}${s.caught ? mark('[!]') : ''}

 ${say('a bluffer gets this far', 'bilmeyen biri bunu başarır')}
 ${mark(good ? say(`1 time in ${2 ** Math.min(good, 20)}`, `${2 ** Math.min(good, 20)} denemede 1`) : '-')}`,
      say: s.caught
        ? say(
            'Caught. You were told to come out of the other door, and without the code you can’t.',
            'Yakalandın. Senden diğer kapıdan çıkman istendi ama şifreyi bilmeden oraya geçemezsin.',
          )
        : undefined,
    };
  },
});

const GIVES = [3, 4];
const WANTS = [10, 12];
type SwapState = ToyState & { gives: number; wants: number; tried: boolean };
const swapToy = toy<SwapState>({
  start: () => ({ facts: [], gives: 0, wants: 1, tried: false }),
  act: (s, id, value) => {
    if (id !== 'join') return { ...s, tried: false, [id]: Number(value) };
    const fits = GIVES[s.gives] === 4 && WANTS[s.wants] === 10;
    return { ...s, tried: true, facts: learn(s.facts, fits ? 'done' : 'refused') };
  },
  view: (s, say) => {
    const [sun, moon] = [GIVES[s.gives] - 4, 10 - WANTS[s.wants]];
    const n = (v: number) => (v > 0 ? `+${v}` : String(v)).padStart(5);
    return {
      controls: [
        choice('gives', say('Ben gives', 'Ben verir'), ['3 SUN', '4 SUN'], s.gives),
        choice('wants', say('Ben wants', 'Ben ister'), ['10 MOON', '12 MOON'], s.wants),
        button('join', say('Put the two offers together', 'İki teklifi birleştir')),
      ],
      board: `
            MOON     SUN
 Ana      ${n(10)}   ${n(-4)}
 Ben      ${n(-WANTS[s.wants])}   ${n(GIVES[s.gives])}
 -----------------------
 ${say('left', 'kalan').padEnd(5)}    ${mark(n(moon), moon < 0)}   ${mark(n(sun), sun < 0)}`,
      say: !s.tried
        ? undefined
        : sun || moon
          ? say(
              'Refused. Something is missing, so nobody gives anything away.',
              'Reddedildi. Teklifler birbirini tutmuyor, bu yüzden kimse bir şey vermiyor.',
            )
          : say(
              'It balances. Both sides change hands in the same moment.',
              'Teklifler birbirini tutuyor. İki aktarım da aynı anda gerçekleşti.',
            ),
    };
  },
});

const PRICES = [100, 130, 85, 60, 95, 70];
type PriceState = ToyState & { day: number; money: number; coins: number };
const priceToy = toy<PriceState>({
  start: () => ({ facts: [], day: 0, money: 100, coins: 0 }),
  act: (s, id) => {
    const price = PRICES[s.day] / 100;
    if (id === 'buy')
      return { ...s, coins: s.money / price, money: 0, facts: learn(s.facts, 'bought') };
    if (id === 'sell')
      return { ...s, money: s.coins * price, coins: 0, facts: learn(s.facts, 'sold') };
    const day = s.day + 1;
    const worth = s.coins * (PRICES[day] / 100);
    return {
      ...s,
      day,
      facts: learn(s.facts, worth > 100.01 && 'up', worth > 0 && worth < 99.99 && 'down'),
    };
  },
  view: (s, say) => {
    const worth = s.money + (s.coins * PRICES[s.day]) / 100;
    return {
      controls: [
        button('buy', say('Buy coins with all of it', 'Bütün parayla coin al'), s.coins > 0),
        button('day', say('Next day', 'Ertesi gün'), s.day === PRICES.length - 1),
        button('sell', say('Sell them', 'Bütün coin’leri sat'), s.coins === 0),
      ],
      board: `
 ${say('price of one coin', 'bir coin’in fiyatı')}
${PRICES.slice(0, s.day + 1)
  .map((p, i) => ` ${i + 1}  ${(p / 100).toFixed(2)}  ${'#'.repeat(Math.round(p / 10))}`)
  .join('\n')}

 ${say('coins', 'coin ')}   ${Math.round(s.coins)}
 ${say('worth', 'değer')}   ${mark(worth.toFixed(2))}`,
    };
  },
});

type DoorState = ToyState & { shown: boolean[]; said: 'in' | 'out' | null };
const doorToy = toy<DoorState>({
  start: () => ({ facts: [], shown: [true, true, true, false], said: null }),
  act: (s, id, value) => {
    if (id !== 'go')
      return {
        ...s,
        said: null,
        shown: s.shown.map((x, i) => (String(i) === id ? value === '1' : x)),
      };
    const [birth, name, address, proof] = s.shown;
    const inside = birth || proof;
    const much = birth || name || address;
    return {
      ...s,
      said: inside ? 'in' : 'out',
      facts: learn(
        s.facts,
        inside && much && 'much',
        inside && !much && 'enough',
        !inside && 'out',
      ),
    };
  },
  view: (s, say) => {
    const names = [
      say('birth date', 'doğum tarihi'),
      say('name', 'ad'),
      say('address', 'adres'),
      say('over 18?', '18’den büyük mü?'),
    ];
    const values = ['12.03.2001', 'Ana Yilmaz', 'Moon St. 7', say('YES', 'EVET')];
    const onOff = [say('Hide', 'Gizle'), say('Show', 'Göster')];
    return {
      controls: [
        ...names
          .slice(0, 3)
          .map((n, i) =>
            choice(String(i), n[0].toUpperCase() + n.slice(1), onOff, s.shown[i] ? 1 : 0),
          ),
        choice(
          '3',
          say('Proof that you’re over 18', '18’den büyük olduğunun kanıtı'),
          onOff,
          s.shown[3] ? 1 : 0,
        ),
        button('go', say('Go to the door', 'Kapıya git')),
      ],
      board: `
 ${say('what the door sees', 'kapıdaki ne görüyor')}

${names.map((n, i) => ` ${n.padEnd(17)} ${s.shown[i] ? mark(values[i]) : '##########'}`).join('\n')}`,
      say:
        s.said === 'out'
          ? say('Not today. Nothing shows your age.', 'Giremezsin. Yaşını gösteren bir şey yok.')
          : s.said === 'in'
            ? s.shown.slice(0, 3).some(Boolean)
              ? say(
                  'You’re in, but the door now knows more than it needs.',
                  'İçeri girdin ama kapıdaki kişi gerekenden fazlasını öğrendi.',
                )
              : say(
                  'You’re in, and all the door learned is “yes”.',
                  'İçeri girdin. Kapıdaki kişinin öğrendiği tek şey “evet” oldu.',
                )
            : undefined,
    };
  },
});

type ShopState = ToyState & { at: 'out' | 'ask' | 'in' | 'pay' | number };
const shopToy = toy<ShopState>({
  start: () => ({ facts: [], at: 'out' }),
  act: (s, id) => {
    switch (id) {
      case 'connect':
        return { ...s, at: 'ask' };
      case 'no':
        return { facts: learn(s.facts, 'no'), at: s.at === 'pay' ? 'in' : 'out' };
      case 'yes':
        return s.at === 'ask' ? { facts: learn(s.facts, 'connected'), at: 'in' } : { ...s, at: 3 };
      case 'buy':
        return { ...s, at: 1 };
      default: {
        const at = Number(s.at);
        if (at === 2) return { ...s, at: 'pay' };
        return { facts: learn(s.facts, at === 4 && 'bought'), at: at + 1 };
      }
    }
  },
  view: (s, say) => {
    const steps = [
      say('the circuit runs', 'devre çalışır'),
      say('the proof is made', 'kanıt üretilir'),
      say('the wallet adds the fee', 'cüzdan ücreti ekler'),
      say('it’s sent', 'işlem gönderilir'),
      say('it’s final', 'işlem kesinleşir'),
    ];
    const asks = s.at === 'ask' || s.at === 'pay';
    const step = s.at === 'pay' ? 2 : typeof s.at === 'number' ? s.at : 0;
    const wallet =
      s.at === 'ask'
        ? mark(say('Let this page in?', 'İzin veriyor musun?'))
        : s.at === 'pay'
          ? mark(say('Pay this fee?', 'Ücreti onaylıyor musun?'))
          : say('quiet', 'sessiz');
    return {
      controls: asks
        ? [
            button('yes', say('Wallet: yes', 'Cüzdan: evet')),
            button('no', say('Wallet: no', 'Cüzdan: hayır')),
          ]
        : s.at === 'out'
          ? [button('connect', say('Connect a wallet', 'Cüzdan bağla'))]
          : s.at === 'in' || s.at === 5
            ? [button('buy', say('Buy a ticket', 'Bilet al'))]
            : [button('next', say('What happens next?', 'Sırada ne var?'))],
      board: `
 ${say('YOUR PAGE', 'SAYFAN   ')}   ${s.at === 'out' || s.at === 'ask' ? say('not connected', 'bağlı değil') : say('connected', 'bağlı')}
 ${say('WALLET   ', 'CÜZDAN   ')}   ${wallet}

${steps.map((t, i) => ` ${i < step ? '[x]' : '[ ]'} ${mark(t, i === step - 1)}`).join('\n')}`,
      say:
        s.at === 5
          ? say(
              'Now, and only now, show “You have a ticket”.',
              '“Biletin hazır” yazısını ancak şimdi gösterebilirsin.',
            )
          : undefined,
    };
  },
});

/** The `roll` for a real press. */
export const chance = () => Math.random();

export const TOYS: Record<ToyId, Toy> = {
  hash: hashToy,
  chain: chainToy,
  sign: signToy,
  words: wordsToy,
  send: sendToy,
  coins: coinToy,
  fork: forkToy,
  dust: dustToy,
  tree: treeToy,
  cave: caveToy,
  swap: swapToy,
  price: priceToy,
  door: doorToy,
  shop: shopToy,
};
