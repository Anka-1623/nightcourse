import { defineTheme } from './types';

/** The plain course of a workshop, without a story around it. New themes can start as a copy. */
export default defineTheme({
  id: 'open-night',
  name: { en: 'Open night', tr: 'Açık gece' },
  about: {
    en: 'Crack a code, protect your own, then try to open everyone else’s. For people who start from zero.',
    tr: 'Bir kodu kır, kendi kodunu koru, sonra herkesinkini açmayı dene. Sıfırdan başlayanlar için.',
  },
  stages: [
    {
      kind: 'seats',
      minutes: 5,
      title: { en: 'Find your table', tr: 'Masanı bul' },
      body: [
        {
          en: 'Your phone shows a number. Sit down with everyone who has the same one.',
          tr: 'Telefonunda bir numara var. Aynı numarayı görenlerle bir masaya otur.',
        },
      ],
      say: [
        {
          en: 'Look at the number on your phone. That’s your team for tonight. Go and find the others.',
          tr: 'Telefonundaki numaraya bak. Bu gece takımın o. Kalk ve diğerlerini bul.',
        },
        {
          en: 'You’ll have to talk to each other: every phone will show something that the others don’t.',
          tr: 'Birbirinizle konuşmanız gerekecek: her telefonda, ötekilerde olmayan bir şey çıkacak.',
        },
      ],
    },
    {
      kind: 'talk',
      minutes: 5,
      title: { en: 'A fingerprint for everything', tr: 'Her şeyin bir parmak izi var' },
      body: [
        {
          en: 'A hash turns anything into a fingerprint. The same thing always gives the same one.',
          tr: 'Hash, her şeyi bir parmak izine çevirir. Aynı şey hep aynı izi verir.',
        },
        {
          en: 'Change one letter and it looks completely different. There’s no way back from it.',
          tr: 'Tek harf değişse bambaşka görünür. İzden geriye dönüş yoktur.',
        },
      ],
      art: {
        en: `
 Hello   >  «185f8db3»…
 hello   >  «2cf24dba»…

 the same text, the same print
 a new text, a new print
 back?   no way`,
        tr: `
 Hello   >  «185f8db3»…
 hello   >  «2cf24dba»…

 aynı metin, aynı iz
 başka metin, başka iz
 geriye?  yol yok`,
      },
      say: [
        {
          en: 'You can’t read a text from its fingerprint. So people put hashes where everybody can see them.',
          tr: 'Parmak izinden metni okuyamazsın. Bu yüzden hash’leri herkesin göreceği yere koyarlar.',
        },
        {
          en: 'Ask the room: does that make the text safe? Don’t tell them yet.',
          tr: 'Salona sor: bu, metni güvende tutar mı? Cevabı henüz söyleme.',
        },
      ],
    },
    {
      kind: 'try',
      minutes: 8,
      title: { en: 'Make your own', tr: 'Kendin dene' },
      body: [
        {
          en: 'Everyone on their own phone. Help the person next to you.',
          tr: 'Herkes kendi telefonunda. Yanındakine yardım et.',
        },
      ],
      page: [6, 1, 0],
      say: [
        {
          en: 'Everyone tries this alone. Walk around and look for people who are stuck.',
          tr: 'Bunu herkes tek başına dener. Aralarında dolaş, takılan var mı diye bak.',
        },
      ],
      after: {
        en: 'That’s SHA-256, the real one, in your browser.',
        tr: 'Bu gerçek SHA-256, tarayıcında çalıştı.',
      },
      extra: { ask: '6:3' },
    },
    {
      kind: 'crack',
      rounds: 2,
      minutes: 6,
      title: { en: 'Find the code', tr: 'Kodu bul' },
      body: [
        {
          en: 'Somewhere between 0 and 255 is your team’s code. All you get is its hash.',
          tr: 'Takımının kodu 0 ile 255 arasında bir yerde. Elinizde yalnızca hash’i var.',
        },
        {
          en: 'Each phone has its own part of the numbers. Try them until one gives the same hash.',
          tr: 'Her telefonda sayıların bir bölümü var. Biri aynı hash’i verene kadar dene.',
        },
        {
          en: 'There are two codes. The first three teams to have both get extra points.',
          tr: 'İki kod var. İkisini de bulan ilk üç takım fazladan puan alır.',
        },
      ],
      say: [
        {
          en: 'You’re not supposed to know this code. But the hash is public. Can you still get it?',
          tr: 'Bu kodu bilmemeniz gerekiyor. Ama hash’i herkese açık. Yine de bulabilir misiniz?',
        },
        {
          en: 'Slide a finger across the numbers. You share the work, so it goes four times as fast.',
          tr: 'Parmağını sayıların üstünde kaydır. İşi paylaşıyorsunuz, o yüzden dört kat hızlı.',
        },
        {
          en: 'The first code is for practice, the second one is a race. It starts as soon as a team has the first.',
          tr: 'İlk kod alıştırma, ikincisi yarış. Bir takım ilkini bulduğu an ikincisi başlar.',
        },
      ],
      after: {
        en: 'You never turned the hash back. You guessed forwards until one fitted.',
        tr: 'Hash’i geri çevirmediniz. Biri tutana kadar ileriye doğru tahmin ettiniz.',
      },
      hints: [
        {
          en: 'The first characters are enough to compare. Slide over a whole row at once.',
          tr: 'Karşılaştırmak için ilk karakterler yeter. Parmağını bütün bir satırın üstünde kaydır.',
        },
        {
          en: 'Say out loud who has tried all of their numbers. The code is on the phone of somebody who hasn’t.',
          tr: 'Bütün sayılarını deneyen sesli söylesin. Kod, henüz bitirmemiş birinin telefonunda.',
        },
      ],
      extra: { ask: '503:5' },
    },
    {
      kind: 'quiz',
      minutes: 4,
      title: { en: 'What just happened?', tr: 'Az önce ne oldu?' },
      body: [
        {
          en: 'Two questions. Everyone answers alone, the points go to the team.',
          tr: 'İki soru. Herkes tek başına cevaplar, puan takıma yazılır.',
        },
      ],
      ask: ['121:1', '6:4'],
      say: [
        {
          en: 'Ages, votes, PINs: whenever there are only a few possibilities, a plain hash gives them away.',
          tr: 'Yaş, oy, PIN: olasılık azsa düz bir hash onları ele verir.',
        },
      ],
      after: {
        en: 'A hash can’t be reversed, but a small number can be guessed.',
        tr: 'Hash geri çevrilemez, ama küçük bir sayı tahmin edilir.',
      },
    },
    {
      kind: 'pieces',
      minutes: 6,
      title: { en: 'Nobody knows it all', tr: 'Kimse hepsini bilmiyor' },
      body: [
        {
          en: 'Every phone knows one thing about a number. Read it out, don’t show it around.',
          tr: 'Her telefon bir sayı hakkında tek bir şey biliyor. Telefonunu gösterme, sesli söyle.',
        },
      ],
      clues: [
        { en: 'It’s between 100 and 130.', tr: '100 ile 130 arasında.' },
        { en: 'It can be divided by 7.', tr: '7’ye tam bölünüyor.' },
        { en: 'It’s an odd number.', tr: 'Tek sayı.' },
        { en: 'Its digits add up to 9 or more.', tr: 'Rakamlarının toplamı 9 ya da daha fazla.' },
      ],
      question: { en: 'Which number is it?', tr: 'Hangi sayı?' },
      answers: ['119'],
      say: [
        {
          en: 'Each of you knows something true about the number, and nobody knows the number.',
          tr: 'Her biriniz sayı hakkında doğru bir şey biliyor, ama sayıyı kimse bilmiyor.',
        },
        {
          en: 'Afterwards: that’s what a proof on Midnight does on purpose. It shows that something is true and stops there.',
          tr: 'Bitince söyle: Midnight’taki bir kanıt bunu bilerek yapar. Bir şeyin doğru olduğunu gösterir ve orada durur.',
        },
        {
          en: 'And one clue too many gives the secret away. That’s why you think about what you reveal.',
          tr: 'Fazladan bir ipucu ise sırrı ele verir. Neyi açtığını bu yüzden düşünürsün.',
        },
      ],
      after: {
        en: 'One true fact kept the number hidden. Four of them gave it away.',
        tr: 'Tek bir doğru bilgi sayıyı sakladı. Dördü birden ele verdi.',
      },
      hints: [
        {
          en: 'Take two clues first: which numbers between 100 and 130 can be divided by 7?',
          tr: 'Önce iki ipucunu birleştirin: 100 ile 130 arasında 7’ye bölünen sayılar hangileri?',
        },
        {
          en: 'There are only four: 105, 112, 119 and 126. Now use the other two clues.',
          tr: 'Yalnızca dört tane var: 105, 112, 119 ve 126. Şimdi diğer iki ipucunu kullanın.',
        },
      ],
      extra: { ask: '14:3' },
    },
    {
      kind: 'talk',
      minutes: 5,
      title: { en: 'Add salt', tr: 'Tuz ekle' },
      body: [
        {
          en: 'Mix a long random number into the hash. It’s called a salt, and you keep it to yourself.',
          tr: 'Hash’e uzun, rastgele bir sayı karıştır. Adı tuz (salt), onu kendine saklarsın.',
        },
        {
          en: 'Now a guess needs the right code and the right salt. There are far too many salts to try.',
          tr: 'Artık tahmin için hem doğru kod hem doğru tuz gerekir. Denenemeyecek kadar çok tuz var.',
        },
      ],
      art: {
        en: `
 «119»          > hash
   256 tries, open

 «119» + salt   > seal
   salt: 32 random bytes
   more tries than there are
   atoms on Earth`,
        tr: `
 «119»          > hash
   256 deneme, açıldı

 «119» + tuz    > mühür
   tuz: 32 rastgele bayt
   Dünya'daki atomlardan
   daha çok deneme`,
      },
      say: [
        {
          en: 'In Compact, Midnight’s contract language, this is one word: persistentCommit.',
          tr: 'Midnight’ın sözleşme dili Compact’ta bunun tek kelimelik bir adı var: persistentCommit.',
        },
        {
          en: 'A salt only works if it’s random and stays secret. Let them remember that. They’ll need it.',
          tr: 'Tuz, rastgeleyse ve gizli kalırsa işe yarar. Bunu akıllarında tutsunlar, lazım olacak.',
        },
      ],
    },
    {
      kind: 'write',
      minutes: 10,
      title: { en: 'Repair the contract', tr: 'Sözleşmeyi onar' },
      body: [
        {
          en: 'This contract gives a coupon to anyone who knows the code. Each of you writes one missing line.',
          tr: 'Bu sözleşme, kodu bilen kişiye bir kupon verir. Her biriniz eksik bir satırı yazıyor.',
        },
      ],
      lines: [
        {
          prompt: { en: 'Seal the code with the salt', tr: 'Kodu tuzla mühürle' },
          code: 'export pure circuit sealCode(code: Uint<8>, salt: Bytes<32>): Bytes<32> {\n  return persistentCommit<Uint<8>>(____);\n}',
          answers: ['code, salt'],
          explain: {
            en: 'First what you hide, then what hides it.',
            tr: 'Önce gizlediğin şey, sonra onu gizleyen.',
          },
        },
        {
          prompt: {
            en: 'Refuse a coupon that was already used. The message is “Already used”',
            tr: 'Kullanılmış kuponu reddet. Mesajı “Already used” olsun',
          },
          code: 'export circuit redeem(code: Uint<8>, salt: Bytes<32>): [] {\n  ____\n  assert(sealCode(code, salt) == codeSeal, "Wrong code");\n  redeemed = true;\n}',
          answers: [
            'assert(!redeemed, "Already used");',
            'assert(redeemed == false, "Already used");',
          ],
          explain: {
            en: 'assert stops everything if what’s inside isn’t true. The ! means “not”.',
            tr: 'assert, içindeki doğru değilse her şeyi durdurur. ! ise “değil” demek.',
          },
        },
        {
          prompt: {
            en: 'Compare the seal with the one on the ledger, codeSeal',
            tr: 'Mührü, ledger’daki codeSeal ile karşılaştır',
          },
          code: 'export circuit redeem(code: Uint<8>, salt: Bytes<32>): [] {\n  assert(!redeemed, "Already used");\n  assert(sealCode(code, salt) ____, "Wrong code");\n  redeemed = true;\n}',
          answers: ['== codeSeal'],
          explain: {
            en: 'Two equal signs compare. A single one would store something.',
            tr: 'İki eşittir karşılaştırır. Tek eşittir bir şey kaydederdi.',
          },
        },
        {
          prompt: {
            en: 'Remember that the coupon is used now',
            tr: 'Kuponun artık kullanıldığını kaydet',
          },
          code: 'export circuit redeem(code: Uint<8>, salt: Bytes<32>): [] {\n  assert(!redeemed, "Already used");\n  assert(sealCode(code, salt) == codeSeal, "Wrong code");\n  ____\n}',
          answers: ['redeemed = true;'],
          explain: {
            en: 'Without this line the coupon would work forever.',
            tr: 'Bu satır olmasa kupon sonsuza kadar geçerdi.',
          },
        },
      ],
      say: [
        {
          en: 'This is a real contract in Compact. Everyone has a different line. Read the lines around the gap out loud.',
          tr: 'Bu, Compact ile yazılmış gerçek bir sözleşme. Herkeste başka bir satır var. Boşluğun etrafındaki satırları sesli okuyun.',
        },
        {
          en: 'If you can write code, don’t type for others. Ask them what the line should do.',
          tr: 'Kod yazmayı biliyorsan başkasının yerine yazma. Ona satırın ne yapması gerektiğini sor.',
        },
      ],
      after: {
        en: 'You just wrote a contract in Compact, together.',
        tr: 'Az önce birlikte Compact ile bir sözleşme yazdınız.',
      },
      hints: [
        {
          en: 'Every name you need is already in the code around the gap.',
          tr: 'İhtiyacın olan bütün isimler, boşluğun etrafındaki kodda zaten var.',
        },
        {
          en: 'Two equal signs compare, a single one stores. A line ends with a semicolon.',
          tr: 'İki eşittir karşılaştırır, tek eşittir kaydeder. Satır noktalı virgülle biter.',
        },
        {
          en: 'A check looks like this: assert(what has to be true, "message"); and redeemed is either true or false.',
          tr: 'Bir kontrol şöyle yazılır: assert(doğru olması gereken, "mesaj"); redeemed ise ya true ya da false olur.',
        },
      ],
      extra: {
        line: {
          prompt: {
            en: 'Now an auction. Seal the bid with the salt, the same way as the code',
            tr: 'Şimdi bir müzayede. Teklifi, koddaki gibi tuzla mühürle',
          },
          code: 'export circuit commitBid(bid: Uint<64>, salt: Bytes<32>): [] {\n  sealedBid = ____\n}',
          answers: ['persistentCommit<Uint<64>>(bid, salt);'],
          explain: {
            en: 'The same seal hides a bid, a vote or an age. Only the type in the angle brackets changes.',
            tr: 'Aynı mühür bir teklifi, oyu ya da yaşı saklar. Yalnızca açılı parantezdeki tür değişir.',
          },
        },
      },
    },
    {
      kind: 'seal',
      minutes: 5,
      title: { en: 'Hide your own code', tr: 'Kendi kodunu sakla' },
      body: [
        {
          en: 'Pick a number from 0 to 255 and decide how to seal it. In a moment everyone will try to open it.',
          tr: '0 ile 255 arasında bir sayı seçin ve nasıl mühürleneceğine karar verin. Birazdan herkes onu açmaya çalışacak.',
        },
      ],
      say: [
        {
          en: 'Whisper. The other tables would like to know your number.',
          tr: 'Fısıldayın. Diğer masalar sayınızı öğrenmek ister.',
        },
        {
          en: 'One phone does the sealing, but decide together. There’s only one try.',
          tr: 'Mühürü tek telefon basar, ama birlikte karar verin. Tek hakkınız var.',
        },
      ],
      after: {
        en: 'Only the seal left your phone. The number and the salt stayed on it.',
        tr: 'Telefondan yalnızca mühür çıktı. Sayı ve tuz telefonda kaldı.',
      },
      hints: [
        {
          en: 'Why was it so easy to crack the code earlier?',
          tr: 'Az önceki kodu kırmak neden bu kadar kolaydı?',
        },
        {
          en: 'Which of the three ways uses something that the other tables can’t know?',
          tr: 'Üç yoldan hangisi, diğer masaların bilemeyeceği bir şey kullanıyor?',
        },
      ],
      extra: { ask: '104:4' },
    },
    {
      kind: 'raid',
      vaults: 4,
      minutes: 6,
      title: { en: 'Open the others', tr: 'Diğerlerini aç' },
      body: [
        {
          en: 'Everyone’s seal is public now. Pick a team and try all 256 codes on it.',
          tr: 'Artık herkesin mührü açıkta. Bir takım seç ve 256 kodun hepsini dene.',
        },
        {
          en: 'Vaults A to D are ours. One of them never opens. Which one, and why?',
          tr: 'A, B, C ve D kasaları bizden. Biri asla açılmaz. Hangisi, neden?',
        },
      ],
      say: [
        {
          en: 'Everything you see here is public on a blockchain too: the seal, and how it was made.',
          tr: 'Burada gördüğünüz her şey blokzincirde de açık olurdu: mühür ve nasıl yapıldığı.',
        },
        {
          en: 'Afterwards ask a team that held: what did you do differently? And one that fell: what would you change?',
          tr: 'Bitince dayanan bir takıma sor: neyi farklı yaptınız? Açılan bir takıma sor: neyi değiştirirdiniz?',
        },
      ],
      after: {
        en: 'What was hidden with a secret, random salt is still hidden.',
        tr: 'Gizli ve rastgele bir tuzla saklanan her şey hâlâ saklı.',
      },
    },
    {
      kind: 'quiz',
      minutes: 5,
      title: { en: 'And on Midnight?', tr: 'Peki Midnight’ta?' },
      body: [
        {
          en: 'Three questions about what you did and where it’s used.',
          tr: 'Az önce yaptığınız ve nerede kullanıldığı hakkında üç soru.',
        },
      ],
      ask: ['508:1', '508:2', '105:2'],
      say: [
        {
          en: 'Midnight is a blockchain for exactly this: rules that everyone can check, and data that stays with you.',
          tr: 'Midnight tam olarak bunun için bir blokzincir: herkesin denetleyebildiği kurallar ve sende kalan veriler.',
        },
      ],
      after: {
        en: 'Prove what’s needed, keep the rest.',
        tr: 'Gerekeni kanıtla, gerisi sende kalsın.',
      },
    },
    {
      kind: 'together',
      minutes: 5,
      title: { en: 'Light the moon', tr: 'Ayı yakın' },
      body: [
        {
          en: 'No teams any more. Every right answer lights a piece of the moon, and it takes the whole room.',
          tr: 'Artık takım yok. Her doğru cevap ayın bir parçasını yakar, tamamı için bütün salon gerekir.',
        },
      ],
      ask: ['502:1', '503:2', '504:3', '501:4', '502:2', '507:2', '508:4', '506:2'],
      say: [
        {
          en: 'Everyone gets one question. If yours is done, look who around you needs help.',
          tr: 'Herkese bir soru düşüyor. Seninki bittiyse çevrende yardıma ihtiyacı olana bak.',
        },
        {
          en: 'When the moon is full: that was Midnight. Take a photo together before anyone leaves.',
          tr: 'Ay dolunca: Midnight buydu. Kimse gitmeden birlikte bir fotoğraf çekin.',
        },
      ],
      after: {
        en: 'Your piece is lit. Help someone who’s still looking.',
        tr: 'Senin parçan yandı. Hâlâ arayan birine yardım et.',
      },
    },
  ],
});
